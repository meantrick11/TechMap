// 在 Demo 页面中执行。检查交互状态及真实 SVG 文本边界，结束后还原视角。
function verifyAtlas(){
 const initial=structuredClone(S),history=historyStack.slice(),report={views:0,focus:0,steps:0,facts:0,overlap:[],clipped:[]}
 const check=(ok,key)=>{if(!ok)throw Error(key)}
 function bounds(id){
  for(const anim of map.getAnimations({subtree:true}))anim.finish()
  const rect=map.getBoundingClientRect()
  const boxes=[...map.querySelectorAll('.node text,.edge text')].map(t=>t.getBoundingClientRect())
  boxes.forEach((a,i)=>{
   if(a.left<rect.left||a.right>rect.right||a.top<rect.top||a.bottom>rect.bottom)report.clipped.push(id)
   for(const b of boxes.slice(i+1))if(a.right>b.left&&b.right>a.left&&a.top<b.bottom&&a.bottom>b.top)report.overlap.push(id)
  })
 }
 try{
  S.filter='all';S.flat=false;S.cam=resetCam()
  for(const id of Object.keys(U)){
   if(kids(id).length){
    openUnit(id);report.views++
    check(kids(id).every(k=>prev.has(k)),id)
    bounds(id)
   }
   if(id==='@')continue
   openUnit(id,true);report.focus++
   check(prev.has(id)&&$('panel').innerText.includes(label(id)),id)
   bounds('focus '+id)
  }
  for(const e of E){
   openUnit(e.a,true);fact(e.id)
   check(prev.has(e.a)&&prev.has(e.b)&&$('panel').innerText.includes(e.note)&&e.refs.length,e.id)
   report.facts++
  }
  for(const [key,[name,path]] of Object.entries(tours)){
   const old=JSON.stringify(S)
   path.split(' ').forEach((id,i)=>{
    goStep(key,i);report.steps++
    check(source()===id,key+i);bounds(key+i)
   })
   exitTour();check(JSON.stringify(S)===old,key+' restore')
  }
  openUnit('nn')
  document.querySelector('[data-compare]').click()
  check(prev.has('resnet')&&prev.has('encoder-transformer'),'pair')
  bounds('pair')
  openUnit('resnet',true);back();check(!!S.pair,'comparison return')
  goStep('rag',0);check(scene().lines.length===6,'RAG evidence')
  openUnit('dpr',true);back();check(S.topic,'topic restored')
  $('filter').value='off';$('filter').dispatchEvent(new Event('change'))
  check(!map.querySelector('.edge'),'relations hidden')
  $('dim').click();check(S.flat,'flat')
  $('query').value='ResNet';$('query').dispatchEvent(new Event('input'))
  $('results').firstElementChild.click()
  check(source()==='resnet','search')
  return report
 } finally{
  S=initial;historyStack=history;render(null,false)
 }
}
