import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { buildAggregationIndex, getExplorationState } from "../js/aggregation.js";
import { getVisibleGraph } from "../js/data.js";

const knowledge=JSON.parse(readFileSync(new URL("../data/knowledge.json",import.meta.url),"utf8"));
const baseline=JSON.stringify(knowledge);
const graph=getVisibleGraph(knowledge);
const index=buildAggregationIndex(graph);
const state=(type,id,targets)=>getExplorationState(index,{type,id,targets});
const ids=items=>items.map(item=>item.id).sort();
const overview=state("overview");
assert.equal(overview.regions.length,6);
assert.equal(overview.entities.length,0);

// 下钻只展开本层；跨域对象通过关系定位，不能改成 AI 的直接成员。
const ai=state("region","region-ai");
assert.equal(ai.entities.length,0);
assert.ok(ai.regions.some(r=>r.id==="region-machine-learning"));
assert.ok(!ai.regions.some(r=>r.id==="region-deep-learning"));
const architecture=state("region","region-deep-learning");
assert.deepEqual(ids(architecture.entities),["entity-cnn","entity-rnn","entity-transformer"]);
assert.equal(knowledge.entities.find(e=>e.id==="entity-pytorch").anchorRegionId,"region-model-runtime");
const bert=state("entity","entity-bert");
assert.ok(bert.entities.some(e=>e.id==="entity-pytorch"));
assert.ok(bert.entities.some(e=>e.id==="entity-transformer"));
assert.ok(bert.edges.every(e=>e.relations.every(r=>r.from==="entity-bert"||r.to==="entity-bert")));

// 搜索卡片引用已有节点，绝不把共同出现自动转换成连线。
const rag=graph.cards.find(c=>c.id==="card-rag");
const ragView=state("card",rag.id,rag.entries.map(e=>e.targetId));
assert.ok(!knowledge.entities.some(e=>/rag/i.test(e.id)));
assert.ok(ragView.entities.some(e=>e.id==="entity-llm"));
assert.ok(ragView.edges.some(e=>e.relations.some(r=>r.to==="entity-llm" && r.scope.includes("RAG"))));
assert.equal(state("card","isolated",["entity-yolo","entity-sam"]).edges.length,0);

// 每条汇总线必须可以追溯，端点可见，无悬空关系或自环。
for(const view of [overview,ai,architecture,bert,ragView,...graph.regions.map(r=>state("region",r.id))]){
 const visible=new Set([...ids(view.regions),...ids(view.entities)]);
 for(const edge of view.edges){
  assert.ok(visible.has(edge.from.id)&&visible.has(edge.to.id));
  assert.notEqual(edge.from.id,edge.to.id);
  assert.ok(edge.relations.length>0);
  for(const relation of edge.relations) assert.ok(graph.relations.some(r=>r.id===relation.id));
 }
}
assert.ok(overview.edges.some(e=>e.relations.length===2));
assert.equal(JSON.stringify(knowledge),baseline,"观察不能改写知识身份或主位置");

// 审核边界穿透祖先与卡片引用：孩子获批不能越过未审核父区域。
const approved=getVisibleGraph(knowledge,"approved");
for(const key of ["regions","entities","relations","cards"])assert.equal(approved[key].length,0);
const fixture=structuredClone(knowledge);
for(const key of ["regions","entities","relations","cards"])for(const item of fixture[key])item.reviewStatus="approved";
fixture.regions.find(r=>r.id==="region-ai").reviewStatus="candidate";
const partial=getVisibleGraph(fixture,"approved");
assert.ok(!partial.entities.some(e=>e.id==="entity-bert"));
assert.ok(!partial.regions.some(r=>r.id==="region-nlp"));
assert.ok(!partial.relations.some(r=>r.to==="entity-bert"));
assert.ok(!partial.cards.some(c=>c.id==="card-rag"));
fixture.regions.find(r=>r.id==="region-ai").reviewStatus="rejected";
assert.ok(!getVisibleGraph(fixture).entities.some(e=>e.id==="entity-bert"));
console.log("PASS：层级聚合、跨域关系追溯、卡片不造线、身份不变、祖先审核与引用隔离");
