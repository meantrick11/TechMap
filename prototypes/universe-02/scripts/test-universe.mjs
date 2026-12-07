import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { buildUniverseIndex, edgeLabel } from "../js/universe.js";

const scriptDir = dirname(fileURLToPath(import.meta.url));
const root = join(scriptDir, "..");
const knowledge = JSON.parse(readFileSync(join(root, "data", "knowledge.json"), "utf8"));
const layout = JSON.parse(readFileSync(join(root, "data", "layout.json"), "utf8"));
const index = buildUniverseIndex(knowledge, layout);

const ids = (items) => items.map((item) => item.id).sort();
const focus = (id, depth = null) => index.getFocusState(id, depth);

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

const assertEdgesVisible = (state, label) => {
  for (const edge of state.edges) {
    assert.notEqual(edge.from, edge.to, `${label} 存在自环边`);
    assert.ok(edge.relations.length >= 1, `${label} 边没有底层关系`);
    assert.ok(state.visibleNodeIds.has(edge.from), `${label} edge from 不可见：${edge.from}`);
    assert.ok(state.visibleNodeIds.has(edge.to), `${label} edge to 不可见：${edge.to}`);
  }
};

const overview = focus(null);
assert.equal(overview.mode, "overview");
assert.deepEqual(ids(overview.visibleNodes), topDomains);
assert.equal(overview.visibleEntities.length, 0);
assert.equal(overview.edges.length, 8);
assert.equal(overview.displayDepth, 0);
assert.ok(overview.edges.every((edge) => edge.projected));

const ai = focus("ai");
assert.equal(ai.displayDepth, 1);
assert.deepEqual(ai.focusRoots, new Set(["ai"]));
assert.equal(ai.visibleNodes.length, 7);
assert.equal(ai.visibleEntities.length, 0);
assert.equal(ai.edges.length, 3);
assert.ok(ids(ai.visibleNodes).includes("machine-learning"));
assert.ok(ids(ai.visibleNodes).includes("language-generation"));
assert.ok(!ids(ai.visibleNodes).includes("llm"));
assert.ok(!ids(ai.visibleNodes).includes("theory-domain"));

const aiZoomIn = focus("ai", 2);
assert.equal(aiZoomIn.visibleNodes.length, 19);
assert.equal(aiZoomIn.visibleEntities.length, 8);
assert.ok(ids(aiZoomIn.visibleEntities).includes("neural-network"));
assert.ok(!ids(aiZoomIn.visibleEntities).includes("bert"));

const ml = focus("machine-learning");
assert.equal(ml.displayDepth, 2);
assert.deepEqual(ids(ml.visibleNodes), [
  "machine-learning",
  "neural-network",
  "representation-learning",
  "training-adaptation",
].sort());
assert.deepEqual(ids(ml.visibleEntities), ["neural-network"]);
assert.ok(!ml.visibleNodeIds.has("ai"), "机器学习聚焦不显示上层 AI 或它的光圈");
assert.ok(!ml.visibleNodeIds.has("language-generation"), "机器学习聚焦不显示同级兄弟聚合");
assert.equal(ml.edges.length, 0);

const mlZoomOut = focus("machine-learning", 1);
assert.equal(mlZoomOut.displayDepth, 1);
assert.equal(mlZoomOut.visibleNodes.length, 7);
assert.equal(mlZoomOut.visibleEntities.length, 0);
assert.ok(mlZoomOut.visibleNodeIds.has("ai"), "缩小后上层 AI 应重新出现");
assert.ok(!mlZoomOut.visibleNodeIds.has("neural-network"), "缩小后机器学习子节点应收起");

const mlOverview = focus("machine-learning", 0);
assert.deepEqual(ids(mlOverview.visibleNodes), topDomains);
assert.equal(mlOverview.visibleEntities.length, 0);

const mlZoomIn = focus("machine-learning", 3);
assert.equal(mlZoomIn.displayDepth, 3);
assert.equal(mlZoomIn.visibleNodes.length, 11);
assert.deepEqual(
  ids(mlZoomIn.visibleEntities),
  ["neural-network", "transformer", "cnn", "rnn", "embedding", "fine-tuning", "lora", "rlhf"].sort(),
);
assert.ok(ids(mlZoomIn.visibleEntities).includes("transformer"));

const language = focus("language-generation");
assert.equal(language.displayDepth, 2);
assert.deepEqual(ids(language.visibleNodes), [
  "generative-models",
  "language-generation",
  "language-models",
].sort());
assert.equal(language.visibleEntities.length, 0);

const languageModels = focus("language-models");
assert.equal(languageModels.displayDepth, 3);
assert.deepEqual(ids(languageModels.visibleNodes), [
  "language-models",
  "bert",
  "gpt",
  "llm",
].sort());
assert.deepEqual(ids(languageModels.visibleEntities), ["bert", "gpt", "llm"].sort());

