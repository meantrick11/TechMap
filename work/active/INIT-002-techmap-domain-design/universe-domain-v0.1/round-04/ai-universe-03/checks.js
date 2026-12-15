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
  assert(nodes[AI].a===0&&nodes.ml.a>.7&&nodes.dl.a>0,'初始微光')
  view.s=2;project();assert(nodes[AI].a>.95,'远景整体')
  view=initial();project()
  const anchor=nodes.ml,oldX=anchor.x,oldY=anchor.y
  zoom(.8,oldX,oldY);view={...target};project()
  assert(Math.hypot(anchor.x-oldX,anchor.y-oldY)<.001,'指针漂移')
  view=initial();target=initial();project()
  for(const id of [AI,'ml','dl','nn','SU016','resnet','resnext']){
   fly(id);view={...target,c:target.c.clone()};project()
   const n=nodes[id],end=endpoint(id)
   assert(Math.hypot(n.x-X,n.y-Y)<.01&&end.anchor===id,id)
   if(U[id].members.length)assert(n.a===0,'父级残留 '+id)
   if(id==='SU016'){
    assert(!nodes.ir.inView&&nodes.resnet.a>.7,'远场裁剪')
    for(const p of [nodes.resnet,nodes.vgg]){
     const projected=p.pos.clone().project(camera)
     assert(Math.hypot(p.x-X-X*projected.x,p.y-Y+H/2*projected.y)<.01,'投影变形')
    }
   }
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
