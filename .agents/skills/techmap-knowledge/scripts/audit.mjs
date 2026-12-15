import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
import {base,check,diff} from '../../../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/universe-v0.1/check.mjs'
const filled=s=>typeof s==='string'&&!!s.trim()
const distinct=(items,name)=>{
 assert(Array.isArray(items)&&items.length,name)
 const keys=items.map(i=>i.id)
 assert(keys.every(filled)&&new Set(keys).size===keys.length,'缺失或重复 ID '+name)
 return new Set(keys)
}
function research(r){
 for(const k of ['domain','depth','goal','contrast'])assert(filled(r[k]),k)
 const ids=distinct(r.findings,'findings')
 for(const f of r.findings){
  assert([f.topic,f.question,r.sources[f.source]].every(filled)&&typeof f.required==='boolean','研究依据 '+f.id)
 }
 assert(r.findings.some(f=>f.required),'无本轮必要问题')
 return ids
}
export function audit(r,answers,d){
 const ids=research(r)
 assert.deepEqual(distinct(answers,'answers'),ids,'覆盖清单不一致')
 const counts=check(d),delta=diff(base,d)
 const todo=[]
 for(const f of r.findings){
  const a=answers.find(x=>x.id===f.id)
  assert(filled(a.reason),'缺少处置理由 '+f.id)
  if(['deferred','gap','partial'].includes(a.status)){
   todo.push(f.id)
   assert(!f.required,'目标未满足 '+f.id)
   if(a.status!=='partial')continue
  }else assert.equal(a.status,'covered',f.id)
  assert(Array.isArray(a.evidence)&&a.evidence.length,'缺少承载 '+f.id)
  for(const x of a.evidence){
   const n=d.U[x.id]
   if(x.type==='entity')assert(n&&n.id!=='@'&&n.id!=='SU064','实体 '+x.id)
   else if(x.type==='card')assert(filled(x.quote)&&[n?.summary,n?.detail,...(n?.guide||[])].some(s=>s?.includes(x.quote)),'卡片 '+x.id)
   else if(x.type==='edge')assert(d.E.some(e=>e.id===x.id&&e.a===x.a&&e.b===x.b&&e.v===x.v),'关系 '+x.id)
   else if(x.type==='group')assert(n&&x.children?.length&&x.children.every(i=>n.members.includes(i)),'聚合 '+x.id)
   else if(x.type==='observation')assert(d.review.routes[x.id]?.length||d.profiles[x.id]?.list.length,'观察 '+x.id)
   else assert.fail('未知证据类型 '+x.type)
  }
 }
 return {counts,questions:ids.size,todo,delta}
}
export function run(folder,seal=false){
 const read=f=>fs.readFileSync(path.join(folder,f),'utf8')
 const raw=read('research.json'),r=JSON.parse(raw)
 research(r)
 const hash=createHash('sha256').update(raw.replaceAll('\r\n','\n')).digest('hex')
 if(seal){fs.writeFileSync(path.join(folder,'research.sha256'),hash+'\n',{flag:'wx'});return {hash}}
 assert.equal(read('research.sha256').trim(),hash,'前置研究变化')
 return audit(r,JSON.parse(read('answers.json')),JSON.parse(read('universe.json')))
}
if(process.argv[1]===fileURLToPath(import.meta.url))console.log(JSON.stringify(run(process.argv[2]||'.',process.argv[3]==='--seal'),null,2))
