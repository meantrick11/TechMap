const {chromium}=require(process.argv[2]||'playwright-core')
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
const base=pathToFileURL(__dirname+'/index.html').href
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const page=await browser.newPage()
 const errors=[]
 page.on('pageerror',e=>{errors.push(e.message);console.error(e.message)})
 page.setDefaultTimeout(2600)
 const click=s=>page.locator(s).first().click()
 const go=async i=>{await click('#panel [data-fly="'+i+'"]');assert.equal(await page.evaluate(()=>focus),i)}
 const {samples,smaller}=await import('./samples.mjs')
 for(const [width,height] of [[1440,900],[390,844]]){
  await page.setViewportSize({width,height})
  await page.goto(base)
  for(const [id,a] of Object.entries(samples)){
   await go(id)
   await page.waitForTimeout(950)
   const ids=a.rows.flatMap(r=>r[1])
   const visible=await page.evaluate(()=>boxes.map(b=>b.id))
   const missing=ids.filter(i=>!visible.includes(i))
   assert.deepEqual(missing,[],width+' '+id)
   const collisions=await page.evaluate(()=>samples[focus].rows.filter(([,ids])=>{
    const top=Math.min(...ids.map(i=>nodes[i].y))-(nodes[focus].r<230?36:56)
    return boxes.some(b=>b.top<top+19&&b.top+b.h>top&&Math.abs(b.l+b.w/2-nodes[focus].x)<b.w/2+60)
   }))
   assert.equal(collisions.length,0,'分区标题重叠 '+width+' '+id)
   console.log(width,id,ids.length)
   await page.screenshot({path:id+'-'+width+'.png'})
   await click('.why summary')
   assert((await page.locator('.why').innerText()).includes(a.reason))
   for(const i of ids)assert(await page.locator('#panel [data-fly="'+i+'"]').count())
   await click('#home')
  }
  for(const [i,rows] of Object.entries(smaller)){
   await page.evaluate(i=>fly(i),i)
   for(const [t] of rows)assert((await page.locator('#panel').innerText()).includes(t),i)
  }
  await page.goto(base+'#ir')
  await page.reload()
  await go('ir-evaluation')
  await go('ir-recall')
  await click('#home')
  await go('data-structures')
  await go('tree')
  await go('binary-tree')
  await click('#up')
  assert.equal(await page.evaluate(()=>focus),'tree')
  await click('#home')
  await page.fill('#query','ADT')
  await click('#results [data-fly="adt"]')
  await go('stack')
  await click('[data-mode="facts"]')
  const text=await page.locator('#panel').innerText()
  assert(text.includes('数组')&&text.includes('链表'))
 }
 await page.goto(new URL('review.html',base).href)
 await click('button:text("试调")')
 assert.equal(await page.locator('tbody tr:visible').count(),15)
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
