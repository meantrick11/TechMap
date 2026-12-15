const fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {chromium}=require(process.argv[2]||'playwright-core')
;(async()=>{
 const {base,check,diff}=await import('./check.mjs')
 for(const mutate of [d=>d.U.tree.members.push('tree'),d=>d.E[0].b='missing',d=>delete d.world.tree,d=>d.family.members.push('missing'),d=>d.U.tree.path.pop()]){
  const d=structuredClone(base);mutate(d);assert.throws(()=>check(d))
 }
 const d=structuredClone(base);d.U.tree.summary+='试验';assert.deepEqual(diff(base,d).objects.changed,['tree'])
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const p=await browser.newPage({viewport:{width:1366,height:810}})
 p.setDefaultTimeout(5500)
 const errors=[];p.on('pageerror',e=>errors.push(e.message))
 await p.goto(pathToFileURL(path.resolve('index.html')).href)
 const shot=async name=>{await p.waitForTimeout(900);await p.screenshot({path:name+'.png'})}
 const click=s=>p.locator(s).first().click()
 await shot('overview')
 const tests=await p.evaluate(fs.readFileSync('../computing-universe-07/checks.js','utf8'))
 assert.deepEqual(tests.errors,[])
 await click('#reset')
 for(const [scope,num] of [['@',5],['~dev',8]]){
  if(scope!=='@')await click('#routes [data-fly="~dev"]')
  assert.equal(await p.locator('.prompt').count(),num)
  for(let j=0;j<num;j++){
   const el=p.locator('.prompt').nth(j)
   await el.locator('summary').click()
   if(j===6)await shot('testing')
   const target=await el.locator('button').first().getAttribute('data-fly')
   await el.locator('button').first().click()
   assert.equal(await p.evaluate(()=>focus),target)
   await click('#back')
   assert.equal(await p.evaluate(()=>focus),scope)
  }
 }
 await click('#reset');await click('[data-tab=review]')
 assert.equal(await p.locator('.prompt').count(),25)
 await click('.prompt summary');await shot('review')
 await click('.prompt button');assert.equal(await p.evaluate(()=>focus),'macro-math')
 await click('#reset');await click('#routes [data-family]');await click('#panel [data-fly=spring-mvc]')
 assert.equal(await p.evaluate(()=>focus),'spring-mvc')
 for(const width of [1366,390]){
  await p.setViewportSize({width,height:810})
  await click('#reset');await p.waitForTimeout(1050)
  assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth&&boxes.length>=7))
 }
 assert.deepEqual(errors,[])
 const result={tests,errors,negativeCases:5,questions:13,entries:25,viewports:[1366,390],browser:browser.version(),page:require('./manifest.json').page}
 fs.writeFileSync('verification.json',JSON.stringify(result,null,2)+'\n');console.log(result)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
