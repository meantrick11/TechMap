import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import {
  buildUniverseIndex,
  edgeLabel,
} from "../js/universe.js";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = join(scriptDir, "..");
const knowledge = JSON.parse(readFileSync(join(root, "data", "knowledge.json"), "utf8"));
const layout = JSON.parse(readFileSync(join(root, "data", "layout.json"), "utf8"));
const index = buildUniverseIndex(knowledge, layout);

const ids = (items) => items.map((item) => item.id).sort();
const focus = (id) => index.getFocusState(id);

const topDomains = [
  "theory-domain",
  "hardware-domain",
  "programming-domain",
  "os-domain",
  "network-domain",
  "data-retrieval",
  "software-domain",
  "ai",
  "hci-domain",
  "graphics-domain",
  "security-domain",
].sort();

const overview = focus(null);
assert.equal(overview.mode, "overview");
assert.deepEqual(ids(overview.visibleNodes), topDomains);
assert.equal(overview.visibleEntities.length, 0);
assert.equal(overview.edges.length, 8);
assert.equal(overview.displayDepth, 0);
assert.ok(overview.edges.every((edge) => edge.projected));

const ai = focus("ai");
assert.equal(ai.mode, "focus");
assert.equal(ai.displayDepth, 1);
assert.deepEqual(ai.focusRoots, new Set(["ai"]));
for (const expected of [
  "machine-learning",
  "knowledge-reasoning",
  "search-constraint",
  "planning-decision",
  "machine-perception",
]) {
  assert.ok(ids(ai.visibleNodes).includes(expected), `AI 聚焦应包含 ${expected}`);
}
assert.equal(ai.visibleEntities.length, 0);
assert.equal(ai.edges.length, 9);

const ml = focus("machine-learning");
assert.equal(ml.displayDepth, 2);
assert.deepEqual(
  ids(ml.visibleEntities),
  ["neural-network", "llm", "embedding", "diffusion-model"].sort(),
);
assert.ok(!ids(ml.visibleEntities).includes("transformer"));
assert.ok(!ids(ml.visibleEntities).includes("bert"));
assert.equal(ml.edges.length, 11);

const nn = focus("neural-network");
assert.equal(nn.displayDepth, 3);
assert.deepEqual(
  ids(nn.visibleEntities),
  [
    "neural-network",
    "transformer",
    "cnn",
    "rnn",
    "llm",
    "embedding",
    "diffusion-model",
  ].sort(),
);
assert.ok(!ids(nn.visibleEntities).includes("bert"));
assert.ok(!ids(nn.visibleEntities).includes("gpt"));
assert.equal(nn.edges.length, 14);

const transformer = focus("transformer");
assert.equal(transformer.displayDepth, 4);
assert.deepEqual(
  ids(transformer.visibleEntities),
  ["neural-network", "transformer", "cnn", "rnn", "bert", "gpt"].sort(),
);
assert.equal(transformer.edges.length, 16);

const bert = focus("bert");
assert.equal(bert.displayDepth, 4);
assert.deepEqual(
  ids(bert.visibleEntities),
  ["neural-network", "transformer", "bert", "gpt"].sort(),
);
assert.equal(bert.edges.length, 14);

const yolo = focus("yolo");
assert.equal(yolo.displayDepth, 4);
assert.deepEqual(
  ids(yolo.visibleEntities),
  ["computer-vision", "object-detection", "yolo"].sort(),
);
assert.ok(!ids(yolo.visibleEntities).includes("sam"));
assert.equal(yolo.edges.length, 9);

const ir = focus("information-retrieval");
assert.equal(ir.displayDepth, 2);
assert.equal(ir.visibleEntities.length, 8);
assert.equal(ir.edges.length, 14);

for (const level of [overview, ai, ml, nn, transformer, bert, yolo, ir]) {
  for (const edge of level.edges) {
    assert.notEqual(edge.from, edge.to);
    assert.ok(edge.relations.length >= 1);
    assert.ok(level.visibleNodeIds.has(edge.from), `edge from 不可见：${edge.from}`);
    assert.ok(level.visibleNodeIds.has(edge.to), `edge to 不可见：${edge.to}`);
  }
}

const ragLens = index.lensById.get("lens-rag");
const ragView = index.getLensView(ragLens);
assert.equal(ragView.mode, "lens");
assert.equal(ragView.displayDepth, 4);
assert.deepEqual(ragView.focusRoots, new Set(["ai", "data-retrieval"]));
assert.equal(ragView.edges.length, 5);
const rag = index.getLensState(ragLens);
assert.equal(rag.requiredDepth, 4);
assert.deepEqual(rag.entityIds.sort(), [
  "embedding",
  "vector-search",
  "reranking",
  "qdrant",
  "llm",
  "gpt",
].sort());
assert.equal(rag.relationIds.length, 5);
assert.equal(index.nodeById.has("lens-rag"), false);
assert.equal([...index.nodeById.values()].some((node) => /^rag$/i.test(node.name)), false);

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
  ["宇宙", "人工智能", "机器学习", "Neural Network", "Transformer", "BERT"],
);
assert.ok(index.relationsFor("bert").some((relation) => relation.id === "rel-bert-transformer"));
assert.ok(index.relationsFor("bert").some((relation) => relation.id === "rel-pytorch-bert"));
assert.equal(index.isAggregate("transformer"), true);
assert.equal(index.isAggregate("bert"), false);
assert.equal(index.rootIdOf("bert"), "ai");
assert.ok(index.aggregateMeta.get("ai").radius > 0);

console.log("Universe-02 v0.2 局部聚焦/投影测试");
console.log(JSON.stringify({
  overview: { nodes: overview.visibleNodes.length, entities: overview.visibleEntities.length, edges: overview.edges.length },
  ai: { nodes: ai.visibleNodes.length, entities: ai.visibleEntities.length, edges: ai.edges.length },
  ml: { entities: ids(ml.visibleEntities), edges: ml.edges.length },
  nn: { entities: ids(nn.visibleEntities), edges: nn.edges.length },
  transformer: { entities: ids(transformer.visibleEntities), edges: transformer.edges.length },
  rag: { nodes: ragView.visibleNodes.length, edges: ragView.edges.length },
}, null, 2));
console.log("\n结果：PASS");
