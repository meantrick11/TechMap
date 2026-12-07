import { buildAggregationIndex } from "./aggregation.js";
import { buildIndex, loadKnowledge } from "./data.js";
import { createUniverse } from "./scene.js";

const container = document.querySelector("#scene-container");
const inspector = document.querySelector("#inspector");
const breadcrumb = document.querySelector("#breadcrumb");
const loading = document.querySelector("#loading");
const errorBox = document.querySelector("#error");
const scaleLabel = document.querySelector("#scale-label");
const countsLabel = document.querySelector("#counts-label");
const resetButton = document.querySelector("#reset-view");

let universeRef = null;

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function badge(status) {
  return el(
    "span",
    `badge badge-${status}`,
    status === "approved" ? "已审核" : status === "candidate" ? "候选" : status,
  );
}

function keyValue(parent, label, value) {
  if (!value) return;
  const row = el("div", "kv");
  row.append(el("span", "kv-label", label), el("span", "kv-value", value));
  parent.append(row);
}

function listBlock(parent, title, values) {
  if (!values || values.length === 0) return;
  const block = el("div", "detail-block");
  block.append(el("h3", null, title));
  const list = el("ul", "detail-list");
  for (const value of values) {
    list.append(el("li", null, value));
  }
  block.append(list);
  parent.append(block);
}

function detailHeader(parent, title, typeLabel, status) {
  const header = el("div", "inspector-header");
  const titleBox = el("div");
  titleBox.append(el("p", "eyebrow", typeLabel), el("h2", null, title));
  header.append(titleBox, badge(status));
  parent.append(header);
}

function nodeName(context, id) {
  return context.index.get(id)?.name ?? id;
}

function renderBreadcrumb(crumbs) {
  breadcrumb.replaceChildren();
  crumbs.forEach((crumb, index) => {
    if (index > 0) breadcrumb.append(el("span", "crumb-sep", "/"));
    if (index === crumbs.length - 1) {
      breadcrumb.append(el("span", "crumb-current", crumb.name));
      return;
    }
    const button = el("button", "crumb-button", crumb.name);
    button.type = "button";
    button.addEventListener("click", () => {
      if (!universeRef) return;
      if (crumb.id === null) {
        universeRef.debug.resetUniverse();
      } else {
        universeRef.debug.focusRegion(crumb.id);
      }
    });
    breadcrumb.append(button);
  });
}

function updateCounts(state) {
  countsLabel.textContent = `可见 ${state.visibleRegions.length} 区域 · ${state.visibleEntities.length} 实体 · ${state.edges.length} 关系`;
}

function renderOverview({ knowledge, index, aggregation }) {
  inspector.dataset.selectedKind = "overview";
  inspector.dataset.selectedId = "";
  inspector.replaceChildren();

  const header = el("div", "inspector-header");
  const titleBox = el("div");
  titleBox.append(
    el("p", "eyebrow", "宇宙层聚合"),
    el("h2", null, "只显示顶层聚类"),
  );
  header.append(titleBox, badge("candidate"));
  inspector.append(header);

  inspector.append(
    el(
      "p",
      "muted",
      "当前只显示 6 个顶层聚类，实体和子区域折叠在聚类内部。点击聚类进入其内部，面包屑返回上层。",
    ),
  );

  const summary = el("div", "mini-stats");
  summary.append(
    el("span", null, `${aggregation.topLevelRegions.length} 顶层聚类`),
    el("span", null, `${knowledge.relations.length} 关系待展开`),
    el("span", null, `${knowledge.cards.length} 卡片`),
  );
  inspector.append(summary);

  const legend = el("div", "detail-block");
  legend.append(el("h3", null, "聚合规则"));
  const legendList = el("ul", "detail-list");
  const items = [
    "实体按默认锚点折叠进区域；进入区域后才显示直接子区域和直接实体",
    "区域包含是导航投影，不是分类或组成关系",
    "跨聚类连线是汇总关系，标签保留具体谓词和条数",
    "虚线表示区域层级（导航）",
  ];
  for (const item of items) legendList.append(el("li", null, item));
  legend.append(legendList);
  inspector.append(legend);

  const note = el("p", "muted small");
  note.textContent = `索引中就绪对象：${index.size} 个。审核通过前全部为 candidate。`;
  inspector.append(note);
}