const nn = focus("neural-network");
assert.equal(nn.displayDepth, 3);
assert.deepEqual(ids(nn.visibleNodes), [
  "neural-network",
  "transformer",
  "cnn",
  "rnn",
].sort());
assert.deepEqual(ids(nn.visibleEntities), ["neural-network", "transformer", "cnn", "rnn"].sort());
assert.ok(!nn.visibleNodeIds.has("machine-learning"), "Neural Network 聚焦不显示上层机器学习");

const transformer = focus("transformer");
assert.equal(transformer.displayDepth, 4);
assert.deepEqual(ids(transformer.visibleEntities), [
  "neural-network",
  "transformer",
  "cnn",
  "rnn",
  "bert",
  "gpt",
].sort());
assert.deepEqual(ids([...transformer.contextIds].map((id) => index.nodeById.get(id))), ["bert", "gpt"].sort());
assert.ok(
  transformer.edges.some((edge) => edge.relations.some((relation) => relation.id === "rel-bert-transformer")),
  "Transformer 聚焦应保留 BERT → Transformer 关系",
);
assert.ok(!transformer.visibleNodeIds.has("machine-learning"));

const bert = focus("bert");
assert.equal(bert.displayDepth, 4);
assert.deepEqual(ids(bert.visibleNodes), [
  "bert",
  "gpt",
  "language-models",
  "llm",
  "transformer",
].sort());
assert.deepEqual(ids(bert.visibleEntities), ["bert", "gpt", "llm", "transformer"].sort());
assert.deepEqual([...bert.contextIds], ["transformer"]);
assert.ok(
  bert.edges.some((edge) => edge.relations.some((relation) => relation.id === "rel-bert-transformer")),
  "BERT 聚焦应保留投影后的 BERT → Transformer 关系",
);
assert.ok(!bert.visibleNodeIds.has("ai"));
assert.ok(!bert.visibleNodeIds.has("machine-learning"));

const generative = focus("generative-models");
assert.equal(generative.displayDepth, 3);
assert.deepEqual(ids(generative.visibleNodes), ["diffusion-model", "generative-models"].sort());
assert.deepEqual(ids(generative.visibleEntities), ["diffusion-model"]);

for (const [label, level] of [
  ["overview", overview],
  ["ai", ai],
  ["ai-zoom", aiZoomIn],
  ["ml", ml],
  ["ml-out", mlZoomOut],
  ["ml-in", mlZoomIn],
  ["language", language],
  ["language-models", languageModels],
  ["nn", nn],
  ["transformer", transformer],
  ["bert", bert],
  ["generative", generative],
]) {
  assertEdgesVisible(level, label);
}

const ragLens = index.lensById.get("lens-rag");
const ragView = index.getLensView(ragLens);
assert.equal(ragView.mode, "lens");
assert.equal(ragView.displayDepth, 4);
assert.deepEqual(ragView.focusRoots, new Set(["ai", "data-retrieval"]));
assert.equal(ragView.edges.length, 5);
const rag = index.getLensState(ragLens);
assert.equal(rag.requiredDepth, 3);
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
  ["宇宙", "人工智能", "语言与生成", "语言模型", "BERT"],
);
assert.ok(index.relationsFor("bert").some((relation) => relation.id === "rel-bert-transformer"));
assert.ok(index.relationsFor("bert").some((relation) => relation.id === "rel-pytorch-bert"));
assert.equal(index.isAggregate("neural-network"), true);
assert.equal(index.isAggregate("transformer"), false);
assert.equal(index.isAggregate("bert"), false);
assert.equal(index.rootIdOf("bert"), "ai");
assert.ok(index.aggregateMeta.get("ai").radius > 0);

console.log("Universe-02 v0.4 局部聚焦 / 缩放尺度测试");
console.log(JSON.stringify({
  overview: { nodes: overview.visibleNodes.length, entities: overview.visibleEntities.length, edges: overview.edges.length },
  ai: { nodes: ai.visibleNodes.length, entities: ai.visibleEntities.length, edges: ai.edges.length },
  aiZoomIn: { nodes: aiZoomIn.visibleNodes.length, entities: aiZoomIn.visibleEntities.length },
  ml: { nodes: ml.visibleNodes.length, entities: ml.visibleEntities.length, edges: ml.edges.length },
  mlZoomOut: { nodes: mlZoomOut.visibleNodes.length, entities: mlZoomOut.visibleEntities.length },
  mlZoomIn: { nodes: mlZoomIn.visibleNodes.length, entities: mlZoomIn.visibleEntities.length },
  languageModels: { nodes: languageModels.visibleNodes.length, entities: ids(languageModels.visibleEntities) },
  nn: { nodes: nn.visibleNodes.length, entities: ids(nn.visibleEntities) },
  transformer: { nodes: transformer.visibleNodes.length, entities: ids(transformer.visibleEntities) },
  bert: { nodes: bert.visibleNodes.length, entities: ids(bert.visibleEntities), context: [...bert.contextIds] },
  rag: { depth: rag.requiredDepth, edges: ragView.edges.length },
}, null, 2));
console.log("\n结果：PASS");
