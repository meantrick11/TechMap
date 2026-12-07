import * as THREE from "three";
import { OrbitControls } from "../vendor/three/OrbitControls.js";
import {
  buildUniverseIndex,
  depthForRatio,
  edgeLabel,
} from "./universe.js";

const COLORS = {
  ai: 0x6c8cff,
  "data-retrieval": 0x4cc9f0,
  "ai-engineering": 0xf4a261,
};
const FAMILY_COLORS = {
  Classification: 0x90be6d,
  Association: 0x4cc9f0,
  Composition: 0xffd166,
  Foundation: 0xb5179e,
  Dependency: 0xf4a261,
};
const DEPTH_LABELS = ["宇宙", "大域", "领域", "技术", "细节"];
const DEPTH_DISTANCE = [1, 0.78, 0.58, 0.4, 0.28];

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
  gradient.addColorStop(0.25, "rgba(255,255,255,0.85)");
  gradient.addColorStop(0.6, "rgba(255,255,255,0.2)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeFieldTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    size * 0.05,
    size / 2,
    size / 2,
    size / 2,
  );
  gradient.addColorStop(0, "rgba(255,255,255,0.55)");
  gradient.addColorStop(0.35, "rgba(255,255,255,0.18)");
  gradient.addColorStop(0.75, "rgba(255,255,255,0.04)");
  gradient.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function makeRingTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.lineWidth = 2.5;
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

function makeLabel(text, { fontSize = 22, worldHeight = 20, color = "#eef4ff" } = {}) {
  const dpr = 2;
  const font = `${fontSize}px "Microsoft YaHei", "PingFang SC", sans-serif`;
  const measure = document.createElement("canvas").getContext("2d");
  measure.font = font;
  const textWidth = Math.ceil(measure.measureText(text).width);
  const padding = 10;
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
  ctx.fillStyle = "rgba(5,7,15,0.78)";
  roundRect(ctx, 0, 0, width, height, 8);
  ctx.fill();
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
  sprite.userData.baseScale = { x: baseWidth, y: worldHeight };
  return sprite;
}