function renderEntity(entity, { index, knowledge }) {
  inspector.dataset.selectedKind = "entity";
  inspector.dataset.selectedId = entity.id;
  inspector.replaceChildren();
  detailHeader(inspector, entity.name, "实体", entity.reviewStatus);

  keyValue(inspector, "技术性质", entity.nature);
  keyValue(inspector, "默认锚点", index.get(entity.anchorRegionId)?.name);
  keyValue(inspector, "锚点依据", entity.anchorBasis);
  keyValue(inspector, "定义", entity.definition);
  keyValue(inspector, "主位置理由", entity.rationale);
  if (entity.reviewNote) {
    keyValue(inspector, "审核备注", entity.reviewNote);
  }

  const relations = knowledge.relations.filter(
    (relation) => relation.from === entity.id || relation.to === entity.id,
  );
  if (relations.length > 0) {
    const block = el("div", "detail-block");
    block.append(el("h3", null, "直接关系（不因当前聚类折叠而消失）"));
    for (const relation of relations) {
      const outgoing = relation.from === entity.id;
      const otherId = outgoing ? relation.to : relation.from;
      const item = el("div", "relation-item");
      item.append(
        el(
          "p",
          "relation-direction",
          `${outgoing ? "→" : "←"} ${relation.predicate} · ${
            index.get(otherId)?.name ?? otherId
          }`,
        ),
        el(
          "p",
          "relation-meta",
          `${relation.family} · ${relation.necessity} · ${relation.scope}`,
        ),
        el("p", "relation-explanation", relation.explanation),
      );
      block.append(item);
    }
    inspector.append(block);
  }

  const back = el("p", "muted small");
  back.textContent = "点击空白处取消选中；面包屑返回上层。";
  inspector.append(back);
}

function renderRegion(region, { index, knowledge, aggregation }) {
  inspector.dataset.selectedKind = "region";
  inspector.dataset.selectedId = region.id;
  inspector.replaceChildren();
  detailHeader(inspector, region.name, "区域聚合", region.reviewStatus);

  keyValue(inspector, "核心问题", region.coreQuestion);
  keyValue(
    inspector,
    "父区域",
    region.parentId ? index.get(region.parentId)?.name : "顶层区域",
  );
  keyValue(inspector, "划分维度", region.dimension);
  keyValue(inspector, "纳入边界", region.boundary.include.join("；"));
  keyValue(inspector, "排除边界", region.boundary.exclude.join("；"));
  keyValue(inspector, "理由", region.rationale);
  if (region.reviewNote) {
    keyValue(inspector, "审核备注", region.reviewNote);
  }

  const children = aggregation.childrenByRegion.get(region.id) ?? [];
  const entities = aggregation.entitiesByRegion.get(region.id) ?? [];
  keyValue(inspector, "直接子区域", `${children.length} 个`);
  keyValue(inspector, "直接实体", `${entities.length} 个`);
  keyValue(inspector, "后代总数", `${aggregation.descendantCount(region.id)} 个`);

  listBlock(
    inspector,
    "当前层展开的子区域",
    children.map(
      (child) =>
        `${child.name} · ${aggregation.directChildCount(child.id)} 个直接内容`,
    ),
  );
  listBlock(
    inspector,
    "当前层展开的实体",
    entities.map((entity) => `${entity.name}（${entity.nature}）`),
  );

  const note = el("p", "muted small");
  note.textContent =
    "低尺度下实体折叠进区域；进入区域后才显示直接子区域和直接实体。区域包含不等于分类。";
  inspector.append(note);
}

function renderRelation(relation, { index }) {
  inspector.dataset.selectedKind = "relation";
  inspector.dataset.selectedId = relation.id;
  inspector.replaceChildren();
  detailHeader(
    inspector,
    relation.predicate,
    `${relation.family} 关系`,
    relation.reviewStatus,
  );

  keyValue(inspector, "方向", relation.direction);
  keyValue(
    inspector,
    "两端",
    `${index.get(relation.from)?.name ?? relation.from} → ${
      index.get(relation.to)?.name ?? relation.to
    }`,
  );
  keyValue(inspector, "成立范围", relation.scope);
  keyValue(inspector, "必要性", relation.necessity);
  keyValue(inspector, "说明", relation.explanation);
  if (relation.reviewNote) {
    keyValue(inspector, "审核备注", relation.reviewNote);
  }

  const note = el("p", "muted small");
  note.textContent =
    "连线只来自已记录的关系；共同出现在卡片或区域中不会自动产生连线。";
  inspector.append(note);
}

