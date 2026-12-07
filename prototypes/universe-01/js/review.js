import { getVisibleGraph, loadKnowledge } from "./data.js";

const app = document.querySelector("#app");

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function addCell(row, content, className) {
  const cell = el("td", className);
  if (content instanceof Node) {
    cell.append(content);
  } else {
    cell.textContent = content ?? "";
  }
  row.append(cell);
  return cell;
}

function badge(status) {
  const node = el(
    "span",
    `badge badge-${status}`,
    status === "approved" ? "已审核" : status === "rejected" ? "已拒绝" : "候选",
  );
  return node;
}

function joinList(values) {
  return Array.isArray(values) ? values.join("；") : "";
}

function renderTable(headers, rows, testId) {
  const wrapper = el("div", "table-wrap");
  const table = el("table");
  table.dataset.testid = testId;
  const thead = el("thead");
  const headRow = el("tr");
  for (const header of headers) {
    headRow.append(el("th", null, header));
  }
  thead.append(headRow);
  const tbody = el("tbody");
  for (const cells of rows) {
    const row = el("tr");
    for (const cell of cells) {
      addCell(row, cell);
    }
    tbody.append(row);
  }
  table.append(thead, tbody);
  wrapper.append(table);
  return wrapper;
}

function section(title, description, table) {
  const node = el("section", "review-section");
  node.append(el("h2", null, title));
  if (description) node.append(el("p", "section-note", description));
  node.append(table);
  return node;
}

function summaryCard(label, value, testId) {
  const card = el("div", "summary-card");
  const number = el("strong", null, String(value));
  number.dataset.testid = testId;
  card.append(number, el("span", null, label));
  return card;
}

function render({ knowledge, index }) {
  app.replaceChildren();

  const header = el("header", "page-header");
  const intro = el("div");
  intro.append(
    el("p", "eyebrow", "INIT-002 · Universe 交互验证原型 01"),
    el("h1", null, "候选样本审核"),
    el(
      "p",
      "lede",
      "当前所有对象均为 candidate。请在对话中按 ID 回复 approved 或 rejected；本页只读取 knowledge.json，不提供编辑。",
    ),
  );
  const back = el("a", "button", "返回原型入口");
  back.href = "./index.html";
  header.append(intro, back);
  app.append(header);

  const approved = getVisibleGraph(knowledge, "approved");
  const summary = el("section", "summary");
  summary.append(
    summaryCard("区域", knowledge.regions.length, "count-regions"),
    summaryCard("实体", knowledge.entities.length, "count-entities"),
    summaryCard("关系", knowledge.relations.length, "count-relations"),
    summaryCard("卡片", knowledge.cards.length, "count-cards"),
    summaryCard(
      "已审核模式可见对象",
      approved.regions.length +
        approved.entities.length +
        approved.relations.length +
        approved.cards.length,
      "count-approved-visible",
    ),
  );
  app.append(summary);

  const notice = el("section", "notice");
  notice.append(
    el("h2", null, "审核边界"),
    el(
      "p",
      null,
      "本轮只是原型验证，不是产品开发。样本用于检验区域、实体、主位置与关系语义；审核通过只表示可以进入原型预览，不表示已写入 docs/domain/ 或成为正式知识基线。",
    ),
    el(
      "p",
      null,
      "已审核模式当前为空是预期状态：在样本获批前，面向目标用户的入口不应展示候选内容。",
    ),
  );
  app.append(notice);

  const regionRows = knowledge.regions.map((region) => [
    el("code", null, region.id),
    region.name,
    region.parentId ? index.get(region.parentId)?.name ?? region.parentId : "（顶层）",
    region.coreQuestion,
    `纳入：${joinList(region.boundary.include)}\n排除：${joinList(region.boundary.exclude)}`,
    region.dimension,
    region.rationale,
    badge(region.reviewStatus),
  ]);
  app.append(
    section(
      "区域",
      "区域按核心问题定义边界；父区域与划分维度用于检查层级是否可解释。",
      renderTable(
        ["ID", "名称", "父区域", "核心问题", "边界", "划分维度", "理由", "状态"],
        regionRows,
        "regions-table",
      ),
    ),
  );

  const entityRows = knowledge.entities.map((entity) => [
    el("code", null, entity.id),
    entity.name,
    entity.nature,
    index.get(entity.anchorRegionId)?.name ?? entity.anchorRegionId,
    entity.anchorBasis,
    entity.rationale,
    badge(entity.reviewStatus),
    entity.reviewNote ?? "",
  ]);
  app.append(
    section(
      "实体",
      "每个实体只记录一个默认锚点；锚点依据说明它主要解决什么问题，不表示排他分类。",
      renderTable(
        ["ID", "名称", "技术性质", "默认锚点", "锚点依据", "理由", "状态", "审核备注"],
        entityRows,
        "entities-table",
      ),
    ),
  );

  const relationRows = knowledge.relations.map((relation) => [
    el("code", null, relation.id),
    `${relation.family} / ${relation.predicate}`,
    `${index.get(relation.from)?.name ?? relation.from} → ${
      index.get(relation.to)?.name ?? relation.to
    }`,
    relation.scope,
    relation.necessity,
    relation.explanation,
    badge(relation.reviewStatus),
    relation.reviewNote ?? "",
  ]);
  app.append(
    section(
      "关系",
      "关系两端必须是实体；每条关系必须能读出谓词、方向、成立范围和必要性。",
      renderTable(
        ["ID", "家族 / 谓词", "方向", "成立范围", "必要性", "说明", "状态", "审核备注"],
        relationRows,
        "relations-table",
      ),
    ),
  );

  const cardRows = knowledge.cards.map((card) => [
    el("code", null, card.id),
    card.title,
    joinList(card.searchTerms),
    card.scenario,
    card.steps.map((step) => `${step.title}：${step.body}`).join("；"),
    card.entries
      .map((entry) => `${entry.label}（${entry.targetId}）`)
      .join("；"),
    badge(card.reviewStatus),
    `${card.notes}${card.reviewNote ? ` ${card.reviewNote}` : ""}`,
  ]);
  app.append(
    section(
      "搜索卡片",
      "卡片只引用已有区域或实体，不占永久空间位置；共同出现在卡片中不构成关系。",
      renderTable(
        ["ID", "标题", "搜索词", "场景", "步骤", "入口", "状态", "说明"],
        cardRows,
        "cards-table",
      ),
    ),
  );

  const footer = el("footer", "page-footer");
  footer.append(
    el(
      "p",
      null,
      "数据源：data/knowledge.json、data/layout.json。校验命令：node prototypes/universe-01/scripts/validate-data.mjs",
    ),
  );
  app.append(footer);

  app.dataset.testid = "review-ready";
}

loadKnowledge()
  .then(render)
  .catch((error) => {
    app.replaceChildren();
    const box = el("section", "error");
    box.append(
      el("h1", null, "数据加载失败"),
      el("p", null, error.message),
      el(
        "p",
        null,
        "请通过本地 HTTP 服务打开本页，例如：python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01",
      ),
    );
    app.append(box);
  });
