const {U,E,world,review}=DATA, $=id=>document.getElementById(id)
const sky=$('sky'),g=sky.getContext('2d'), V=THREE.Vector3, scene=new THREE.Scene(),camera=new THREE.PerspectiveCamera(40,1,.000001,50)
const nodes={},AI='macro-ai',theme='SU064'
for(const [id,{xyz:[x,y,z],color,scale}] of Object.entries(world)){
 if(id==='@'||id===theme)continue
 const obj=new THREE.Object3D()
 obj.name=id;obj.position.set(x,-y,z);scene.add(obj)
 nodes[id]={id,color,scale,pos:obj.position,path:U[id].path.filter(i=>i!=='@'&&i!==theme),label:0}
}
const points=Object.values(nodes),clamp=(x,a,b)=>Math.min(b,Math.max(x,a))
function smooth(a,b,x){const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)}
const initial=()=>({c:nodes[AI].pos.clone(),s:.62,y:0,p:0})
let target=initial(),view=initial(),focus=AI,selected=AI,route='',fact='',flat=false,labels=true,auto=false
let W,H,X,Y,unit,frame=0,boxes=[],links=[],over='',drag,last=0
function resize(){
 W=sky.clientWidth;H=sky.clientHeight;X=W/2;Y=H/2+(W<620?20:0)
 const d=Math.min(devicePixelRatio,2)
 sky.width=W*d;sky.height=H*d;g.setTransform(d,0,0,d,0,0)
 unit=Math.min(W*.45,(H-148)*.64)
 camera.aspect=W/H;camera.updateProjectionMatrix();drawSoon()
}
function drawSoon(){if(!frame)frame=requestAnimationFrame(draw)}
function orient(s){return new THREE.Quaternion().setFromEuler(new THREE.Euler(s.p,s.y,0,'YXZ'))}
// 镜头中心正常透视。远处限制深度并压缩边缘，保留周围星域的方向，避免越过近裁面后翻转。
function project(){
 const {c,s}=view,rot=orient(view),d=H/2*camera.projectionMatrix.elements[5]*s/unit
 camera.position.set(0,0,d).applyQuaternion(rot).add(c)
 camera.quaternion.copy(rot);camera.updateMatrixWorld()
 const inv=rot.invert(),v=new V()
 for(const n of points){
  v.copy(n.pos).sub(c).applyQuaternion(inv)
  const depth=v.z
  v.z=flat?0:.48*d*Math.tanh(depth/(.48*d))
  const k=unit/s*d/(d-v.z),dx=v.x*k,dy=-v.y*k
  const q=Math.hypot(dx/(X-28),dy/(H/2-92))
  const f=q<.52?1:(1-.48/Math.sqrt(1+(q-.52)/.24))/q
  n.x=X+dx*f;n.y=Y+dy*f;n.z=depth
  n.r=n.scale*k*f/(1+Math.abs(depth/s)*.42)/(1+.19*Math.max(0,q-1)**.64)
  n.periphery=1-.82*smooth(2,22,q)
  n.parent=nodes[n.path.at(-2)]
  n.a=n.periphery*(n.parent?smooth(1,9,Math.max(n.parent.r,n.r)):1)
  n.size=.95+4.6*smooth(2,82,n.r)
 }
}
// 远景只展示连线方向与来源集合。逐级插值到真实端点，不把谓词转移给祖先。
function endpoint(id){
 const path=nodes[id].path
 let x=0,y=0,w=1,anchor
 const resolved=nodes[id].r
 for(const i of path){
  const n=nodes[i]
  if(n.parent)w*=Math.max(smooth(8,42,n.parent.r),smooth(6,32,n.r),smooth(8,34,resolved))
  x+=(n.x-x)*w;y+=(n.y-y)*w
  if(w>.5)anchor=i
 }
 return {x,y,anchor,w}
}
const kinds={Foundation:'base',Composition:'part',Association:'use'}
function edges(highlight=false){
 const filter=$('filter').value
 return E.filter(e=>e.display==='link'&&(route?review.routes[route].includes(e.id):fact?e.id===fact:e.a===selected||e.b===selected)&&(filter==='all'||filter===kinds[e.kind]||highlight&&filter==='off'))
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
function drawLines(){
 links=[]
 for(const e of edges()){
  const a=endpoint(e.a),b=endpoint(e.b)
  const len=Math.hypot(b.x-a.x,b.y-a.y),exact=Math.min(a.w,b.w)
  if(len<2)continue
  const same=links.find(l=>Math.hypot(l.a.x-a.x,l.a.y-a.y)+Math.hypot(l.b.x-b.x,l.b.y-b.y)<4)
  if(same){same.ids.push(e.id);continue}
  const active=fact===e.id,col=active?'#fffcd8':'#ffce82'
  links.push({a,b,ids:[e.id],exact})
  g.save();g.globalAlpha=(active?1:.82)*smooth(2,22,len)
  g.strokeStyle=col;g.lineWidth=active?2.6:1.45
  if(exact<.99)g.setLineDash([5,4])
  g.beginPath();g.moveTo(a.x,a.y);g.lineTo(b.x,b.y);g.stroke()
  if(exact>=.99){
   g.translate(b.x,b.y);g.rotate(Math.atan2(b.y-a.y,b.x-a.x))
   g.fillStyle=col;g.beginPath();g.moveTo(-6,0);g.lineTo(-15,-4);g.lineTo(-15,4);g.fill()
  }
  g.restore()
 }
}
function draw(t){
 frame=0
 const dt=clamp(t-last,8,60);last=t
 const k=1-Math.exp(-dt/116),delta=Math.abs(Math.log(target.s/view.s))+view.c.distanceTo(target.c)/target.s+Math.abs(target.y-view.y)+Math.abs(target.p-view.p)
 if(delta>.001){
  // 大跨度飞行时先靠近目标，再放大，避免镜头追不上倍率。
  view.c.lerp(target.c,k);view.s+=(target.s-view.s)*k
  view.y+=(target.y-view.y)*k;view.p+=(target.p-view.p)*k;drawSoon()
 }else view={...target,c:target.c.clone()}
 project()
 if(auto){
  let best=points.filter(n=>U[n.id].members.length).map(n=>[n.id,Math.abs(Math.log(view.s/n.scale/1.12))+n.pos.distanceTo(view.c)/view.s*2]).sort((a,b)=>a[1]-b[1])[0]
  if(best[0]!==focus&&best[1]<1.15){focus=best[0];if(!route&&!fact)selected=focus;ui()}
 }
 g.clearRect(0,0,W,H)
 const hot=new Set(),actual=new Set()
 for(const e of edges(true))for(const id of [e.a,e.b]){const end=endpoint(id);hot.add(end.anchor);if(end.w>.6)actual.add(id)}
 const sorted=points.slice().sort((a,b)=>a.z-b.z)
 g.globalCompositeOperation='lighter'
 for(const n of sorted){
  if(n.r>10&&U[n.id].members.length)halo(n.x,n.y,Math.min(410,n.r*1.12),n.color,.107*(1-smooth(280,760,n.r)))
 }
 g.globalCompositeOperation='source-over'
 drawLines()
 for(const n of sorted){
  const {x,y,r,id,color,size}=n,lit=hot.has(id)||actual.has(id),picked=id===selected&&(!route||lit)
  let a=n.a*(1-.94*smooth(125,310,r))*(route&&!lit?.27:1)
  if(n.path.length===1)a=Math.max(a,.38)
  if(lit||picked||id===over)a=Math.max(a,lit?.95:.68)
  n.alpha=a
  if(a<.01)continue
  const col=lit?'#ffca75':color
  halo(x,y,5*size+3,col,a*.54)
  circle(x,y,size,col,a);circle(x,y,size*.49,'#f4ffff',a)
  if(lit||picked||id===over)circle(x,y,Math.max(7,size+5),col,a,true)
 }
 boxes=[]
 function rank(n){return (n.id===over?5000:0)+(hot.has(n.id)?3000:0)+(n.id===selected?1000:next[focus]===n.id?800:0)+Math.min(n.r,600)}
 for(const n of sorted.sort((a,b)=>rank(b)-rank(a))){
  const {x,y,r,id}=n,lit=hot.has(id),primary=id===selected&&!route
  const name=id==='rag-2020'?'Lewis 等 · 2020 模型':U[id].label,size=clamp(12+Math.round(r/52),12,17)
  g.font='600 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif'
  const w=g.measureText(name).width+14,h=size+9
  let desired=!labels?0:lit||primary||id===over?1:smooth(19,48,r)*n.alpha
  let rect
  if(desired>.04){
   for(const [dx,dy] of [[-w/2,11],[-w/2,-h-11],[12,-h/2],[-w-12,-h/2]]){
    const l=clamp(x+dx,4,W-w-4),top=y+dy
    if(top<65||top+h>H-(route?105:47)||boxes.some(b=>l<b.l+b.w+3&&l+w>b.l-3&&top<b.top+b.h+2&&top+h>b.top-2))continue
    rect={l,top,w,h,id};break
   }
  }
  if(!rect)desired=0
  n.label+=(desired-n.label)*k
  if(Math.abs(n.label-desired)>.025)drawSoon()
  if(!rect)continue
  boxes.push(rect)
  const {l,top}=rect
  g.globalAlpha=n.label;g.fillStyle='#061322d9'
  g.beginPath();g.roundRect(l,top,w,h,6);g.fill()
  g.fillStyle=lit?'#ffda93':primary?n.color:'#e3edff'
  g.fillText(name,l+7,top+size+2)
 }
 g.globalAlpha=1
 $('readout').textContent=(.62/view.s).toFixed(view.s>.06?1:0)+'×'
}
function hit(x,y){
 const box=boxes.find(b=>x>=b.l&&x<=b.l+b.w&&y>=b.top&&y<=b.top+b.h)
 if(box)return box.id
 const dist=n=>Math.hypot(n.x-x,n.y-y)
 return points.filter(n=>n.alpha>.14&&dist(n)<11).sort((a,b)=>dist(a)-dist(b))[0]?.id
}
function onLine(x,y){
 return links.find(({a,b})=>{
  const dx=b.x-a.x,dy=b.y-a.y,t=clamp(((x-a.x)*dx+(y-a.y)*dy)/(dx*dx+dy*dy),0,1)
  return Math.hypot(x-a.x-t*dx,y-a.y-t*dy)<6
 })
}
function zoom(f,x=X,y=Y){
 if(!auto)remember()
 auto=true
 const old=target.s
 target.s=clamp(old*f,.000012,35)
 const n=nodes[hit(x,y)]
 const v=new V((x-X)/unit,(Y-y)/unit,0).applyQuaternion(orient(target))
 if(f<1&&n)target.c.lerp(n.pos,Math.min(1-(target.s/old)**2,old*.46/Math.max(old*.1,target.c.distanceTo(n.pos))))
 else if(f>1){
  const parent=nodes[focus].parent||nodes[AI]
  target.c.lerp(parent.pos,Math.min(.5,(f-1)*target.s/parent.scale))
 }
 else target.c.addScaledVector(v,old-target.s)
 drawSoon()
}
sky.onwheel=e=>{e.preventDefault();zoom(Math.exp(clamp(e.deltaY*(e.deltaMode?16:1)*.0017,-.6,.6)),e.offsetX,e.offsetY)}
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
  tip.textContent=over?U[over].name+' · '+U[over].summary:line?line.ids.map(i=>sentence(byId(i))).join(' / '):''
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
 else if(line)showFact(line.ids[0])
}
sky.ondblclick=e=>{const id=hit(e.offsetX,e.offsetY);if(id)fly(id)}
