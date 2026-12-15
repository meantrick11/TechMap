const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = p => fs.readFileSync(__dirname + '/' + p, 'utf8')
const load = p => JSON.parse(read(p))
const prior = load('../entity-aggregation-check/branch.json')
const data = load('branch.json'), U = data.units
const page = read('space.html')
const code = page.split('<script>')[1].split('</script>')[0]
assert.deepEqual(JSON.parse(code.split('const data=')[1].split(';\n')[0]), data)
assert.deepEqual(data.roots, [...prior.roots,'ir'])
assert.deepEqual(data.cardOwners, prior.cardOwners)
assert.deepEqual(data.historicalReferences, prior.historicalReferences)
for (const [k,v] of Object.entries(prior.sources)) assert.equal(data.sources[k],v)
for (const [i,u] of Object.entries(prior.units)) assert.deepEqual(U[i],u)
assert(!data.relations && !page.includes("el('line'") && !U['@home'])

const seen = new Set(), ir = []
function walk(i, path) {
  const u = U[i]
  assert(u && u.id === i && !seen.has(i) && !data.cardOwners[i],i)
  seen.add(i)
  assert.deepEqual(u.path,[...path,i])
  if (u.path[0] === 'ir') {
    ir.push(i)
    assert(u.card && u.kind && u.rule && u.summary && u.sourceIds.length,i)
    for (const k of u.sourceIds) assert.match(data.sources[k],/^https?:\/\//)
  }
  for (const child of u.members) walk(child,u.path)
}
for (const i of data.roots) walk(i,[])
assert.equal(seen.size,Object.keys(U).length)
assert.deepEqual([...read('tree.md').matchAll(/ · ([\w-]+)）/g)].map(m=>m[1]),ir)
assert.deepEqual(read('ir.txt').trim().split('\n').map(l=>l.split(' ')[0]),ir)
const a2 = load('../r4-a2/structure.json')
const old = new Map(a2.units.map(u=>[u.id,u]))
const a3 = load('../r4-a3/navigation.json').navigation.filter(u=>u.proposedPath?.includes('ir'))
assert.deepEqual(a3.filter(u=>!U[u.id]).map(u=>u.id).sort(),
  ['document-chunking','faiss','ir-term','product-quantization'])
for (const u of a3.filter(u=>U[u.id])) {
  assert.deepEqual(U[u.id].previousPath,u.proposedPath)
  for (const name of [old.get(u.id).name,...old.get(u.id).aliases])
    assert([U[u.id].label,...U[u.id].aliases].includes(name),name)
}
for (const r of a2.relations.filter(r=>ir.includes(r.source)||ir.includes(r.target)))
  assert(old.has(r.source)&&old.has(r.target),r.id)
for (const i of ['bert','t5','SU049','SU060','SU064','SU059','product-quantization','faiss'])
  assert(!seen.has(i),i)
for (const i of ['trie','priority-queue','graph','encoder-transformer'])
  assert.deepEqual(U[i].path,prior.units[i].path)

// 继续运行上版 DOM 替身和通用回归用例，传入本版实际脚本与完整身份集。
const tests = read('../entity-aggregation-check/verify.cjs')
const start = tests.indexOf('const original = read(')
assert(start > 0)
const {box,get} = vm.runInNewContext(tests.slice(start)+'\n;({box,get})',
  {Array,vm,code,read,console,assert,seen,data,U})
for (const [q,i] of [['MAP','dictionary-adt'],['MAP','mean-average-precision'],
  ['BM25F','bm25f'],['SU059','ir-vector'],['HNSW','SU050'],
  ['倒排索引','SU046'],['k1','SU048'],['MaxSim','colbert'],['qrels','trec-pooling'],
  ['Trie','trie'],['Trie','ir-index'],['仅编码器型','encoder-transformer'],
  ['仅编码器型','bert-reranker'],['LambdaMART','lambdamart'],['nDCG','ndcg']]) {
  get('q').oninput({target:{value:q}})
  assert(get('panel').innerHTML.includes('data-go="'+i+'"'),q)
}
get('home').onclick()
for (const i of data.roots) assert(get('panel').innerHTML.includes('data-go="'+i+'"'))
console.log('Unchanged',Object.keys(prior.units).length,'IR',ir.length,'historical',ir.filter(i=>old.has(i)).length)
