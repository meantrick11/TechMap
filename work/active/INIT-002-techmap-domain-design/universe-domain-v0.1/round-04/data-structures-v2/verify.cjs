const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8')
const data=JSON.parse(read('branch.json')),U=data.units,root='data-structures'
const page=read('space.html'),code=page.split('<script>')[1].split('</script>')[0]
assert.deepEqual(JSON.parse(code.split('const data=')[1].split(';\n')[0]),data)
const a7=JSON.parse(read('../r4-a7-data-structures/branch.json'))
const a2=JSON.parse(read('../r4-a2/structure.json'))
assert.deepEqual(data.historicalReferences,a7.historicalReferences)
for(const record of data.historicalReferences){
 const fact=a2.relations.find(f=>f.id===record.id)
 assert.deepEqual([fact.source,fact.target],record.endpoints)
 assert.equal(fact.predicate,record.predicate)
 for(const [id,host] of Object.entries(record.cards))assert.equal(data.cardOwners[id],host)
}
for(const [id,host] of Object.entries(data.cardOwners)){
 assert(!U[id]&&U[host].topics.some(t=>t.id===id))
}
const groups=new Map(read('groups.txt').trim().split('\n').map(s=>{const [p,...kids]=s.split(' ');return [p,kids]}))
const seen=new Set(),labels=new Set()
function check(id,path){
 const u=U[id]
 assert(u&&!seen.has(id)&&!labels.has(u.label),id)
 seen.add(id);labels.add(u.label)
 assert.deepEqual(u.path,[...path,id])
 assert.deepEqual(u.members,groups.get(id)||[])
 assert(u.summary&&u.sourceIds.length&&u.kind)
 assert([u,...u.topics].every(v=>v.sourceIds.every(k=>data.sources[k]?.startsWith('http'))))
 for(const child of u.members)check(child,u.path)
}
check(root,[])
assert.equal(seen.size,141)
assert.equal(Object.keys(U).length,seen.size)
assert.equal(U[root].members.length,17)
assert.equal(groups.size,44)
assert.equal([...groups.values()].filter(k=>k.length===1).length,13)
assert.deepEqual(U.queue.path,[root,'adt','queue-family','queue'])
assert.deepEqual(U.dsu.path,[root,'dsu'])
assert.notEqual(U.dsu.summary,U['disjoint-set-adt'].summary)
assert.equal(U['b-tree'].members.length,6)
assert.equal(U['r-tree'].members.length,2)
assert(!data.relations&&!page.includes("el('line'"))
for(const id of ['dcel','ac-automaton','suffix-automaton','SU050','ivf','lsh','SU046','graph-representation','edge-list','implicit-heaps','string-automata','text-index','integer-index','range-structures','ir-vector'])assert(!seen.has(id),id)
console.log('PASS: V2 direct parents and order, unique identities, sources and A7 references')
// 用最小 DOM 替身运行页面脚本，遍历每次展开、选择和回退的可见集合。
class Element {
 constructor(){this.children=[];this.style={setProperty(){}};this.clientWidth=1024;this.clientHeight=640;this.value='0';this.dataset={}}
 setAttribute(k,v){if(k==='data-unit')this.dataset.unit=v}
 append(e){this.children.push(e)}
 replaceChildren(){this.children=[]}
 getComputedTextLength(){return 100}
 getBoundingClientRect(){return {width:10,height:10,x:0,y:0}}
}
const els={},get=id=>els[id]??=new Element()
const box={window:{},document:{getElementById:get,documentElement:get('html'),querySelector:get,
 createElementNS:()=>new Element(),addEventListener(){}},matchMedia:()=>({matches:true})}
vm.runInNewContext(code+';this.enter=enter;this.up=up;',box)
const visible=()=>get('sky').children.map(g=>g.dataset.unit)

for(const i of seen){
 box.enter(i)
 const group=U[i].members.length?U[i]:U[U[i].path.at(-2)]
 assert.deepEqual(visible(),group.members)
 assert(!visible().includes(group.id))
 box.up()
 if(group.id!==root)assert(visible().includes(group.id))
 else assert.deepEqual(visible(),U[root].members)
}
for(const term of ['邻接表','邻接矩阵','边列表','开放寻址','链地址法','线性探测']){
 get('q').oninput({target:{value:term}})
 assert(get('panel').innerHTML.includes('星体 0 · 内部资料 1'),term)
}
// 后缀树也提到单分支路径压缩，两个解释均可命中，但不能制造第三个实体。
get('q').oninput({target:{value:'路径压缩'}})
const notes=get('panel').innerHTML
assert(notes.includes('星体 0 · 内部资料 2')&&notes.includes('data-go="dsu"')&&notes.includes('data-go="suffix-tree"'))
console.log('PASS: render, recursive navigation, back and internal search')