function circleTexture() {
  const size = 64;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(size / 2, size / 2, size * 0.32, 0, Math.PI * 2);
  ctx.fill();
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

export function createUniverse(container, index, callbacks = {}) {
  const { onSelect = () => {}, onDepthChange = () => {} } = callbacks;
  const width = container.clientWidth || window.innerWidth;
  const height = container.clientHeight || window.innerHeight;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x05070f);
  scene.fog = new THREE.FogExp2(0x05070f, 0.00045);

  const camera = new THREE.PerspectiveCamera(55, width / height, 1, 12000);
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
  controls.zoomSpeed = 0.85;
  controls.panSpeed = 0.7;
  controls.screenSpacePanning = true;
  controls.minPolarAngle = Math.PI * 0.04;
  controls.maxPolarAngle = Math.PI * 0.96;

  const glowTexture = makeGlowTexture();
  const fieldTexture = makeFieldTexture();
  const dotTexture = circleTexture();
  const ringTexture = makeRingTexture();
  const universe = new THREE.Group();
  scene.add(universe);

  const stars = new THREE.Points(
    (() => {
      const geometry = new THREE.BufferGeometry();
      const count = 1500;
      const positions = new Float32Array(count * 3);
      for (let i = 0; i < count; i += 1) {
        const radius = 1000 + Math.random() * 3000;
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
        positions[i * 3 + 1] = radius * Math.cos(phi);
        positions[i * 3 + 2] = radius * Math.sin(phi) * Math.sin(theta);
      }
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      return geometry;
    })(),
    new THREE.PointsMaterial({
      color: 0x8ea8ff,
      size: 1.25,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    }),
  );
  scene.add(stars);

  function rootIdOf(nodeId) {
    let current = index.nodeById.get(nodeId);
    while (current?.parentId) current = index.nodeById.get(current.parentId);
    return current?.id ?? "ai";
  }

  function colorOf(nodeId) {
    return COLORS[rootIdOf(nodeId)] ?? 0x8fa7ff;
  }

  const nodeVisuals = new Map();
  const nodeLabels = [];
  for (const node of index.nodes) {
    const isAgg = index.isAggregate(node.id);
    const position = index.positionOf(node.id);
    const color = colorOf(node.id);
    const depth = index.depthOf(node.id);
    const meta = index.aggregateMeta.get(node.id);
    let field = null;
    let ring = null;
    let fieldCore = null;
    let star = null;
    let hit = null;
    let dust = null;

    if (isAgg) {
      field = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: fieldTexture,
          color,
          transparent: true,
          opacity: 0.12,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      field.position.copy(new THREE.Vector3(meta.center.x, meta.center.y, meta.center.z));
      const size = Math.max(140, meta.radius * 2.1);
      field.scale.set(size, size, 1);
      field.userData = { kind: "node", id: node.id };
      universe.add(field);

      ring = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: ringTexture,
          color,
          transparent: true,
          opacity: 0.28,
          depthWrite: false,
        }),
      );
      ring.position.copy(field.position);
      ring.scale.set(size, size, 1);
      universe.add(ring);

      if (node.kind === "aggregate") {
        fieldCore = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color,
            transparent: true,
            opacity: 0.85,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        fieldCore.position.copy(
          new THREE.Vector3(meta.center.x, meta.center.y, meta.center.z),
        );
        const coreSize = Math.min(100, Math.max(30, meta.radius * 0.28));
        fieldCore.scale.set(coreSize, coreSize, 1);
        universe.add(fieldCore);
      }
    }

    if (node.kind === "aggregate") {
      hit = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dotTexture,
          transparent: true,
          opacity: 0,
          depthWrite: false,
        }),
      );
      hit.position.copy(new THREE.Vector3(position.x, position.y, position.z));
      hit.scale.set(26, 26, 1);
      hit.userData = { kind: "node", id: node.id };
      universe.add(hit);
    }

    if (node.kind === "entity") {
      dust = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color,
          transparent: true,
          opacity: 0.4,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      dust.position.copy(new THREE.Vector3(position.x, position.y, position.z));
      dust.scale.set(9, 9, 1);
      universe.add(dust);

      star = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: glowTexture,
          color,
          transparent: true,
          opacity: 0.95,
          depthWrite: false,
          blending: THREE.AdditiveBlending,
        }),
      );
      star.position.copy(new THREE.Vector3(position.x, position.y, position.z));
      const starSize = isAgg ? 34 : 24;
      star.scale.set(starSize, starSize, 1);
      star.userData = { kind: "node", id: node.id };
      const core = new THREE.Sprite(
        new THREE.SpriteMaterial({
          map: dotTexture,
          color: 0xffffff,
          transparent: true,
          opacity: 0.85,
          depthWrite: false,
        }),
      );
      core.position.copy(star.position);
      core.scale.set(4, 4, 1);
      star.userData.core = core;
      universe.add(core);
      universe.add(star);
    }

    let labelPosition;
    let fontSize;
    let worldHeight;
    if (isAgg) {
      const offset = Math.min(meta.radius * 0.35, 150) + 24;
      labelPosition = new THREE.Vector3(meta.center.x, meta.center.y + offset, meta.center.z);
      fontSize = depth === 0 ? 34 : depth === 1 ? 28 : 24;
      worldHeight = depth === 0 ? 36 : depth === 1 ? 30 : 26;
    } else {
      labelPosition = new THREE.Vector3(position.x, position.y + 22, position.z);
      fontSize = depth <= 2 ? 22 : 20;
      worldHeight = depth <= 2 ? 22 : 26;
    }
    const label = makeLabel(node.name, {
      fontSize,
      worldHeight,
      color: isAgg ? "#ffffff" : "#eef4ff",
    });
    label.position.copy(labelPosition);
    label.userData.baseVisible = false;
    label.userData.basePriority = isAgg ? 2 : 3;
    universe.add(label);
    nodeLabels.push({ sprite: label, nodeId: node.id });

    nodeVisuals.set(node.id, {
      node,
      isAgg,
      depth,
      field,
      ring,
      fieldCore,
      star,
      hit,
      dust,
      center: isAgg ? meta.center : null,
      label,
      core: star?.userData.core ?? null,
    });
  }

  const relationGroup = new THREE.Group();
  universe.add(relationGroup);
  let relationVisuals = new Map();
  let pickableRelations = [];

  const selectionRing = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: ringTexture,
      transparent: true,
      opacity: 0.8,
      depthTest: false,
      depthWrite: false,
    }),
  );
  selectionRing.visible = false;
  selectionRing.renderOrder = 40;
  universe.add(selectionRing);

  const points = index.nodes.map((node) => index.positionOf(node.id));
  const box = new THREE.Box3();
  for (const point of points) box.expandByPoint(new THREE.Vector3(point.x, point.y, point.z));
  const center = box.getCenter(new THREE.Vector3());
  const size = box.getSize(new THREE.Vector3());
  const radius = Math.max(size.x, size.y, size.z) / 2 + 120;
  const fovRadians = (camera.fov * Math.PI) / 180;
  const fitDistance = (radius / Math.sin(fovRadians / 2)) * 1.05;
  const homePosition = center
    .clone()
    .add(new THREE.Vector3(0.35, 0.3, 1).normalize().multiplyScalar(fitDistance));
  controls.target.copy(center);
  camera.position.copy(homePosition);
  camera.lookAt(center);
  controls.minDistance = fitDistance * 0.12;
  controls.maxDistance = fitDistance * 2.4;

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let pointerDown = null;
  let cameraAnimation = null;
  let currentDepth = 0;
  let focusId = null;
  let activeLens = null;
  let state = index.getFocusState(null);
  let selection = null;
  let highlight = null;
  let showAllRelations = false;
  let relationFilter = "all";

  function selectionLabel() {
    if (!selection) return null;
    if (selection.kind === "node") return nodeVisuals.get(selection.id)?.label ?? null;
    if (selection.kind === "lens") return null;
    if (selection.kind === "edge") {
      return relationVisuals.get(selection.id)?.label ?? null;
    }
    return null;
  }

  function ancestorSet(id) {
    const set = new Set();
    let current = index.nodeById.get(id);
    while (current) {
      set.add(current.id);
      current = current.parentId ? index.nodeById.get(current.parentId) : null;
    }
    return set;
  }

  function highlightContext(ids) {
    const context = new Set();
    for (const id of ids) {
      for (const ancestor of ancestorSet(id)) context.add(ancestor);
    }
    return context;
  }

  function applyHighlight() {
    if (!highlight) return;
    const context = highlightContext(highlight.entityIds);
    highlight.contextIds = context;
  }

  function updateScales() {
    const canvasRect = renderer.domElement.getBoundingClientRect();
    const uiBoxes = [".topbar", ".inspector", ".bottombar", ".legend"]
      .map((selector) => document.querySelector(selector))
      .filter((node) => node && node.offsetParent !== null)
      .map((node) => {
        const rect = node.getBoundingClientRect();
        return { left: rect.left, right: rect.right, top: rect.top, bottom: rect.bottom };
      });

    const selectedLabel = selectionLabel();
    const selected = selectedLabel;
    const entries = [];

    for (const visual of nodeVisuals.values()) {
      const label = visual.label;
      if (label.userData.baseVisible !== true) {
        label.visible = false;
        continue;
      }
      let priority = label.userData.basePriority ?? 3;
      if (highlight?.entityIds?.has(visual.node.id)) priority = 1;
      if (highlight?.contextIds?.has(visual.node.id) && !highlight?.entityIds?.has(visual.node.id)) {
        priority = 5;
      }
      if (
        state.mode === "overview" &&
        state.focusId &&
        visual.node.id === index.rootIdOf(state.focusId)
      ) {
        priority = 0;
      }
      if (selected && label === selected) priority = 0;
      const distance = camera.position.distanceTo(label.position);
      const factor = Math.min(1.6, Math.max(0.14, distance / fitDistance));
      const base = label.userData.baseScale;
      label.scale.set(base.x * factor, base.y * factor, 1);
      entries.push({ sprite: label, priority, base });
    }

    for (const visual of relationVisuals.values()) {
      const label = visual.label;
      if (label.userData.baseVisible !== true) {
        label.visible = false;
        continue;
      }
      const distance = camera.position.distanceTo(label.position);
      const factor = Math.min(1.6, Math.max(0.06, distance / fitDistance));
      const base = label.userData.baseScale;
      label.scale.set(base.x * factor, base.y * factor, 1);
      entries.push({ sprite: label, priority: selected && label === selected ? 0 : 4, base });
    }

    entries.sort((a, b) => a.priority - b.priority);
    const kept = [...uiBoxes];
    for (const entry of entries) {
      const sprite = entry.sprite;
      const projected = sprite.position.clone().project(camera);
      const x = canvasRect.left + (projected.x * 0.5 + 0.5) * canvasRect.width;
      const y = canvasRect.top + (-projected.y * 0.5 + 0.5) * canvasRect.height;
      const distance = camera.position.distanceTo(sprite.position);
      const h = (sprite.scale.y / (2 * distance * Math.tan(fovRadians / 2))) * canvasRect.height;
      const w = h * (sprite.userData.baseScale.x / sprite.userData.baseScale.y);
      const box = { left: x - w / 2, right: x + w / 2, top: y - h / 2, bottom: y + h / 2 };
      const outside =
        projected.z > 1 ||
        projected.z < -1 ||
        box.right < canvasRect.left ||
        box.left > canvasRect.right ||
        box.bottom < canvasRect.top ||
        box.top > canvasRect.bottom;
      const overlaps = kept.some(
        (other) =>
          box.left < other.right &&
          box.right > other.left &&
          box.top < other.bottom &&
          box.bottom > other.top,
      );
      if (outside || overlaps) {
        sprite.visible = false;
        continue;
      }
      sprite.visible = true;
      kept.push(box);
    }
  }

  function clearRelationVisuals() {
    for (const visual of relationVisuals.values()) {
      relationGroup.remove(visual.line, visual.label, ...visual.pulses.map((pulse) => pulse.sprite));
      visual.line.geometry.dispose();
      visual.line.material.dispose();
      visual.label.material.map?.dispose();
      visual.label.material.dispose();
      for (const pulse of visual.pulses) pulse.sprite.material.dispose();
    }
    relationVisuals = new Map();
    pickableRelations = [];
  }

  const FLOW_SPEED = {
    Classification: 0.055,
    Association: 0.09,
    Foundation: 0.045,
    Dependency: 0.14,
    Composition: 0.07,
  };

  function rebuildRelations() {
    clearRelationVisuals();
    if (!state.edges.length) {
      updateScales();
      return;
    }

    for (const edge of state.edges) {
      if (relationFilter !== "all" && edge.family !== relationFilter) continue;
      const highlighted =
        highlight &&
        edge.relations.some((relation) => highlight.relationIds.has(relation.id));
      const ambient = !highlighted && (state.mode !== "overview" || showAllRelations);
      if (!highlighted && !ambient) continue;

      const from = index.positionOf(edge.from);
      const to = index.positionOf(edge.to);
      if (!from || !to) continue;
      const fromVector = new THREE.Vector3(from.x, from.y, from.z);
      const toVector = new THREE.Vector3(to.x, to.y, to.z);
      const color = FAMILY_COLORS[edge.family] ?? 0x9fb3d9;
      const edgeInFocus =
        state.focusRoots.has(rootIdOf(edge.from)) ||
        state.focusRoots.has(rootIdOf(edge.to));
      const ambientLineOpacity = edgeInFocus
        ? currentDepth <= 2
          ? 0.1
          : 0.13
        : 0.02;
      const material = edge.projected
        ? new THREE.LineDashedMaterial({
            color,
            transparent: true,
            opacity: highlighted ? 0.35 : ambientLineOpacity,
            dashSize: 6,
            gapSize: 5,
            depthWrite: false,
          })
        : new THREE.LineBasicMaterial({
            color,
            transparent: true,
            opacity: highlighted ? 0.4 : ambientLineOpacity,
            depthWrite: false,
          });
      const geometry = new THREE.BufferGeometry().setFromPoints([fromVector, toVector]);
      const line = new THREE.Line(geometry, material);
      if (edge.projected) line.computeLineDistances();
      line.userData = { kind: "edge", id: edge.id };
      relationGroup.add(line);
      pickableRelations.push(line);

      const midpoint = fromVector.clone().lerp(toVector, 0.55);
      const pulses = [];
      for (let index = 0; index < 2; index += 1) {
        const pulse = new THREE.Sprite(
          new THREE.SpriteMaterial({
            map: glowTexture,
            color,
            transparent: true,
            opacity: 0,
            depthWrite: false,
            blending: THREE.AdditiveBlending,
          }),
        );
        const size = highlighted ? 10 : 6;
        pulse.scale.set(size, size, 1);
        relationGroup.add(pulse);
        pulses.push({ sprite: pulse, offset: index / 2 });
      }

      const label = makeLabel(edgeLabel(edge), {
        fontSize: 17,
        worldHeight: 14,
        color: "#e8f2ff",
      });
      label.position.copy(midpoint).add(new THREE.Vector3(0, 12, 0));
      label.userData.baseVisible = Boolean(highlighted);
      label.userData.basePriority = 4;
      relationGroup.add(label);

      relationVisuals.set(edge.id, {
        edge,
        line,
        label,
        pulses,
        midpoint,
        from: fromVector,
        to: toVector,
        highlighted: Boolean(highlighted),
        inFocus: edgeInFocus,
        speed: FLOW_SPEED[edge.family] ?? 0.08,
      });
    }
    updateScales();
  }

  function updateFlows(now) {
    const time = now / 1000;
    for (const visual of relationVisuals.values()) {
      const baseOpacity = visual.highlighted
        ? 1
        : visual.inFocus
          ? 0.58
          : 0.12;
      for (const pulse of visual.pulses) {
        const progress = (time * visual.speed + pulse.offset) % 1;
        pulse.sprite.position.lerpVectors(visual.from, visual.to, progress);
        const fade = 0.25 + 0.75 * Math.sin(Math.PI * progress);
        pulse.sprite.material.opacity = baseOpacity * fade;
      }
    }
  }

  function applyState(nextState, { notify = true } = {}) {
    state = nextState;
    currentDepth = state.displayDepth;
    applyHighlight();

    for (const visual of nodeVisuals.values()) {
      const visible = state.visibleNodeIds.has(visual.node.id);
      const expanded =
        state.focusPath.has(visual.node.id) &&
        visual.depth < state.displayDepth;
      const collapsed = visual.isAgg && visible && !expanded;
      const inHighlight =
        !highlight ||
        highlight.entityIds.has(visual.node.id) ||
        highlight.contextIds?.has(visual.node.id);
      const inFocusRoot = state.focusRoots.has(
        rootIdOf(visual.node.id),
      );
      const isContext = state.contextIds?.has(visual.node.id) ?? false;

      if (visual.field) {
        visual.field.visible = visible && visual.isAgg;
        if (visible) {
          visual.field.material.opacity = highlight
            ? inHighlight
              ? 0.22
              : 0.01
            : !inFocusRoot
              ? 0.025
              : collapsed
                ? 0.34
                : 0.24;
        }
      }

      if (visual.isAgg && visual.ring) {
        const meta = index.aggregateMeta.get(visual.node.id);
        const childPositions = (index.childrenByNode.get(visual.node.id) ?? [])
          .map((child) => index.positionOf(child.id))
          .filter(Boolean);
        const directRadius = Math.max(
          0,
          ...childPositions.map((point) =>
            Math.hypot(
              point.x - meta.center.x,
              point.y - meta.center.y,
              point.z - meta.center.z,
            ),
          ),
        );
        const fieldScale = expanded
          ? Math.max(160, directRadius * 2.2)
          : Math.max(140, Math.min(220, meta.radius * 0.55));
        visual.field.visible = visible;
        visual.ring.visible = visible;
        visual.field.scale.set(fieldScale, fieldScale, 1);
        visual.ring.scale.set(fieldScale, fieldScale, 1);
        visual.ring.material.opacity = highlight
          ? inHighlight
            ? 0.4
            : 0.02
          : !inFocusRoot
            ? 0.04
            : expanded
              ? 0.34
              : 0.5;
        const center = visual.center;
        visual.label.position.set(
          center.x,
          center.y + fieldScale / 2 + 14,
          center.z,
        );
      }

      if (visual.fieldCore) {
        const coreVisible =
          visible && (collapsed || state.focusPath.has(visual.node.id));
        visual.fieldCore.visible = coreVisible;
        if (coreVisible) {
          const meta = index.aggregateMeta.get(visual.node.id);
          const coreSize = expanded
            ? Math.min(70, Math.max(24, meta.radius * 0.18))
            : Math.min(100, Math.max(30, meta.radius * 0.28));
          visual.fieldCore.scale.set(coreSize, coreSize, 1);
          visual.fieldCore.material.opacity =
            highlight && !inHighlight
              ? 0.05
              : expanded
                ? 0.32
                : inFocusRoot
                  ? 0.9
                  : 0.12;
        }
      }

      if (visual.dust) {
        visual.dust.visible = true;
        const dustSize = state.mode === "overview" ? 11 : 8;
        visual.dust.scale.set(dustSize, dustSize, 1);
        visual.dust.material.opacity = highlight
          ? highlight.entityIds.has(visual.node.id)
            ? 0.75
            : highlight.contextIds?.has(visual.node.id)
              ? 0.18
              : 0.03
          : state.mode === "overview"
            ? 0.58
            : isContext
              ? 0.22
              : inFocusRoot
                ? 0.48
                : 0.06;
      }

      if (visual.hit) {
        visual.hit.visible = visible;
      }

      if (visual.star) {
        visual.star.visible = visible && visual.node.kind === "entity";
        visual.star.material.opacity = highlight && !inHighlight
          ? 0.06
          : isContext
            ? 0.5
            : inFocusRoot
              ? 0.95
              : 0.14;
        const size = visual.isAgg ? 32 : 22;
        const selected = selection?.kind === "node" && selection.id === visual.node.id;
        const scale = selected ? 1.3 : highlight?.entityIds?.has(visual.node.id) ? 1.12 : 1;
        visual.star.scale.set(size * scale, size * scale, 1);
        if (visual.core) {
          visual.core.visible = visual.star.visible;
          visual.core.material.opacity =
            highlight && !inHighlight ? 0.04 : isContext ? 0.45 : 0.9;
          visual.core.scale.set(4 * scale, 4 * scale, 1);
        }
      }

      visual.label.userData.baseVisible = visible;
      visual.label.userData.basePriority = isContext
        ? 5
        : inFocusRoot
          ? visual.isAgg
            ? 2
            : 3
          : 5;
      visual.label.material.opacity = highlight
        ? highlight.entityIds.has(visual.node.id)
          ? 1
          : highlight.contextIds?.has(visual.node.id)
            ? 0.45
            : 0.12
        : isContext
          ? 0.55
          : inFocusRoot
            ? 1
            : 0.2;
      visual.label.visible = visible;
    }

    rebuildRelations();
    updateScales();

    if (selectionRing.visible) {
      applySelectionRing();
    }
    if (notify) {
      onDepthChange(currentDepth, state, DEPTH_LABELS[currentDepth]);
    }
    window.__universeState = {
      mode: state.mode,
      focusId: state.focusId,
      lensId: state.lensId ?? null,
      depth: currentDepth,
      label: DEPTH_LABELS[currentDepth],
      visibleNodes: state.visibleNodes.map((node) => node.id),
      visibleEntities: state.visibleEntities.map((node) => node.id),
      contextIds: [...(state.contextIds ?? [])],
      edgeIds: state.edges.flatMap((edge) => edge.relations.map((relation) => relation.id)),
      cameraDistance: Number(
        camera.position.distanceTo(controls.target).toFixed(1),
      ),
      fitDistance: Number(fitDistance.toFixed(1)),
      ratio: Number(
        (
          camera.position.distanceTo(controls.target) / fitDistance
        ).toFixed(3),
      ),
      selection: selection
        ? selection.kind === "edge"
          ? { kind: "edge", id: selection.id, relationIds: relationVisuals.get(selection.id)?.edge.relations.map((relation) => relation.id) }
          : { kind: selection.kind, id: selection.id }
        : null,
      highlight: highlight
        ? { entityIds: [...highlight.entityIds], relationIds: [...highlight.relationIds] }
        : null,
    };
  }

  function syncViewDepth() {
    if (activeLens || !focusId) return;
    const ratio = camera.position.distanceTo(controls.target) / fitDistance;
    const nextDepth = depthForRatio(ratio);
    if (nextDepth === currentDepth) return;
    applyState(index.getFocusState(focusId, nextDepth));
    if (nextDepth === 0 && !cameraAnimation) resetView();
  }

  function applyLens(lens) {
    activeLens = lens;
    focusId = null;
    applyState(index.getLensView(lens));
  }

  function selectNode(id, { focus = true } = {}) {
    const node = index.nodeById.get(id);
    if (!node) return;
    focusId = id;
    activeLens = null;
    const nextState = index.getFocusState(id);
    const relationIds = new Set(index.relationsFor(id).map((relation) => relation.id));
    const entityIds = new Set([id]);
    for (const relation of index.relationsFor(id)) {
      const other = relation.from === id ? relation.to : relation.from;
      entityIds.add(other);
    }
    highlight = { entityIds, relationIds, contextIds: highlightContext(entityIds) };
    selection = { kind: "node", id };
    applyState(nextState);
    if (focus) focusNode(id, nextState.displayDepth);
    onSelect({ kind: "node", id, node });
  }

  function selectAggregate(id, { focus = true } = {}) {
    const node = index.nodeById.get(id);
    if (!node) return;
    focusId = id;
    activeLens = null;
    const nextState = index.getFocusState(id);
    if (node.kind === "entity") {
      const relationIds = new Set(
        index.relationsFor(id).map((relation) => relation.id),
      );
      const entityIds = new Set([id]);
      for (const relation of index.relationsFor(id)) {
        entityIds.add(relation.from === id ? relation.to : relation.from);
      }
      for (const child of index.childrenByNode.get(id) ?? []) {
        if (child.kind === "entity") entityIds.add(child.id);
      }
      highlight = {
        entityIds,
        relationIds,
        contextIds: highlightContext(entityIds),
      };
    } else {
      highlight = null;
    }
    selection = { kind: "node", id };
    applyState(nextState);
    if (focus) focusNode(id, nextState.displayDepth);
    onSelect({ kind: "node", id, node });
  }

  function selectLens(id, { focus = true } = {}) {
    const lens = index.lensById.get(id);
    if (!lens) return;
    activeLens = lens;
    focusId = null;
    const lensState = index.getLensState(lens);
    const nextState = index.getLensView(lens);
    highlight = {
      entityIds: new Set(lensState.entityIds),
      relationIds: new Set(lensState.relationIds),
      contextIds: highlightContext(lensState.entityIds),
    };
    selection = { kind: "lens", id };
    applyState(nextState);
    if (focus) focusLens(lensState.entityIds, lensState.requiredDepth);
    onSelect({ kind: "lens", id, lens });
  }

  function selectEdge(id, { focus = true } = {}) {
    const visual = relationVisuals.get(id);
    if (!visual) return;
    highlight = {
      entityIds: new Set([visual.edge.from, visual.edge.to]),
      relationIds: new Set(visual.edge.relations.map((relation) => relation.id)),
      contextIds: highlightContext([visual.edge.from, visual.edge.to]),
    };
    selection = { kind: "edge", id };
    applyState(state);
    if (focus) focusOn(visual.midpoint, Math.max(280, visual.from.distanceTo(visual.to) * 1.1));
    onSelect({ kind: "edge", id, edge: visual.edge });
  }

  function clearSelection() {
    selection = null;
    highlight = null;
    selectionRing.visible = false;
    applyState(state);
    onSelect(null);
  }

  function focusNode(id, desiredDepth = null) {
    const node = index.nodeById.get(id);
    if (!node) return;
    const nodeDepth = index.depthOf(id);
    if (index.isAggregate(id)) {
      const meta = index.aggregateMeta.get(id);
      const target = new THREE.Vector3(meta.center.x, meta.center.y, meta.center.z);
      const depth = desiredDepth ?? Math.min(4, nodeDepth + 1);
      const distance = Math.max(420, fitDistance * DEPTH_DISTANCE[depth]);
      focusOn(target, distance);
    } else {
      const point = index.positionOf(id);
      const depth = desiredDepth ?? nodeDepth;
      focusOn(
        new THREE.Vector3(point.x, point.y, point.z),
        Math.max(280, fitDistance * DEPTH_DISTANCE[depth]),
      );
    }
  }

  function focusLens(entityIds, requiredDepth = 4) {
    const points = entityIds.map((id) => index.positionOf(id)).filter(Boolean);
    if (!points.length) return;
    const target = points.reduce(
      (sum, point) => ({ x: sum.x + point.x, y: sum.y + point.y, z: sum.z + point.z }),
      { x: 0, y: 0, z: 0 },
    );
    target.x /= points.length;
    target.y /= points.length;
    target.z /= points.length;
    const radius = Math.max(
      120,
      ...points.map((point) =>
        Math.hypot(point.x - target.x, point.y - target.y, point.z - target.z),
      ),
    );
    focusOn(
      new THREE.Vector3(target.x, target.y, target.z),
      Math.max(420, radius * 2.6, fitDistance * DEPTH_DISTANCE[requiredDepth]),
    );
  }

  function focusOn(target, distance, duration = 650) {
    if (
      !target ||
      !Number.isFinite(target.x) ||
      !Number.isFinite(target.y) ||
      !Number.isFinite(target.z) ||
      !Number.isFinite(distance)
    ) {
      return;
    }
    const direction = camera.position.clone().sub(controls.target).normalize();
    if (direction.lengthSq() < 0.001) direction.set(0.35, 0.3, 1).normalize();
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
      duration: 800,
      fromTarget: controls.target.clone(),
      toTarget: center.clone(),
      fromCamera: camera.position.clone(),
      toCamera: homePosition.clone(),
    };
  }

  function applySelectionRing() {
    if (!selection) {
      selectionRing.visible = false;
      return;
    }
    if (selection.kind === "node") {
      const visual = nodeVisuals.get(selection.id);
      if (!visual) return;
      if (visual.isAgg) {
        selectionRing.visible = false;
        return;
      }
      const point = index.positionOf(selection.id);
      const position = visual.isAgg
        ? new THREE.Vector3(
            index.aggregateMeta.get(visual.node.id).center.x,
            index.aggregateMeta.get(visual.node.id).center.y,
            index.aggregateMeta.get(visual.node.id).center.z,
          )
        : new THREE.Vector3(point.x, point.y, point.z);
      selectionRing.position.copy(position);
      const size = visual.isAgg ? Math.min(90, index.aggregateMeta.get(visual.node.id).radius * 0.35) : 30;
      selectionRing.scale.set(size, size, 1);
    } else if (selection.kind === "edge") {
      const visual = relationVisuals.get(selection.id);
      if (!visual) return;
      selectionRing.position.copy(visual.midpoint);
      selectionRing.scale.set(26, 26, 1);
    } else {
      selectionRing.visible = false;
      return;
    }
    selectionRing.visible = true;
  }

  function applyHighlightOpacity() {
    // selection ring is updated separately; this hook keeps the visual path explicit.
    applySelectionRing();
  }

  function pick(event) {
    const rect = renderer.domElement.getBoundingClientRect();
    pointer.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
    pointer.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;
    raycaster.setFromCamera(pointer, camera);

    const starTargets = [...nodeVisuals.values()]
      .flatMap((visual) => [visual.star, visual.hit])
      .filter((sprite) => sprite?.visible);
    const starHits = raycaster.intersectObjects(starTargets, false);
    if (starHits.length) {
      return { kind: "node", id: starHits[0].object.userData.id };
    }

    const fieldTargets = [...nodeVisuals.values()]
      .filter((visual) => visual.field?.visible)
      .map((visual) => visual.field);
    const fieldHits = raycaster.intersectObjects(fieldTargets, false);
    if (fieldHits.length) {
      return { kind: "node", id: fieldHits[0].object.userData.id };
    }

    const relationHits = raycaster.intersectObjects(
      pickableRelations.filter((line) => line.visible),
      false,
    );
    if (relationHits.length) {
      return { kind: "edge", id: relationHits[0].object.userData.id };
    }
    return null;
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
    renderer.domElement.style.cursor = pick(event) ? "pointer" : "grab";
  });
  renderer.domElement.addEventListener("pointerup", (event) => {
    renderer.domElement.style.cursor = "grab";
    if (!pointerDown) return;
    const moved = Math.hypot(event.clientX - pointerDown.x, event.clientY - pointerDown.y);
    pointerDown = null;
    if (moved > 5 || event.button !== 0) return;
    const hit = pick(event);
    if (!hit) {
      clearSelection();
      return;
    }
    if (hit.kind === "edge") {
      selectEdge(hit.id);
      return;
    }
    if (index.isAggregate(hit.id)) {
      selectAggregate(hit.id);
    } else {
      selectNode(hit.id);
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

  function setShowAllRelations(value) {
    showAllRelations = Boolean(value);
    rebuildRelations();
  }
  function setRelationFilter(value) {
    relationFilter = value;
    rebuildRelations();
  }
  function reset() {
    selection = null;
    highlight = null;
    focusId = null;
    activeLens = null;
    selectionRing.visible = false;
    state = index.getFocusState(null);
    applyState(state);
    resetView();
    onSelect(null);
  }
  function back() {
    if (selection) {
      clearSelection();
      return;
    }
    if (activeLens) {
      reset();
      return;
    }
    if (focusId) {
      const parentId = index.nodeById.get(focusId)?.parentId ?? null;
      if (parentId) selectAggregate(parentId);
      else reset();
      return;
    }
    reset();
  }
  function zoom(factor) {
    const offset = camera.position.clone().sub(controls.target).multiplyScalar(factor);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }

  applyState(index.getFocusState(null));

  renderer.setAnimationLoop((now) => {
    if (cameraAnimation) {
      const progress = Math.min(1, (now - cameraAnimation.start) / cameraAnimation.duration);
      const eased = progress * progress * (3 - 2 * progress);
      controls.target.lerpVectors(cameraAnimation.fromTarget, cameraAnimation.toTarget, eased);
      camera.position.lerpVectors(cameraAnimation.fromCamera, cameraAnimation.toCamera, eased);
      if (progress >= 1) cameraAnimation = null;
    }
    controls.update();
    syncViewDepth();
    applySelectionRing();
    updateFlows(now);
    updateScales();
    renderer.render(scene, camera);
  });

  return {
    selectNode,
    selectAggregate,
    selectLens,
    selectEdge,
    clearSelection,
    reset,
    back,
    zoom,
    setShowAllRelations,
    setRelationFilter,
    getState: () => window.__universeState,
    project(id) {
      const visual = nodeVisuals.get(id);
      if (!visual) return null;
      const point = visual.isAgg
        ? index.aggregateMeta.get(id).center
        : index.positionOf(id);
      const projected = new THREE.Vector3(point.x, point.y, point.z).project(camera);
      const rect = renderer.domElement.getBoundingClientRect();
      if (
        !Number.isFinite(projected.x) ||
        !Number.isFinite(projected.y) ||
        !Number.isFinite(projected.z)
      ) {
        return null;
      }
      return {
        x: rect.left + (projected.x * 0.5 + 0.5) * rect.width,
        y: rect.top + (-projected.y * 0.5 + 0.5) * rect.height,
        z: projected.z,
      };
    },
  };
}
