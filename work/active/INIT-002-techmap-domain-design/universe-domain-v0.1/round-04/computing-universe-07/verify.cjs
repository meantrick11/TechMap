const fs=require('node:fs'),path=require('node:path'),{pathToFileURL}=require('node:url')
const {chromium}=require(process.argv[2]||'playwright-core')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge',headless:true})
 try{
 const p=await browser.newPage({viewport:{width:1366,height:810}})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 await p.goto(pathToFileURL(path.join(__dirname,'index.html')).href)
 const capture=async name=>{
  await p.waitForTimeout(1100)
  console.log(name,await p.evaluate(()=>[focus,boxes.map(b=>b.id)]))
  await p.screenshot({path:name+'.png'})
 }
 const assertUI=async(fn,label)=>{if(!await p.evaluate(fn))errors.push(label)}
 p.setDefaultTimeout(4500)
 await capture('overview')
 const poses={}
 for(const scope of ['world','software']){
  if(scope==='software')await p.locator('#routes [data-fly="~dev"]').click()
  for(const key of ['top','side','front']){
   await p.locator('[data-view='+key+']').click()
   await capture(scope+'-'+key)
   poses[scope+key]=await p.evaluate(()=>({missing:(focus==='@'?Object.keys(briefs):regions['~dev'].members).filter(i=>!boxes.some(b=>b.id===i)),centers:points.map(n=>n.pos.toArray())}))
  }
 }
 for(const [k,v] of Object.entries(poses)){
  if(v.missing.length)errors.push(k+' hidden '+v.missing.join(','))
  if(JSON.stringify(v.centers)!==JSON.stringify(poses.worldtop.centers))errors.push(k+' moved')
 }
 await p.locator('#routes [data-family]').click()
 await capture('spring')
 if(!await p.evaluate(()=>spring.every(i=>nodes[i].inView&&nodes[i].alpha===1)&&!links.length))errors.push('family')
 await p.locator('[data-observe=exit]').click()
 await capture('software')
 for(const i of ['dev-tools','packages','package-tools','pip']){
  await p.locator('#panel [data-fly="'+i+'"]').last().click()
  await p.waitForTimeout(680)
  await assertUI(()=>focus===selected&&nodes[focus].inView,'scale '+i)
  if(i==='packages')await capture('packages')
 }
 await p.locator('#up').click()
 await assertUI(()=>focus==='package-tools','parent')
 await p.locator('#routes [data-fly="~dev"]').click()
 await p.waitForTimeout(950)
 await assertUI(()=>regions['~dev'].members.every(i=>boxes.some(b=>b.id===i)),'software overview')
 await p.locator('#panel [data-fly=app-frameworks]').click()
 await p.locator('#panel [data-fly=web-frameworks]').click()
 await capture('frameworks')
 await p.locator('#panel [data-fly=fastapi]').click()
 await p.locator('#panel [data-eco=python]').click()
 await p.locator('[data-observe=exit]').click()
 await assertUI(()=>focus==='fastapi'&&!eco,'reverse')
 await p.locator('#query').fill('Gin')
 await assertUI(()=>['gin-go','gin'].every(i=>document.querySelector('#results [data-fly="'+i+'"]')),'gin disambiguation')
 await p.keyboard.press('Escape')
 await p.locator('#reset').click()
 await capture('overview')
 await p.locator('[data-op=panorama]').click()
 await capture('independent')
 console.log('独立入口避让',await p.evaluate(()=>U['@'].members.filter(i=>!boxes.some(b=>b.id===i))))
 await p.locator('#reset').click()
 const tests=await p.evaluate(fs.readFileSync('checks.js','utf8'))
 errors.push(...tests.errors)
 await p.locator('[data-fly=foundations]').first().click()
 await p.locator('#panel [data-fly=data-structures]').first().click()
 await capture('structures')
 const check=(ok,msg)=>{if(!ok)errors.push(msg)}
 const go=async i=>p.evaluate(i=>fly(i),i)
 for(const id of ['~dev','assembly','dev-tools','packages','package-tools','app-frameworks','web-frameworks','paradigms','macro-programs','web','data-access','persistence','orm','macro-software','test-frameworks','languages','app-ui','~systems','~visual','~trust','macro-hardware','computer-architecture','macro-os','process-management','macro-ai','languages','tree','balanced-bst','b-tree','dbms','relational-databases','memory-management','transformer-family']){
  await go(id)
  const missing=await p.evaluate(()=>{view={...target,c:target.c.clone()};draw(performance.now());return U[focus].members.filter(i=>i!==theme&&!boxes.some(b=>b.id===i))})
  if(missing.length)errors.push('labels '+id+' '+missing.join(','))
 }
 await p.locator('#reset').click()
 await p.locator('#query').fill('虚拟内存')
 await p.keyboard.press('Enter')
 await p.locator('summary:has-text("技术联系")').click()
 await p.locator('[data-fact="05-virtual-memory"]').click()
 await p.locator('[data-op=pair]').click()
 await capture('memory')
 check(await p.evaluate(()=>links.length===1&&mode==='facts'),'MMU')
 await p.locator('#reset').click()
 await p.locator('[data-route=database]').first().click()
 await capture('database')
 await p.locator('[data-op=close]').click()
 check(await p.evaluate(()=>!route&&focus==='@'&&mode==='off'),'exit')
 for(const [width,height] of [[1440,900],[1280,720],[1024,768],[390,844]]){
  await p.setViewportSize({width,height})
  await p.locator('#reset').click()
  await p.waitForTimeout(700)
  const state=await p.evaluate(()=>({labels:boxes.length,inside:U['@'].members.every(i=>nodes[i].inView),scroll:document.body.scrollWidth>innerWidth}))
  console.log(width,state)
  check(state.inside&&!state.scroll&&state.labels>= (width<600?7:11),'viewport '+width)
 }
 await p.setViewportSize({width:1366,height:810})
 await p.locator('#reset').click()
 await p.locator('#routes [data-eco]').click()
 await capture('python')
 await p.selectOption('#language','rust')
 await p.locator('[data-role="2"]').click()
 await capture('rust')
 await p.locator('[data-edge="eco-cargo-crates"]').click()
 await capture('cargo')
 check(await p.evaluate(()=>links.length===1&&fact==='eco-cargo-crates'),'single edge')
 await p.locator('[data-observe=exit]').click()
 check(await p.evaluate(()=>!eco&&focus==='@'),'restore')
 const validation=await p.evaluate(()=>{
  const failed=[]
  for(const [lang,profile] of Object.entries(DATA.profiles)){
   openEco(lang)
   view={...target,c:target.c.clone()};draw(performance.now())
   if(links.length||!profile.list.every(x=>nodes[x.i].inView&&nodes[x.i].alpha>.8))failed.push(lang)
   for(const x of profile.list){
    openEco(lang,x.r,x.id)
    view={...target,c:target.c.clone()};draw(performance.now())
    if(edges().length!==1||!nodes[x.i].inView||!links.length)failed.push(x.id)
   }
  }
  restore(eco.origin)
  return failed
 })
 errors.push(...validation)
 console.log(tests,errors)
 fs.writeFileSync('verification.json',JSON.stringify({...tests,errors,views:Object.fromEntries(Object.entries(poses).map(([k,v])=>[k,v.missing])),entities:await p.evaluate(()=>Object.keys(DATA.U).length-2),browser:browser.version(),profiles:await p.evaluate(()=>Object.keys(DATA.profiles).length)},null,2)+'\n')
 if(errors.length)throw Error(errors.join(', '))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
