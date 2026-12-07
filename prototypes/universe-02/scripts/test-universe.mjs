import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildUniverseIndex,
  depthForRatio,
  edgeLabel,
} from "../js/universe.js";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = join(scriptDir, "..");
const knowledge = JSON.parse(readFileSync(join(root, "data", "knowledge.json"), "utf8"));
const layout = JSON.parse(readFileSync(join(root, "data", "layout.json"), "utf8"));
const index = buildUniverseIndex(knowledge, layout);

const ids = (items) => items.map((item) => item.id).sort();
const state = (depth) => index.getScaleState(depth);

const universe = state(0);
assert.deepEqual(ids(universe.visibleNodes), [
  "ai",
  "ai-engineering",
  "data-retrieval",
].sort());
assert.equal(universe.visibleEntities.length, 0);
assert.equal(universe.edges.length, 3);
assert.ok(universe.edges.every((edge) => edge.projected));
assert.ok(
  universe.edges.some(
    (edge) =>
      edge.from === "ai" &&
      edge.to === "data-retrieval" &&
      edge.relations.length === 1,
  ),
);
assert.ok(
  universe.edges.some(
    (edge) =>
      edge.from === "data-retrieval" &&
      edge.to === "ai" &&
      edge.relations.length === 1,
  ),
);
assert.ok(
  universe.edges.some(
    (edge) =>
      [edge.from, edge.to].sort().join("|") ===
        ["ai", "ai-engineering"].sort().join("|") &&
      edge.relations.length === 4,
  ),
);

const level1 = state(1);
assert.deepEqual(ids(level1.visibleEntities), [
  "computer-vision",
  "hugging-face",
  "information-retrieval",
  "pytorch",
  "tensorflow",
].sort());
assert.ok(level1.visibleNodes.some((node) => node.id === "machine-learning"));
assert.equal(level1.edges.length, 5);
assert.ok(
  !level1.edges.some((edge) =>
    [edge.from, edge.to].some((id) =>
      ["cnn", "rnn", "transformer", "bert", "gpt", "yolo", "sam"].includes(id),
    ),
  ),
);

const level2 = state(2);
assert.ok(
  !ids(level2.visibleEntities).some((id) =>
    [
      "cnn",
      "rnn",
      "transformer",
      "bert",
      "gpt",
      "yolo",
      "sam",
      "fine-tuning",
      "lora",
      "rlhf",
    ].includes(id),
  ),
);
assert.ok(ids(level2.visibleEntities).includes("neural-network"));
assert.ok(ids(level2.visibleEntities).includes("vector-search"));
assert.ok(ids(level2.visibleEntities).includes("object-detection"));
assert.ok(
  !level2.edges.some((edge) =>
    [edge.from, edge.to].some((id) =>
      ["cnn", "rnn", "transformer", "bert", "gpt", "yolo", "sam"].includes(id),
    ),
  ),
);

const level3 = state(3);
for (const expected of ["cnn", "rnn", "transformer", "yolo", "sam", "fine-tuning", "lora", "rlhf"]) {
  assert.ok(ids(level3.visibleEntities).includes(expected), `depth3 应包含 ${expected}`);
}
assert.ok(!ids(level3.visibleEntities).includes("bert"));
assert.ok(!ids(level3.visibleEntities).includes("gpt"));
assert.ok(
  !level3.edges.some((edge) =>
    [edge.from, edge.to].some((id) => ["bert", "gpt"].includes(id)),
  ),
);
assert.ok(
  level3.edges.some(
    (edge) =>
      [edge.from, edge.to].sort().join("|") ===
        ["llm", "transformer"].sort().join("|") &&
      edge.projected,
  ),
);

const level4 = state(4);
assert.equal(level4.visibleEntities.length, 26);
assert.equal(level4.visibleNodes.length, 31);
assert.equal(level4.edges.length, knowledge.relations.length);
assert.ok(level4.edges.every((edge) => !edge.projected));

for (const level of [universe, level1, level2, level3, level4]) {
  for (const edge of level.edges) {
    assert.notEqual(edge.from, edge.to);
    assert.ok(edge.relations.length >= 1);
  }
}

const ragLens = index.lensById.get("lens-rag");
const rag = index.getLensState(ragLens);
assert.equal(rag.requiredDepth, 4);
assert.ok(rag.entityIds.includes("embedding"));
assert.ok(rag.entityIds.includes("vector-search"));
assert.ok(rag.entityIds.includes("reranking"));
assert.ok(rag.entityIds.includes("qdrant"));
assert.ok(rag.entityIds.includes("llm"));
assert.ok(rag.entityIds.includes("gpt"));
assert.equal(rag.relationIds.length, 5);
assert.equal(index.nodeById.has("lens-rag"), false);
assert.equal([...index.nodeById.values()].some((node) => /^rag$/i.test(node.name)), false);

assert.equal(depthForRatio(1), 0);
assert.equal(depthForRatio(0.8), 1);
assert.equal(depthForRatio(0.55), 2);
assert.equal(depthForRatio(0.4), 3);
assert.equal(depthForRatio(0.2), 4);

assert.equal(
  edgeLabel({
    family: "Association",
    relations: [{ predicate: "采用编码器结构" }, { predicate: "采用编码器结构" }],
  }),
  "采用编码器结构 ×2",
);
assert.equal(
  edgeLabel({
    family: "Association",
    relations: [{ predicate: "采用编码器结构" }, { predicate: "可用于实现" }],
  }),
  "Association ×2",
);

assert.deepEqual(
  index.breadcrumbFor("bert").map((crumb) => crumb.name),
  ["宇宙", "AI", "机器学习", "Neural Network", "Transformer", "BERT"],
);
assert.ok(index.relationsFor("bert").some((relation) => relation.id === "rel-bert-transformer"));
assert.ok(index.relationsFor("bert").some((relation) => relation.id === "rel-pytorch-bert"));
assert.equal(index.isAggregate("transformer"), true);
assert.equal(index.isAggregate("bert"), false);
assert.ok(index.aggregateMeta.get("ai").radius > 0);
assert.ok(Number.isFinite(index.positionOf("ai").x));
assert.ok(Number.isFinite(index.positionOf("machine-learning").z));

console.log("Universe-02 聚合/投影测试");
console.log(JSON.stringify({
  depth0: { nodes: universe.visibleNodes.length, entities: universe.visibleEntities.length, edges: universe.edges.length },
  depth1: { nodes: level1.visibleNodes.length, entities: level1.visibleEntities.length, edges: level1.edges.length },
  depth2: { nodes: level2.visibleNodes.length, entities: level2.visibleEntities.length, edges: level2.edges.length },
  depth3: { nodes: level3.visibleNodes.length, entities: level3.visibleEntities.length, edges: level3.edges.length },
  depth4: { nodes: level4.visibleNodes.length, entities: level4.visibleEntities.length, edges: level4.edges.length },
  ragLens: rag,
}, null, 2));
console.log("\n结果：PASS");
