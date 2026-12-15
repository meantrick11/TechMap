const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8')
const d=JSON.parse(read('structure.json')), page=read('space.html')
const code=page.split('<script>')[1].split('</script>')[0]
new vm.Script(code)
assert(!page.includes("el('line'")&&!d.relations)
const rows=JSON.parse(read('../r4-a3/navigation.json')).navigation
const seen=new Set(),roots=Object.keys(d.positions)
let aggregates=0
function check(i,path){
 const u=d.units[i]
 assert(!seen.has(i));seen.add(i)
 assert.deepEqual(u.path,[...path,i])
 const src=rows.find(r=>r.id===i)
 if(src) assert(src.proposedPath.length&&src.name===u.name)

 assert(u.sourceIds.every(k=>d.sources[k]))
 if(u.members.length){
  aggregates++
  assert(u.rule)
  u.members.forEach(j=>check(j,u.path))
 }
}
roots.forEach(i=>check(i,[]))
assert.equal(seen.size,Object.keys(d.units).length)


assert(!seen.has('SU064')&&!seen.has('SU065'))
assert.deepEqual(d.units.tensorflow.path,['ml','ml-frameworks','tensorflow'])
assert.deepEqual(d.units.svd.path,['macro-math','linear-algebra','matrix-decompositions','svd'])
assert.deepEqual(d.units.SU018.path,['ml','nn','SU017','SU018'])
console.log('PASS',roots.length,'roots',seen.size,'IDs',aggregates,'groups')

// 用最小 DOM 替身运行页面脚本，遍历每次展开、选择和回退的可见集合。
class Element {
 constructor(){this.children=[];this.style={setProperty(){}};this.clientWidth=1024;this.clientHeight=640;this.value='0';this.dataset={}}
 setAttribute(k,v){if(k==='data-unit')this.dataset.unit=v}
 append(e){this.children.push(e)}
 replaceChildren(){this.children=[]}
 getBoundingClientRect(){return {width:10,height:10,x:0,y:0}}
}
const els={},get=id=>els[id]??=new Element()
const box={window:{},document:{getElementById:get,documentElement:get('html'),querySelector:get,
 createElementNS:()=>new Element(),addEventListener(){}},matchMedia:()=>({matches:true})}
vm.runInNewContext(code+';this.enter=enter;this.up=up;',box)
const visible=()=>get('sky').children.map(g=>g.dataset.unit)
assert.deepEqual(visible(),d.units['data-structures'].members)
box.up();assert.deepEqual(visible(),roots)
for(const u of Object.values(d.units)){
 box.enter(u.id)
 const group=u.members.length?u:d.units[u.path.at(-2)]
 assert.deepEqual(visible(),group.members)
 assert(!visible().includes(group.id))
 box.up()
 assert(visible().includes(group.id))
}
console.log('PASS: simulated render and back for every unit')



const before=JSON.parse(read('../r4-a7-data-structures/structure.json'))
const {units:branch,cardOwners,historicalReferences}=JSON.parse(read('branch.json'))
const a2=JSON.parse(read('../r4-a2/structure.json'))
const ids=new Set(a2.units.map(u=>u.id))
const titles=new Map()
const norm=s=>s.toLowerCase().replace(/[\s_·-]/g,'')
assert.deepEqual(before.positions,d.positions)
for(const [id,u] of Object.entries(before.units)){
 if(u.path[0]!=='data-structures')assert.deepEqual(d.units[id],u)
 else if(['tree-search','graph-connectivity','compact-structures'].includes(id))assert(!d.units[id])
 else {
  assert.equal(branch[id].id,id)
  if(id!=='sequence-storage')assert.equal(branch[id].name,u.name)
 }
}
assert.equal(Object.keys(d.units).filter(k=>d.units[k].path[0]==='data-structures').length,Object.keys(branch).length)
for(const [id,u] of Object.entries(branch)){
 assert.deepEqual(u,d.units[id])
 assert(u.summary&&u.kind&&u.sourceIds.length)
 for(const term of [u.label,u.name,...u.aliases]){
  const key=norm(term)
  assert(!titles.has(key)||titles.get(key)===id,term+' '+id+' '+titles.get(key))
  titles.set(key,id)
 }
 for(const t of u.topics){
  assert.equal(cardOwners[t.id],id)
  assert(t.sourceIds.every(k=>d.sources[k]))
 }
}
for(const i of Object.keys(JSON.parse(read('../r4-a5-data-structures/branch.json')).units))
 assert(!!branch[i]!==!!cardOwners[i],i)
for(const fact of a2.relations){
 for(const i of [fact.source,fact.target])assert(ids.has(i),fact.id)
 if([fact.source,fact.target].some(i=>branch[i]||cardOwners[i])){
  const r=historicalReferences.find(r=>r.id===fact.id)
  assert.deepEqual(r.endpoints,[fact.source,fact.target])
  assert.equal(r.predicate,fact.predicate)
 }
}
assert.equal(cardOwners['graph-representation'],'graph')
assert.equal(cardOwners['linear-probing'],'open-addressing')
assert.deepEqual(historicalReferences.map(r=>r.id),JSON.parse(read('../r4-a7-data-structures/branch.json')).historicalReferences.map(r=>r.id))
for(const id of ['R085','R167'])assert.equal(historicalReferences.find(r=>r.id===id).endpoints[1],'adjacency-list')
assert.deepEqual(branch['binary-search-tree'].path,['data-structures','tree','binary-tree','binary-search-tree'])
for(const [id,p] of Object.entries({
 'priority-queue':'adt',queue:'adt',deque:'adt','skip-list':'linked-list','binary-search-tree':'binary-tree',
 'b-plus-tree':'b-tree','binary-heap':'implicit-heaps','persistent-segment-tree':'segment-tree',
 'interval-search-tree':'augmented-bst',trie:'text-index',dsu:'dynamic-connectivity',
 'adjacency-list':'graph','adjacency-matrix':'graph','open-addressing':'hash-table',chaining:'hash-table',
 'ball-tree':'metric-index','r-tree':'geometry-index','csr-matrix':'sparse-storage'
}))assert.equal(branch[id].path.at(-2),p)
assert(!branch.rope&&branch['text-rope']&&ids.has('rope'))
for(const i of ['SU046','positional-index','SU050','ivf','lsh','matrix','tensor','SU029','SU030'])
 assert(ids.has(i)&&!branch[i])
assert.deepEqual(JSON.parse(code.split('const data=')[1].split(';\n')[0]),d)
console.log('PASS: A5 identity resolution, A7 migration, A2 endpoints, branch boundaries, offline data')

const a7=JSON.parse(read('../r4-a7-data-structures/branch.json'))
for(const i of Object.keys(a7.cardOwners))assert(Boolean(branch[i])!==Boolean(cardOwners[i]))
for(const i of ['tree-search','graph-connectivity','compact-structures']){
 assert(!ids.has(i)&&!seen.has(i)&&!cardOwners[i])
}
for(const i of ['adjacency-list','adjacency-matrix','chaining','open-addressing']){
 assert(a7.cardOwners[i]&&branch[i]&&!cardOwners[i])
}
assert.equal(new Set(Object.values(branch).map(u=>u.path.join('/'))).size,Object.keys(branch).length)
for(const [q,expected] of [['邻接表','星体 1 · 卡片资料 0'],['线性探测','星体 0 · 卡片资料 1'],['图的存储表示','星体 0 · 卡片资料 1']]){
 get('q').oninput({target:{value:q}})
 assert(get('panel').innerHTML.includes(expected),q)
}
console.log('PASS: old topics, unique paths, search results')
