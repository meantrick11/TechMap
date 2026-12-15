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
  assert.equal(new Set(u.members).size,u.members.length)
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

const a7=JSON.parse(read('../r4-a7-data-structures/structure.json'))
const prior=JSON.parse(read('../r4-a7-data-structures/branch.json'))
const branch=JSON.parse(read('branch.json'))
const excluded=JSON.parse(read('excluded.json'))
assert.deepEqual(a7.positions,d.positions)
for(const [id,u] of Object.entries(a7.units)){
 if(!prior.units[id])assert.deepEqual(d.units[id],u)
 else if(excluded[id]){
  assert(!d.units[id])
  assert.deepEqual(excluded[id].original,u)
 }else{
  assert.deepEqual(branch.units[id].previousPath,u.path)
  assert.equal(branch.units[id].summary,u.summary)
 }
}
assert.equal(Object.keys(excluded).length,22)
for(const i of ['SU046','SU050','ivf','lsh'])assert(!branch.units[i]&&d.units[i])
assert.deepEqual(branch.historicalReferences.map(({cards,...f})=>f),prior.historicalReferences.map(({cards,...f})=>f))
assert.deepEqual(JSON.parse(code.split('const data=')[1].split(';\n')[0]),d)
const actual=[]
function walk(i,depth){
 const u=d.units[i]
 assert.deepEqual(branch.units[i],u)
 actual.push('  '.repeat(depth)+i+' '+u.label)
 u.members.forEach(child=>walk(child,depth+1))
}
walk('data-structures',0)
const raw=read('target.txt').trimEnd().split('\n')
const duplicates=['        b-tree B-tree','      r-tree R-tree']
assert.equal(raw.length,131)
assert.deepEqual(raw.filter(l=>duplicates.includes(l)),duplicates)
assert.deepEqual(actual,raw.filter(l=>!duplicates.includes(l)))
assert.equal(Object.keys(branch.units).length,129)
assert.equal(branch.units['data-structures'].members.length,20)
assert.equal(branch.units.tree.members.length,16)
assert.equal(branch.units['heap-family'].members.length,11)
assert.equal(Object.keys(d.units).length,219)
assert.deepEqual(read('tree.md').split('~~~text\n')[1].split('~~~')[0].trimEnd().split('\n').map(s=>s.replace(/^[│ └├─]+/,'')),actual.map(l=>l.trimStart().split(' ').slice(1).join(' ')))
for(const i of Object.keys(prior.cardOwners))assert(Boolean(branch.units[i])!==Boolean(branch.cardOwners[i]))
const checks=['# 指定目录逐行验收','','131 行全部核对，129 行直接显示，2 行复用同名家族。深度优先遍历逐项核对 ID、标签、层级及顺序。','','|原行|名称|实际上级|核对|','|---|---|---|---|']
for(const [n,l] of raw.entries()){
 const i=l.trimStart().split(' ')[0],u=d.units[i]
 const name=l.trimStart().slice(i.length+1)
 checks.push('|'+[n+1,name,d.units[u.path.at(-2)]?.label||'根',duplicates.includes(l)?'代表与家族同一身份':'一致'].join('|')+'|')
}
fs.writeFileSync(__dirname+'/check.md',checks.join('\n')+'\n')
console.log('PASS: all 131 rows, 129 distinct units, 20 ordered entries, 22 preserved omissions, 9 historical references')
