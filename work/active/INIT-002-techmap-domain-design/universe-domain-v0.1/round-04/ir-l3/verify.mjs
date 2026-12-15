import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createRequire} from 'node:module'
import {audit,run} from '../../../../../../.agents/skills/techmap-knowledge/scripts/audit.mjs'
import {base,check,digest} from '../universe-v0.1/check.mjs'
const get=f=>JSON.parse(fs.readFileSync(f+'.json','utf8'))
const d=get('universe'),r=get('research'),answers=get('answers')
const report={...run('.'),negative:[],pages:[],errors:[]}
delete report.delta
assert.equal(digest(fs.readFileSync('universe.json','utf8')),get('delta').hash)
for(const [title,change,re] of [
 ['遗失处置',(x,a)=>a.pop(),/覆盖清单/],
 ['必要问题降级',(x,a)=>a[2].status='partial',/目标未满足/],
 ['卡片解释被移除',x=>x.U.ndcg.detail='只列名称',/卡片 ndcg/],
 ['重复归属',x=>x.U.ir.members.push('SU048'),/重复归属/],
 ['跨域端点丢失',x=>x.E.find(e=>e.id==='IR04').b='unknown',/关系 IR04/],
 ['空间数据缺失',x=>delete x.world.rrf,/空间 rrf/]
]){
 const x=structuredClone(d),a=structuredClone(answers)
 change(x,a)
 assert.throws(()=>audit(r,a,x),re)
 report.negative.push(title)
}
assert.deepEqual(d.E.slice(0,base.E.length),base.E)
assert.deepEqual(d.regions,base.regions)
for(const n of Object.values(base.U))if(!n.path.includes('ir')){
 assert.deepEqual(d.U[n.id],n)
 assert.deepEqual(d.world[n.id],base.world[n.id])
}
const {chromium}=createRequire(import.meta.url)(process.argv[2]||'playwright-core')
const browser=await chromium.launch({channel:'msedge'})
report.edge=browser.version()
try{
 const p=await browser.newPage({viewport:{width:1366,height:810}})
 p.setDefaultTimeout(4500)
 p.on('pageerror',e=>report.errors.push(e.message))
 p.on('request',req=>{if(/^https?:/.test(req.url()))report.errors.push(req.url())})
 const wait=()=>p.waitForTimeout(1050)
 const click=s=>p.locator(s).first().click()
 const at=async id=>{assert.equal(await p.evaluate(()=>focus),id);report.pages.push(id)}
 const go=async id=>{await click('#panel [data-fly="'+id+'"]');await at(id)}
 const search=async(q,id)=>{await p.fill('#query',q);await click('#results [data-fly="'+id+'"]');await at(id)}
 const shot=async name=>{await wait();await p.screenshot({path:name+'.png'})}
 await p.goto(new URL('index.html',import.meta.url).href)
 await at('ir')
 await shot('overview')
 assert.equal(await p.evaluate(()=>mode),'off')
 const labels=()=>p.evaluate(()=>U[focus].members.filter(i=>nodes[i].label>.8))
 report.desktop=await labels()
 assert.deepEqual(report.desktop,d.U.ir.members)
 const pos=await p.evaluate(()=>{const {x,y}=nodes['lexical-models'];return {x,y}})
 await p.locator('#sky').dblclick({position:pos})
 await at('lexical-models')
 await go('probabilistic-relevance')
 await go('SU048')
 await click('#up');await at('probabilistic-relevance')
 await click('#back');await at('SU048')
 await search('召回率','precision-recall')
 await click('#panel details:has(.ir-demo) summary')
 const demo=p.locator('.ir-demo')
 const expectScore=async s=>assert((await demo.innerText()).includes(s),await demo.innerText())
 await expectScore('0.28')
 await click('[data-trial=sort]');await expectScore('0.28')
 await click('[data-trial=wide]');await expectScore('1.00')
 await click('[data-trial=swap]');await expectScore('0.80');await expectScore('2/2')
 await demo.scrollIntoViewIfNeeded()
 await shot('trial')
 await search('Lucene','lucene')
 await click('[data-mode=facts]')
 await click('[data-fact=IR01]')
 assert.equal(await p.evaluate(()=>fact),'IR01')
 await click('[data-op=pair]')
 await shot('relation')
 assert(await p.evaluate(()=>nodes.lucene.inView&&nodes.SU048.inView))
 await click('[data-mode=off]')
 await search('DPR','dpr')
 await go('bert-reranker')
 await click('#back');await at('dpr')
 await go('rag-2020')
 await click('#reset');await at('@')
 await click('#routes [data-family]');await go('spring-mvc')
 await click('#reset')
 await search('信息检索','ir')
 await wait()
 const before=await p.evaluate(()=>view.s)
 await p.mouse.move(500,400);await p.mouse.wheel(0,-150);await wait()
 assert(await p.evaluate(()=>view.s)<before)
 await click('#reset')
 await wait()
 report.global=await p.evaluate(fs.readFileSync('../computing-universe-07/checks.js','utf8'))
 assert.deepEqual(report.global.errors,[])
 report.edges=await p.evaluate(()=>{
  const tested=[]
  for(const e of E.filter(e=>e.id.startsWith('IR0'))){
   fly(e.a);changeMode('facts');showFact(e.id);pair()
   view={...target,c:target.c.clone()};project()
   if(nodes[e.a].inView&&nodes[e.b].inView&&edges().some(v=>v.id===e.id))tested.push(e.id)
   home(true)
  }
  return tested
 })
 assert.equal(report.edges.length,7)
 await p.setViewportSize({width:390,height:844})
 await search('信息检索','ir')
 await shot('narrow')
 report.mobile=await labels()
 await go('ir-evaluation')
 await click('[data-trial=wide]')
 await click('[data-trial=sort]')
 await expectScore('1.00')
 await go('ndcg')
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
 assert.deepEqual(report.errors,[])
 report.hash=get('delta').hash
 fs.writeFileSync('verification.json',JSON.stringify(report,null,2)+'\n')
 console.log(report)
}finally{await browser.close()}
