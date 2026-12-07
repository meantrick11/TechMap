import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const prototypeDir = join(scriptDir, "..");
const knowledgePath = join(prototypeDir, "data", "knowledge.json");
const layoutPath = join(prototypeDir, "data", "layout.json");

const knowledge = JSON.parse(readFileSync(knowledgePath, "utf8"));
const layout = JSON.parse(readFileSync(layoutPath, "utf8"));

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const regions = knowledge.regions ?? [];
const entities = knowledge.entities ?? [];
const relations = knowledge.relations ?? [];
const cards = knowledge.cards ?? [];
const positions = layout.positions ?? {};

const allowedStatuses = new Set(["candidate", "approved"]);
const allowedFamilies = new Set([
  "Classification",
  "Composition",
  "Foundation",
  "Dependency",
  "Association",
]);
const genericPredicates = new Set([
  "related_to",
  "related",
  "相关",
  "关联",
  "有关",
]);

for (const [key, value] of Object.entries({
  regions,
  entities,
  relations,
  cards,
})) {
  if (!Array.isArray(value)) fail(`knowledge.${key} 必须是数组`);
}

const byId = new Map();
for (const [label, items] of [
  ["region", regions],
  ["entity", entities],
  ["relation", relations],
  ["card", cards],
]) {
  for (const item of items) {
    if (!item.id) {
      fail(`${label} 缺少 id`);
      continue;
    }
    if (byId.has(item.id)) {
      fail(`${label} id 重复：${item.id}`);
      continue;
    }
    byId.set(item.id, { ...item, __type: label });
  }
}

function requireText(item, field, context) {
  if (typeof item[field] !== "string" || item[field].trim() === "") {
    fail(`${context} 缺少非空字段 ${field}`);
  }
}

function requireStatus(item, context) {
  if (!allowedStatuses.has(item.reviewStatus)) {
    fail(`${context} 的 reviewStatus 非法：${item.reviewStatus}`);
  }
}

const regionById = new Map(regions.map((region) => [region.id, region]));
const entityById = new Map(entities.map((entity) => [entity.id, entity]));

for (const region of regions) {
  const context = `区域 ${region.id}`;
  requireText(region, "name", context);
  requireText(region, "coreQuestion", context);
  requireText(region, "dimension", context);
  requireText(region, "rationale", context);
  requireStatus(region, context);

  if (
    !region.boundary ||
    !Array.isArray(region.boundary.include) ||
    !Array.isArray(region.boundary.exclude) ||
    region.boundary.include.length === 0 ||
    region.boundary.exclude.length === 0
  ) {
    fail(`${context} 必须记录非空的 boundary.include 和 boundary.exclude`);
  }

  if (region.parentId !== null) {
    if (!regionById.has(region.parentId)) {
      fail(`${context} 的 parentId 不存在：${region.parentId}`);
    }
    if (region.parentId === region.id) {
      fail(`${context} 不能以自身为父区域`);
    }
  }
}

for (const entity of entities) {
  const context = `实体 ${entity.id}`;
  requireText(entity, "name", context);
  requireText(entity, "nature", context);
  requireText(entity, "definition", context);
  requireText(entity, "anchorBasis", context);
  requireText(entity, "rationale", context);
  requireStatus(entity, context);

  if (!Array.isArray(entity.aliases)) {
    fail(`${context} 的 aliases 必须是数组`);
  }
  if (!entity.anchorRegionId || !regionById.has(entity.anchorRegionId)) {
    fail(`${context} 的默认锚点不存在：${entity.anchorRegionId}`);
  }
}

const entityNames = new Map();
for (const entity of entities) {
  if (entityNames.has(entity.name)) {
    fail(`实体名称重复：${entity.name}`);
  }
  entityNames.set(entity.name, entity.id);
}

