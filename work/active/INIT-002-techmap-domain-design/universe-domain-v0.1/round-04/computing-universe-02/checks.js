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
  check(mapping.length===13&&mapping.filter(x=>x.wasReserved).length===9,'历史映射')
  check(!nodes[theme]&&points.length===Object.keys(U).length-2,'主题不绘星')
  toggleDistance(false);settle()
  const before=offset()
  tab='audit';ui()
  const aiPos=nodes[AI].pos.clone()
  document.querySelector('[data-layout]').click();settle()
  check(legacy&&aiPos.distanceTo(nodes[AI].pos)>.2&&offset().distanceTo(before)<1e-9,'01 中心对照')
  restore(stack.pop());settle()
  check(!legacy&&aiPos.distanceTo(nodes[AI].pos)<1e-9,'恢复 02')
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
  for(const i of [...roots,'digital-logic','computer-architecture','os-kernels','compiler','discrete-math','relational-databases','adt','ml','dl','nn','SU016','resnet']){
   fly(i);settle()
   check(focus===i&&inside(i),i)
   if(U[i].members.length)check(nodes[i].core===0&&U[i].members.some(inside),'展开 '+i)
  }
  restore(stack.pop());settle();check(focus==='SU016','返回 CNN')
  for(const id of ['CU201','CU202','CU203','R227']){
   const e=byId(id);fly(e.a);changeMode('facts');showFact(id);pair();settle()
   check(edges().some(v=>v.id===id)&&inside(e.a)&&inside(e.b),'关系 '+id)
  }
  home(true);fly('SU016')
  start('rag');fit(false);settle()
  check(visibleIds().length&&visibleIds().every(i=>[byId(i).a,byId(i).b].every(inside)),'RAG 范围')
  restore(prior);settle();check(focus==='SU016'&&!route,'主题还原')
  return {roots:roots.length,points:points.length,turned,pairs:contrasts.length,errors}
 }finally{restore(original);stack.splice(0,stack.length,...history);settle()}
})()
