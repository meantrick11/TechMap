const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8'),load=p=>JSON.parse(read(p))
const A=load('../entity-aggregation-dm/branch.json'),B=load('../direct-members-ab/branch-b.json')
const C=load('branch-c.json'),rows=load('routes.json'),dm='data-management'
const html=read('space.html'),code=html.split('<script>')[1].split('</script>')[0]
const old=read('../data-structures-v2/verify.cjs')
const harness=old.slice(old.indexOf('class Element'),old.indexOf('for(const i of seen)'))
const {box,get,visible}=vm.runInNewContext(harness+'\n;({box,get,visible})',
  {vm,code:code+'\nthis.api={versions,routes,switchTo,toggleVersion};'})
const api=box.api
assert.deepEqual(JSON.parse(JSON.stringify(api.versions)),{A,B,C})
assert.deepEqual(JSON.parse(JSON.stringify(api.routes)),rows)
assert.deepEqual(Array.from(visible()),C.units[dm].members)
assert.deepEqual(A.roots,C.roots)
assert.deepEqual(A.historicalReferences,C.historicalReferences)
assert(!C.relations&&!C.units['@home'])
for(const [i,u] of Object.entries(A.units))if(u.path[0]!==dm)assert.deepEqual(C.units[i],u)
for(const [k,v] of Object.entries(A.cardOwners))assert.equal(C.cardOwners[k],v)
for(const [k,v] of Object.entries(B.sources))assert.equal(C.sources[k],v)
for(const [v,d] of Object.entries({A,B,C})){
 const seen=new Set(),tree=[],groups=[]
 api.switchTo(v,dm)
 function visit(i,path){
  const u=d.units[i]
  assert(u&&u.id===i&&!seen.has(i),i)
  seen.add(i)
  assert.deepEqual(u.path,[...path,i])
  if(u.path[0]===dm){
   assert(rows[i]?.reason,i)
   tree.push(i)
   if(u.members.length)groups.push(i)
   assert(u.sourceIds.length&&u.sourceIds.every(k=>d.sources[k]),i)
  }
  box.enter(i)
  const group=u.members.length?u:d.units[path.at(-1)]
  assert.deepEqual(Array.from(visible()),group.members)
  assert(get('panel').innerHTML.includes(u.summary),i)
  box.up()
  assert.deepEqual(Array.from(visible()),d.units[group.path.at(-2)]?.members||d.roots)
  for(const child of u.members)visit(child,u.path)
 }
 for(const i of d.roots)visit(i,[])
 assert.equal(seen.size,Object.keys(d.units).length)
 for(const i of tree){
  for(const target of ['A','B','C'].filter(t=>t!==v)){
   api.switchTo(v,i)
   api.toggleVersion(target)
   api.toggleVersion(v)
   assert(get('panel').innerHTML.includes(d.units[i].summary),i)
  }
 }
 if(v==='C'){
  assert.deepEqual([...read('tree.md').matchAll(/ · ([-\w]+)）/g)].map(m=>m[1]),tree)
  assert.deepEqual([...read('groups.md').matchAll(/^## .* · ([-\w]+)$/gm)].map(m=>m[1]),groups)
 }
 for(const [q,i] of [['HNSW','SU050'],['GIN','gin'],['邻接表','graph'],['B+ Tree','b-plus-tree']]){
  get('q').oninput({target:{value:q}})
  assert(get('panel').innerHTML.includes('data-go="'+i+'"'),q)
 }
 console.log(v,seen.size,'paths, DM',tree.length,'groups',groups.length)
}
for(const [i,r] of Object.entries(rows)){
 const u=B.units[i]||A.units[i]
 if(!u){assert(C.units[i]&&r.action==='新增');continue}
 if(C.units[i]){
  for(const key of ['label','name','kind','aliases','summary'])assert.deepEqual(C.units[i][key],u[key])
  for(const k of u.sourceIds)assert(C.units[i].sourceIds.includes(k))
 }else{
  if(r.host){
   assert.equal(C.cardOwners[i],r.host)
   assert.deepEqual(C.units[r.host].topics.find(t=>t.id===i).sourceIds,u.sourceIds)
  }
  get('q').oninput({target:{value:i}})
  assert(get('panel').innerHTML.includes((r.host?'data-topic="':'data-review="')+i+'"'),i)
 }
}
console.log('PASS: snapshots, no orphan, traceability, round trips, contents, search and unchanged samples')