for (const relation of relations) {
  const context = `关系 ${relation.id}`;
  requireText(relation, "predicate", context);
  requireText(relation, "direction", context);
  requireText(relation, "scope", context);
  requireText(relation, "necessity", context);
  requireText(relation, "explanation", context);
  requireStatus(relation, context);

  if (!allowedFamilies.has(relation.family)) {
    fail(`${context} 的关系家族非法：${relation.family}`);
  }
  if (genericPredicates.has(String(relation.predicate).toLowerCase())) {
    fail(`${context} 使用了泛化谓词：${relation.predicate}`);
  }
  if (!entityById.has(relation.from)) {
    fail(`${context} 的 from 不是已存在实体：${relation.from}`);
  }
  if (!entityById.has(relation.to)) {
    fail(`${context} 的 to 不是已存在实体：${relation.to}`);
  }
  if (relation.from === relation.to) {
    fail(`${context} 不能连接自身`);
  }
}

const relationKeys = new Set();
for (const relation of relations) {
  const key = [
    relation.family,
    relation.predicate,
    relation.from,
    relation.to,
  ].join("|");
  if (relationKeys.has(key)) {
    fail(`关系重复：${key}`);
  }
  relationKeys.add(key);
}

for (const relation of relations) {
  const reverse = relations.find(
    (candidate) =>
      candidate.id !== relation.id &&
      candidate.family === relation.family &&
      candidate.from === relation.to &&
      candidate.to === relation.from &&
      candidate.predicate === relation.predicate,
  );
  if (reverse) {
    warn(
      `关系 ${relation.id} 与 ${reverse.id} 为同谓词反向关系；请确认是否应只保留一个方向`,
    );
  }
}

for (const card of cards) {
  const context = `卡片 ${card.id}`;
  requireText(card, "title", context);
  requireText(card, "scenario", context);
  requireText(card, "notes", context);
  requireStatus(card, context);

  if (!Array.isArray(card.searchTerms) || card.searchTerms.length === 0) {
    fail(`${context} 至少需要一个 searchTerms`);
  }
  if (!Array.isArray(card.steps) || card.steps.length === 0) {
    fail(`${context} 至少需要一个步骤`);
  }
  if (!Array.isArray(card.entries) || card.entries.length === 0) {
    fail(`${context} 至少需要一个入口`);
  }
  for (const entry of card.entries ?? []) {
    if (!byId.has(entry.targetId)) {
      fail(`${context} 的入口目标不存在：${entry.targetId}`);
    }
    if (!entry.label) {
      fail(`${context} 的入口 ${entry.targetId} 缺少 label`);
    }
  }
}

for (const region of regions) {
  const hasChildRegion = regions.some((child) => child.parentId === region.id);
  const hasEntity = entities.some(
    (entity) => entity.anchorRegionId === region.id,
  );
  if (!hasChildRegion && !hasEntity) {
    warn(`区域 ${region.id} 当前没有子区域或实体；如为宏观定位点请保留说明`);
  }
}

for (const entity of entities) {
  const anchor = regionById.get(entity.anchorRegionId);
  if (anchor && regions.some((child) => child.parentId === anchor.id)) {
    warn(
      `实体 ${entity.id} 直接锚定在仍有子区域的 ${anchor.id}；请确认这是有意的外部入口`,
    );
  }
}

const missingPositions = [];
for (const item of [...regions, ...entities]) {
  const position = positions[item.id];
  if (!position) {
    missingPositions.push(item.id);
    continue;
  }
  for (const axis of ["x", "y", "z"]) {
    if (typeof position[axis] !== "number" || !Number.isFinite(position[axis])) {
      fail(`${item.id} 的坐标 ${axis} 不是有限数字`);
    }
  }
}
if (missingPositions.length > 0) {
  fail(`缺少稳定坐标：${missingPositions.join(", ")}`);
}

const knownLayoutIds = new Set([...regions, ...entities].map((item) => item.id));
for (const id of Object.keys(positions)) {
  if (!knownLayoutIds.has(id)) {
    warn(`layout.json 中存在未知 ID：${id}`);
  }
}

