import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildUniverseIndex } from "../js/universe.js";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = join(scriptDir, "..");
const knowledge = JSON.parse(readFileSync(join(root, "data", "knowledge.json"), "utf8"));
const layout = JSON.parse(readFileSync(join(root, "data", "layout.json"), "utf8"));

const errors = [];
const warnings = [];
const fail = (message) => errors.push(message);
const warn = (message) => warnings.push(message);

const nodes = knowledge.nodes ?? [];
const relations = knowledge.relations ?? [];
const lenses = knowledge.lenses ?? [];
const allowedFamilies = new Set([
  "Classification",
  "Composition",
  "Foundation",
  "Dependency",
  "Association",
]);
const genericPredicates = new Set(["related_to", "related", "相关", "关联"]);

const nodeById = new Map();
for (const node of nodes) {
  if (!node.id) fail("节点缺少 id");
  if (nodeById.has(node.id)) fail(`节点 id 重复：${node.id}`);
  nodeById.set(node.id, node);
}
const relationById = new Map();
for (const relation of relations) {
  if (relationById.has(relation.id)) fail(`关系 id 重复：${relation.id}`);
  relationById.set(relation.id, relation);
}
const lensById = new Map();
for (const lens of lenses) {
  if (lensById.has(lens.id)) fail(`透镜 id 重复：${lens.id}`);
  lensById.set(lens.id, lens);
}

const childrenByParent = new Map(nodes.map((node) => [node.id, []]));
for (const node of nodes) {
  if (node.parentId) {
    if (!nodeById.has(node.parentId)) fail(`${node.id} 的 parentId 不存在：${node.parentId}`);
    if (node.parentId === node.id) fail(`${node.id} 不能以自身为父节点`);
    childrenByParent.get(node.parentId)?.push(node.id);
  }
  if (!["aggregate", "entity"].includes(node.kind)) fail(`${node.id} 的 kind 非法`);
  if (!["candidate", "approved"].includes(node.reviewStatus)) fail(`${node.id} 的 reviewStatus 非法`);
}

for (const node of nodes) {
  if (node.kind === "aggregate") {
    for (const field of ["coreQuestion", "boundary", "rationale"]) {
      if (!node[field]) fail(`聚合 ${node.id} 缺少 ${field}`);
    }
    if (layout.positions?.[node.id]) {
      warn(`匿名聚合 ${node.id} 不应有固定坐标；将使用派生质心`);
    }
  } else {
    for (const field of ["name", "nature", "definition", "rationale"]) {
      if (!node[field]) fail(`实体 ${node.id} 缺少 ${field}`);
    }
    if (!Array.isArray(node.aliases)) fail(`实体 ${node.id} 的 aliases 必须是数组`);
    if (!layout.positions?.[node.id]) fail(`实体 ${node.id} 缺少固定坐标`);
    if (node.isAggregate && (childrenByParent.get(node.id)?.length ?? 0) === 0) {
      fail(`实体 ${node.id} 标记为聚合体但没有子节点`);
    }
    if (!node.isAggregate && (childrenByParent.get(node.id)?.length ?? 0) > 0) {
      fail(`实体 ${node.id} 有子节点但未标记 isAggregate`);
    }
  }
}

for (const node of nodes) {
  if (layout.positions?.[node.id]) {
    for (const axis of ["x", "y", "z"]) {
      const value = layout.positions[node.id][axis];
      if (typeof value !== "number" || !Number.isFinite(value)) {
        fail(`${node.id} 的坐标 ${axis} 不是有限数字`);
      }
    }
  }
}

for (const relation of relations) {
  if (!allowedFamilies.has(relation.family)) fail(`${relation.id} 关系家族非法`);
  if (genericPredicates.has(String(relation.predicate).toLowerCase())) {
    fail(`${relation.id} 使用了泛化谓词`);
  }
  for (const field of ["predicate", "direction", "scope", "necessity", "explanation"]) {
    if (!relation[field]) fail(`${relation.id} 缺少 ${field}`);
  }
  if (!nodeById.has(relation.from)) fail(`${relation.id} 的 from 不存在`);
  if (!nodeById.has(relation.to)) fail(`${relation.id} 的 to 不存在`);
  if (relation.from === relation.to) fail(`${relation.id} 不能连接自身`);
  for (const endpoint of ["from", "to"]) {
    const node = nodeById.get(relation[endpoint]);
    if (node && node.kind !== "entity") {
      fail(`${relation.id} 的 ${endpoint} 不是实体：${node.id}`);
    }
  }
  if (!["candidate", "approved"].includes(relation.reviewStatus)) {
    fail(`${relation.id} 的 reviewStatus 非法`);
  }
}

for (const lens of lenses) {
  if (!lens.title || !lens.scenario || !lens.notes) fail(`透镜 ${lens.id} 缺少标题/场景/说明`);
  if (!Array.isArray(lens.searchTerms) || lens.searchTerms.length === 0) fail(`透镜 ${lens.id} 缺少 searchTerms`);
  if (!Array.isArray(lens.steps) || lens.steps.length === 0) fail(`透镜 ${lens.id} 缺少 steps`);
  if (!Array.isArray(lens.entityIds) || lens.entityIds.length === 0) fail(`透镜 ${lens.id} 缺少 entityIds`);
  if (!Array.isArray(lens.relationIds)) fail(`透镜 ${lens.id} 的 relationIds 必须是数组`);
  for (const id of lens.entityIds) {
    const node = nodeById.get(id);
    if (!node) fail(`透镜 ${lens.id} 引用不存在的实体：${id}`);
    else if (node.kind !== "entity") fail(`透镜 ${lens.id} 引用了非实体：${id}`);
  }
  for (const id of lens.relationIds) {
    if (!relationById.has(id)) fail(`透镜 ${lens.id} 引用不存在的关系：${id}`);
  }
}

const forbiddenPermanent = nodes.filter(
  (node) =>
    /^rag$/i.test(node.id) ||
    /^rag$/i.test(node.name) ||
    /^agent$/i.test(node.id) ||
    /^agent$/i.test(node.name),
);
if (forbiddenPermanent.length > 0) {
  fail(`RAG/Agent 不应拥有永久节点：${forbiddenPermanent.map((node) => node.id).join(", ")}`);
}

if (!lensById.has("lens-rag")) fail("缺少 RAG 透镜");

try {
  const index = buildUniverseIndex(knowledge, layout);
  for (const node of nodes) {
    const position = index.positionOf(node.id);
    if (!position || !Number.isFinite(position.x) || !Number.isFinite(position.y) || !Number.isFinite(position.z)) {
      fail(`${node.id} 无法得到有限位置`);
    }
  }
} catch (error) {
  fail(`聚合树或坐标派生失败：${error.message}`);
}

const entityCount = nodes.filter((node) => node.kind === "entity").length;
const aggregateCount = nodes.filter((node) => node.kind === "aggregate").length;
const reifiedCount = nodes.filter((node) => node.kind === "entity" && node.isAggregate).length;

console.log("Universe-02 数据校验");
console.log(JSON.stringify({
  nodes: nodes.length,
  entities: entityCount,
  anonymousAggregates: aggregateCount,
  reifiedAggregates: reifiedCount,
  relations: relations.length,
  lenses: lenses.length,
}, null, 2));

if (warnings.length) {
  console.log("\n警告：");
  for (const warning of warnings) console.log(`- ${warning}`);
}
if (errors.length) {
  console.error("\n错误：");
  for (const error of errors) console.error(`- ${error}`);
  process.exitCode = 1;
} else {
  console.log("\n结果：PASS");
}
