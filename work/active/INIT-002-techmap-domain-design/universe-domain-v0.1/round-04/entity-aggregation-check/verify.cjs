const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const read = p => fs.readFileSync(__dirname + '/' + p, 'utf8')
const load = p => JSON.parse(read(p))
const data = load('branch.json'), U = data.units
const v2 = load('../data-structures-v2/branch.json')
const a2 = load('../r4-a2/structure.json')
const a3 = load('../r4-a3/navigation.json').navigation
const page = read('space.html')
const code = page.split('<script>')[1].split('</script>')[0]
assert.deepEqual(JSON.parse(code.split('const data=')[1].split(';\n')[0]), data)
assert.deepEqual(data.roots, ['data-structures', 'nn'])
assert(!data.relations && !page.includes("el('line'") && !U['@home'])
const prior = load('../entity-aggregation-check-v1/branch.json')
const moved = new Map([['googlenet','inception-family'],['mobilenet-v1','mobilenet-family'],['mamba','mamba-family']])
const changed = new Set(['nn','SU016','SU015','SU017','SU018','resnet','gnn','neural-ssm',
  'encoder-transformer','decoder-transformer','encoder-decoder-transformer','tree','skip-list'])
const additions = new Set(read('increment.txt').trim().split('\n').map(s => s.split('|')[0]))
for (const [id, old] of Object.entries(prior.units)) {
  const u = U[id]
  assert(u && !additions.has(id), id)
  if (moved.has(id)) {
    assert.deepEqual(u.previousPath, old.path)
    assert.deepEqual(u.path, [...old.path.slice(0,-1), moved.get(id), id])
    assert.deepEqual({...u, path:old.path, previousPath:old.previousPath}, old)
  } else if (changed.has(id)) {
    for (const key of ['id','name','label','aliases','path','previousPath','topics','origin','kind']) {
      assert.deepEqual(u[key], old[key], id)
    }
    assert.deepEqual(u.members.map(x => [...moved].find(([,p])=>p===x)?.[0] || x)
      .filter(x => !additions.has(x)), old.members, id)
  } else assert.deepEqual(u, old, id)
}
assert.deepEqual(new Set(Object.keys(U).filter(id=>!prior.units[id])), additions)
for (const [key,url] of Object.entries(prior.sources)) assert.equal(data.sources[key],url)
for (const [id,u] of Object.entries(v2.units)) {
  if (id==='skip-list'||id==='tree') {
    assert.deepEqual(U[id].members,[...u.members,id==='tree'?'merkle-tree':'indexed-skip-list'])
  } else assert.deepEqual(U[id],u)
}
for (const [id, url] of Object.entries(v2.sources)) assert.equal(data.sources[id], url)
for (const key of ['historicalReferences', 'cardOwners']) assert.deepEqual(data[key], v2[key])
const groups = new Map(read('groups.txt').trim().split('\n').map(line => {
  const [id, ...members] = line.split(' ')
  return [id, members]
}))
const seen = new Set(), labels = new Set()
function walk(id, path) {
  const u = U[id]
  assert(u && u.id === id && !seen.has(id) && !labels.has(u.label), id)
  assert(!Object.hasOwn(data.cardOwners, id))
  seen.add(id)
  labels.add(u.label)
  assert.deepEqual(u.path, [...path, id])
  if (u.path[0] === 'nn') {
    assert.deepEqual(u.members, groups.get(id) || [])
    assert(u.summary && u.card && u.kind && u.rule && u.sourceIds.length)
  }
  for (const obj of [u, ...u.topics]) {
    for (const key of obj.sourceIds) assert.match(data.sources[key], /^https?:\/\//)
  }
  for (const child of u.members) walk(child, u.path)
}
for (const root of data.roots) walk(root, [])
assert.equal(seen.size, Object.keys(U).length)
const terms = new Map()
for (const u of Object.values(U)) {
  for (const term of [u.id, u.label, u.name, ...u.aliases]) {
    const key = term.trim().toLowerCase()
    assert(!terms.has(key) || terms.get(key) === u.id, term)
    terms.set(key, u.id)
  }
}
for (const [root,file] of [['nn','tree.md'],['data-structures','data-structures-tree.md']]) {
  const paths = [...seen].filter(id=>U[id].path[0]===root)
  const printed = [...read(file).matchAll(/ · ([\w-]+)）$/gm)].map(m=>m[1])
  assert.deepEqual(printed,paths)
}
const old = a3.filter(u => u.proposedPath?.includes('nn'))
// A3 → 首轮、首轮 → 增量分别校验，避免把两个时代的旧路径混为同一字段。
for (const item of old) assert.deepEqual(prior.units[item.id].previousPath, item.proposedPath)
const ids = new Set(old.map(u => u.id))
const historical = new Set(a2.units.map(u => u.id))
const refs = a2.relations.filter(r => ids.has(r.source) || ids.has(r.target))
for (const r of refs) {
  for (const endpoint of [r.source, r.target]) {
    assert(historical.has(endpoint), r.id)
    if (ids.has(endpoint)) assert.equal(U[endpoint].id, endpoint)
  }
}
for (const id of ['bert','rope','SU054','SU021','SU028','SU013','seq2seq','residual','SU022','SU023','SU053']) {
  assert(historical.has(id) && !seen.has(id) && !data.cardOwners[id], id)
}
for (const id of additions) assert(!historical.has(id) && !data.cardOwners[id])
assert.deepEqual(U['tree-lstm'].path,['nn','SU017','SU018','tree-lstm'])
assert.deepEqual(U['liquid-state'].path,['nn','SU017','neural-reservoir','liquid-state'])
assert.deepEqual(U['spikformer'].path,['nn','spiking-nets','spikformer'])
console.log('Prior retained',Object.keys(prior.units).length,'moved',moved.size,
  'new',additions.size,'A2 references checked',refs.length)

// 直接复用 V2 验证器中独立的 DOM 替身，运行本页实际脚本。
const original = read('../data-structures-v2/verify.cjs')
const harness = original.slice(original.indexOf('class Element'), original.indexOf('for(const i of seen)'))
assert(harness.includes('const visible='))
const {box, get, visible} = vm.runInNewContext(harness + '\n;({box,get,visible})', {vm, code})
assert.deepEqual(Array.from(visible()), data.roots)
for (const id of seen) {
  box.enter(id)
  const u = U[id], group = u.members.length ? u : U[u.path.at(-2)]
  assert.deepEqual(Array.from(visible()), group.members)
  assert(get('panel').innerHTML.includes(u.summary), id)
  box.up()
  assert.deepEqual(Array.from(visible()), U[group.path.at(-2)]?.members || data.roots)
  get('home').onclick()
  assert.deepEqual(Array.from(visible()), data.roots)
}
for (const [term, id] of [['跨度','indexed-skip-list'],['LED','longformer-encoder-decoder'],['树形 LSTM','tree-lstm'],['邻接表','graph'],['开放寻址','hash-table'],['路径压缩','dsu'],
  ['多层感知机','SU015'],['遗忘门','SU018'],['ViT','vit'],['GAT','gat'],['时间尺度','s4d']]) {
  get('q').oninput({target:{value:term}})
  assert(get('panel').innerHTML.includes('data-go="'+id+'"'), term)
}
console.log('PASS', seen.size, 'unique paths, details, recursive navigation, return and search')
