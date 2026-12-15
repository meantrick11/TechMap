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
 assert(src.proposedPath.length&&src.name===u.name)
 assert(u.sourceIds.every(k=>d.sources[k]))
 if(u.members.length){
  aggregates++
  assert(u.rule&&u.members.length>1)
  u.members.forEach(j=>check(j,u.path))
 }
}
roots.forEach(i=>check(i,[]))
assert.equal(seen.size,Object.keys(d.units).length)
assert.equal(aggregates,27)
assert.equal(seen.size,97)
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
assert.deepEqual(visible(),roots)
for(const u of Object.values(d.units)){
 box.enter(u.id)
 const group=u.members.length?u:d.units[u.path.at(-2)]
 assert.deepEqual(visible(),group.members)
 assert(!visible().includes(group.id))
 box.up()
 assert(visible().includes(group.id))
}
console.log('PASS: simulated render and back for 97 units')
