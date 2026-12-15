// 运行实际页面中的纯逻辑，独立检查导航与多尺度端点守恒。
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const read=p=>fs.readFileSync(__dirname+'/'+p,'utf8')
const script=read('space.html').split('<script>')[1].split('</script>')[0]
new vm.Script(script)
const box={}
vm.runInNewContext(script.slice(0,script.indexOf('const $='))+';this.d=data;this.m=createObservation(data)',box)
const {d,m}=box, old=JSON.parse(read('../r4-a2/structure.json'))
assert.equal(JSON.stringify(d.relations),JSON.stringify(old.relations))
assert.equal(d.units.length,m.units.size)
assert.equal(d.units.length,349)
assert.equal(d.deferred.length,15)
assert.equal(d.roots.length,13)
const snap=JSON.stringify(d)
let tested=0
for(const u of d.units){
 const i=u.id,route=u.proposedPath
 assert.ok(u.summary && u.basis && u.counterexample && u.scope && u.sourceIds.length,i)
 assert.equal(String(m.children.get(i)),String(u.memberIds))
 if(!route.length){assert.ok(d.deferred.includes(i));continue}
 assert.ok(d.roots.includes(route[0]))
 assert.equal(String(m.path(i)),String(route))
 assert.equal(new Set(route).size,route.length)
 for(const a of u.ancestorChecks)assert.ok(m.units.get(a).boundary)
 if(!u.memberIds.length)continue
 tested++
 const ex=new Set(route),shown=m.frontier(ex)
 assert.ok(route.every(x=>!shown.includes(x)))
 assert.ok(u.memberIds.every(x=>shown.includes(x)))
 assert.ok(m.frontier(m.collapse(ex,i)).includes(i))
 for(const filter of ['all','foundation','rag']){
  const v=m.observe(ex,filter)
  const ids=v.groups.flatMap(g=>g.relationIds).concat(v.internal)
  assert.equal(String(ids.sort()),String(v.factIds.sort()))
  for(const g of v.groups)for(const end of ['source','target']){
    const k=g[end]
    assert.ok(shown.includes(k)||d.deferred.includes(k)||v.contexts.includes(k))
  }
 }
}
assert.equal(tested,96)
assert.equal(String(m.path('tensorflow')),'macro-ai,ml,ml-frameworks,tensorflow')
assert.equal(m.search('TensorFlow')[0].id,'tensorflow')
assert.equal(m.search('JAX')[0].id,'jax')
assert.equal(snap,JSON.stringify(d))
console.log('PASS',tested,'recursive groups, 3 targets, 349 identities, 269 unchanged facts')
