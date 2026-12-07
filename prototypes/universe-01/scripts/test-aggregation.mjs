import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildAggregationIndex,
  getFocusState,
} from "../js/aggregation.js";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const knowledge = JSON.parse(
  readFileSync(join(scriptDir, "..", "data", "knowledge.json"), "utf8"),
);
const index = buildAggregationIndex(knowledge);

function state(focusId) {
  return getFocusState(index, focusId);
}

function names(items) {
  return items.map((item) => item.name).sort();
}

function edgeCount(stateValue) {
  return stateValue.edges.length;
}

const universe = state(null);
assert.equal(universe.isUniverse, true);
assert.equal(universe.visibleRegions.length, 6);
assert.equal(universe.visibleEntities.length, 0);
assert.equal(edgeCount(universe), 1);
assert.deepEqual(
  universe.visibleRegions.map((region) => region.id).sort(),
  [
    "region-ai",
    "region-data",
    "region-infrastructure",
    "region-programming",
    "region-software-engineering",
    "region-systems",
  ].sort(),
);
assert.match(universe.edges[0].predicate, /运行依赖/);
assert.equal(universe.edges[0].kind, "summary");

const ai = state("region-ai");
assert.deepEqual(
  names(ai.visibleRegions),
  [
    "人工智能",
    "基础设施",
    "数据技术",
    "机器学习",
    "编程语言",
    "自然语言处理",
    "计算机基础",
    "计算机视觉",
    "软件工程",
  ].sort(),
);
assert.deepEqual(ai.visibleEntities.map((entity) => entity.id), [
  "entity-pytorch",
]);
assert.equal(edgeCount(ai), 3);
assert.ok(
  ai.edges.some(
    (edge) =>
      edge.kind === "summary" && edge.predicate === "采用编码器结构",
  ),
);
assert.ok(
  ai.edges.some((edge) => edge.predicate === "可用于实现"),
);
assert.ok(
  !ai.visibleEntities.some((entity) =>
    ["entity-bert", "entity-transformer", "entity-yolo"].includes(entity.id),
  ),
);

const ml = state("region-machine-learning");
assert.ok(ml.visibleRegions.some((region) => region.id === "region-deep-learning"));
assert.equal(ml.visibleEntities.length, 0);
assert.equal(edgeCount(ml), 2);
assert.ok(
  !ml.visibleEntities.some((entity) => entity.id === "entity-transformer"),
);

const dl = state("region-deep-learning");
assert.deepEqual(dl.visibleEntities.map((entity) => entity.id), [
  "entity-transformer",
]);
assert.equal(edgeCount(dl), 2);

const nlp = state("region-nlp");
assert.deepEqual(nlp.visibleEntities.map((entity) => entity.id).sort(), [
  "entity-bert",
  "entity-llm",
]);
assert.equal(edgeCount(nlp), 3);

const cv = state("region-cv");
assert.ok(cv.visibleRegions.some((region) => region.id === "region-object-detection"));
assert.ok(
  cv.visibleRegions.some((region) => region.id === "region-image-segmentation"),
);
assert.equal(cv.visibleEntities.length, 0);
assert.equal(edgeCount(cv), 1);

const od = state("region-object-detection");
assert.deepEqual(od.visibleEntities.map((entity) => entity.id), ["entity-yolo"]);
const seg = state("region-image-segmentation");
assert.deepEqual(seg.visibleEntities.map((entity) => entity.id), ["entity-sam"]);

const data = state("region-data");
assert.deepEqual(data.visibleEntities.map((entity) => entity.id), [
  "entity-information-retrieval",
]);
const programming = state("region-programming");
assert.deepEqual(programming.visibleEntities.map((entity) => entity.id), [
  "entity-python",
]);

for (const focused of [universe, ai, ml, dl, nlp, cv, od, seg, data, programming]) {
  for (const edge of focused.edges) {
    assert.notDeepEqual(edge.from, edge.to);
    assert.ok(edge.relations.length >= 1);
    assert.ok(edge.predicate.length > 0);
  }
}

assert.deepEqual(
  state("region-ai").breadcrumb.map((crumb) => crumb.name),
  ["宇宙", "人工智能"],
);
assert.deepEqual(
  state("region-machine-learning").breadcrumb.map((crumb) => crumb.name),
  ["宇宙", "人工智能", "机器学习"],
);
assert.deepEqual(
  state("region-deep-learning").breadcrumb.map((crumb) => crumb.name),
  ["宇宙", "人工智能", "机器学习", "深度学习"],
);

console.log("Universe 原型 01 聚合逻辑校验");
console.log(
  JSON.stringify(
    {
      universe: {
        regions: universe.visibleRegions.length,
        entities: universe.visibleEntities.length,
        edges: universe.edges.length,
      },
      ai: {
        regions: ai.visibleRegions.length,
        entities: ai.visibleEntities.map((entity) => entity.id),
        edges: ai.edges.map((edge) => edge.predicate),
      },
      ml: {
        regions: names(ml.visibleRegions),
        entities: ml.visibleEntities.length,
        edges: ml.edges.map((edge) => edge.predicate),
      },
    },
    null,
    2,
  ),
);
console.log("\n结果：PASS");
