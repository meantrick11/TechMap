const {chromium}=require(process.argv[2]||'playwright-core')
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(2000)
 const click=cmd=>p.locator('[data-act="'+cmd+'"]').first().click()
 for(const width of [1440,390,1024]){
 await p.setViewportSize({width,height:width===390?844:820})
 await p.goto(pathToFileURL(__dirname+'/index.html').href)
 for(const root of await p.evaluate(()=>roots)){
  await click('root:'+root)
  for(const m of [0,1,2,3]){
   await click('mode:'+m)
   const issues=await p.evaluate(()=>{
    const out=[]
    const rect=$('scene').getBoundingClientRect()
    const boxes=[...document.querySelectorAll('#objects span,.caption,#objects i')].filter(b=>b.offsetWidth)
    for(const [j,b] of boxes.entries()){
     const a=b.getBoundingClientRect()
     if(a.x<rect.left||a.right>rect.right||a.y<rect.top+55||a.bottom>rect.bottom-39)out.push('bounds '+b.textContent)
     for(const n of boxes.slice(0,j)){
      const c=n.getBoundingClientRect()
      if(c.right>a.left&&a.right>c.left&&c.bottom>a.top&&a.bottom>c.top)out.push([n.textContent,b.textContent])
     }
    }
    if(document.documentElement.scrollWidth>innerWidth)out.push('overflow')
    return out
   })
   if(issues.length)errors.push([width,root,m,issues])
   if(width===1440&&(root==='macro-os'||m===2)||width===390&&root==='macro-os'&&m===2)await p.screenshot({path:root+'-'+m+'-'+width+'.png'})
   if(m===1){await p.locator('.cluster').first().click();assert(await p.locator('.star').count());await click('fold:-1')}
  }
 }
 await click('root:ir');await click('mode:2')
 const box=await p.locator('canvas').boundingBox()
 await p.mouse.move(box.x+20,box.y+80);await p.mouse.down();await p.mouse.move(box.x+60,box.y+80);await p.mouse.up()
 assert.equal(await p.evaluate(()=>cam.yaw),.24)
 await click('pick:SU046');await click('mode:3');await click('open:SU046')
 await click('term:2');assert((await p.locator('#plane').innerText()).includes('交集'))
 await click('back');await click('mode:2')
 assert.deepEqual(await p.evaluate(()=>[cam.yaw,pick,id()]),[.24,'SU046','ir'])
 await click('root:data-structures');await click('pick:tree');await click('open:tree')
 assert.equal(await p.locator('.star').count(),3)
 assert.equal(await p.locator('.caption').count(),3)
 await click('back')
 await click('mode:0');await click('titles');assert.equal(await p.locator('.caption').count(),0)
 }
 console.log(JSON.stringify(errors));assert.equal(errors.length,0)
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
