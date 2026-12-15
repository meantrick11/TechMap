// 从刚打开的独立页面执行。同步检查投影，最后恢复 RAG 初始视角。
(()=>{
 const ok=(v,m)=>{if(!v)throw Error(m)}
 const initialState=snapshot(),positions=points.map(n=>n.pos.toArray().join()).join('|')
 const report={}
 function settle(){view={...target,c:target.c.clone()};project();g.clearRect(0,0,W,H);boxes=[];drawConnections(performance.now())}
 try{
  ok(!nodes.SU064&&points.length===285&&DATA.reserves.length===9,'主题与占位')
  for(const k of Object.keys(routes)){
   start(k);changeMode('facts');fit();settle()
   const pos=JSON.stringify(target)
   ok(links.length>0,k)
   report[k]={lines:links.length,flows:[]}
   changeMode('off');settle()
   ok(!links.length&&JSON.stringify(target)===pos,k+' 关线改变镜头')
   changeMode('facts')
   for(const value of ['base','part','use']){
    $('filter').value=value
    ok(edges().every(e=>kinds[e.kind]===value),'筛选错误')
   }
   $('filter').value='all'
   if(k==='rag'){ops.expand();ok(edges().length===5,'扩展背景');ops.expand()}
   if(stages().length){
    changeMode('flow');paused=true
    for(step=0;step<stages().length;step++){
     ops.detail();settle()
     const [a,b]=stage()
     ok(links.length===1&&links[0].a.anchor===a&&links[0].b.anchor===b&&links[0].exact,k+' '+a+' → '+b)
     report[k].flows.push(a+' → '+b)
    }
    step=0
   }else {changeMode('flow');ok(mode==='facts','无过程误播放')}
   changeMode('facts')
  }
  restore(prior)
  for(const id of Object.keys(U).filter(i=>i!=='@')){
   selected=id;ui()
   ok($('panel').textContent.includes(U[id].label),id)
  }
  for(const id of ['ml','dl','nn','SU016','resnet']){
   fly(id);settle();ok(nodes[id].a===0,'聚合退场 '+id)
  }
  const previous=JSON.stringify(target)
  start('rag');fly('dpr');ok(route==='rag','主题丢失')
  ops.close();ok(!route&&JSON.stringify(target)===previous,'未恢复')
  ok(positions===points.map(n=>n.pos.toArray().join()).join('|'),'坐标变化')
  return report
 }finally{restore(initialState);stack=[prior];settle();ui()}
})()
