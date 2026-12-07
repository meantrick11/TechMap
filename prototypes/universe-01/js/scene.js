import * as THREE from "three";
import { OrbitControls } from "../vendor/three/OrbitControls.js";
import { buildAggregationIndex, getFocusState } from "./aggregation.js";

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
  onFocusChange = () => {},
}) {
  const aggregation = buildAggregationIndex(knowledge);
  const regionById = aggregation.regionById;
  const entityById = aggregation.entityById;
  const positionOf = (id) => {
    const point = layout.positions[id];
    if (!point) throw new Error(`缺少布局坐标：${id}`);
    return new THREE.Vector3(point.x, point.y, point.z);
  };
  const rootColor = (regionId) =>
    TOP_LEVEL_COLORS[aggregation.rootRegionId(regionId)] ?? 0x8fa7ff;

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

  const regionNodes = new Map();
  const entityNodes = new Map();
  const regionLinks = new Map();
  const regionLabelEntries = [];
  const entityLabelEntries = [];

  const regionLinkGroup = new THREE.Group();
  regionLinkGroup.name = "region-hierarchy";
  universe.add(regionLinkGroup);

  for (const region of knowledge.regions) {
    const position = positionOf(region.id);
    const depth = aggregation.ancestorIds(region.id).length;
    const descendantCount = aggregation.descendantCount(region.id);
    const directCount = aggregation.directChildCount(region.id);
    const markerSize = 28 + Math.min(54, Math.sqrt(descendantCount) * 10);
    const color = rootColor(region.id);

    const marker = new THREE.Sprite(
      new THREE.SpriteMaterial({
        map: glowTexture,
        color,
        transparent: true,
        opacity: 0.6,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
      }),
    );
    marker.position.copy(position);
    marker.scale.set(markerSize, markerSize, 1);
    marker.userData = { kind: "region", id: region.id };
    universe.add(marker);

    const hitTarget = new THREE.Mesh(
      new THREE.SphereGeometry(markerSize * 0.55, 16, 16),
      new THREE.MeshBasicMaterial({
        transparent: true,
        opacity: 0,
        depthWrite: false,
        colorWrite: false,
      }),
    );
    hitTarget.position.copy(position);
    hitTarget.userData = { kind: "region", id: region.id };
    universe.add(hitTarget);

    const labelText =
      directCount > 0 ? `${region.name} · ${directCount}` : region.name;
    const label = makeLabel(labelText, {
      fontSize: depth === 0 ? 30 : 22,
      color: depth === 0 ? "#ffffff" : "#cdd8f5",
      worldHeight: depth === 0 ? 30 : 22,
      background:
        depth === 0 ? "rgba(8,12,24,0.78)" : "rgba(8,12,24,0.62)",
    });
    label.position
      .copy(position)
      .add(new THREE.Vector3(0, markerSize * 0.42 + 12, 0));
    universe.add(label);
    regionLabelEntries.push({ sprite: label });

    regionNodes.set(region.id, {
      data: region,
      marker,
      hitTarget,
      label,
      position,
      depth,
      markerSize,
      descendantCount,
      directCount,
      role: "context",
    });
  }

  for (const region of knowledge.regions) {
    if (!region.parentId || !regionById.has(region.parentId)) continue;
    const parentPosition = positionOf(region.parentId);
    const position = positionOf(region.id);
    const geometry = new THREE.BufferGeometry().setFromPoints([
      parentPosition,
      position,
    ]);
    const material = new THREE.LineDashedMaterial({
      color: 0x6b7a99,
      transparent: true,
      opacity: 0.28,
      dashSize: 7,
      gapSize: 6,
      depthWrite: false,
    });
    const line = new THREE.Line(geometry, material);
    line.computeLineDistances();
    regionLinkGroup.add(line);
    regionLinks.set(region.id, {
      line,
      parentId: region.parentId,
      childId: region.id,
    });
  }

  for (const entity of knowledge.entities) {
    const position = positionOf(entity.id);
    const color = rootColor(entity.anchorRegionId);
    const mesh = new THREE.Mesh(
      makeEntityGeometry(entity.nature),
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
    universe.add(label);
    entityLabelEntries.push({ sprite: label });

    entityNodes.set(entity.id, {
      data: entity,
      mesh,
      glow,
      label,
      position,
    });
  }

  const relationGroup = new THREE.Group();
  relationGroup.name = "relations";
  universe.add(relationGroup);
  let relationVisuals = new Map();
  let pickableRelationLines = [];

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
  for (const region of knowledge.regions) box.expandByPoint(positionOf(region.id));
  for (const entity of knowledge.entities) box.expandByPoint(positionOf(entity.id));
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const radius = Math.max(size.x, size.y, size.z) / 2 + 90;
  const fovRadians = (camera.fov * Math.PI) / 180;
  const fitDistance = (radius / Math.sin(fovRadians / 2)) * 0.95;
  const homePosition = center
    .clone()
    .add(
      new THREE.Vector3(0.42, 0.32, 1)
        .normalize()
        .multiplyScalar(fitDistance),
    );
  controls.target.copy(center);
  camera.position.copy(homePosition);
  camera.lookAt(center);
  controls.minDistance = 90;
  controls.maxDistance = fitDistance * 2.4;

  const raycaster = new THREE.Raycaster();
  raycaster.params.Line.threshold = 6;
  const pointer = new THREE.Vector2();
  let pointerDown = null;
  let focusRegionId = null;
  let selection = null;
  let currentState = getFocusState(aggregation, focusRegionId);
  let cameraAnimation = null;
  let lastScale = "";

  function nodePosition(node) {
    if (node.kind === "entity") return entityNodes.get(node.id)?.position;
    return regionNodes.get(node.id)?.position;
  }

  function nodeLabel(node) {
    if (node.kind === "entity") return entityById.get(node.id)?.name ?? node.id;
    return regionById.get(node.id)?.name ?? node.id;
  }

  function updateLabelScale(sprite) {
    const baseScale = sprite.userData.baseScale;
    if (!baseScale) return;
    const labelDistance = camera.position.distanceTo(sprite.position);
    const factor = Math.min(
      1.5,
      Math.max(0.05, labelDistance / fitDistance),
    );
    sprite.scale.set(baseScale.x * factor, baseScale.y * factor, 1);
  }

  function overlap(a, b) {
    return (
      a.left < b.right &&
      a.right > b.left &&
      a.top < b.bottom &&
      a.bottom > b.top
    );
  }

  function labelBox(sprite) {
    const projected = sprite.position.clone().project(camera);
    const canvasRect = renderer.domElement.getBoundingClientRect();
    const x =
      canvasRect.left + (projected.x * 0.5 + 0.5) * canvasRect.width;
    const y =
      canvasRect.top + (-projected.y * 0.5 + 0.5) * canvasRect.height;
    const distance = camera.position.distanceTo(sprite.position);
    const height =
      (sprite.scale.y /
        (2 * distance * Math.tan(fovRadians / 2))) *
      canvasRect.height;
    const baseScale = sprite.userData.baseScale;
    const width = height * (baseScale.x / baseScale.y);
    return {
      left: x - width / 2,
      right: x + width / 2,
      top: y - height / 2,
      bottom: y + height / 2,
      z: projected.z,
    };
  }

  function selectedLabelSprite() {
    if (!selection) return null;
    if (selection.kind === "entity") {
      return entityNodes.get(selection.id)?.label ?? null;
    }
    if (selection.kind === "region") {
      return regionNodes.get(selection.id)?.label ?? null;
    }
    if (selection.kind === "relation") {
      return relationVisuals.get(`relation:${selection.id}`)?.label ?? null;
    }
    if (selection.kind === "summary") {
      return relationVisuals.get(selection.edge.id)?.label ?? null;
    }
    return null;
  }

  function updateLabels() {
    const canvasRect = renderer.domElement.getBoundingClientRect();
    const uiBoxes = [
      ".demo-header",
      ".inspector",
      ".legend",
      ".reset-button",
    ]
      .map((selector) => document.querySelector(selector))
      .filter((node) => node && node.offsetParent !== null)
      .map((node) => {
        const rect = node.getBoundingClientRect();
        return {
          left: rect.left,
          right: rect.right,
          top: rect.top,
          bottom: rect.bottom,
        };
      });

    const selected = selectedLabelSprite();
    const focusLabel = focusRegionId
      ? (regionNodes.get(focusRegionId)?.label ?? null)
      : null;
    const entries = [];

    for (const entry of regionLabelEntries) {
      const sprite = entry.sprite;
      if (sprite.userData.baseVisible !== true) {
        sprite.visible = false;
        continue;
      }
      if (
        sprite === focusLabel &&
        selection &&
        selection.kind !== "region"
      ) {
        sprite.visible = false;
        continue;
      }
      updateLabelScale(sprite);
      entries.push({
        sprite,
        priority:
          sprite === selected ? 0 : (sprite.userData.basePriority ?? 5),
      });
    }

    for (const entry of entityLabelEntries) {
      const sprite = entry.sprite;
      if (sprite.userData.baseVisible !== true) {
        sprite.visible = false;
        continue;
      }
      updateLabelScale(sprite);
      entries.push({
        sprite,
        priority:
          sprite === selected ? 0 : (sprite.userData.basePriority ?? 1),
      });
    }

    for (const visual of relationVisuals.values()) {
      const sprite = visual.label;
      if (sprite.userData.baseVisible !== true) {
        sprite.visible = false;
        continue;
      }
      updateLabelScale(sprite);
      entries.push({
        sprite,
        priority:
          sprite === selected ? 0 : (sprite.userData.basePriority ?? 3),
      });
    }

    entries.sort((a, b) => a.priority - b.priority);
    const kept = [...uiBoxes];

    for (const entry of entries) {
      const box = labelBox(entry.sprite);
      const outside =
        box.z > 1 ||
        box.z < -1 ||
        box.right < canvasRect.left ||
        box.left > canvasRect.right ||
        box.bottom < canvasRect.top ||
        box.top > canvasRect.bottom;
      if (outside || kept.some((other) => overlap(box, other))) {
        entry.sprite.visible = false;
        continue;
      }
      entry.sprite.visible = true;
      kept.push(box);
    }
  }

  function updateScaleLabel() {
    const selectedEntityLike =
      selection &&
      (selection.kind === "entity" ||
        selection.kind === "relation" ||
        selection.kind === "summary");
    const scale = selectedEntityLike
      ? "实体"
      : focusRegionId
        ? "区域"
        : "宇宙";
    if (scale !== lastScale) {
      lastScale = scale;
      onScaleChange(scale);
    }
  }

  function clearRelationVisuals() {
    for (const visual of relationVisuals.values()) {
      relationGroup.remove(visual.line, visual.cone, visual.label);
      visual.line.geometry.dispose();
      visual.line.material.dispose();
      visual.cone.geometry.dispose();
      visual.cone.material.dispose();
      visual.label.material.map?.dispose();
      visual.label.material.dispose();
    }
    relationVisuals = new Map();
    pickableRelationLines = [];
  }

  function rebuildRelations() {
    clearRelationVisuals();

    for (const edge of currentState.edges) {
      const fromPosition = nodePosition(edge.from);
      const toPosition = nodePosition(edge.to);
      if (!fromPosition || !toPosition) continue;

      const color = FAMILY_COLORS[edge.family] ?? 0x9fb3d9;
      const isSummary = edge.kind === "summary";
      const geometry = new THREE.BufferGeometry().setFromPoints([
        fromPosition,
        toPosition,
      ]);
      const material = isSummary
        ? new THREE.LineDashedMaterial({
            color,
            transparent: true,
            opacity: 0.55,
            dashSize: 6,
            gapSize: 5,
            depthWrite: false,
          })
        : new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity: 0.8,
            depthWrite: false,
          });
      const line = new THREE.Line(geometry, material);
      if (isSummary) line.computeLineDistances();
      line.userData = { edgeId: edge.id };
      relationGroup.add(line);
      pickableRelationLines.push(line);

      const direction = toPosition.clone().sub(fromPosition);
      const length = direction.length();
      const headLength = Math.min(12, length * 0.16);
      const cone = new THREE.Mesh(
        new THREE.ConeGeometry(headLength * 0.52, headLength, 14),
        new THREE.MeshBasicMaterial({
          color,
          transparent: true,
          opacity: isSummary ? 0.7 : 0.9,
        }),
      );
      cone.position
        .copy(toPosition)
        .sub(direction.clone().normalize().multiplyScalar(headLength / 2));
      cone.quaternion.setFromUnitVectors(
        new THREE.Vector3(0, 1, 0),
        direction.clone().normalize(),
      );
      relationGroup.add(cone);

      const midpoint = fromPosition.clone().lerp(toPosition, 0.55);
      const countSuffix =
        edge.relations.length > 1 ? ` ×${edge.relations.length}` : "";
      const label = makeLabel(`${edge.predicate}${countSuffix}`, {
        fontSize: 19,
        color: isSummary ? "#b9c8e8" : "#d8e8ff",
        worldHeight: 15,
        background: "rgba(5,7,15,0.76)",
        padding: 7,
      });
      label.position.copy(midpoint).add(new THREE.Vector3(0, 11, 0));
      label.userData.baseVisible = true;
      label.userData.basePriority = 3;
      relationGroup.add(label);

      relationVisuals.set(edge.id, {
        edge,
        line,
        cone,
        label,
        midpoint,
        fromPosition,
        toPosition,
      });
    }
  }

  const roleOpacity = (role) => {
    if (role === "focus") return { marker: 0.92, label: 1 };
    if (role === "child") return { marker: 0.62, label: 0.95 };
    if (role === "universe") return { marker: 0.6, label: 0.95 };
    return { marker: 0.22, label: 0.42 };
  };

  function applyFocusState() {
    currentState = getFocusState(aggregation, focusRegionId);
    const visibleRegionIds = currentState.visibleRegionIds;
    const visibleEntityIds = currentState.visibleEntityIds;

    for (const [id, node] of regionNodes) {
      const visible = visibleRegionIds.has(id);
      node.marker.visible = visible;
      node.label.visible = visible;
      node.label.userData.baseVisible = visible;
      if (!visible) {
        node.label.userData.basePriority = 5;
        continue;
      }

      let role = "context";
      if (!focusRegionId) role = "universe";
      else if (id === focusRegionId) role = "focus";
      else if (node.data.parentId === focusRegionId) role = "child";

      node.role = role;
      const opacity = roleOpacity(role);
      node.marker.material.opacity = opacity.marker;
      node.label.material.opacity = opacity.label;
      node.label.userData.basePriority =
        role === "universe" || role === "focus"
          ? 0
          : role === "child"
            ? 2
            : 5;
      const scale = role === "focus" ? 1.12 : role === "context" ? 0.9 : 1;
      node.marker.scale.set(
        node.markerSize * scale,
        node.markerSize * scale,
        1,
      );
    }

    for (const [id, node] of entityNodes) {
      const visible = visibleEntityIds.has(id);
      node.mesh.visible = visible;
      node.glow.visible = visible;
      node.label.visible = visible;
      node.label.userData.baseVisible = visible;
      node.label.userData.basePriority = 1;
      if (!visible) continue;
      node.mesh.scale.setScalar(1);
      node.glow.material.opacity = 0.5;
      node.label.material.opacity = 1;
    }

    for (const link of regionLinks.values()) {
      const visible =
        visibleRegionIds.has(link.parentId) &&
        visibleRegionIds.has(link.childId);
      link.line.visible = visible;
      if (!visible) continue;
      link.line.material.opacity =
        link.childId === focusRegionId ||
        link.parentId === focusRegionId
          ? 0.4
          : 0.16;
    }

    rebuildRelations();
    updateLabels();
    updateScaleLabel();
    onFocusChange(currentState.breadcrumb);

    if (
      selection &&
      (selection.kind === "relation" || selection.kind === "summary")
    ) {
      const visual =
        relationVisuals.get(
          selection.kind === "summary"
            ? selection.edge.id
            : `relation:${selection.id}`,
        ) ?? null;
      if (!visual) {
        selection = null;
        selectionRing.visible = false;
        onSelect(null);
      } else {
        applySelectionVisuals();
      }
    }
  }

  function resetSelectionVisuals() {
    for (const node of entityNodes.values()) {
      node.mesh.scale.setScalar(1);
      node.glow.material.opacity = 0.5;
      node.label.material.opacity = node.label.visible ? 1 : 0;
    }
    for (const node of regionNodes.values()) {
      const opacity = roleOpacity(node.role);
      node.marker.material.opacity = opacity.marker;
      node.label.material.opacity = opacity.label;
      const scale =
        node.role === "focus" ? 1.12 : node.role === "context" ? 0.9 : 1;
      node.marker.scale.set(
        node.markerSize * scale,
        node.markerSize * scale,
        1,
      );
    }
    for (const visual of relationVisuals.values()) {
      visual.line.material.opacity =
        visual.edge.kind === "summary" ? 0.55 : 0.8;
      visual.cone.scale.setScalar(1);
      visual.label.material.opacity = 1;
    }
    selectionRing.visible = false;
  }

  function applySelectionVisuals() {
    if (!selection) return;

    if (selection.kind === "entity") {
      const node = entityNodes.get(selection.id);
      if (!node || !node.mesh.visible) return;
      node.mesh.scale.setScalar(1.38);
      node.glow.material.opacity = 0.82;
      node.label.material.opacity = 1;
      selectionRing.position.copy(node.position);
      selectionRing.scale.set(34, 34, 1);
    } else if (selection.kind === "region") {
      const node = regionNodes.get(selection.id);
      if (!node || !node.marker.visible) return;
      node.marker.scale.set(
        node.markerSize * 1.15,
        node.markerSize * 1.15,
        1,
      );
      node.marker.material.opacity = 0.95;
      node.label.material.opacity = 1;
      selectionRing.position.copy(node.position);
      selectionRing.scale.set(node.markerSize * 0.9, node.markerSize * 0.9, 1);
    } else if (selection.kind === "relation" || selection.kind === "summary") {
      const visual =
        relationVisuals.get(
          selection.kind === "summary"
            ? selection.edge.id
            : `relation:${selection.id}`,
        ) ?? null;
      if (!visual) return;
      visual.line.material.opacity = 1;
      visual.cone.scale.setScalar(1.25);
      visual.label.material.opacity = 1;
      selectionRing.position.copy(visual.midpoint);
      selectionRing.scale.set(28, 28, 1);
    }

    selectionRing.visible = true;
  }

  function focusOn(target, distance, duration = 520) {
    const direction = camera.position
      .clone()
      .sub(controls.target)
      .normalize();
    if (direction.lengthSq() < 0.001) {
      direction.set(0.42, 0.32, 1).normalize();
    }
    cameraAnimation = {
      start: performance.now(),
      duration,
      fromTarget: controls.target.clone(),
      toTarget: target.clone(),
      fromCamera: camera.position.clone(),
      toCamera: target.clone().add(direction.multiplyScalar(distance)),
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

  function focusOnEntity(id) {
    const node = entityNodes.get(id);
    if (!node) return;
    const neighborDistances = currentState.edges
      .flatMap((edge) => {
        if (edge.kind !== "relation") return [];
        if (edge.from.kind !== "entity" || edge.to.kind !== "entity") return [];
        if (edge.from.id === id) {
          return [
            nodePosition(edge.to)?.distanceTo(node.position) ?? 0,
          ];
        }
        if (edge.to.id === id) {
          return [
            nodePosition(edge.from)?.distanceTo(node.position) ?? 0,
          ];
        }
        return [];
      })
      .filter((value) => value > 0);
    const distance = Math.max(
      320,
      Math.max(0, ...neighborDistances) * 1.3,
    );
    focusOn(node.position, distance);
  }

  function focusOnRegion(id) {
    const node = regionNodes.get(id);
    if (!node) return;
    const childPositions = [];
    for (const child of aggregation.childrenByRegion.get(id) ?? []) {
      const childNode = regionNodes.get(child.id);
      if (childNode?.marker.visible) childPositions.push(childNode.position);
    }
    for (const entity of aggregation.entitiesByRegion.get(id) ?? []) {
      const entityNode = entityNodes.get(entity.id);
      if (entityNode?.mesh.visible) childPositions.push(entityNode.position);
    }
    const maxDistance = Math.max(
      0,
      ...childPositions.map((position) => position.distanceTo(node.position)),
    );
    const distance = Math.max(
      node.depth === 0 ? 700 : 520,
      maxDistance * 1.8,
    );
    focusOn(node.position, distance);
  }

  function focusOnEdge(visual) {
    const distance = Math.max(
      360,
      visual.fromPosition.distanceTo(visual.toPosition) * 1.35,
    );
    focusOn(visual.midpoint, distance);
  }

  function select(next, { animateCamera = true } = {}) {
    selection = next;
    resetSelectionVisuals();

    if (!selection) {
      updateLabels();
      onSelect(null);
      updateScaleLabel();
      return;
    }

    applySelectionVisuals();
    updateLabels();
    onSelect(selection);
    updateScaleLabel();

    if (!animateCamera) return;
    if (selection.kind === "entity") {
      focusOnEntity(selection.id);
    } else if (selection.kind === "region") {
      focusOnRegion(selection.id);
    } else if (selection.kind === "relation" || selection.kind === "summary") {
      const visual =
        relationVisuals.get(
          selection.kind === "summary"
            ? selection.edge.id
            : `relation:${selection.id}`,
        ) ?? null;
      if (visual) focusOnEdge(visual);
    }
  }

  function focusRegion(id, { animateCamera = true } = {}) {
    const nextFocus = id && regionById.has(id) ? id : null;
    focusRegionId = nextFocus;
    selection = null;
    applyFocusState();

    if (!focusRegionId) {
      onSelect(null);
      if (animateCamera) resetView();
      updateScaleLabel();
      return;
    }

    select(
      { kind: "region", id: focusRegionId },
      { animateCamera },
    );
  }

  function focusUp() {
    if (!focusRegionId) return;
    const parentId = regionById.get(focusRegionId)?.parentId ?? null;
    focusRegion(parentId);
  }

  function resetUniverse() {
    focusRegionId = null;
    selection = null;
    applyFocusState();
    onSelect(null);
    resetView();
    updateScaleLabel();
  }

  function updatePointer(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
  }

  function pick(event) {
    updatePointer(event);
    raycaster.setFromCamera(pointer, camera);

    const entityTargets = [...entityNodes.values()]
      .filter((node) => node.mesh.visible)
      .map((node) => node.mesh);
    const entityHits = raycaster.intersectObjects(entityTargets, false);
    if (entityHits.length > 0) {
      return { kind: "entity", id: entityHits[0].object.userData.id };
    }

    const regionTargets = [...regionNodes.values()]
      .filter((node) => node.marker.visible)
      .map((node) => node.hitTarget);
    const regionHits = raycaster.intersectObjects(regionTargets, false);
    if (regionHits.length > 0) {
      return { kind: "region", id: regionHits[0].object.userData.id };
    }

    const relationHits = raycaster.intersectObjects(
      pickableRelationLines.filter((line) => line.visible),
      false,
    );
    if (relationHits.length > 0) {
      const visual = relationVisuals.get(
        relationHits[0].object.userData.edgeId,
      );
      if (visual) {
        return {
          kind: visual.edge.kind,
          id:
            visual.edge.kind === "relation"
              ? visual.edge.relations[0].id
              : null,
          edge: visual.edge,
        };
      }
    }

    return null;
  }

  function setCursor(event) {
    const hit = pick(event);
    renderer.domElement.style.cursor = hit ? "pointer" : "grab";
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
    if (!hit) {
      select(null);
      return;
    }
    if (hit.kind === "region") {
      focusRegion(hit.id);
    } else if (hit.kind === "summary") {
      select({ kind: "summary", edge: hit.edge });
    } else {
      select({ kind: hit.kind, id: hit.id });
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

  function selectionSummary() {
    if (!selection) return null;
    if (selection.kind === "summary") {
      return {
        kind: "summary",
        edgeId: selection.edge.id,
        predicate: selection.edge.predicate,
        relationIds: selection.edge.relations.map((relation) => relation.id),
      };
    }
    return { kind: selection.kind, id: selection.id ?? null };
  }

  const debug = {
    counts: {
      regions: knowledge.regions.length,
      entities: knowledge.entities.length,
      relations: knowledge.relations.length,
      cards: knowledge.cards?.length ?? 0,
    },
    getState() {
      const visibleLabels = [
        ...regionLabelEntries,
        ...entityLabelEntries,
        ...[...relationVisuals.values()].map((visual) => ({
          sprite: visual.label,
        })),
      ].filter((entry) => entry.sprite.visible).length;
      return {
        counts: debug.counts,
        focusRegionId,
        focusRegionName: focusRegionId
          ? regionById.get(focusRegionId)?.name
          : null,
        breadcrumb: currentState.breadcrumb,
        visibleRegions: currentState.visibleRegions.map((region) => ({
          id: region.id,
          name: region.name,
        })),
        visibleEntities: currentState.visibleEntities.map((entity) => ({
          id: entity.id,
          name: entity.name,
        })),
        edges: currentState.edges.map((edge) => ({
          id: edge.id,
          kind: edge.kind,
          predicate: edge.predicate,
          from: edge.from,
          to: edge.to,
          relationIds: edge.relations.map((relation) => relation.id),
        })),
        selection: selectionSummary(),
        scale: lastScale,
        cameraDistance: Number(
          camera.position.distanceTo(controls.target).toFixed(1),
        ),
        fitDistance: Number(fitDistance.toFixed(1)),
        ratio: Number(
          (camera.position.distanceTo(controls.target) / fitDistance).toFixed(
            3,
          ),
        ),
        totalLabels:
          regionLabelEntries.length +
          entityLabelEntries.length +
          relationVisuals.size,
        visibleLabels,
        relationVisualCount: relationVisuals.size,
      };
    },
    focusRegion(id) {
      focusRegion(id);
    },
    focusUp,
    resetUniverse,
    resetView,
    clearSelection() {
      select(null);
    },
    selectEntity(id) {
      const entity = entityById.get(id);
      if (!entity) return;
      if (!currentState.visibleEntityIds.has(id)) {
        focusRegion(entity.anchorRegionId, { animateCamera: false });
      }
      if (currentState.visibleEntityIds.has(id)) {
        select({ kind: "entity", id });
      }
    },
    selectRelation(id) {
      const relation = aggregation.relationById.get(id);
      if (!relation) return;
      if (!currentState.visibleEntityIds.has(relation.from)) {
        const fromEntity = entityById.get(relation.from);
        if (fromEntity) {
          focusRegion(fromEntity.anchorRegionId, { animateCamera: false });
        }
      }
      let edge = currentState.edges.find((candidate) =>
        candidate.relations.some((candidateRelation) => candidateRelation.id === id),
      );
      if (!edge) {
        edge = currentState.edges.find(
          (candidate) => candidate.kind === "summary",
        );
      }
      if (!edge) return;
      if (edge.kind === "summary") {
        select({ kind: "summary", edge });
      } else {
        select({ kind: "relation", id: edge.relations[0].id });
      }
    },
    project(id) {
      const position =
        entityNodes.get(id)?.position ??
        regionNodes.get(id)?.position ??
        relationVisuals.get(`relation:${id}`)?.midpoint ??
        [...relationVisuals.values()].find((visual) =>
          visual.edge.relations.some((relation) => relation.id === id),
        )?.midpoint;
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
  };

  applyFocusState();

  renderer.setAnimationLoop((now) => {
    if (cameraAnimation) {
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
      if (progress >= 1) cameraAnimation = null;
    }
    controls.update();
    updateLabels();
    renderer.render(scene, camera);
  });

  return { debug };
}
