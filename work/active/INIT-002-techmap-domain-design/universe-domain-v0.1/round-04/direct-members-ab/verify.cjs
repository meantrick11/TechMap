const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict')
const read = p=>fs.readFileSync(__dirname+'/'+p,'utf8'), load=p=>JSON.parse(read(p))
const A=load('../entity-aggregation-dm/branch.json'), B=load('branch-b.json'), changes=load('changes.json')
const dm='data-management', html=read('space.html')
const code=html.split('<script>')[1].split('</script>')[0]
const old=read('../data-structures-v2/verify.cjs')
const harness=old.slice(old.indexOf('class Element'),old.indexOf('for(const i of seen)'))
const {box,get,visible}=vm.runInNewContext(harness+'\n;({box,get,visible})',
  {vm,code:code+'\nthis.api={base,trial,switchTo,toggleVersion,changes};'})
const api=box.api
for(const [embedded,file] of [[api.base,A],[api.trial,B],[api.changes,changes]])
  assert.deepEqual(JSON.parse(JSON.stringify(embedded)),file)
assert.deepEqual(A.roots,B.roots)
for(const [i,u] of Object.entries(A.units)){
 if(u.path[0]!==dm) assert.deepEqual(B.units[i],u)
 else {
  const row=changes[i]
  assert(row?.reason,i)
  if(B.units[i]){
   assert.deepEqual(B.units[i].previousPath,u.path)
   for(const k of ['id','name','label','kind','summary','aliases'])assert.deepEqual(B.units[i][k],u[k])
   for(const ref of u.sourceIds)assert(B.units[i].sourceIds.includes(ref))
  }else if(row.host){
   assert.equal(B.cardOwners[i],row.host)
   const topic=B.units[row.host].topics.find(t=>t.id===i)
   assert.deepEqual(topic.sourceIds,u.sourceIds)
  }else assert(['暂缓','归属待审'].includes(row.action))
 }
}
for(const [k,v] of Object.entries(A.sources))assert.equal(B.sources[k],v)
for(const [k,v] of Object.entries(A.cardOwners))assert.equal(B.cardOwners[k],v)
assert.deepEqual(A.historicalReferences,B.historicalReferences)
const groupIds=[...read('groups.md').matchAll(/^## .* · ([-\w]+)$/gm)].map(m=>m[1])
const snapshots=Object.fromEntries(['A','B'].map((v,k)=>[v,k?B:A]))
for(const [v,d] of Object.entries(snapshots)){
 api.switchTo(v,dm)
 const seen=new Set(),tree=[],groups=[]
 function visit(i,p){
  const u=d.units[i]
  assert(u&&u.id===i&&!seen.has(i),i)
  seen.add(i)
  assert.deepEqual(u.path,[...p,i])
  if(u.path[0]===dm){
   tree.push(i)
   if(u.members.length)groups.push(i)
   assert(changes[i]&&u.sourceIds.length&&u.sourceIds.every(k=>d.sources[k]),i)
   if(!A.units[i])assert.equal(changes[i].action,'新增')
  }
  box.enter(i)
  const g=u.members.length?u:d.units[p.at(-1)]
  assert.deepEqual(Array.from(visible()),g.members)
  assert(get('panel').innerHTML.includes(u.summary),i)
  box.up()
  assert.deepEqual(Array.from(visible()),d.units[g.path.at(-2)]?.members||d.roots)
  for(const child of u.members)visit(child,u.path)
 }
 for(const i of d.roots)visit(i,[])
 assert.equal(seen.size,Object.keys(d.units).length)
 assert.deepEqual([...read('tree-'+v.toLowerCase()+'.md').matchAll(/ · ([-\w]+)）/g)].map(m=>m[1]),tree)
 if(v==='B')assert.deepEqual(groups,groupIds)
 for(const i of tree){
  api.switchTo(v,i)
  api.toggleVersion(v==='A'?'B':'A')
  api.toggleVersion(v)
  assert(get('panel').innerHTML.includes(d.units[i].summary),i)
 }
 for(const [term,i] of [['HNSW','SU050'],['GIN','gin'],['邻接表','graph'],['SCD','scd']]){
  get('q').oninput({target:{value:term}})
  assert(get('panel').innerHTML.includes('data-go="'+i+'"'))
 }
 console.log(v,seen.size,'paths and details,',tree.length,'DM roundtrips,',groups.length,'groups')
}
for(const [i,r] of Object.entries(changes)){
 if(B.units[i])continue
 get('q').oninput({target:{value:i}})
 assert(get('panel').innerHTML.includes((r.host?'data-topic="':'data-review="')+i+'"'),i)
}
console.log('PASS: embedded snapshots, unchanged domains, traceability, navigation, search and A/B switching')
