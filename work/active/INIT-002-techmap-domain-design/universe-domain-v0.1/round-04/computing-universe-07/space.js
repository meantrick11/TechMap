const {E,world,review,regions}=DATA,U={...DATA.U,...regions}, $=id=>document.getElementById(id)
const sky=$('sky'),g=sky.getContext('2d'), V=THREE.Vector3, scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(49,1,.000001,50)
const nodes={},AI='macro-ai',theme='SU064'
function viewPath(id){
 const path=U[id].path.filter(i=>i!=='@'&&i!==theme)
 const region=Object.values(regions).find(r=>r.members.includes(path[0]))
 return region?[region.id,...path]:path
}
for(const [id,{xyz:[x,y,z],color,scale}] of Object.entries(world)){
 if(id==='@'||id===theme)continue
 const obj=new THREE.Object3D()
 obj.name=id;obj.position.set(x,-y,z);scene.add(obj)
 nodes[id]={id,color,scale,pos:obj.position,path:viewPath(id),label:0}
}
const points=Object.values(nodes),clamp=(x,a,b)=>Math.min(b,Math.max(x,a))
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
let compact=true,comparison='',tab='guide',tilted=false
function homeScale(){
 const w=sky.clientWidth,h=sky.clientHeight
 return Math.max(1.32,Math.min(w*.445,(h-125)*.59)*Math.max(1.12/Math.max(100,h/2-90),1.52/(w/2-20)))
}
const briefs={
 'macro-math':'结构 · 变化 · 不确定性',foundations:'理论 · 算法 · 数据结构',
 'macro-ai':'学习 · 感知 · 推理','~visual':'图形学 · 可视化 · 人机交互',
 '~trust':'系统保护 · 数据使用',ir:'索引 · 匹配 · 排序',
 'data-management':'数据库 · 存储 · 处理','~dev':'语言 · 框架 · 工程',
 'macro-network':'寻址 · 传输 · 路由','~systems':'操作系统 · 虚拟化 · 并行与分布式',
 'macro-hardware':'电路 · 处理器 · 体系结构'
}
const initial=()=>({c:new V(0,-.06,0),s:homeScale(),y:0,p:0})
let target=initial(),view=initial(),focus='@',selected='',route='',fact='',flat=false,labels=true,auto=false
let W,H,X,Y,unit,frame=0,boxes=[],links=[],over='',drag,last=0
function resize(){
 W=sky.clientWidth;H=sky.clientHeight;X=W/2;Y=H/2+(W<620?20:0)
 const d=Math.min(devicePixelRatio,2)
 sky.width=W*d;sky.height=H*d;g.setTransform(d,0,0,d,0,0)
 unit=Math.min(W*.445,(H-125)*.59)
 if(focus==='@'&&!route&&!comparison)target.s=homeScale()
 camera.aspect=W/H;camera.updateProjectionMatrix();drawSoon()
}
function drawSoon(){if(!frame)frame=requestAnimationFrame(draw)}
function orient(s){return new THREE.Quaternion().setFromEuler(new THREE.Euler(s.p,s.y,0,'YXZ'))}
// 用相机的标准透视矩阵投影。视锥外不绘制，绝不把点拉回边缘。
function project(){
 const {c,s}=view,rot=orient(view),focal=H*.5*camera.projectionMatrix.elements[5]
 const d=focal*s/unit
 camera.position.set(0,0,d).applyQuaternion(rot).add(c)
 camera.quaternion.copy(rot);camera.updateMatrixWorld()
 const v=new V()
 for(const n of points){
  v.copy(n.pos).applyMatrix4(camera.matrixWorldInverse)
  const distance=-v.z
  n.z=v.z+d
  const k=flat?unit/s:focal/Math.max(camera.near,distance)
  n.front=flat||distance>camera.near
  if(!flat&&n.front)v.applyMatrix4(camera.projectionMatrix)
  n.x=X+v.x*(flat?k:X);n.y=Y-v.y*(flat?k:H/2)
  n.r=n.front?n.scale*k:0
  n.parent=nodes[n.path.at(-2)]
  // 肉眼分辨成员后，整体的光核和名称一起退场。子代微光先于名字出现。
  const group=U[n.id].members.length>0
  const span=n.scale*unit/Math.max(s,n.pos.distanceTo(c)*1.6)
  n.core=group?1-smooth(.29,.75,Math.max(n.r,span)/unit):1
  const reveal=n.parent?smooth(2,14,Math.max(n.parent.r,n.r*2)):1
  n.inView=n.front&&n.x>=0&&n.x<W&&n.y>=0&&n.y<H
  n.a=n.inView?n.core*reveal:0
  // 邻近的另一星群仍可见，但名称优先让给焦点附近的成员。
  const separation=n.parent?n.parent.pos.distanceTo(c)/s:n.pos.distanceTo(c)/(s*1.65)
  n.context=1-.86*smooth(.76,1.68,separation)
  n.size=.88+5.15*smooth(2,97,n.r)+(!n.parent?2.2*smooth(.5,1.4,s):0)
 }
}
// 远景只展示连线方向与来源集合。逐级插值到真实端点，不把谓词转移给祖先。
function endpoint(id){
 const path=nodes[id].path
 let x=0,y=0,w=1,anchor
 const resolved=nodes[id].r
 for(const i of path){
  if(regions[i])continue
  const n=nodes[i]
  if(!n.front)continue
  if(n.parent&&anchor)w*=Math.max(smooth(8,42,n.parent.r),smooth(6,32,n.r),smooth(8,34,resolved))
  x+=(n.x-x)*w;y+=(n.y-y)*w
  if(w>.5)anchor=i
 }
 return {x,y,anchor,w}
}
const kinds={Foundation:'base',Composition:'part',Association:'use'}
function edges(highlight=false){
 if(mode==='flow'){
  const [a,b,v,,ids]=stage()
  return [{a,b,v,id:ids[0]}]
 }
 const filter=mode==='off'?'all':$('filter').value
 if(mode==='off'&&!route)return []
 return E.filter(e=>e.display==='link'&&(route?visibleIds().includes(e.id):fact?e.id===fact:e.a===selected||e.b===selected)&&(filter==='all'||filter===kinds[e.kind]||highlight&&filter==='off'))
}
function halo(x,y,r,col,a){
 if(a<.002||r<1)return
 const h=g.createRadialGradient(x,y,0,x,y,r)
 h.addColorStop(0,col);h.addColorStop(.32,col+'65');h.addColorStop(1,col+'00')
 g.fillStyle=h;g.globalAlpha=a;g.fillRect(x-r,y-r,2*r,2*r)
}
function circle(x,y,r,col,alpha,ring=false){
 g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.globalAlpha=alpha
 if(ring){g.strokeStyle=col;g.stroke()}else{g.fillStyle=col;g.fill()}
}
function draw(t){
 frame=0
 const dt=clamp(t-last,8,60);last=t
 const k=1-Math.exp(-dt/94),delta=Math.abs(Math.log(target.s/view.s))+view.c.distanceTo(target.c)/target.s+Math.abs(target.y-view.y)+Math.abs(target.p-view.p)
 if(delta>.001){
  // 对数距离插值，视点与焦距跨度同步变化，保持滚轮锚点。
  const nextSpan=view.s*Math.pow(target.s/view.s,k)
  const travel=Math.abs(target.s-view.s)<1e-10?k:(nextSpan-view.s)/(target.s-view.s)
  view.c.lerp(target.c,travel);view.s=nextSpan
  view.y+=(target.y-view.y)*k;view.p+=(target.p-view.p)*k;drawSoon()
 }else view={...target,c:target.c.clone()}
 project()
 if(auto&&!eco&&view.s>1.1&&!route&&focus!=='@'){focus='@';selected='';ui()}
 if(auto&&!eco&&view.s<=1.1){
  let best=points.filter(n=>U[n.id].members.length).map(n=>[n.id,Math.abs(Math.log(view.s/n.scale/1.12))+n.pos.distanceTo(view.c)/view.s*2]).sort((a,b)=>a[1]-b[1])[0]
  if(best[0]!==focus&&best[1]<1.15){focus=best[0];if(!route&&!fact){selected=focus;comparison=''}ui()}
 }
 g.clearRect(0,0,W,H)
 const panorama=focus==='@'&&!route&&!comparison&&view.s>1.16
 const expanded=panorama&&independent
 const hot=new Set(),actual=new Set()
 for(const e of edges(true)){
  if(!route&&!fact&&!nodes[selected]?.core)continue
  for(const id of [e.a,e.b]){
   const end=represented(id)
   hot.add(end.anchor)
   if(end.w>.6)actual.add(id)
  }
 }
 if(eco&&!eco.edge){
  hot.add(eco.lang)
  for(const item of ecoList())hot.add(item.i)
 }
 const sorted=points.slice().sort((a,b)=>a.z-b.z)
 g.globalCompositeOperation='lighter'
 for(const n of sorted){
  if(panorama&&briefs[n.id])halo(n.x,n.y,Math.min(185,Math.max(92,n.r*2.35)),n.color,.102)
  if(n.inView&&n.r>10&&U[n.id].members.length)halo(n.x,n.y,Math.min(410,n.r*1.18),n.color,.15*(1-smooth(.45,1.24,n.r/unit)))
 }
 g.globalCompositeOperation='source-over'
 boxes=[];drawConnections(t)
 if(route&&$('visibleCount')){
  const readout=mode==='off'?'空间对照':mode==='flow'?(links.length?'传递中'+(paused?' · 暂停':''):'请靠近本步'):links.length+' 组线'
  if($('visibleCount').textContent!==readout)$('visibleCount').textContent=readout
 }
 for(const n of sorted){
  const {x,y,r,id,color,size}=n,lit=hot.has(id)||actual.has(id),picked=id===selected&&(!route||lit)
  const emphasis=eco&&!lit?.13:comparison&&!comparison.split('|').some(k=>n.path.includes(k))?.14:!route&&!eco&&!comparison&&focus!=='@'&&!n.path.includes(focus)&&!lit?.17:1
  const a=eco&&lit&&n.inView?1:emphasis*(lit&&n.inView?Math.max(n.a,n.core*.88):n.a)*(route&&!lit?.23:1)*(lit||picked||id===over?1:.26+.74*n.context)
  n.alpha=a
  if(a<.01||regions[id])continue
  const col=eco&&!eco.family&&id===eco.lang?'#73ffdc':lit?(mode==='flow'?'#69f6d4':'#ffca75'):color
  halo(x,y,5*size+3,col,a*.54)
  if(!n.parent&&view.s>.8)circle(x,y,size+4,col,a*.4,true)
  circle(x,y,size,col,a);circle(x,y,size*.49,'#f4ffff',a)
  if(lit||picked||id===over)circle(x,y,Math.max(7,size+5),col,a,true)
 }
 function rank(n){return (n.id===over?5000:0)+(hot.has(n.id)?3000:0)+(n.id===selected?1000:next[focus]===n.id?800:0)+Math.min(n.r,600)}
 for(const n of sorted.sort((a,b)=>rank(b)-rank(a))){
  const {x,y,r,id}=n,lit=hot.has(id),primary=id===selected&&!route
  const name=regions[id]?'〔'+U[id].label+'〕':id==='rag-2020'?'Lewis 等 · 2020 模型':U[id].label,size=clamp((n.parent?12:14)+Math.round(r/52),12,17)
  g.font='600 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif'
  const hint=!eco&&!route&&!comparison&&W>650&&n.path.at(-2)===focus&&mode==='off'&&(focus==='~dev'&&Math.abs(view.y)<.7&&Math.abs(view.p)<.7?({'macro-programs':'表达与执行',web:'浏览器与接口','app-ui':'移动与桌面','app-frameworks':'启动与请求处理','data-access':'读写与映射','dev-tools':'编辑、构建与包管理','macro-software':'需求、设计与验证',paradigms:'组织程序的方式'})[id]:languageHint(id))
  const sub=Math.abs(view.p)<.7&&Math.abs(view.y)<.8&&panorama&&!expanded&&W>745&&H>560&&briefs[id]||hint||''
  const w=Math.max(g.measureText(name).width,sub?g.measureText(sub).width*.91:0)+14,h=size+9+(sub?17:0)
  let desired=labels?n.alpha*(lit||primary||comparison&&comparison.split('|').includes(id)||id===over||(!n.parent&&(view.s>.72||comparison))?1:(n.path.at(-2)===focus&&focus!=="@"?smooth(9,27,r):smooth(24,55,r)*smooth(.15,.25,r/unit))*n.context):0
  const root=expanded&&U[id].path.length===2&&!regions[id]
  if(eco&&labels)desired=lit&&n.inView?1:0
  if(expanded&&labels)desired=root?1:0
  if(panorama&&!expanded&&labels)desired=briefs[id]&&n.inView?1:0
  if(!panorama&&!eco&&!route&&!comparison&&mode==='off'&&labels&&focus!=='@'&&nodes[focus]?.scale/view.s>.59&&U[focus].members.length){
   const direct=n.path.at(-2)===focus
   desired=direct&&n.inView?1:id===over||primary?desired:0
   if(direct&&n.inView)n.alpha=1
  }
  let rect
  if(desired>.24){
   const below=panorama&&regions[id]?Math.min(68,r*.79):12
   const above=panorama&&regions[id]?Math.min(65,r*.8):12
   const first=[[-w/2,below],[-w/2,-h-above]]
   if(panorama&&Math.abs(view.p)>1&&regions[id])first.unshift([-w/2,9],[-w/2,-h-9])
   if(panorama&&Math.abs(view.p)<1&&['~dev','~trust','~visual','ir'].includes(id))first.reverse()
   if(root)first.push([-w/2,28],[-w/2,-h-28],[-w-14,-h-12],[14,12])
   if(root){
    const left=['macro-os','build-tools','macro-programs','web','computer-graphics','virtualization'].includes(id)
    const right=['assembly','app-ui','parallel-computing','distributed-computing','macro-hci'].includes(id)
    if(left||right)first.unshift([left?-w-9:9,-h/2])
   }
   for(const [dx,dy] of [...first,[12,-h/2],[-w-12,-h/2],[-w/2,10],[-w/2,-h-10],[7,7],[-w-7,7],[7,-h-7],[-w-7,-h-7]]){
    const l=x+dx,top=y+dy
    // 名称尽量避开与该星点相接的短线，尤其是检索器和近邻搜索。
    if(lit&&links.some(({a,b})=>{
     const p=a.anchor===id?b:b.anchor===id?a:null
     if(!p)return false
     const scale=Math.min(.75,21/Math.max(1,Math.hypot(p.x-x,p.y-y)))
     const sx=x+(p.x-x)*scale,sy=y+(p.y-y)*scale
     return sx>l-2&&sx<l+w+2&&sy>top-1&&sy<top+h+1
    }))continue
    if(l<4||l+w>W-4)continue
    if(root&&U['@'].members.some(i=>{const p=nodes[i];return i!==id&&p.x>l-5&&p.x<l+w+5&&p.y>top-4&&p.y<top+h+4}))continue
    if([...hot].some(i=>{const p=nodes[i];return p&&p.id!==id&&p.x>l-6&&p.x<l+w+6&&p.y>top-7&&p.y<top+h+7}))continue
    if(top<(route||W<520?106:64)||top+h>H-(route?105:47)||boxes.some(b=>l<b.l+b.w+3&&l+w>b.l-3&&top<b.top+b.h+2&&top+h>b.top-2))continue
    rect={l,top,w,h,id};break
   }
  }
  if(!rect)desired=0
  n.label+=(desired-n.label)*k
  if(Math.abs(n.label-desired)>.025)drawSoon()
  if(!rect)continue
  boxes.push(rect)
  const {l,top}=rect
  g.globalAlpha=root||panorama?n.label:Math.min(n.label,n.alpha);g.fillStyle='#061322d9'
  g.beginPath();g.roundRect(l,top,w,h,6);g.fill()
  g.fillStyle=lit?(mode==='flow'?'#94f7df':'#ffda93'):primary?n.color:'#e3edff'
  if(sub||root)g.fillStyle=n.color
  g.fillText(name,l+(w-g.measureText(name).width)/2,top+size+2)
  if(sub){
   g.font='11px "Microsoft YaHei",sans-serif';g.fillStyle='#c3d5e5'
   g.fillText(sub,l+(w-g.measureText(sub).width)/2,top+size+19)
  }
 }
 g.globalAlpha=1
 // 罗盘沿用相机的逆旋转，读图方向与星体位置同步。
 const key=Object.keys(cameras).find(k=>Math.hypot(view.y-cameras[k][0],view.p-cameras[k][1])<.012)
 for(const b of document.querySelectorAll('[data-view]'))b.classList.toggle('on',key===b.dataset.view)
 $('angle').classList.toggle('on',key==='oblique')
 const guide=$('direction')
 if(guide)guide.textContent=direction(key,focus==='~dev')
 if(W>610&&H>440&&!route&&!eco&&!comparison){
  const cx=61,cy=H-100,inv=orient(view).invert()
  circle(cx,cy,43,'#071628',.83)
  circle(cx,cy,43,'#48657e',.64,true)
  g.font='bold 11px Segoe UI';g.textAlign='center'
  for(const [axis,v,col] of [['X',new V(1,0,0),'#ffbf85'],['Y',new V(0,1,0),'#87f2c2'],['Z',new V(0,0,1),'#92bfff']]){
   v.applyQuaternion(inv)
   g.globalAlpha=.98;g.strokeStyle=g.fillStyle=col;g.beginPath();g.moveTo(cx,cy);g.lineTo(cx+v.x*25,cy-v.y*25);g.stroke()
   if(Math.hypot(v.x,v.y)<.18)circle(cx,cy,3,col,.8,true)
   else g.fillText(axis,cx+v.x*34,cy-v.y*34+4)
  }
  g.textAlign='start';g.globalAlpha=1
 }
 $('readout').textContent=(W>650?(panorama?'全景':eco?'观察':regions[focus]?'区域':U[focus]?.members.length?'体系':'实体')+' · ':'')+(homeScale()/view.s).toFixed(view.s>.06?1:0)+'×'
}
function hit(x,y){
 const box=boxes.find(b=>x>=b.l&&x<=b.l+b.w&&y>=b.top&&y<=b.top+b.h)
 if(box?.id)return box.id
 const dist=n=>Math.hypot(n.x-x,n.y-y)
 return points.filter(n=>!regions[n.id]&&n.alpha>.14&&dist(n)<11).sort((a,b)=>dist(a)-dist(b))[0]?.id
}
function onLine(x,y){
 return links.find(({a,b})=>{
  const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy),0,1)
  return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)<6
 })
}
// 围绕光标所指深度缩放，前后滚动是互逆的相似变换。空白处使用当前焦平面。
function zoom(f,x=X,y=Y){
 if(!auto)remember()
 auto=true;over='';$('tip').hidden=true
 const old=target.s
 target.s=clamp(old*f,.000012,35)
 const n=nodes[hit(x,y)]
 const anchor=n?n.pos:target.c.clone().add(new V((x-X)/unit,(Y-y)/unit,0).applyQuaternion(orient(target)).multiplyScalar(old))
 target.c.lerp(anchor,1-target.s/old)
 drawSoon()
}
sky.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?16:1)*.00145,-.45,.45)),e.offsetX,e.offsetY)}
sky.onpointerdown=e=>{
 sky.setPointerCapture(e.pointerId);drag={x:e.offsetX,y:e.offsetY,start:{...target,c:target.c.clone()},pan:e.shiftKey||e.button===2}
 $('tip').hidden=true
}
sky.oncontextmenu=e=>e.preventDefault()
sky.onpointermove=e=>{
 const x=e.offsetX,y=e.offsetY
 if(drag){
  const {start,pan}=drag,dx=x-drag.x,dy=y-drag.y
  if(Math.hypot(dx,dy)<4&&!drag.moved)return
  drag.moved=true
  if(pan||flat)target.c.copy(start.c).add(new V(-dx,dy,0).applyQuaternion(orient(start)).multiplyScalar(start.s/unit))
  else {target.y=start.y+dx*.006;target.p=clamp(start.p+dy*.006,-1.55,1.55)}
 }else{
  over=hit(x,y);const line=!over&&onLine(x,y)
  sky.style.cursor=over||line?'pointer':'grab'
  const tip=$('tip');tip.hidden=!over&&!line
  tip.textContent=over?U[over].name+' · '+U[over].summary:line&&mode==='flow'?stage()[2]:line?line.ids.map(i=>sentence(byId(i))).join(' / '):''
  tip.style.left=clamp(x+15,0,W-268)+'px';tip.style.top=Math.max(4,y-78)+'px'
 }
 drawSoon()
}
sky.onpointerleave=()=>{over='';$('tip').hidden=true;drawSoon()}
sky.onpointercancel=()=>drag=null
sky.onpointerup=e=>{
 const click=drag&&!drag.moved;drag=null
 if(!click)return
 const id=hit(e.offsetX,e.offsetY),line=onLine(e.offsetX,e.offsetY)
 if(id)inspect(id)
 else if(line)showFact(line.ids[0]);else if(eco)restore(eco.origin);else if(selected&&!route){remember();selected=fact='';ui()}
}
sky.ondblclick=e=>{const id=hit(e.offsetX,e.offsetY);if(id)fly(id)}
