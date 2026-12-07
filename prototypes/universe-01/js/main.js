import { buildIndex, loadKnowledge } from "./data.js";
import { createUniverse } from "./scene.js";

const container = document.querySelector("#scene-container");
const inspector = document.querySelector("#inspector");
const loading = document.querySelector("#loading");
const errorBox = document.querySelector("#error");
const scaleLabel = document.querySelector("#scale-label");
const countsLabel = document.querySelector("#counts-label");
const resetButton = document.querySelector("#reset-view");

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

function renderOverview({ index, knowledge }) {
  inspector.dataset.selectedKind = "overview";
  inspector.dataset.selectedId = "";
  inspector.replaceChildren();

  const header = el("div", "inspector-header");
  const titleBox = el("div");
  titleBox.append(
    el("p", "eyebrow", "候选 3D 概览"),
    el("h2", null, "点击节点或连线"),
  );
  header.append(titleBox, badge("candidate"));
  inspector.append(header);

  inspector.append(
    el(
      "p",
      "muted",
      "这是一个只读的候选样本 demo。左拖旋转、滚轮缩放、右拖平移；点击区域、实体或关系查看详情。",
    ),
  );

  const summary = el("div", "mini-stats");
  summary.append(
    el("span", null, `${knowledge.regions.length} 区域`),
    el("span", null, `${knowledge.entities.length} 实体`),
    el("span", null, `${knowledge.relations.length} 关系`),
    el("span", null, `${knowledge.cards.length} 卡片`),
  );
  inspector.append(summary);

  const legend = el("div", "detail-block");
  legend.append(el("h3", null, "图例"));
  const legendList = el("ul", "detail-list");
  const items = [
    "虚线：区域层级（导航），不是分类或组成关系",
    "球 / 八面体 / 方块 / 环：模型 / 架构 / 框架 / 语言",
    "连线颜色：Association 青、Dependency 橙",
    "RAG 只在搜索卡片中，不占永久空间位置",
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
    block.append(el("h3", null, "直接关系"));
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
  back.textContent = "点击空白处返回概览；搜索、卡片与筛选在 T4。";
  inspector.append(back);
}

function renderRegion(region, { index, knowledge }) {
  inspector.dataset.selectedKind = "region";
  inspector.dataset.selectedId = region.id;
  inspector.replaceChildren();
  detailHeader(inspector, region.name, "区域", region.reviewStatus);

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

  const children = knowledge.regions.filter(
    (candidate) => candidate.parentId === region.id,
  );
  listBlock(
    inspector,
    "子区域",
    children.map((child) => `${child.name}：${child.coreQuestion}`),
  );

  const entities = knowledge.entities.filter(
    (entity) => entity.anchorRegionId === region.id,
  );
  listBlock(
    inspector,
    "直接实体",
    entities.map((entity) => `${entity.name}（${entity.nature}）`),
  );

  const note = el("p", "muted small");
  note.textContent =
    "区域包含只是导航投影；不要从空间包含推断分类或组成关系。";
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

function renderSelection(selection, context) {
  if (!selection) {
    renderOverview(context);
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
    const context = { knowledge, layout, index: buildIndex(knowledge) };
    const universe = createUniverse({
      container,
      knowledge,
      layout,
      onSelect: (selection) => renderSelection(selection, context),
      onScaleChange: (scale) => {
        scaleLabel.textContent = `尺度：${scale}`;
      },
    });

    window.__universeDemo = universe.debug;
    window.__universeData = { knowledge, layout };

    countsLabel.textContent = `${knowledge.regions.length} 区域 · ${knowledge.entities.length} 实体 · ${knowledge.relations.length} 关系`;
    loading.hidden = true;
    renderOverview(context);

    resetButton.addEventListener("click", () => {
      universe.debug.resetView();
      renderOverview(context);
    });
  })
  .catch(showError);
