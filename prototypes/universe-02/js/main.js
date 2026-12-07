import { buildUniverseIndex } from "./universe.js";
import { createUniverse } from "./scene.js";

const container = document.querySelector("#scene-container");
const inspector = document.querySelector("#inspector");
const search = document.querySelector("#search");
const results = document.querySelector("#search-results");
const depthLabel = document.querySelector("#depth-label");
const counts = document.querySelector("#counts");
const loading = document.querySelector("#loading");
const errorBox = document.querySelector("#error");

let scene = null;
let index = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function kv(label, value) {
  if (!value) return null;
  const row = el("div", "kv");
  row.append(el("span", "kv-label", label), el("span", "kv-value", value));
  return row;
}

function nameOf(id) {
  return index.nodeById.get(id)?.name ?? id;
}

function nodeType(id) {
  const node = index.nodeById.get(id);
  if (!node) return "";
  if (node.kind === "aggregate") return "聚合星系";
  return index.isAggregate(id) ? "实体 / 聚合体" : "实体";
}

function relationItem(relation) {
  const item = el("div", "relation-item");
  item.append(
    el(
      "p",
      "relation-title",
      `${nameOf(relation.from)} → ${nameOf(relation.to)} · ${relation.predicate}`,
    ),
    el(
      "p",
      "relation-meta",
      `${relation.family} · ${relation.necessity} · ${relation.scope}`,
    ),
    el("p", "relation-copy", relation.explanation),
  );
  return item;
}

function renderIntro() {
  inspector.dataset.selectedKind = "overview";
  inspector.dataset.selectedId = "";
  inspector.replaceChildren();
  inspector.append(
    el("p", "eyebrow", "FROM STARS TO GALAXIES"),
    el("h2", "panel-title", "远看星系，近看实体"),
    el(
      "p",
      "panel-subtitle",
      "默认只显示实体聚合出的星系。滚轮拉近后逐级展开实体；点击或搜索后点亮相关关系。",
    ),
  );
  const intro = el("div", "intro-list");
  for (const [title, copy] of [
    ["星体", "具有独立身份的技术实体，视觉上是轻量亮点。"],
    ["星系", "实体自然聚合出的柔光区域，不是硬框或大节点。"],
    ["关系", "点亮后才展开的骨架；跨层线会投影并保留来源。"],
  ]) {
    const row = el("div");
    row.append(el("strong", null, title), el("span", null, copy));
    intro.append(row);
  }
  inspector.append(intro);
  const hint = el("p", "hint");
  hint.append(
    el("span", null, "试试搜索 "),
    (() => {
      const button = el("button", "inline-link", "RAG");
      button.dataset.search = "RAG";
      return button;
    })(),
    el("span", null, "、"),
    (() => {
      const button = el("button", "inline-link", "BERT");
      button.dataset.search = "BERT";
      return button;
    })(),
    el("span", null, " 或 "),
    (() => {
      const button = el("button", "inline-link", "YOLO");
      button.dataset.search = "YOLO";
      return button;
    })(),
    el("span", null, "。"),
  );
  inspector.append(hint);
}

function renderNode({ id, node }) {
  inspector.dataset.selectedKind = "node";
  inspector.dataset.selectedId = id;
  inspector.replaceChildren();

  const head = el("div", "panel-head");
  const title = el("div");
  title.append(
    el("p", "eyebrow", nodeType(id)),
    el("h2", "panel-title", node.name),
    el(
      "p",
      "panel-subtitle",
      node.kind === "aggregate" ? node.coreQuestion : node.nature,
    ),
  );
  const action = el(
    "button",
    "chip",
    index.isAggregate(id) ? "展开" : "聚焦",
  );
  action.dataset.action = "focus";
  action.dataset.id = id;
  head.append(title, action);
  inspector.append(head);

  const path = index.breadcrumbFor(id).map((crumb) => crumb.name).join(" / ");
  const rows = [kv("聚合路径", path)];
  if (node.kind === "entity") {
    rows.push(
      kv("定义", node.definition),
      kv("判例理由", node.rationale),
      kv("审核备注", node.reviewNote),
    );
  } else {
    rows.push(
      kv("边界·纳入", node.boundary?.include?.join("；")),
      kv("边界·排除", node.boundary?.exclude?.join("；")),
      kv("判例理由", node.rationale),
    );
  }
  for (const row of rows) if (row) inspector.append(row);

  const children = index.childrenByNode.get(id) ?? [];
  if (children.length) {
    const block = el("div", "detail-block");
    block.append(el("h3", null, "聚合成员"));
    const chips = el("div", "chip-row");
    for (const child of children) {
      const chip = el("button", "chip", child.name);
      chip.dataset.node = child.id;
      chips.append(chip);
    }
    block.append(chips);
    inspector.append(block);
  }

  const relations = index.relationsFor(id);
  if (relations.length) {
    const block = el("div", "detail-block");
    block.append(el("h3", null, "语义关系"));
    for (const relation of relations) block.append(relationItem(relation));
    inspector.append(block);
  }

  const note = el("p", "hint", "点击星系可展开；点击空白或“返回”回到上层。");
  inspector.append(note);
}

