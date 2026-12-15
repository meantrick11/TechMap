const {chromium}=require(process.argv[2]||'playwright-core')
const assert=require('node:assert/strict'),{pathToFileURL}=require('node:url')
;(async()=>{
 const browser=await chromium.launch({channel:'msedge'})
 try{
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>{if(!errors.includes(e.message))console.log(e.stack);errors.push(e.message)})
 p.setDefaultTimeout(3500)
 const base=pathToFileURL(__dirname+'/index.html').href
 const click=s=>p.locator(s).first().click()
 const settle=async()=>{await p.waitForTimeout(780)}
 const shot=async s=>{await settle();await p.screenshot({path:s+'.png'})}
 for(const width of [1440,390]){
 await p.setViewportSize({width,height:width===390?844:900})
 await p.goto(base);await shot('overview-'+width)
 assert.deepEqual(errors,[])
 console.log(width,await p.evaluate(()=>[boxes.length,points.length,document.documentElement.scrollWidth]))
 await click('#panel [data-fly="tree"]');await shot('tree-'+width)
 const position=async id=>p.evaluate(i=>{
  const b=boxes.find(x=>x.id===i),r=sky.getBoundingClientRect()
  return [r.x+b.l+b.w/2,r.y+b.top+b.h/2]
 },id)
 for(const style of ['cloud','orbit','mix'])await p.selectOption('#look',style)
 await p.mouse.dblclick(...await position('binary-tree'))
 await settle()
 assert.equal(await p.evaluate(()=>focus),'binary-tree')
 await click('#up');await settle()
 assert.equal(await p.evaluate(()=>focus),'tree')
 await p.mouse.move(...await position('binary-tree'))
 const before=await p.evaluate(()=>view.s)
 await p.mouse.wheel(0,-270);await settle()
 assert(await p.evaluate(s=>view.s<s*.8,before))
 await click('#back');await settle()
 assert.equal(await p.evaluate(()=>focus),'tree')
 await click('#read12');await click('[data-read="binary-tree"]');await p.keyboard.press('Escape')
 assert.equal(await p.evaluate(()=>focus),'tree')
 for(const id of ['macro-os','ir','macro-hardware','macro-network','macro-ai','~dev','data-structures','languages','net-protocols']){
  await p.evaluate(i=>fly(i),id)
  if(['macro-os','ir','~dev'].includes(id))await shot(id+'-'+width)
  else await settle()
  const lost=await p.evaluate(()=>U[focus].members.filter(i=>i!==theme&&!boxes.some(b=>b.id===i)))
  if(lost.length)errors.push([width,id,lost])
  if(id==='ir'){
   await click('#read12');await click('[data-read="SU046"]');await click('[data-term="2"]')
   assert((await p.locator('#answer12').innerText()).includes('交集'))
   await click('#readFly12');assert.equal(await p.evaluate(()=>focus),'SU046')
   await click('#back');assert.equal(await p.evaluate(()=>focus),'ir')
  }
 }
 await click('#home')
 await p.fill('#query','ADT');await click('#results [data-fly="adt"]')
 await click('#panel [data-fly="stack"]');await click('[data-mode="facts"]')
 assert((await p.locator('#panel').innerText()).includes('链表'))
 await click('#reset')
 await p.evaluate(()=>start('rag'));await settle()
 assert.equal(await p.evaluate(()=>route),'rag')
 await p.keyboard.press('Escape')
 await p.evaluate(()=>openEco('java-language'));await settle()
 assert.equal(await p.evaluate(()=>eco.lang),'java-language')
 await p.keyboard.press('Escape')
 await p.evaluate(()=>openFamily());await settle()
 assert(await p.evaluate(()=>eco.family));await p.keyboard.press('Escape')
 }
 assert.deepEqual(errors,[])
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
