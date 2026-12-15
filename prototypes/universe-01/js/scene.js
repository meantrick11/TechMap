
import * as THREE from "three";
import { OrbitControls } from "../vendor/three/OrbitControls.js";

// 渲染和相机状态不回写知识坐标；固定坐标由 layout.json 维护。
export function createUniverse(container, onSelect, onRelation) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 1, 10000);
  camera.position.set(0, 0, 1300);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  container.append(renderer.domElement);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.09;
  controls.minDistance = 100;
  controls.maxDistance = 4500;
  controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
  controls.mouseButtons.RIGHT = THREE.MOUSE.ROTATE;
  controls.screenSpacePanning = true;
  const layer = document.createElement("div");
  layer.className = "node-layer";
  container.append(layer);
  const content = new THREE.Group();
  scene.add(content);
  const overlays = [];
  let animation = null;
  let fit = { target: new THREE.Vector3(), distance: 1300 };

  // 固定种子的星点仅作背景，不代表知识节点或关系。
  const starPositions = [];
  let seed = 37;
  const random = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < 900; i++) starPositions.push((random()-.5)*5000, (random()-.5)*4000, -350-random()*1000);
  const starGeometry = new THREE.BufferGeometry();
  starGeometry.setAttribute("position", new THREE.Float32BufferAttribute(starPositions, 3));
  scene.add(new THREE.Points(starGeometry, new THREE.PointsMaterial({ color: 0x70869c, size: 1.5, transparent: true, opacity: .4, sizeAttenuation: true })));

  function ring(position, radius, color) {
    const points = Array.from({ length: 97 }, (_, i) => new THREE.Vector3(
      position.x + Math.cos(i/96*Math.PI*2)*radius,
      position.y + Math.sin(i/96*Math.PI*2)*radius*.57,
      position.z-8
    ));
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    content.add(new THREE.Line(geometry, new THREE.LineBasicMaterial({ color, transparent: true, opacity: .22 })));
  }

  function button(text, className, position, action) {
    const node = document.createElement("button");
    node.type = "button";
    node.className = className;
    node.setAttribute("aria-label", text);
    node.addEventListener("click", action);
    layer.append(node);
    overlays.push({ node, position });
    return node;
  }

  function clear() {
    content.traverse(object => {
      object.geometry?.dispose();
      if (object.material) object.material.dispose();
    });
    content.clear();
    layer.replaceChildren();
    overlays.length = 0;
  }

  function animateTo(target, distance) {
    container.setAttribute("aria-busy","true");
    animation = { start: performance.now(), position: camera.position.clone(), target: controls.target.clone(),
      destination: target.clone().add(new THREE.Vector3(0, 0, distance)), destinationTarget: target.clone() };
  }
  controls.addEventListener("start", () => { animation = null; });

  function fitNodes(nodes, animate, preserveCamera = false) {
    if (!nodes.length) return;
    const box = new THREE.Box3().setFromPoints(nodes.map(n => new THREE.Vector3(n.position.x,n.position.y,n.position.z)));
    const center = box.getCenter(new THREE.Vector3());
    const size = box.getSize(new THREE.Vector3());
    const tangent = Math.tan(THREE.MathUtils.degToRad(camera.fov/2));
    // 为投影在世界坐标周围的文字标签保留空间。
    const distance = Math.max((size.y+200)/(2*tangent), (size.x+230)/(2*tangent*camera.aspect), 430);
    fit = { target: center, distance };
    if (preserveCamera) return;
    if (animate) animateTo(center,distance);
    else { camera.position.copy(center).add(new THREE.Vector3(0,0,distance)); controls.target.copy(center); }
  }

  function setView(nodes, edges, { selectedId = null, preserveCamera = false } = {}) {
    clear();
    const byId = new Map(nodes.map(node => [node.id,node]));
    for (const item of nodes) {
      const p = new THREE.Vector3(item.position.x,item.position.y,item.position.z);
      const featured = item.id === "region-ai";
      const node = button(item.name, "map-node " + item.kind + (featured ? " featured" : "") + (item.id === selectedId ? " selected" : ""), p, () => onSelect(item));
      node.dataset.nodeId = item.id;
      node.style.setProperty("--color",item.color);
      const symbol = document.createElement("span");
      symbol.className = "node-symbol";
      const title = document.createElement("span");
      title.className = "node-name";
      title.textContent = item.name;
      const sub = document.createElement("span");
      sub.className = "node-sub";
      sub.textContent = item.subtitle;
      node.append(symbol,title,sub);
      if (item.kind === "region") {
        ring(p,featured ? 99 : 61,item.color);
        ring(p,featured ? 111 : 71,item.color);
      }
    }
    edges.forEach((edge, index) => {
      const a = byId.get(edge.from.id);
      const b = byId.get(edge.to.id);
      if (!a || !b) return;
      const start = new THREE.Vector3(a.position.x,a.position.y,a.position.z-3);
      const end = new THREE.Vector3(b.position.x,b.position.y,b.position.z-3);
      const middle = start.clone().lerp(end,.5);
      const delta = end.clone().sub(start);
      const side = new THREE.Vector3(-delta.y,delta.x,0).normalize().multiplyScalar(35 + index%2*12);
      const curve = new THREE.QuadraticBezierCurve3(start,middle.clone().add(side),end);
      const line = new THREE.Line(new THREE.BufferGeometry().setFromPoints(curve.getPoints(60)),
        new THREE.LineBasicMaterial({ color: 0x69ae9e,transparent:true,opacity:.52 }));
      content.add(line);
      const tip = curve.getPoint(.78);
      const tangent = curve.getTangent(.78).normalize();
      const arrow = new THREE.ArrowHelper(tangent,tip,10,0x8ccfba,9,5);
      content.add(arrow);
      const label = button(edge.kind === "summary" ? edge.relations.length+" 条具体联系 ↗" : edge.predicate+" →",
        "edge-label", curve.getPoint(.5), () => onRelation(edge));
      label.textContent = edge.kind === "summary" ? edge.relations.length+" 条具体联系 ↗" : edge.predicate+" →";
      label.dataset.edgeId = edge.id;
      overlays.at(-1).candidates = [.5,.35,.65,.23,.77].map(t => curve.getPoint(t));
    });
    fitNodes(nodes,true,preserveCamera);
  }

  function resize() {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    camera.aspect = width/height;
    camera.updateProjectionMatrix();
    renderer.setSize(width,height);
  }
  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(container);
  resize();
  renderer.setAnimationLoop(now => {
    if (animation) {
      const t = Math.min(1,(now-animation.start)/650);
      const ease = t*t*(3-2*t);
      camera.position.lerpVectors(animation.position,animation.destination,ease);
      controls.target.lerpVectors(animation.target,animation.destinationTarget,ease);
      if (t === 1) animation = null;
    }
    controls.update();
    container.setAttribute("aria-busy",String(Boolean(animation)));
    const occupied = [];
    for (const entry of overlays) {
      const project = position => {
        const p=position.clone().project(camera);
        return {x:(p.x+1)/2*container.clientWidth,y:(1-p.y)/2*container.clientHeight,z:p.z};
      };
      const width=entry.node.offsetWidth+12, height=entry.node.offsetHeight+12;
      const bounds=p=>({left:p.x-width/2,right:p.x+width/2,top:p.y-height/2,bottom:p.y+height/2});
      const overlaps=box=>occupied.some(other=>box.left<other.right && box.right>other.left && box.top<other.bottom && box.bottom>other.top);
      let p=project(entry.position);
      // 只沿真实曲线移动文字标签避让，不移动知识节点或改变连线端点。
      if (entry.candidates) {
        const candidates=entry.candidates.map(project);
        p=candidates.find(candidate=>!overlaps(bounds(candidate))) ?? p;
      }
      entry.node.style.left = p.x+"px";
      entry.node.style.top = p.y+"px";
      entry.node.hidden = p.z > 1 || p.z < -1;
      if (!entry.node.hidden) occupied.push(bounds(p));
    }
    renderer.render(scene,camera);
  });
  return {
    setView,
    snapshot: () => ({ position: camera.position.toArray(), target: controls.target.toArray() }),
    restore(snapshot) {
      animation = null;
      camera.position.fromArray(snapshot.position);
      controls.target.fromArray(snapshot.target);
      controls.update();
    },
    fit: () => animateTo(fit.target,fit.distance),
    zoom(factor) {
      animation = null;
      camera.position.sub(controls.target).multiplyScalar(factor).add(controls.target);
      controls.update();
    }
  };
}
