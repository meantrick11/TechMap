const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {chromium}=require(process.argv[2]||'playwright-core')
;(async()=>{
 const {run,audit}=await import('../../../../../../.agents/skills/techmap-knowledge/scripts/audit.mjs')
 const {digest}=await import('../universe-v0.1/check.mjs')
 const result=run('.'),r=require('./research.json'),a=require('./answers.json'),d=require('./universe.json')
 const negatives=[]
 for(const [name,change] of [
 ['遗漏研究处置',x=>x.pop()],['必要项暂缓',x=>x[0].status='deferred'],
 ['缺少卡片依据',(x,b)=>b.U['vis-channel'].detail='只有标题'],
 ['事实方向颠倒',(x,b)=>{let e=b.E.at(-3);[e.a,e.b]=[e.b,e.a]}],
 ['同级成员错误',x=>x[2].evidence[0].children.push('bar-chart')]]){
  const x=structuredClone(a),b=structuredClone(d)
  change(x,b);assert.throws(()=>audit(r,x,b));negatives.push(name)
 }
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const p=await browser.newPage({viewport:{width:1366,height:850}})
 p.setDefaultTimeout(4500)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(path.resolve('index.html')).href)
 const click=s=>p.locator(s).first().click()
 const settle=async()=>p.waitForTimeout(1000)
 const shot=async name=>{await settle();await p.screenshot({path:name+'.png'})}
 await shot('start')
 assert.equal(await p.evaluate(()=>focus),'visualization')
 assert.equal(await p.locator('#lab rect').count(),4)
 await click('[data-chart=dots]')
 assert(await p.locator('#dots').isVisible())
 await click('#dots summary')
 assert.equal(await p.locator('#dots circle').count(),4)
 await shot('compare')
 await click('#panel [data-fly=vis-chart]')
 await click('#panel [data-fly=scatter-plot]')
 await click('summary:has-text("技术联系")')
 await click('[data-fact="08-scatter-plot-vis-channel"]')
 await click('[data-op=pair]');await settle()
 assert(await p.evaluate(()=>links.length===1))
 await click('#reset')
 const tests=await p.evaluate(fs.readFileSync('../computing-universe-07/checks.js','utf8'));assert.deepEqual(tests.errors,[])
 for(const i of ['visualization','vis-chart','vis-encoding']){
  await p.evaluate(i=>fly(i),i);await settle()
  assert(await p.evaluate(()=>U[focus].members.every(i=>boxes.some(b=>b.id===i))),i)
 }
 await click('#reset')
 await p.locator('#query').fill('柱状图');await p.keyboard.press('Enter')
 assert.equal(await p.evaluate(()=>focus),'bar-chart')
 await click('#up');assert.equal(await p.evaluate(()=>focus),'vis-chart')
 await click('#up');assert.equal(await p.evaluate(()=>focus),'visualization')
 await p.setViewportSize({width:390,height:844});await settle()
 await click('[data-chart=dots]')
 assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth&&!document.querySelector('#dots').hidden))
 assert.deepEqual(errors,[])
 fs.writeFileSync('verification.json',JSON.stringify({tests,errors,negatives,engine:browser.version(),sha256:digest(fs.readFileSync('index.html')),...result},null,2)+'\n')
 console.log(tests,negatives,result.counts)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
