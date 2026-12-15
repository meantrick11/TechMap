const tones={Foundation:['#bcadff','原理依据'],Composition:['#ffca79','组成与机制'],Association:['#74cdff','采用与协作']}
const questions={rag:'回答问题时，材料从哪里来？',training:'谁计算梯度，谁更新参数？',attention:'一个头怎样为不同位置分配权重？',skip:'两类网络为何都有捷径？',database:'谁决定如何存取表中的记录？',index:'检索方法、索引和产品如何区分？'}
const captions={R147:'采用检索器',R148:'采用生成器',R114:'查找段落',R112:'初始化',R136:'采用架构',R010:'采用',R013:'单头计算',R037:'归一化',R038:'矩阵运算',T140:'匹配打分',R015:'可用反传',R068:'求导依据',R019:'提供梯度',R021:'随机变体',R033:'采用捷径',T135:'子层捷径',T137:'引入捷径',T136:'扩展残差块',T141:'可用索引',R085:'可用邻接表',X01:'默认引擎',X02:'普通索引'}
let extended=false
const visibleIds=()=>route==='rag'&&!extended?review.routes.rag.slice(0,3):review.routes[route]
let mode='facts',step=0,paused=matchMedia('(prefers-reduced-motion: reduce)').matches,clock=0
const stages=()=>review.flows[route]||[]
const stage=()=>stages()[step]
function changeMode(m){
 if(m==='flow'&&!stage())return
 mode=m;fact='';ui()
}
function flowPanel(){
 const [a,b,cargo,desc,ids]=stage()
 return '<div class="stage"><small>步骤 '+(step+1)+' / '+stages().length+'　·　简化过程</small><div class="flowline">'+U[a].label+'<span class="conduit">'+cargo+' →</span>'+U[b].label+'</div><p>'+desc+'</p><div class="row">'+stages().map((s,i)=>btn(i,s[2],'step',i===step?'on':'')).join('')+btn('detail','靠近本步','op')+btn('pause',paused?'播放':'暂停','op')+'</div></div><h3>本步依据</h3>'+ids.map(byId).map(card).join('')
}
function styleMode(){
 if(mode==='flow'&&!stage())mode='facts'
 for(const b of document.querySelectorAll('[data-mode]')){
  b.classList.toggle('on',b.dataset.mode===mode)
  b.disabled=b.dataset.mode==='flow'&&!stage()
  b.title=b.disabled?'请选择 RAG、注意力、训练或数据库主题。静态采用关系不自动播放。':''
 }
 $('filter').disabled=mode!=='facts'
 document.body.classList.toggle('paused',paused)
 $('legend').innerHTML=mode==='facts'?Object.values(tones).map(([col,name])=>'<span style="color:'+col+'">━ '+name+'</span>').join('')+'<span>┄ 星群汇总</span>':mode==='flow'?'流动 · '+stage()[2]+'　　仅表示本步传递':'保留空间与点亮 · 连线已关闭'
}
function drawReserves(){
 const a=smooth(1.13,1.87,view.s)
 if(!a)return
 g.save()
 if(!labels){g.restore();return}
 for(const area of DATA.reserves){
  const [x,y,z]=area.xyz,v=new V(x,-y,z).applyMatrix4(camera.matrixWorldInverse)
  if(v.z>=0&&!flat)continue
  if(!flat)v.applyMatrix4(camera.projectionMatrix)
  const px=X+v.x*(flat?unit/view.s:X),py=Y-v.y*(flat?unit/view.s:H/2)
  if(py<111||py>H-60||px<56||px>W-56)continue
  g.setLineDash([3,6]);g.strokeStyle='#7296be';g.globalAlpha=.53*a
  g.beginPath();g.ellipse(px,py,70,29,0,0,Math.PI*2);g.stroke()
  g.fillStyle='#b8cee8';g.globalAlpha=.62*a;g.textAlign='center';g.font='12px "Microsoft YaHei"'
  g.fillText(area.name,px,py-2);g.font='10px "Microsoft YaHei"';g.fillText('预留',px,py+13)
 }
 g.restore()
}
// 点与线始终使用同一相机。可辨认时优先原端点；极远处只允许无箭头的汇总。
function represented(id){
 const n=nodes[id]
 if(n.front&&((route&&view.s<1.25&&n.r>.17)|| (mode==='flow'||fact&&[byId(fact).a,byId(fact).b].includes(id))||n.a>.18&&n.r>=2))return {x:n.x,y:n.y,w:1,anchor:id}
 return endpoint(id)
}
function drawConnections(t){
 links=[]
 if(mode==='off')return
 const flow=mode==='flow',badges=[]
 for(const e of edges()){
  const a=represented(e.a),b=represented(e.b)
  if(!a.anchor||!b.anchor||!nodes[e.a].front||!nodes[e.b].front)continue
  const A=nodes[a.anchor],B=nodes[b.anchor],opacity=Math.min(A.core,B.core)
  if((!A.inView&&!B.inView)||opacity<.06)continue
  const len=Math.hypot(b.x-a.x,b.y-a.y),exact=a.w>.99&&b.w>.99&&a.anchor===e.a&&b.anchor===e.b
  if(len<22||flow&&!exact)continue
  const same=links.find(l=>Math.hypot(l.a.x-a.x,l.a.y-a.y)+Math.hypot(l.b.x-b.x,l.b.y-b.y)<6)
  if(same){same.ids.push(e.id);continue}
  links.push({a,b,ids:[e.id],exact})
  const active=e.id===fact,col=flow?'#69f6d4':tones[e.kind][0],angle=Math.atan2(b.y-a.y,b.x-a.x)
  g.save();g.translate(a.x,a.y);g.rotate(angle)
  g.globalAlpha=opacity*(fact&&!active&&!flow?.23:.94)
  g.lineWidth=flow||active?2.5:1.6;g.strokeStyle=col;g.fillStyle=col
  if(!exact)g.setLineDash([5,5])
  g.beginPath();g.moveTo(6,0);g.lineTo(len-6,0);g.stroke()
  if(exact&&len>22){
   const x=len-9
   g.beginPath();g.moveTo(x,0);g.lineTo(x-10,-4.3);g.lineTo(x-10,4.3);g.fill()
   if(flow){
    if(!paused){clock+=Math.min(50,t-(drawConnections.last||t));drawSoon()}
    drawConnections.last=t
    const cx=5+(len-14)*((clock%2400)/2400)
    halo(cx,0,14,col,.9);circle(cx,0,3.4,'#efffff',1)
   }
  }
  g.restore()
  if(len>82&&(route||active)&&(!fact||active||flow)){
   const num=route?review.routes[route].indexOf(e.id)+1:0
   const name=flow?stage()[2]:exact?(num?num+' · ':'')+(captions[e.id]||e.v):(num?num+' · ':'')+'汇总'
   badges.push({name,a,b,col})
  }
 }
 for(const {name,a,b,col} of badges){
  g.save();g.font='600 12px "Microsoft YaHei"'
  const w=g.measureText(name).width+16,h=23
  for(const f of [.5,.33,.68,.22,.8]){
   const l=a.x+(b.x-a.x)*f-w/2,top=a.y+(b.y-a.y)*f-h/2
   if(l<0||l+w>W||top<111||top+h>H-114||boxes.some(q=>l<q.l+q.w&&l+w>q.l&&top<q.top+q.h&&top+h>q.top)||points.some(n=>n.a>.4&&n.x>l-11&&n.x<l+w+11&&n.y>top-10&&n.y<top+h+10))continue
   g.globalAlpha=1;g.fillStyle='#081420';g.strokeStyle=col;g.beginPath();g.roundRect(l,top,w,h,8);g.fill();g.stroke();g.fillStyle=col;g.fillText(name,l+8,top+16)
   boxes.push({l,top,w,h});break
  }
  g.restore()
 }
}