function renderLens({ id, lens }) {
  inspector.dataset.selectedKind = "lens";
  inspector.dataset.selectedId = id;
  inspector.replaceChildren();
  inspector.append(
    el("p", "eyebrow", "RELATION LENS"),
    el("h2", "panel-title", lens.title),
    el("p", "panel-subtitle", lens.scenario),
  );

  const steps = el("div", "detail-block");
  steps.append(el("h3", null, "关系路径"));
  lens.steps.forEach((step, stepIndex) => {
    const row = el("div", "lens-step");
    row.append(el("strong", null, String(stepIndex + 1)));
    const copy = el("p");
    copy.append(el("span", null, step.title), document.createTextNode(step.body));
    row.append(copy);
    steps.append(row);
  });
  inspector.append(steps);

  const entities = el("div", "detail-block");
  entities.append(el("h3", null, "点亮的实体"));
  const chips = el("div", "chip-row");
  for (const entityId of lens.entityIds) {
    const chip = el("button", "chip", nameOf(entityId));
    chip.dataset.node = entityId;
    chips.append(chip);
  }
  entities.append(chips);
  inspector.append(entities);

  inspector.append(
    el("p", "hint", `${lens.notes} 底层关系 ${lens.relationIds.length} 条，可在地图中查看投影线。`),
  );
}

function renderEdge({ edge }) {
  inspector.dataset.selectedKind = "edge";
  inspector.dataset.selectedId = edge.id;
  inspector.replaceChildren();
  inspector.append(
    el("p", "eyebrow", edge.projected ? "PROJECTED RELATION" : "DIRECT RELATION"),
    el("h2", "panel-title", edge.family),
    el(
      "p",
      "panel-subtitle",
      edge.projected
        ? "当前尺度下的跨层投影；下面保留底层具体关系。"
        : "当前尺度下可见端点之间的具体关系。",
    ),
  );
  inspector.append(
    kv("投影方向", `${nameOf(edge.from)} → ${nameOf(edge.to)}`),
    kv("底层关系", `${edge.relations.length} 条`),
  );
  const block = el("div", "detail-block");
  block.append(el("h3", null, "底层具体关系"));
  for (const relation of edge.relations) block.append(relationItem(relation));
  inspector.append(block);
  inspector.append(
    el("p", "hint", "投影线不表示两个聚合整体之间存在依赖；它只承载列出的具体关系。"),
  );
}

function setPanelVisible(visible) {
  inspector.hidden = !visible;
}

function onSelect(selection) {
  if (!selection) {
    renderIntro();
    setPanelVisible(true);
    return;
  }
  if (selection.kind === "node") {
    renderNode(selection);
  } else if (selection.kind === "lens") {
    renderLens(selection);
  } else if (selection.kind === "edge") {
    renderEdge(selection);
  }
  setPanelVisible(true);
}

function choose(node) {
  if (!node) return;
  results.hidden = true;
  search.value = "";
  if (node.kind === "lens") {
    scene.selectLens(node.id);
  } else if (node.kind === "aggregate") {
    scene.selectAggregate(node.id);
  } else {
    scene.selectNode(node.id);
  }
}

function searchItems() {
  const items = [];
  for (const node of index.nodes) {
    const aggregate = index.isAggregate(node.id);
    items.push({
      kind: aggregate ? "aggregate" : "entity",
      id: node.id,
      title: node.name,
      subtitle: aggregate
        ? node.kind === "aggregate"
          ? "聚合星系"
          : "实体 / 聚合体"
        : "实体",
      terms: [node.name, ...(node.aliases ?? []), node.nature, node.coreQuestion].filter(Boolean),
    });
  }
  for (const lens of index.lenses) {
    items.push({
      kind: "lens",
      id: lens.id,
      title: lens.title,
      subtitle: "关系透镜",
      terms: [lens.title, ...(lens.searchTerms ?? []), lens.scenario].filter(Boolean),
    });
  }
  return items;
}

function showSearch() {
  const query = search.value.trim().toLocaleLowerCase();
  results.replaceChildren();
  if (!query) {
    results.hidden = true;
    return;
  }
  const matches = searchItems()
    .filter((item) =>
      item.terms.some((term) => term.toLocaleLowerCase().includes(query)),
    )
    .slice(0, 10);
  for (const item of matches) {
    const button = el("button");
    button.append(el("span", null, item.title), el("small", null, item.subtitle));
    button.addEventListener("click", () => choose(item));
    results.append(button);
  }
  if (!matches.length) {
    results.append(el("div", "search-empty", "没有匹配的候选内容。试试 RAG、BERT、YOLO。"));
  }
  results.hidden = false;
}

