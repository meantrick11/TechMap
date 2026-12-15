/* 独立观察试验：所有集合和投影均派生自历史数据，不写回领域记录。 */
function createObservation(data, factory) {
  const m = (factory || createUniverse)(data);
  function frontier(expanded) {
    const out=[];
    function visit(id) { const kids=m.children.get(id); if(expanded.has(id)&&kids.length) kids.forEach(visit); else out.push(id); }
    [...data.roots,...data.sharedUnits].forEach(visit);return out;
  }
  function endpoint(id,expanded) {
    id=m.resolve(id);
    for(const n of m.path(id)) if(m.children.get(n).length&&!expanded.has(n)) return {id:n,role:'star'};
    return {id,role:expanded.has(id)&&m.children.get(id).length?'context':'star'};
  }
  function observe(expanded, target='all') {
    const ids=target==='rag'?new Set(data.views.find(v=>v.id==='rag-view').relationIds):null;
    const facts=data.relations.filter(r=>(target!=='foundation'||r.family==='Foundation')&&(!ids||ids.has(r.id)));
    const groups=new Map(),contexts=new Set(),internal=[];
    for(const r of facts) {
      const a=endpoint(r.source,expanded),b=endpoint(r.target,expanded);
      if(a.role==='context')contexts.add(a.id);if(b.role==='context')contexts.add(b.id);
      if(a.id===b.id&&a.role===b.role){internal.push(r.id);continue;}
      const key=[a.id,a.role,b.id,b.role,r.family].join('|');
      if(!groups.has(key))groups.set(key,{source:a.id,target:b.id,sourceRole:a.role,targetRole:b.role,family:r.family,relationIds:[],scopes:[]});
      const g=groups.get(key);g.relationIds.push(r.id);g.scopes.push(r.scope);
    }
    const visible=frontier(expanded),highlight=new Set();
    for(const r of facts)for(const id of [r.source,r.target]){const e=endpoint(id,expanded);if(e.role==='star')highlight.add(e.id);}
    return {target,visible,contexts:[...contexts],groups:[...groups.values()],internal,highlight:[...highlight],factIds:facts.map(r=>r.id)};
  }
  function collapse(expanded,id) {const next=new Set(expanded);m.descendants(id).forEach(n=>next.delete(n));return next;}
  // 两个阈值是试验参数；每个整体按自身投影半径判断，不按全局深度。
  function settle(expanded,camera,{expandAt=170,collapseAt=110}={}) {
    let next=new Set(expanded);
    for(const id of [...next].sort((a,b)=>m.path(a).length-m.path(b).length))if(m.radius(id)*camera.scale<collapseAt)next=collapse(next,id);
    let changed=true;
    while(changed){changed=false;for(const id of frontier(next)){
      const p=m.positions.get(id),r=m.radius(id);
      if(m.children.get(id).length&&r*camera.scale>expandAt&&Math.hypot(p.x-camera.x,p.y-camera.y)<r*1.05){next.add(id);changed=true;}
    }}return next;
  }
  return {...m,frontier,endpoint,observe,collapse,settle};
}
if(typeof module!=='undefined')module.exports={createObservation:data=>createObservation(data,require('../round-03/spatial-core.cjs').createUniverse)};
