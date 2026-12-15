// 局部坐标归一化到视口，深度用于投影。组名不产生知识节点。
const layouts={
 'macro-os':[[.24,.27,-.32],[.75,.32,.24],[.46,.81,.08]],
 'data-structures':[[.18,.48,.36],[.68,.5,-.14]],
 ir:[[.22,.4,.18],[.74,.35,-.23],[.49,.83,.22]],
 '~dev':[[.22,.3,-.24],[.74,.35,.07],[.38,.82,.28]]
}
let drag=null,stars=[]
function scale(f){cam.z=Math.min(2.3,Math.max(.68,cam.z*f))}
function draw(){
 if(mode===3)return
 const w=canvas.clientWidth,h=canvas.clientHeight,d=Math.min(2,devicePixelRatio)
 if(w===0)return
 const tight=w<640,top=92,height=h-151,list=groups(),natural=mode===2
 if(canvas.width!==Math.round(w*d)||canvas.height!==Math.round(h*d)){
  canvas.width=Math.round(w*d);canvas.height=Math.round(h*d)
  stars=Array.from({length:Math.floor(w*h/910)},()=>[Math.random()*w,Math.random()*h,Math.random()])
 }
 g.setTransform(d,0,0,d,0,0);g.clearRect(0,0,w,h)
 for(const [x,y,r] of stars){
  g.fillStyle='rgba(180,210,255,'+(.08+r*.46)+')';g.fillRect((x+cam.yaw*r*7+w)%w,y,.55+r,.55+r)
 }
 const points=[],headings=[],single=list.length===1,collapsed=mode===1&&fold<0&&!single
 function project(x,y,z){
  if(!natural)return [x,y,1]
  const a=cam.yaw,b=cam.tilt,dx=x-w/2,dy=y-top-height/2
  const X=dx*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-dx*Math.sin(a)
  const Y=dy*Math.cos(b)-Z*Math.sin(b),D=Z*Math.cos(b)+dy*Math.sin(b)
  const f=cam.z*1.8*w/(1.8*w-D)
  return [w/2+X*f+cam.x,top+height/2+Y*f+cam.y,f]
 }
 function cloud(x,y,rx,ry,c){
  g.save();g.translate(x,y);g.scale(rx,ry)
  const b=g.createRadialGradient(0,0,0,0,0,1)
  b.addColorStop(0,c+'28');b.addColorStop(.55,c+'11');b.addColorStop(1,c+'00')
  g.fillStyle=b;g.fillRect(-1,-1,2,2)
  g.strokeStyle=c+'24';g.lineWidth=1/Math.max(rx,ry);g.beginPath();g.ellipse(0,0,.84,.68,-.09,0,Math.PI*2);g.stroke();g.restore()
 }
 const place=(name,x,y,c)=>headings.push('<div class="caption" style="left:'+x+'px;top:'+y+'px;--c:'+c+'">'+name+'</div>')
 list.forEach(([title,ids],r)=>{
  if(mode===1&&fold>=0&&r!==fold)return
  const c=colors[r],count=ids.length
  const [u,v,z]=layouts[id()]?.[r]||[.5,(r+.5)/list.length,0]
  const band=height/list.length
  let x=w/2,y=top+band*(r+.5),rx=w*.41,ry=band*.4
  if(collapsed){
   x=tight?w/2:w*(.5+(r-(list.length-1)/2)*.32)
   y=tight?y:top+height*(r%2?.56:.42)
   cloud(x,y,Math.min(165,w*.35),tight?88:146,c)
   if(count===1){
    const i=ids[0]
    place(title,x,y-46,c)
    points.push({x,y,f:1,c,cmd:'pick:'+i,html:'<i></i><span>'+label(i)+'</span>',cls:'star '+(U[i].members.length?'branch ':'')+(pick===i?'active':'')})
    return
   }
   points.push({x,y,f:1,c,cmd:'fold:'+r,html:'<i>'+count+'</i><span>'+title+'</span>',cls:'cluster'})
   return
  }
  if(mode===1||single){y=top+height/2;ry=height*.38}
  if(natural&&!tight&&!single&&layouts[id()]){
   x=w*u;y=top+height*v
   rx=w*(id()==='data-structures'&&r===1?.29:.228)
   ry=height*(id()==='data-structures'?.42:r===2?.205:.30)
  }
  if(mode===0){
   g.beginPath();g.roundRect(16,y-band*.47,w-32,band*.94,16);g.fillStyle=c+'0d';g.fill()
  }else{
   const [a,b,f]=project(x,y,z*w*.4)
   cloud(a,b,rx*1.19*f,ry*1.3*f,c)
  }
  if(titles&&title&&mode!==1){
   const [a,b]=project(x,y-ry*.84,z*w*.4)
   place(title,a,b,c)
  }
  const grid=mode===0||tight||single||mode===1||!layouts[id()]
  ids.forEach((i,j)=>{
   let dx,dy
   if(grid){
    const cols=Math.min(count,tight? (count===4?2:3):Math.min(6,Math.max(3,Math.floor(w/138))))
    const line=Math.floor(j/cols),lines=Math.ceil(count/cols),num=Math.min(cols,count-line*cols)
    dx=((j%cols+.5)/num-.5)*Math.min(w-16,num*225)
    dy=((line+.5)/lines-.5)*Math.min(ry*1.65,lines*108)+(title&&mode!==1?ry*.17:0)
   }else{
    const slots={1:[[0,.13]],2:[[-.43,.04],[.43,.25]],3:[[-.46,-.16],[.47,-.13],[0,.56]],4:[[-.48,-.2],[.45,-.18],[.49,.52],[-.49,.49]],5:[[-.52,-.37],[.45,-.33],[0,.05],[-.51,.54],[.47,.52]]}
    const [a,b]=slots[count][j];dx=a*rx;dy=b*ry
   }
   if(natural&&id()==='macro-os'&&r===1&&!tight)dx=-dx
   if(natural&&id()==='tree'){
    dx=[-.265,.265,0][j]*w
    dy=[-.17,-.17,.23][j]*height
   }
   const [px,py,f]=project(x+dx,y+dy,z*w*.4+Math.sin(j*3.9)*w*.05)
   if(natural&&id()==='tree'&&titles)place(['子节点数量与位置','有序区间','共享前缀'][j],px,py-49,c)
   const n=U[i],short=tight?({'io-devices':'设备与 I/O','macro-programs':'语言与实现','dense-retrieval':'稠密检索','app-ui':'客户端界面'})[i]:null
   const size=Math.max(8,Math.min(27,(n.members.length?17:12)*f))
   points.push({x:px,y:py,f,c,cmd:'pick:'+i,html:'<i style="width:'+size+'px;height:'+size+'px"></i><span>'+(short||label(i))+'</span>',cls:'star '+(n.members.length?'branch ':'')+(pick===i?'active':'')})
  })
 })
 $('objects').innerHTML=headings.join('')+points.sort((a,b)=>a.f-b.f).map(p=>'<button data-act="'+p.cmd+'" style="left:'+p.x+'px;top:'+p.y+'px;--c:'+p.c+'" class="'+p.cls+'">'+p.html+'</button>').join('')
}
const space=$('space')
space.onpointerdown=e=>{
 if(mode!==2||e.target!==canvas)return
 drag={x:e.clientX,y:e.clientY,c:{...cam}};canvas.setPointerCapture(e.pointerId)
}
space.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y
 if(e.shiftKey){cam.x=drag.c.x+dx;cam.y=drag.c.y+dy}
 else{cam.yaw=drag.c.yaw+dx*.006;cam.tilt=drag.c.tilt+dy*.006}
 draw()
}
space.onpointerup=space.onpointercancel=e=>{
 if(drag&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)act('clear')
 drag=null
}
space.addEventListener('wheel',e=>{
 if(mode===2){e.preventDefault();scale(Math.exp(-e.deltaY*.001));draw()}
},{passive:false})
let lastClick=0,previous=''
document.addEventListener('click',e=>{
 const action=e.target.closest('.star')?.dataset.act
 if(!action)return
 if(action===previous&&performance.now()-lastClick<410){e.stopPropagation();act('open:'+action.slice(5));previous='';return}
 previous=action;lastClick=performance.now()
},true)
new ResizeObserver(draw).observe(space)
function start(){
 const [i,m]=location.hash.slice(1).split('/')
 reset(roots.includes(i)?i:roots[0])
 mode=['A','B','C','D'].includes(m)?'ABCD'.indexOf(m):2
 render()
}
window.onhashchange=start
start()
