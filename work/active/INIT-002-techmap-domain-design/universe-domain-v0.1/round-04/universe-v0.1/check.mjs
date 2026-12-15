import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
export const dir=fileURLToPath(new URL('.',import.meta.url))
export const read=f=>fs.readFileSync(dir+f,'utf8')
export const digest=s=>createHash('sha256').update(s).digest('hex')
export const hash='5433f9aad6a3820f5a46981d9274cbe9935880844935688feeb63c4aff1ce0a2'
assert.equal(digest(read('universe.json')),hash,'参照数据发生变化，请另存候选文件')
export const base=JSON.parse(read('universe.json'))
const same=(a,b)=>JSON.stringify(a)===JSON.stringify(b)
export function check(d){
 const {U,E,world,regions}=d,seen=new Set(),ids=new Set(),owners=new Set()
 function walk(i,path){
  const n=U[i]
  assert(n&&i===n.id&&!seen.has(i),'身份缺失、重复归属或循环 '+i)
  seen.add(i)
  const next=[...path,i]
  assert(same(n.path,next),'路径 '+i)
  if(i!=='@')assert(n.summary&&n.label&&n.refs?.length,'缺少说明或来源 '+i)
  n.members.forEach(k=>walk(k,next))
 }
 walk('@',[])
 assert.equal(seen.size,Object.keys(U).length,'孤立实体')
 for(const [i,r] of Object.entries(regions)){
  assert(!U[i]&&r.id===i,'区域身份冲突 '+i)
  for(const k of r.members){
   assert(U['@'].members.includes(k)&&!owners.has(k),'区域成员 '+k)
   owners.add(k)
  }
 }
 for(const i of [...seen,...Object.keys(regions)]){
  const p=world[i]
  assert(p?.xyz?.length===3&&p.xyz.every(Number.isFinite)&&p.scale>0,'空间 '+i)
 }
 for(const i of Object.keys(world))assert(U[i]||regions[i],'遗留坐标 '+i)
 for(const e of E){
  assert(e.id&&!ids.has(e.id)&&U[e.a]&&U[e.b]&&e.v&&e.note&&e.refs?.length,'关系 '+e.id)
  ids.add(e.id)
 }
 for(const [lang,p] of Object.entries(d.profiles)){
  assert(U[lang]?.path.includes('languages'),lang)
  for(const x of p.list)assert(E.some(e=>e.id===x.id&&[e.a,e.b].includes(x.i)),'语言观察 '+x.id)
 }
 for(const i of d.family.members)assert(U[i],'家族 '+i)
 for(const id of Object.values(d.review.routes).flat())assert(ids.has(id),'路径关系 '+id)
 for(const m of d.mapping)for(const i of [m.id,...m.after])assert(U[i]||regions[i],'历史映射 '+i)
 return {entities:seen.size-2,relations:ids.size,regions:Object.keys(regions).length,roots:U['@'].members.length}
}
export function diff(a,b){
 const delta=(x,y)=>({added:Object.keys(y).filter(i=>!x[i]),removed:Object.keys(x).filter(i=>!y[i]),changed:Object.keys(x).filter(i=>y[i]&&!same(x[i],y[i]))})
 const edges=d=>Object.fromEntries(d.E.map(e=>[e.id,e]))
 const objects=delta(a.U,b.U)
 const moved=objects.changed.filter(i=>!same(a.U[i].path,b.U[i].path))
 const touched=new Set([...objects.removed,...objects.changed,...objects.added])
 const affected=[...a.E,...b.E].filter(e=>touched.has(e.a)||touched.has(e.b)).map(e=>e.id)
 return {objects,moved,affectedRelations:[...new Set(affected)],relations:delta(edges(a),edges(b)),coordinates:delta(a.world,b.world),regions:delta(a.regions,b.regions),other:Object.keys({...a,...b}).filter(k=>!['U','E','world','regions'].includes(k)&&!same(a[k],b[k]))}
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const candidate=process.argv[2]?JSON.parse(fs.readFileSync(process.argv[2],'utf8')):base
 console.log(JSON.stringify({diff:diff(base,candidate)},null,2))
 console.log(check(candidate))
}
