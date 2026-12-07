import * as THREE from "three";
import { OrbitControls } from "../vendor/three/OrbitControls.js";

const TOP_LEVEL_COLORS = {
  "region-ai": 0x6c8cff,
  "region-data": 0x4cc9f0,
  "region-programming": 0xf4a261,
  "region-systems": 0x90be6d,
  "region-software-engineering": 0xb5179e,
  "region-infrastructure": 0xffd166,
};

const FAMILY_COLORS = {
  Association: 0x4cc9f0,
  Dependency: 0xf4a261,
  Foundation: 0xb5179e,
  Classification: 0x90be6d,
  Composition: 0xffd166,
};

function topLevelRegionId(regionId, regionById) {
  let current = regionById.get(regionId);
  while (current?.parentId) current = regionById.get(current.parentId);
  return current?.id ?? "region-ai";
}

function regionColor(regionId, regionById) {
  const rootId = topLevelRegionId(regionId, regionById);
  return TOP_LEVEL_COLORS[rootId] ?? 0x8fa7ff;
}

function regionDepth(regionId, regionById) {
  let depth = 0;
  let current = regionById.get(regionId);
  while (current?.parentId) {
    depth += 1;
    current = regionById.get(current.parentId);
  }
  return depth;
}

function makeGlowTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,1)");
  gradient.addColorStop(0.28, "rgba(255,255,255,0.7)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeRingTexture() {
  const size = 128;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.strokeStyle = "rgba(255,255,255,0.95)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size / 2 - 8, 0, Math.PI * 2);
  ctx.stroke();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function roundRect(ctx, x, y, width, height, radius) {
  const r = Math.min(radius, width / 2, height / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + width, y, x + width, y + height, r);
  ctx.arcTo(x + width, y + height, x, y + height, r);
  ctx.arcTo(x, y + height, x, y, r);
  ctx.arcTo(x, y, x + width, y, r);
  ctx.closePath();
}

function makeLabel(
  text,
  {
    fontSize = 22,
    color = "#eef4ff",
    worldHeight = 12,
    background = "rgba(5,7,15,0.72)",
    padding = 9,
  } = {},
) {
  const dpr = 2;
  const font = `${fontSize}px "Microsoft YaHei", "PingFang SC", sans-serif`;
  const measureCanvas = document.createElement("canvas");
  const measureCtx = measureCanvas.getContext("2d");
  measureCtx.font = font;
  const textWidth = Math.ceil(measureCtx.measureText(text).width);
  const width = textWidth + padding * 2;
  const height = fontSize + padding * 2;

  const canvas = document.createElement("canvas");
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.font = font;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";

  if (background) {
    ctx.fillStyle = background;
    roundRect(ctx, 0, 0, width, height, 8);
    ctx.fill();
  }

  ctx.fillStyle = color;
  ctx.fillText(text, width / 2, height / 2 + 1);

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.minFilter = THREE.LinearFilter;
  texture.magFilter = THREE.LinearFilter;

  const material = new THREE.SpriteMaterial({
    map: texture,
    transparent: true,
    depthTest: false,
    depthWrite: false,
  });
  const sprite = new THREE.Sprite(material);
  const baseWidth = worldHeight * (width / height);
  sprite.scale.set(baseWidth, worldHeight, 1);
  sprite.renderOrder = 30;
  sprite.userData.labelText = text;
  sprite.userData.baseOpacity = 1;
  sprite.userData.baseScale = { x: baseWidth, y: worldHeight };
  return sprite;
}

function makeEntityGeometry(nature) {
  if (nature.includes("架构")) {
    return new THREE.OctahedronGeometry(11, 0);
  }
  if (nature.includes("框架")) {
    return new THREE.BoxGeometry(14, 14, 14);
  }
  if (nature.includes("编程语言")) {
    return new THREE.TorusGeometry(8.5, 3.2, 14, 36);
  }
  return new THREE.SphereGeometry(9, 24, 24);
}

export function createUniverse({
  container,
  knowledge,
  layout,
  onSelect = () => {},
  onScaleChange = () => {},
}) {
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070f);
  scene.fog = new THREE.FogExp2(0x05070f, 0.00055);

  const camera = new THREE.PerspectiveCamera(55, width / height, 1, 8000);
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(width, height);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.domElement.style.cursor = "grab";
  container.append(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.rotateSpeed = 0.72;
  controls.zoomSpeed = 0.9;
  controls.panSpeed = 0.7;
  controls.screenSpacePanning = true;
  controls.minPolarAngle = Math.PI * 0.05;
  controls.maxPolarAngle = Math.PI * 0.95;

  const glowTexture = makeGlowTexture();
  const ringTexture = makeRingTexture();

  const universe = new THREE.Group();
  scene.add(universe);

  const starGeometry = new THREE.BufferGeometry();
  const starCount = 1600;
  const starPositions = new Float32Array(starCount * 3);
  for (let index = 0; index < starCount; index += 1) {
    const radius = 900 + Math.random() * 2400;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    starPositions[index * 3] = radius * Math.sin(phi) * Math.cos(theta);
    starPositions[index * 3 + 1] = radius * Math.cos(phi);
    starPositions[index * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
  }
  starGeometry.setAttribute(
    "position",
    new THREE.BufferAttribute(starPositions, 3),
  );
  const stars = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0x8ea8ff,
      size: 1.35,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      sizeAttenuation: true,
    }),
  );
  scene.add(stars);

  const regionById = new Map(
    knowledge.regions.map((region) => [region.id, region]),
  );
  const entityById = new Map(
    knowledge.entities.map((entity) => [entity.id, entity]),
  );
  const relationById = new Map(
    knowledge.relations.map((relation) => [relation.id, relation]),
  );
  const positionOf = (id) => {
    const point = layout.positions[id];
    if (!point) throw new Error(`缺少布局坐标：${id}`);
    return new THREE.Vector3(point.x, point.y, point.z);
  };

  const regionNodes = new Map();
  const entityNodes = new Map();
  const relationObjects = new Map();
  const labelEntries = [];
  const pickableEntities = [];
  const pickableRegions = [];
  const pickableRelations = [];

  const regionLinkGroup = new THREE.Group();
  regionLinkGroup.name = "region-hierarchy";
  universe.add(regionLinkGroup);

  for (const region of knowledge.regions) {
    const position = positionOf(region.id);
    const color = regionColor(region.id, regionById);
    const depth = regionDepth(region.id, regionById);
    const markerSize = depth === 0 ? 66 : depth === 1 ? 42 : 30;

    const marker = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: depth === 0 ? 0.62 : 0.42,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    marker.position.copy(position);
    marker.scale.set(markerSize, markerSize, 1);
    marker.userData = { kind: "region", id: region.id };
    universe.add(marker);

    const label = makeLabel(region.name, {
      fontSize: depth === 0 ? 30 : 22,
      color: depth === 0 ? "#ffffff" : "#cdd8f5",
      worldHeight: depth === 0 ? 30 : 22,
      background:
        depth === 0 ? "rgba(8,12,24,0.78)" : "rgba(8,12,24,0.62)",
    });
    label.position.copy(position).add(new THREE.Vector3(0, markerSize * 0.42 + 12, 0));
    label.userData.level = depth === 0 ? 0 : 1;
    universe.add(label);
    labelEntries.push({ sprite: label, level: label.userData.level });

    regionNodes.set(region.id, {
      data: region,
      marker,
      label,
      position,
      markerSize,
      depth,
    });
    pickableRegions.push(marker);

    if (region.parentId && regionById.has(region.parentId)) {
      const parentPosition = positionOf(region.parentId);
      const geometry = new THREE.BufferGeometry().setFromPoints([
        parentPosition,
        position,
      ]);
      const material = new THREE.LineDashedMaterial({
        color: 0x6b7a99,
        transparent: true,
        opacity: 0.3,
        dashSize: 7,
        gapSize: 6,
        depthWrite: false,
      });
      const line = new THREE.Line(geometry, material);
      line.computeLineDistances();
      regionLinkGroup.add(line);
    }
  }

  for (const entity of knowledge.entities) {
    const position = positionOf(entity.id);
    const color = regionColor(entity.anchorRegionId, regionById);
    const geometry = makeEntityGeometry(entity.nature);
    const mesh = new THREE.Mesh(
      geometry,
      new THREE.MeshBasicMaterial({ color }),
    );
    mesh.position.copy(position);
    mesh.userData = { kind: "entity", id: entity.id };
    universe.add(mesh);

    const glow = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    glow.position.copy(position);
    glow.scale.set(44, 44, 1);
    universe.add(glow);

    const label = makeLabel(entity.name, {
      fontSize: 21,
      color: "#f2f6ff",
      worldHeight: 18,
      background: "rgba(5,7,15,0.72)",
    });
    label.position.copy(position).add(new THREE.Vector3(0, 18, 0));
    label.userData.level = 2;
    universe.add(label);
    labelEntries.push({ sprite: label, level: 2 });

    entityNodes.set(entity.id, {
      data: entity,
      mesh,
      glow,
      label,
      position,
    });
    pickableEntities.push(mesh);
  }

  for (const relation of knowledge.relations) {
    const fromNode = entityNodes.get(relation.from);
    const toNode = entityNodes.get(relation.to);
    if (!fromNode || !toNode) continue;

    const from = fromNode.position;
    const to = toNode.position;
    const color = FAMILY_COLORS[relation.family] ?? 0x9fb3d9;
    const geometry = new THREE.BufferGeometry().setFromPoints([from, to]);
    const material = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity: 0.78,
      depthWrite: false,
    });
    const line = new THREE.Line(geometry, material);
    line.userData = { kind: "relation", id: relation.id };
    universe.add(line);
    pickableRelations.push(line);

    const direction = to.clone().sub(from);
    const length = direction.length();
    const headLength = Math.min(13, length * 0.18);
    const headWidth = headLength * 0.52;
    const cone = new THREE.Mesh(
      new THREE.ConeGeometry(headWidth, headLength, 14),
      new THREE.MeshBasicMaterial({ color }),
    );
    cone.position
      .copy(to)
      .sub(direction.clone().normalize().multiplyScalar(headLength / 2));
    cone.quaternion.setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      direction.clone().normalize(),
    );
    universe.add(cone);

    const midpoint = from.clone().lerp(to, 0.55);
    const label = makeLabel(relation.predicate, {
      fontSize: 19,
      color: "#d8e8ff",
      worldHeight: 15,
      background: "rgba(5,7,15,0.76)",
      padding: 7,
    });
    label.position.copy(midpoint).add(new THREE.Vector3(0, 11, 0));
    label.userData.level = 3;
    universe.add(label);
    labelEntries.push({ sprite: label, level: 3 });

    relationObjects.set(relation.id, {
      data: relation,
      line,
      cone,
      label,
      midpoint,
      from,
      to,
    });
  }

  const selectionRing = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: ringTexture,
      color: 0xffffff,
      transparent: true,
      opacity: 0.95,
      depthTest: false,
      depthWrite: false,
    }),
  );
  selectionRing.visible = false;
  selectionRing.renderOrder = 40;
  universe.add(selectionRing);

  const box = new THREE.Box3();
  for (const region of knowledge.regions) {
    box.expandByPoint(positionOf(region.id));
  }
  for (const entity of knowledge.entities) {
    box.expandByPoint(positionOf(entity.id));
  }
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const radius = Math.max(size.x, size.y, size.z) / 2 + 90;
  const fovRadians = (camera.fov * Math.PI) / 180;
  const fitDistance = (radius / Math.sin(fovRadians / 2)) * 0.95;

  const homePosition = center
    .clone()
    .add(new THREE.Vector3(0.42, 0.32, 1).normalize().multiplyScalar(fitDistance));
  controls.target.copy(center);
  camera.position.copy(homePosition);
  camera.lookAt(center);
  controls.minDistance = 90;
  controls.maxDistance = fitDistance * 2.4;

  const raycaster = new THREE.Raycaster();
  raycaster.params.Line.threshold = 6;
  const pointer = new THREE.Vector2();
  let pointerDown = null;
  let selected = null;
  let cameraAnimation = null;
  let lastScale = "";

  function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick(event) {
    updatePointer(event);
    raycaster.setFromCamera(pointer, camera);

    const entityHits = raycaster.intersectObjects(pickableEntities, false);
    if (entityHits.length > 0) {
      return {
        kind: "entity",
        id: entityHits[0].object.userData.id,
        position: entityHits[0].point,
      };
    }

    const relationHits = raycaster.intersectObjects(pickableRelations, false);
    if (relationHits.length > 0) {
      const relation = relationById.get(relationHits[0].object.userData.id);
      return {
        kind: "relation",
        id: relation.id,
        position: relationObjects.get(relation.id)?.midpoint,
      };
    }

    const regionHits = raycaster.intersectObjects(pickableRegions, false);
    if (regionHits.length > 0) {
      const regionId = regionHits[0].object.userData.id;
      return {
        kind: "region",
        id: regionId,
        position: regionNodes.get(regionId)?.position,
      };
    }

    return null;
  }

  function setCursor(event) {
    const hit = pick(event);
    renderer.domElement.style.cursor = hit ? "pointer" : "grab";
  }

  function resetSelectionVisuals() {
    for (const node of entityNodes.values()) {
      node.mesh.scale.setScalar(1);
      node.glow.material.opacity = 0.5;
      node.label.userData.forceVisible = false;
    }
    for (const node of regionNodes.values()) {
      node.marker.scale.set(node.markerSize, node.markerSize, 1);
      node.marker.material.opacity = node.depth === 0 ? 0.62 : 0.42;
      node.label.userData.forceVisible = false;
    }
    for (const node of relationObjects.values()) {
      node.line.material.opacity = 0.78;
      node.cone.scale.setScalar(1);
      node.label.userData.forceVisible = false;
    }
    selectionRing.visible = false;
  }

  function select(selection, { focus = true } = {}) {
    selected = selection;
    resetSelectionVisuals();

    if (!selection) {
      onSelect(null);
      return;
    }

    let position = null;
    let distance = 320;

    if (selection.kind === "entity") {
      const node = entityNodes.get(selection.id);
      if (!node) return;
      node.mesh.scale.setScalar(1.38);
      node.glow.material.opacity = 0.82;
      node.label.userData.forceVisible = true;
      position = node.position;
      const neighborDistances = knowledge.relations
        .filter(
          (relation) =>
            relation.from === selection.id || relation.to === selection.id,
        )
        .map((relation) => {
          const otherId =
            relation.from === selection.id ? relation.to : relation.from;
          return (
            entityNodes.get(otherId)?.position.distanceTo(position) ?? 0
          );
        });
      distance = Math.max(
        320,
        Math.max(0, ...neighborDistances) * 1.3,
      );
      for (const relation of knowledge.relations.filter(
        (candidate) =>
          candidate.from === selection.id || candidate.to === selection.id,
      )) {
        const otherId =
          relation.from === selection.id ? relation.to : relation.from;
        const otherNode = entityNodes.get(otherId);
        if (otherNode) otherNode.label.userData.forceVisible = true;
        const relationNode = relationObjects.get(relation.id);
        if (relationNode) relationNode.label.userData.forceVisible = true;
      }
      selectionRing.position.copy(position);
      selectionRing.scale.set(34, 34, 1);
    } else if (selection.kind === "region") {
      const node = regionNodes.get(selection.id);
      if (!node) return;
      node.marker.scale.set(node.markerSize * 1.15, node.markerSize * 1.15, 1);
      node.marker.material.opacity = 0.88;
      node.label.userData.forceVisible = true;
      position = node.position;
      const childDistances = [
        ...knowledge.regions
          .filter((region) => region.parentId === selection.id)
          .map((region) => regionNodes.get(region.id)?.position),
        ...knowledge.entities
          .filter((entity) => entity.anchorRegionId === selection.id)
          .map((entity) => entityNodes.get(entity.id)?.position),
      ]
        .filter(Boolean)
        .map((childPosition) => childPosition.distanceTo(position));
      distance = Math.max(
        node.depth === 0 ? 700 : 520,
        Math.max(0, ...childDistances) * 1.8,
      );
      for (const child of knowledge.regions.filter(
        (candidate) => candidate.parentId === selection.id,
      )) {
        const childNode = regionNodes.get(child.id);
        if (childNode) childNode.label.userData.forceVisible = true;
      }
      for (const entity of knowledge.entities.filter(
        (candidate) => candidate.anchorRegionId === selection.id,
      )) {
        const entityNode = entityNodes.get(entity.id);
        if (entityNode) entityNode.label.userData.forceVisible = true;
      }
      selectionRing.position.copy(position);
      selectionRing.scale.set(node.markerSize * 0.9, node.markerSize * 0.9, 1);
    } else if (selection.kind === "relation") {
      const node = relationObjects.get(selection.id);
      if (!node) return;
      node.line.material.opacity = 1;
      node.cone.scale.setScalar(1.25);
      node.label.userData.forceVisible = true;
      position = node.midpoint;
      distance = Math.max(360, node.from.distanceTo(node.to) * 1.35);
      for (const endpointId of [node.data.from, node.data.to]) {
        const endpointNode = entityNodes.get(endpointId);
        if (endpointNode) endpointNode.label.userData.forceVisible = true;
      }
      selectionRing.position.copy(position);
      selectionRing.scale.set(28, 28, 1);
    }

    selectionRing.visible = true;
    onSelect(selection);
    if (focus && position) {
      focusOn(position, distance);
    }
  }

  function focusOn(target, distance, duration = 520) {
    const direction = camera.position
      .clone()
      .sub(controls.target)
      .normalize();
    if (direction.lengthSq() < 0.001) {
      direction.set(0.42, 0.32, 1).normalize();
    }
    const destination = target
      .clone()
      .add(direction.multiplyScalar(distance));
    cameraAnimation = {
      start: performance.now(),
      duration,
      fromTarget: controls.target.clone(),
      toTarget: target.clone(),
      fromCamera: camera.position.clone(),
      toCamera: destination,
    };
  }

  function resetView() {
    cameraAnimation = {
      start: performance.now(),
      duration: 650,
      fromTarget: controls.target.clone(),
      toTarget: center.clone(),
      fromCamera: camera.position.clone(),
      toCamera: homePosition.clone(),
    };
  }

  function updateCameraAnimation(now) {
    if (!cameraAnimation) return;
    const progress = Math.min(
      1,
      (now - cameraAnimation.start) / cameraAnimation.duration,
    );
    const eased = progress * progress * (3 - 2 * progress);
    controls.target.lerpVectors(
      cameraAnimation.fromTarget,
      cameraAnimation.toTarget,
      eased,
    );
    camera.position.lerpVectors(
      cameraAnimation.fromCamera,
      cameraAnimation.toCamera,
      eased,
    );
    if (progress >= 1) {
      cameraAnimation = null;
    }
  }

  function updateLabels() {
    const distance = camera.position.distanceTo(controls.target);
    const ratio = distance / fitDistance;
    for (const entry of labelEntries) {
      const { sprite, level } = entry;
      const force = sprite.userData.forceVisible === true;
      const visible = selected
        ? force ||
          (level === 1 && ratio >= 0.5 && ratio < 0.9) ||
          (level === 3 && ratio < 0.38)
        : force ||
          (level === 0 && ratio >= 0.85) ||
          (level === 1 && ratio >= 0.5 && ratio < 0.9) ||
          (level === 2 && ratio < 0.5) ||
          (level === 3 && ratio < 0.38);
      sprite.visible = visible;
      if (visible) {
        const labelDistance = camera.position.distanceTo(sprite.position);
        const factor = Math.min(
          1.5,
          Math.max(0.05, labelDistance / fitDistance),
        );
        const baseScale = sprite.userData.baseScale;
        if (baseScale) {
          sprite.scale.set(
            baseScale.x * factor,
            baseScale.y * factor,
            1,
          );
        }
      }
    }

    const scale = selected
      ? selected.kind === "region"
        ? "区域"
        : "实体"
      : ratio >= 0.85
        ? "宇宙"
        : ratio >= 0.5
          ? "区域"
          : "实体";
    if (scale !== lastScale) {
      lastScale = scale;
      onScaleChange(scale);
    }
  }

  controls.addEventListener("start", () => {
    cameraAnimation = null;
  });

  renderer.domElement.addEventListener("pointerdown", (event) => {
    pointerDown = { x: event.clientX, y: event.clientY };
    renderer.domElement.style.cursor = "grabbing";
  });

  renderer.domElement.addEventListener("pointermove", (event) => {
    if (pointerDown) return;
    setCursor(event);
  });

  renderer.domElement.addEventListener("pointerup", (event) => {
    renderer.domElement.style.cursor = "grab";
    if (!pointerDown) return;
    const moved = Math.hypot(
      event.clientX - pointerDown.x,
      event.clientY - pointerDown.y,
    );
    pointerDown = null;
    if (moved > 5 || event.button !== 0) return;

    const hit = pick(event);
    if (hit) {
      select({ kind: hit.kind, id: hit.id });
    } else {
      select(null);
    }
  });

  renderer.domElement.addEventListener("pointerleave", () => {
    pointerDown = null;
    renderer.domElement.style.cursor = "grab";
  });

  const resizeObserver = new ResizeObserver(() => {
    const nextWidth = container.clientWidth;
    const nextHeight = container.clientHeight;
    if (!nextWidth || !nextHeight) return;
    camera.aspect = nextWidth / nextHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(nextWidth, nextHeight);
  });
  resizeObserver.observe(container);

  const debug = {
    counts: {
      regions: knowledge.regions.length,
      entities: knowledge.entities.length,
      relations: knowledge.relations.length,
      cards: knowledge.cards?.length ?? 0,
    },
    getState() {
      const visibleLabels = labelEntries.filter(
        (entry) => entry.sprite.visible,
      ).length;
      return {
        counts: debug.counts,
        selected,
        scale: lastScale,
        cameraDistance: Number(
          camera.position.distanceTo(controls.target).toFixed(1),
        ),
        fitDistance: Number(fitDistance.toFixed(1)),
        ratio: Number(
          (camera.position.distanceTo(controls.target) / fitDistance).toFixed(3),
        ),
        totalLabels: labelEntries.length,
        visibleLabels,
        relationCount: relationObjects.size,
      };
    },
    selectEntity(id) {
      select({ kind: "entity", id });
    },
    selectRegion(id) {
      select({ kind: "region", id });
    },
    selectRelation(id) {
      select({ kind: "relation", id });
    },
    clearSelection() {
      select(null);
    },
    project(id) {
      const position =
        entityNodes.get(id)?.position ??
        regionNodes.get(id)?.position ??
        relationObjects.get(id)?.midpoint;
      if (!position) return null;
      const projected = position.clone().project(camera);
      const rect = renderer.domElement.getBoundingClientRect();
      return {
        x: rect.left + (projected.x * 0.5 + 0.5) * rect.width,
        y: rect.top + (-projected.y * 0.5 + 0.5) * rect.height,
        z: projected.z,
      };
    },
    zoom(factor) {
      const clamped = Math.min(3, Math.max(0.2, factor));
      const offset = camera.position
        .clone()
        .sub(controls.target)
        .multiplyScalar(clamped);
      camera.position.copy(controls.target).add(offset);
      controls.update();
      updateLabels();
      renderer.render(scene, camera);
    },
    resetView,
  };

  renderer.setAnimationLoop((now) => {
    updateCameraAnimation(now);
    controls.update();
    updateLabels();
    renderer.render(scene, camera);
  });

  return { debug };
}
