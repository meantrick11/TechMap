// 在刚载入的 index.html 页面环境执行，检查完恢复初始镜头。
(()=>{
 const assert=(v,m)=>{if(!v)throw Error(m)}
 const original=snapshot(),positions=points.map(n=>n.pos.toArray().join()).join('|')
 const counts={}
 try{
  assert(!nodes.SU064&&scene.children.length===278,'主题不能占星位')
  for(const i of Object.keys(U))if(i!=='@'){
   selected=i;ui()
   assert($('panel').textContent.includes(U[i].label)&&U[i].refs.length,i)
  }
  selected=AI;ui()
  assert(nodes.dl.a>0,'初始微光')
  for(const id of [AI,'ml','dl','nn','SU016','resnet','resnext']){
   fly(id);view={...target,c:target.c.clone()};project()
   const n=nodes[id],end=endpoint(id)
   assert(Math.hypot(n.x-X,n.y-Y)<.01&&end.anchor===id,id)
   counts[id]=+(.62/view.s).toFixed(1)
  }
  const before=JSON.stringify(target)
  for(const k of Object.keys(routes)){
   start(k)
   assert(JSON.stringify(target)===before&&edges().length===review.routes[k].length,k)
   for(const type of ['part','base','use','off']){
    $('filter').value=type
    assert(edges().every(e=>kinds[e.kind]===type),type)
   }
   $('filter').value='all'
  }
  fly('dpr');assert(route==='skip','主题丢失')
  restore(prior)
  assert(JSON.stringify(target)===before&&!route,'恢复')
  assert(points.map(n=>n.pos.toArray().join()).join('|')===positions,'坐标漂移')
  return counts
 }finally{stack=[];restore(original);view=initial();project()}
})()
