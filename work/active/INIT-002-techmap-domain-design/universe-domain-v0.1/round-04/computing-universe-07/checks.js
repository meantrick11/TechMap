// 在刚打开的 index.html 页面执行。只检查技术行为，认知效果由体验者判断。
(()=>{
 const original=snapshot(),history=stack.slice(),roots=U['@'].members
 const settle=()=>{view={...target,c:target.c.clone()};project()}
 const errors=[],check=(v,k)=>{if(!v)errors.push(k)}
 const inside=id=>nodes[id]?.inView
 const offset=()=>nodes.ml.pos.clone().sub(nodes[AI].pos)
 try{
  settle()
  check(roots.every(inside)&&mode==='off','默认范围')
  check(mapping.length===15&&mapping.every(m=>U[m.id]),'历史映射')
  check(!nodes[theme]&&points.length===Object.keys(U).length-2,'主题不绘星')
  check(Object.keys(regions).every(r=>!DATA.U[r]&&!E.some(e=>e.a===r||e.b===r)),'区域无身份和关系')
  check(U['java-language'].path.join('/')==='@/macro-programs/languages/java-language'&&U.junit.path.includes('software-testing')&&U.redis.path.includes('dbms'),'本位')
  for(const id of Object.keys(DATA.U))if(id!=='@'&&id!==theme){fly(id);settle();check(inside(id)&&!$('panel').innerText.includes('undefined'),'卡片 '+id)}
  home(true);settle()
  toggleDistance(false);settle()
  const before=offset()
  const gap=nodes.ir.pos.distanceTo(nodes[AI].pos)
  toggleDistance(true);settle()
  check(offset().distanceTo(before)<1e-9&&Math.abs(nodes.ir.pos.distanceTo(nodes[AI].pos)/gap-1/1.22)<1e-8,'局部间距')
  $('angle').click();settle()
  const turned=roots.filter(inside).length
  home(true)
  for(const [a,b] of contrasts){
   compare(a+'|'+b);settle();check(inside(a)&&inside(b)&&mode==='off',a+' / '+b)
  }
  home(true)
  for(const i of [...roots,...Object.keys(regions),'assembly','persistence','app-ui','web-fullstack','nextjs','git','pytest','redis','spark','software-architecture','languages','lisp-family','spring-boot','web','spring-data','runtime','macro-programs','net-protocols','dl-frameworks','digital-logic','computer-architecture','os-kernels','compiler','discrete-math','relational-databases','adt','ml','dl','nn','SU016','resnet']){
   fly(i);settle()
   check(focus===i&&inside(i),i)
   if(U[i].members.length)check(nodes[i].core===0&&U[i].members.some(inside),'展开 '+i)
  }
  restore(stack.pop());settle();check(focus==='SU016','返回 CNN')
  for(const id of ['CU4-nextjs','CU4-nuxt','CU201','CU202','CU203','R227']){
   const e=byId(id);fly(e.a);changeMode('facts');showFact(id);pair();settle()
   check(edges().some(v=>v.id===id)&&inside(e.a)&&inside(e.b),'关系 '+id)
  }
  for(const k of Object.keys(DATA.topics)){home(true);start(k);fit(false);settle();check(visibleIds().every(i=>[byId(i).a,byId(i).b].every(inside)),k);if(k==='compile'){changeMode('flow');check(stage()[1]==='javac','Java 源码');step=1;check(stage()[1]==='jvm','JVM')}}
  home(true);fly('SU016')
  start('rag');fit(false);settle()
  check(visibleIds().length&&visibleIds().every(i=>[byId(i).a,byId(i).b].every(inside)),'RAG 范围')
  restore(prior);settle();check(focus==='SU016'&&!route,'主题还原')
  return {roots:roots.length,points:points.length,turned,pairs:contrasts.length,errors}
 }finally{restore(original);stack.splice(0,stack.length,...history);settle()}
})()
