import { loadKnowledge, buildIndex, getVisibleGraph } from "./data.js";
import { buildAggregationIndex, getExplorationState } from "./aggregation.js";
import { createUniverse } from "./scene.js";

const $ = selector => document.querySelector(selector);
const panel = $("#inspector");
const search = $("#search");
const results = $("#search-results");
const familyNames = { Association:"具体关联", Classification:"分类", Composition:"组成", Foundation:"认知基础", Dependency:"运行依赖" };
const colors = { "region-ai":"#89ddc7", "region-data":"#e3b875", "region-programming":"#8eaddb", "region-systems":"#b4a2d6", "region-software-engineering":"#ce9eaa", "region-infrastructure":"#6caec0" };
let knowledge, layout, index, aggregation, graph, scene;
let state = { view: { type:"overview",id:null }, filter:"all", lines:true, mode:"candidate", relationId:null };
const history = [];

function el(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}
function action(text, className, handler) {
  const node = el("button",className,text);
  node.type = "button";
  node.addEventListener("click",handler);
  return node;
}
function name(id) { const item=index.get(id); return item?.name ?? item?.title ?? id; }
function color(id) {
  const item=index.get(id);
  const region=item?.type === "region" ? id : item?.anchorRegionId;
  return colors[aggregation.rootRegionId(region)] ?? "#89ddc7";
}
function choose(id) {
  const item=index.get(id);
  if (!item) return;
  navigate({ type:item.type,id });
}
function navigate(view) {
  history.push({ state:structuredClone(state),camera:scene.snapshot(),scroll:panel.scrollTop });
  state.view=view;
  state.relationId=null;
  state.relationSummary=null;
  results.hidden=true;
  search.value="";
  render();
  panel.scrollTop=0;
}
function back() {
  const previous=history.pop();
  if (!previous) return;
  state=previous.state;
  render(true);
  scene.restore(previous.camera);
  panel.scrollTop=previous.scroll;
}
function selectRelation(edge) {
  history.push({ state:structuredClone(state),camera:scene.snapshot(),scroll:panel.scrollTop });
  state.relationId=edge.relations.length === 1 ? edge.relations[0].id : null;
  state.relationSummary=edge.relations.length > 1 ? {from:edge.from.id,to:edge.to.id,ids:edge.relations.map(r=>r.id)} : null;
  render(true);
  panel.scrollTop=0;
}
function title(kicker,heading,copy) {
  panel.append(el("p","section-kicker",kicker),el("h2",null,heading));
  if (copy) panel.append(el("p","body-copy",copy));
}
function entry(id, label, description) {
  const item=index.get(id);
  if (!item) return;
  const node=action("", "entry-button",()=>choose(id));
  const body=el("span",null,label ?? name(id));
  body.append(el("small",null,description ?? item.nature ?? item.coreQuestion ?? item.subtitle));
  node.append(body,el("span",null,"↗"));
  panel.append(node);
}
function renderRelations(id) {
  const relations=graph.relations.filter(r => (r.from === id || r.to === id) && (state.filter === "all" || r.family === state.filter));
  panel.append(el("h3",null,"与其他技术的联系"));
  if (!relations.length) panel.append(el("p","body-copy","当前筛选下尚无收录的直接关系。"));
  for (const relation of relations) {
    const row=el("div","relation-item");
    row.append(action(name(relation.from)+" → "+relation.predicate+" → "+name(relation.to),"",()=> {
      history.push({state:structuredClone(state),camera:scene.snapshot(),scroll:panel.scrollTop});
      state.relationId=relation.id;
      render(true);
    }),el("small",null,relation.scope));
    panel.append(row);
  }
}
function illustration(kind) {
  const canvas=el("canvas","sample-image");
  canvas.width=520;canvas.height=264;
  canvas.setAttribute("role","img");
  canvas.setAttribute("aria-label",kind === "detect" ? "目标检测示意：两个人分别用矩形框定位" : "分割示意：突出一个人的像素轮廓");
  const ctx=canvas.getContext("2d");
  ctx.fillStyle="#15283a";ctx.fillRect(0,0,520,264);
  ctx.fillStyle="#263e52";ctx.fillRect(0,175,520,89);
  ctx.fillStyle="#314a5f";
  for (let i=0;i<7;i++)ctx.fillRect(i*82,30+(i%3)*20,58,145-(i%3)*20);
  const person=(x,y,fill)=>{
    ctx.fillStyle=fill;ctx.beginPath();ctx.arc(x,y,14,0,Math.PI*2);ctx.fill();
    ctx.fillRect(x-14,y+17,28,50);ctx.fillRect(x-15,y+63,11,46);ctx.fillRect(x+4,y+63,11,46);
    ctx.fillRect(x-24,y+23,10,43);ctx.fillRect(x+14,y+23,10,43);
  };
  person(170,100,kind === "segment" ? "#82dfbd" : "#a5bbcc");person(350,112,"#809eb3");
  if (kind === "detect") {
    ctx.strokeStyle="#82dfbd";ctx.lineWidth=3;ctx.font="18px sans-serif";
    for (const [x,y] of [[170,100],[350,112]]){ctx.strokeRect(x-33,y-21,66,136);ctx.fillStyle="#82dfbd";ctx.fillText("person",x-33,y-29);}
  }
  panel.append(canvas,el("p","caption","同一场景的输出示意 · "+(kind === "detect" ? "类别 + 检测框" : "按提示选择的轮廓掩码")));
}
function renderPanel() {
  panel.replaceChildren();
  panel.dataset.selectedKind=state.relationId ? "relation" : state.view.type;
  panel.dataset.selectedId=state.relationId ?? state.view.id ?? "";
  const item=index.get(state.view.id);
  if (state.relationSummary && !state.relationId) {
    panel.dataset.selectedKind="summary";
    title("RELATION SUMMARY / 跨区域联系",name(state.relationSummary.from)+" ↔ "+name(state.relationSummary.to),"这些连线来自区域内的具体对象，不表示两个区域整体互相依赖。选择一条查看其含义与适用范围。");
    for (const id of state.relationSummary.ids) {
      const relation=index.get(id);
      const row=el("div","relation-item");
      row.append(action(name(relation.from)+" · "+relation.predicate+" · "+name(relation.to),"",()=>{
        history.push({state:structuredClone(state),camera:scene.snapshot(),scroll:panel.scrollTop});
        state.relationId=id;render(true);panel.scrollTop=0;
      }),el("small",null,relation.scope));
      panel.append(row);
    }
    return;
  }
  if (state.relationId) {
    const relation=index.get(state.relationId);
    if (!relation) return;
    title("RELATION / "+familyNames[relation.family],relation.predicate,relation.explanation);
    panel.append(el("h3",null,"这条线连接"));
    entry(relation.from);entry(relation.to);
    panel.append(el("h3",null,"在什么情况下成立"),el("p","body-copy",relation.scope),el("span","pill",relation.necessity));
    panel.append(el("p","note","区域间的汇总线来自这类具体关系。它说明局部对象之间的联系。"));
    return;
  }
  if (state.view.type === "overview") {
    title("WELCOME TO TECHMAP","从听说，到理解。","每一项技术都在解决一个问题。从一个熟悉的名字出发，找到它的位置，再看看它与谁相连。");
    panel.append(el("div","intro-orbit","◎"));
    panel.append(action("进入 AI 区域  →","start-button",()=>choose("region-ai")));
    panel.append(el("h3",null,"也可以从这里开始"));
    entry("card-rag","RAG 为什么需要检索？","跟随一份材料，看检索与生成怎样配合");
    entry("entity-bert","模型、架构和框架","BERT · Transformer · PyTorch");
    entry("card-vision","检测框还是像素轮廓？","从 YOLO 与 SAM 认识两种视觉问题");
    panel.append(el("p","note","这是一张可审阅的候选地图。具体归属和关系会在验证后校准。"));
    return;
  }
  if (!item) return;
  if (item.type === "region") {
    title("KNOWLEDGE REGION / 问题域",item.name,item.coreQuestion);
    const children=aggregation.childrenByRegion.get(item.id) ?? [];
    const entities=aggregation.entitiesByRegion.get(item.id) ?? [];
    panel.append(el("span","pill",children.length+" 个子区域 · "+entities.length+" 个直接对象"));
    panel.append(el("h3",null,children.length ? "把问题继续展开" : "在这里认识"));
    for (const child of children) entry(child.id,child.name,child.coreQuestion);
    for (const entity of entities) entry(entity.id,entity.name,entity.nature);
    if (!children.length && !entities.length)panel.append(el("p","body-copy","这里保留宏观位置，具体内容将在后续展开。"));
    if (item.id === "region-ai") {panel.append(el("h3",null,"从名字进入"));entry("card-rag");entry("card-vision");}
    panel.append(el("h3",null,"聚合依据"),el("p","body-copy",item.rationale),el("p","note","划分维度："+item.dimension+"。边界外："+item.boundary.exclude.join("、")+"。"));
  } else if (item.type === "entity") {
    title("KNOWLEDGE OBJECT / "+item.nature,item.name,item.definition);
    panel.append(el("h3",null,"为什么放在这里"));
    entry(item.anchorRegionId,name(item.anchorRegionId),item.anchorBasis);
    if (item.id === "entity-yolo") illustration("detect");
    if (item.id === "entity-sam") illustration("segment");
    renderRelations(item.id);
    const siblings=(aggregation.entitiesByRegion.get(item.anchorRegionId) ?? []).filter(x=>x.id!==item.id);
    if (siblings.length) {panel.append(el("h3",null,"在同一区域探索"));siblings.forEach(x=>entry(x.id,x.name,x.nature));}
    if (item.id === "entity-yolo")entry("entity-sam","看看 SAM 的分割结果");
    if (item.id === "entity-sam")entry("entity-yolo","看看 YOLO 的检测结果");
  } else if (item.type === "card") {
    title("CONCEPT VIEW / 概念视图",item.title,item.subtitle);
    panel.append(el("p","body-copy",item.scenario));
    (item.steps ?? []).forEach((step,i)=>{
      const row=el("div","step");
      const body=el("div");
      body.append(el("h4",null,step.title),el("p",null,step.body));
      row.append(el("span","step-number",String(i+1)),body);
      panel.append(row);
    });
    panel.append(el("h3",null,"在地图中继续探索"));
    for (const target of item.entries) entry(target.targetId,target.label);
    panel.append(el("p","note","高亮显示这个概念涉及的内容。图上的连线只呈现已有的具体关系，点击可查看含义。"));
  }
}
function renderSidebar() {
  const roots=aggregation.topLevelRegions;
  $("#regions").replaceChildren();
  const current=index.get(state.view.id);
  const currentRegion=current?.type === "entity" ? current.anchorRegionId : current?.id;
  const root=aggregation.rootRegionId(currentRegion);
  for (const item of roots) {
    const b=action("","nav-item"+(root===item.id ? " active":""),()=>choose(item.id));
    b.style.setProperty("--color",color(item.id));
    b.append(el("span","dot"),el("span",null,item.name),el("span","chevron","›"));
    $("#regions").append(b);
  }
  $("#concepts").replaceChildren();
  for (const card of graph.cards) {
    const b=action("","concept-item",()=>choose(card.id));
    b.append(el("span",null,card.title),el("small",null,"概念视图 ↗"));
    $("#concepts").append(b);
  }
}
function renderBreadcrumb() {
  const nav=$("#breadcrumb");
  nav.replaceChildren(action("宇宙概览","",()=>navigate({type:"overview",id:null})));
  const item=index.get(state.view.id);
  if (!item) return;
  let regions=[];
  if (item.type === "region") regions=[...aggregation.ancestorIds(item.id),item.id];
  if (item.type === "entity") regions=[...aggregation.ancestorIds(item.anchorRegionId),item.anchorRegionId];
  for (const id of regions) {
    nav.append(el("span",null,"/"),action(name(id),"",()=>choose(id)));
  }
  if (item.type !== "region")nav.append(el("span",null,"/"),el("span",null,item.name??item.title));
}
function render(preserveCamera=false) {
  graph=getVisibleGraph(knowledge,state.mode);
  index=buildIndex(graph);
  aggregation=buildAggregationIndex(graph);
  if (state.view.id && !index.has(state.view.id))state.view={type:"overview",id:null};
  const item=index.get(state.view.id);
  const view={...state.view};
  if (item?.type === "card")view.targets=item.entries.map(entry=>entry.targetId);
  const visible=getExplorationState(aggregation,view);
  const nodes=[
    ...visible.regions.map(r=>({...r,kind:"region",subtitle:(state.view.type==="region" && r.parentId!==state.view.id ? "外部关联 · " : "")+(r.short??r.coreQuestion)})),
    ...visible.entities.map(e=>({...e,kind:"entity",subtitle:name(e.anchorRegionId)+" · "+e.nature}))
  ].map(item=>({...item,position:layout.positions[item.id],color:color(item.id)}));
  const edges=state.lines ? visible.edges.filter(edge=>state.filter==="all"||edge.family===state.filter):[];
  scene.setView(nodes,edges,{selectedId:state.view.id,preserveCamera});
  $("#view-title").textContent=item?.name??item?.title??"计算机知识宇宙";
  $("#view-subtitle").textContent=item?.coreQuestion??(item?.type==="card" ? "一个概念，多处联系。点击节点，回到它所在的问题域。" : item?.type==="entity" ? "查看它的稳定位置，以及直接相连的技术。" : "选择一个区域，看看它在解决什么问题。");
  $("#view-count").textContent=visible.regions.length+" 个区域  /  "+visible.entities.length+" 个对象  /  "+edges.length+" 条联系";
  $("#back").disabled=!history.length;
  $("#show-lines").checked=state.lines;
  $("#relation-filter").value=state.filter;
  $("#review-mode").value=state.mode;
  const empty=$("#empty-state");
  empty.hidden=nodes.length>0;
  empty.textContent=state.mode==="approved" ? "当前尚无已审核样本。\n可切换「候选预览」查看并审阅。" : "该区域保留定位，内容待展开。";
  renderSidebar();renderBreadcrumb();renderPanel();
  if (!nodes.length && state.mode==="approved"){
    panel.replaceChildren(el("p","section-kicker","CONTENT REVIEW"),el("h2",null,"等待样本审核"),el("p","body-copy","你可以先在候选预览中体验。审核通过的内容才会出现在这里。"));
  }
  window.__universeState={...structuredClone(state),visibleNodes:nodes.map(x=>x.id),edgeIds:edges.flatMap(x=>x.relations.map(r=>r.id)),historyLength:history.length};
}
function showSearch() {
  const q=search.value.trim().toLocaleLowerCase();
  results.replaceChildren();
  if (!q) {results.hidden=true;return;}
  const items=[...graph.cards.map(x=>({...x,type:"card"})),...graph.entities.map(x=>({...x,type:"entity"})),...graph.regions.map(x=>({...x,type:"region"}))];
  const matches=items.filter(item=>[item.name,item.title,...(item.aliases??[]),...(item.searchTerms??[])].filter(Boolean).some(text=>text.toLocaleLowerCase().includes(q))).slice(0,10);
  for (const item of matches) {
    const b=action("","search-result",()=>choose(item.id));
    b.append(el("span",null,item.name??item.title),el("small",null,item.type==="card" ? "概念视图" : item.type==="region" ? "问题域" : item.nature));
    results.append(b);
  }
  if (!matches.length)results.append(el("div","search-empty","没有匹配的"+(state.mode==="approved"?"已审核":"候选")+"内容。试试 RAG、BERT 或 YOLO。"));
  results.hidden=false;
}
search.addEventListener("input",showSearch);
search.addEventListener("keydown",event=>{
  if (event.key==="Escape")results.hidden=true;
  if (event.key==="ArrowDown"){event.preventDefault();results.querySelector("button")?.focus();}
  if (event.key==="Enter"){event.preventDefault();results.querySelector("button")?.click();}
});
results.addEventListener("keydown",event=>{
  const buttons=[...results.querySelectorAll("button")];
  const i=buttons.indexOf(document.activeElement);
  if(event.key==="ArrowDown"){event.preventDefault();buttons[(i+1)%buttons.length]?.focus();}
  if(event.key==="ArrowUp"){event.preventDefault();buttons[(i-1+buttons.length)%buttons.length]?.focus();}
  if(event.key==="Escape"){results.hidden=true;search.focus();}
});
document.addEventListener("click",event=>{if(!event.target.closest(".search-wrap"))results.hidden=true;});
document.addEventListener("keydown",event=>{
  if(event.key==="/" && !["INPUT","TEXTAREA","SELECT"].includes(document.activeElement.tagName)){event.preventDefault();search.focus();}
});
$("#back").addEventListener("click",back);
$("#home").addEventListener("click",()=>navigate({type:"overview",id:null}));
$("#zoom-in").addEventListener("click",()=>scene.zoom(.8));
$("#zoom-out").addEventListener("click",()=>scene.zoom(1.25));
$("#fit").addEventListener("click",()=>scene.fit());
$("#show-lines").addEventListener("change",event=>{state.lines=event.target.checked;render(true);});
$("#relation-filter").addEventListener("change",event=>{state.filter=event.target.value;state.relationId=null;state.relationSummary=null;render(true);});
$("#review-mode").addEventListener("change",event=>{
  state.mode=event.target.value;state.relationId=null;state.relationSummary=null;state.view={type:"overview",id:null};
  history.length=0;search.value="";results.hidden=true;render();
});
try {
  ({knowledge,layout}=await loadKnowledge());
  scene=createUniverse($("#scene-container"),item=>choose(item.id),selectRelation);
  render();
} catch(error) {
  $("#error").hidden=false;
  $("#error").textContent="地图加载失败："+error.message+"。请通过本地 HTTP 服务打开，并确认浏览器支持 WebGL。";
  console.error(error);
}