function renderSummary(edge, context) {
  const statuses = edge.relations.map((relation) => relation.reviewStatus);
  const status = statuses.every((value) => value === "approved")
    ? "approved"
    : "candidate";
  inspector.dataset.selectedKind = "summary";
  inspector.dataset.selectedId = edge.id;
  inspector.replaceChildren();
  detailHeader(inspector, edge.predicate, "聚类间关系汇总", status);

  const fromLabel = nodeName(context, edge.from.id);
  const toLabel = nodeName(context, edge.to.id);
  keyValue(inspector, "汇总方向", `${fromLabel} → ${toLabel}`);
  keyValue(
    inspector,
    "端点类型",
    `${edge.from.kind === "entity" ? "实体" : "聚类"} → ${
      edge.to.kind === "entity" ? "实体" : "聚类"
    }`,
  );
  keyValue(inspector, "底层关系", `${edge.relations.length} 条`);
  keyValue(inspector, "关系家族", edge.family);

  const block = el("div", "detail-block");
  block.append(el("h3", null, "底层具体关系"));
  for (const relation of edge.relations) {
    const item = el("div", "relation-item");
    item.append(
      el(
        "p",
        "relation-direction",
        `${nodeName(context, relation.from)} → ${nodeName(
          context,
          relation.to,
        )} · ${relation.predicate}`,
      ),
      el(
        "p",
        "relation-meta",
        `${relation.family} · ${relation.necessity} · ${relation.scope}`,
      ),
      el("p", "relation-explanation", relation.explanation),
    );
    block.append(item);
  }
  inspector.append(block);

  const note = el("p", "muted small");
  note.textContent =
    "这是当前聚合层的汇总线；进入相关聚类后可看到具体实体。汇总不表示整个区域之间存在依赖。";
  inspector.append(note);
}

function renderSelection(selection, context) {
  if (!selection) {
    renderOverview(context);
    return;
  }
  if (selection.kind === "summary") {
    renderSummary(selection.edge, context);
    return;
  }
  const item = context.index.get(selection.id);
  if (!item) {
    renderOverview(context);
    return;
  }
  if (selection.kind === "entity") {
    renderEntity(item, context);
  } else if (selection.kind === "region") {
    renderRegion(item, context);
  } else if (selection.kind === "relation") {
    renderRelation(item, context);
  } else {
    renderOverview(context);
  }
}

function showError(error) {
  loading.hidden = true;
  errorBox.hidden = false;
  errorBox.replaceChildren(
    el("h1", null, "3D 场景加载失败"),
    el("p", null, error.message),
    el(
      "p",
      null,
      "请确认通过本地 HTTP 服务打开，并确保浏览器支持 WebGL。启动命令：python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01",
    ),
  );
}

loadKnowledge()
  .then(({ knowledge, layout }) => {
    const context = {
      knowledge,
      layout,
      index: buildIndex(knowledge),
      aggregation: buildAggregationIndex(knowledge),
    };

    const universe = createUniverse({
      container,
      knowledge,
      layout,
      onSelect: (selection) => renderSelection(selection, context),
      onScaleChange: (scale) => {
        scaleLabel.textContent = `尺度：${scale}`;
      },
      onFocusChange: (crumbs) => {
        renderBreadcrumb(crumbs);
        if (universeRef) updateCounts(universeRef.debug.getState());
      },
    });

    universeRef = universe;
    window.__universeDemo = universe.debug;
    window.__universeData = { knowledge, layout };

    loading.hidden = true;
    renderBreadcrumb(universe.debug.getState().breadcrumb);
    updateCounts(universe.debug.getState());
    renderOverview(context);

    resetButton.addEventListener("click", () => {
      universe.debug.resetUniverse();
      renderOverview(context);
    });
  })
  .catch(showError);
