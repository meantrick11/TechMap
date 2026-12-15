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
 await capture('overview')
 await p.locator('[data-op=panorama]').click()
 await capture('independent')
 if(!await p.evaluate(()=>U['@'].members.every(i=>boxes.some(b=>b.id===i))))errors.push('24 independent labels')
 await p.locator('#reset').click()
 const tests=await p.evaluate(fs.readFileSync('checks.js','utf8'))
 errors.push(...tests.errors)
 await p.locator('[data-fly=foundations]').first().click()
 await p.locator('#panel [data-fly=data-structures]').first().click()
 await capture('structures')
 const check=(ok,msg)=>{if(!ok)errors.push(msg)}
 const go=async i=>p.evaluate(i=>fly(i),i)
 for(const id of ['~dev','~systems','~visual','~trust','macro-hardware','computer-architecture','macro-os','process-management','macro-ai','languages','tree','balanced-bst','b-tree','dbms','relational-databases','memory-management','transformer-family']){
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
 console.log(tests,errors)
 fs.writeFileSync('verification.json',JSON.stringify({...tests,errors,entities:await p.evaluate(()=>Object.keys(DATA.U).length-2),browser:browser.version()},null,2)+'\n')
 if(errors.length)throw Error(errors.join(', '))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