function focusSearchFor(term) {
  search.value = term;
  showSearch();
  search.focus();
}

async function loadData() {
  const [knowledgeResponse, layoutResponse] = await Promise.all([
    fetch(new URL("../data/knowledge.json", import.meta.url)),
    fetch(new URL("../data/layout.json", import.meta.url)),
  ]);
  if (!knowledgeResponse.ok || !layoutResponse.ok) {
    throw new Error(`数据加载失败：${knowledgeResponse.status} / ${layoutResponse.status}`);
  }
  return {
    knowledge: await knowledgeResponse.json(),
    layout: await layoutResponse.json(),
  };
}

async function init() {
  const { knowledge, layout } = await loadData();
  index = buildUniverseIndex(knowledge, layout);
  scene = createUniverse(container, index, {
    onSelect,
    onDepthChange: (depth, state, label) => {
      depthLabel.textContent = `尺度：${label}`;
      counts.textContent = `${state.visibleNodes.length} 节点 · ${state.visibleEntities.length} 实体 · ${state.edges.length} 聚合边`;
      setPanelVisible(!(state.mode === "overview" && state.focusId));
    },
  });

  window.__universeDemo = {
    scene,
    index,
    select: (id) => {
      const node = index.nodeById.get(id);
      if (!node) return;
      if (node.kind === "aggregate") scene.selectAggregate(id);
      else scene.selectNode(id);
    },
    selectLens: (id) => scene.selectLens(id),
  };

  search.addEventListener("input", showSearch);
  search.addEventListener("keydown", (event) => {
    if (event.key === "Escape") results.hidden = true;
    if (event.key === "ArrowDown") {
      event.preventDefault();
      results.querySelector("button")?.focus();
    }
    if (event.key === "Enter") {
      event.preventDefault();
      results.querySelector("button")?.click();
    }
  });
  results.addEventListener("keydown", (event) => {
    const buttons = [...results.querySelectorAll("button")];
    const current = buttons.indexOf(document.activeElement);
    if (event.key === "ArrowDown") {
      event.preventDefault();
      buttons[(current + 1) % buttons.length]?.focus();
    }
    if (event.key === "ArrowUp") {
      event.preventDefault();
      buttons[(current - 1 + buttons.length) % buttons.length]?.focus();
    }
    if (event.key === "Escape") {
      results.hidden = true;
      search.focus();
    }
  });
  document.addEventListener("click", (event) => {
    if (!event.target.closest(".search-wrap")) results.hidden = true;
  });
  document.addEventListener("keydown", (event) => {
    if (
      event.key === "/" &&
      !["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName)
    ) {
      event.preventDefault();
      search.focus();
    }
  });
  inspector.addEventListener("click", (event) => {
    const searchButton = event.target.closest("[data-search]");
    if (searchButton) {
      focusSearchFor(searchButton.dataset.search);
      return;
    }
    const nodeButton = event.target.closest("[data-node]");
    if (nodeButton) {
      const node = index.nodeById.get(nodeButton.dataset.node);
      if (node) {
        choose({
          kind: index.isAggregate(node.id) ? "aggregate" : "entity",
          id: node.id,
        });
      }
      return;
    }
    const action = event.target.closest("[data-action='focus']");
    if (action) {
      const node = index.nodeById.get(action.dataset.id);
      if (!node) return;
      if (index.isAggregate(node.id)) scene.selectAggregate(node.id);
      else scene.selectNode(node.id);
    }
  });

  document.querySelector("#show-relations").addEventListener("change", (event) => {
    scene.setShowAllRelations(event.target.checked);
  });
  document.querySelector("#relation-filter").addEventListener("change", (event) => {
    scene.setRelationFilter(event.target.value);
  });
  document.querySelector("#zoom-in").addEventListener("click", () => scene.zoom(0.8));
  document.querySelector("#zoom-out").addEventListener("click", () => scene.zoom(1.25));
  document.querySelector("#reset").addEventListener("click", () => {
    search.value = "";
    results.hidden = true;
    scene.reset();
    renderIntro();
  });
  document.querySelector("#back").addEventListener("click", () => scene.back());

  loading.hidden = true;
  renderIntro();
}

init().catch((error) => {
  loading.hidden = true;
  errorBox.hidden = false;
  errorBox.textContent = `加载实体宇宙失败：${error.message}。请通过本地 HTTP 服务打开。`;
  console.error(error);
});