const approvedRegions = regions.filter(
  (region) => region.reviewStatus === "approved",
);
const approvedEntities = entities.filter(
  (entity) => entity.reviewStatus === "approved",
);
const approvedRelations = relations.filter(
  (relation) => relation.reviewStatus === "approved",
);
const approvedCards = cards.filter((card) => card.reviewStatus === "approved");

for (const region of approvedRegions) {
  if (
    region.parentId !== null &&
    regionById.get(region.parentId)?.reviewStatus !== "approved"
  ) {
    fail(`已审核区域 ${region.id} 的父区域未审核`);
  }
}
for (const entity of approvedEntities) {
  if (regionById.get(entity.anchorRegionId)?.reviewStatus !== "approved") {
    fail(`已审核实体 ${entity.id} 的锚点区域未审核`);
  }
}
for (const relation of approvedRelations) {
  if (
    entityById.get(relation.from)?.reviewStatus !== "approved" ||
    entityById.get(relation.to)?.reviewStatus !== "approved"
  ) {
    fail(`已审核关系 ${relation.id} 的端点未审核`);
  }
}
for (const card of approvedCards) {
  for (const entry of card.entries ?? []) {
    if (byId.get(entry.targetId)?.reviewStatus !== "approved") {
      fail(`已审核卡片 ${card.id} 的入口 ${entry.targetId} 未审核`);
    }
  }
}

const ragLike = [...regions, ...entities].filter(
  (item) =>
    /rag/i.test(item.id) ||
    /rag/i.test(item.name) ||
    item.name.includes("检索增强生成"),
);
if (ragLike.length > 0) {
  fail(
    `RAG 不应成为区域或实体，只应作为卡片：${ragLike
      .map((item) => item.id)
      .join(", ")}`,
  );
}

const ragCard = cards.find((card) => card.id === "card-rag");
if (!ragCard) {
  fail("缺少路径 1 所需的 card-rag");
} else {
  const entryTargets = new Set(
    (ragCard.entries ?? []).map((entry) => entry.targetId),
  );
  for (const required of ["entity-information-retrieval", "entity-llm"]) {
    if (!entryTargets.has(required)) {
      fail(`card-rag 缺少入口：${required}`);
    }
  }
}

const requiredEntities = new Set([
  "entity-bert",
  "entity-transformer",
  "entity-pytorch",
  "entity-yolo",
  "entity-sam",
]);
for (const id of requiredEntities) {
  if (!entityById.has(id)) fail(`缺少路径所需实体：${id}`);
}
if (entityById.get("entity-yolo")?.anchorRegionId !== "region-object-detection") {
  fail("entity-yolo 应锚定在 region-object-detection");
}
if (
  entityById.get("entity-sam")?.anchorRegionId !== "region-image-segmentation"
) {
  fail("entity-sam 应锚定在 region-image-segmentation");
}

const bertTransformer = relations.find(
  (relation) =>
    relation.from === "entity-bert" &&
    relation.to === "entity-transformer" &&
    relation.family === "Association",
);
if (!bertTransformer) {
  fail("缺少 BERT → Transformer 的 Association 关系");
}

const pytorchBert = relations.find(
  (relation) =>
    relation.from === "entity-pytorch" &&
    relation.to === "entity-bert" &&
    relation.family === "Association" &&
    relation.necessity === "可选",
);
if (!pytorchBert) {
  fail("缺少 PyTorch → BERT 的可选 Association 关系");
}

const summary = {
  regions: regions.length,
  entities: entities.length,
  relations: relations.length,
  cards: cards.length,
  approved: {
    regions: approvedRegions.length,
    entities: approvedEntities.length,
    relations: approvedRelations.length,
    cards: approvedCards.length,
  },
};

console.log("Universe 原型 01 数据校验");
console.log(JSON.stringify(summary, null, 2));

if (warnings.length > 0) {
  console.log("\n警告：");
  for (const message of warnings) console.log(`- ${message}`);
}

if (errors.length > 0) {
  console.error("\n错误：");
  for (const message of errors) console.error(`- ${message}`);
  process.exitCode = 1;
} else {
  console.log("\n结果：PASS");
}
