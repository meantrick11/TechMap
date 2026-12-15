// 所有坐标只在视图副本中调整。平移整个后代分支以保留其内部尺度。
const families12=new Set(['tree','adt','binary-tree','binary-search-tree','multiway-search-tree','b-tree','languages','relational-databases','vector-databases','processors','package-tools','build-tools','dl-frameworks','test-frameworks','web-frameworks','dev-tools','app-frameworks','ir-evaluation'])
const regions12={
 '~dev':[['程序表达与执行',['paradigms','macro-programs']],['界面与服务',['app-ui','web','app-frameworks','data-access']],['工具与工程方法',['macro-software','dev-tools']]]
}
const layout12={
 '~dev':[[[-.78,.32],[-.29,.48]],[[-.77,-.51],[-.28,-.4],[.25,-.42],[.77,-.51]],[[.24,.46],[.74,.31]]],
 'macro-os':[[[-.84,-.52],[-.29,-.52],[-.58,-.09]],[[.84,-.52],[.27,-.52],[.84,-.04],[.34,-.04]],[[-.39,.61],[.38,.61]]],
 'data-structures':[[[-.73,-.04]],[[.04,-.55],[.72,-.54],[.82,.08],[.05,.56],[.69,.61]]],
 ir:[[[-.86,-.48],[-.48,.02],[-.87,.5]],[[.15,-.41],[.15,.37]],[[.82,.02]]],
 'macro-ai':[[[-.8,-.53],[-.26,-.53],[-.81,-.01],[-.27,-.01]],[[.23,-.55],[.84,-.46],[.56,.01]],[[-.37,.62],[.37,.62]]],
 'net-protocols':[[[-.45,-.6],[.45,-.6]],[[-.71,0],[0,0],[.71,0]],[[0,.62]]],
 'macro-programs':[[[-.5,-.47],[.5,-.47]],[[-.75,.43],[0,.43],[.75,.43]]],
 'macro-hardware':[[[-.51,-.4],[.51,-.4]],[[-.51,.43],[.51,.43]]]
}
const localRows12=i=>regions12[i]||groups[i]
function arrange12(){
 function move(parent,i,x,y,z,col){
  const a=world[parent],old=world[i].xyz
  const delta=old.map((v,j)=>a.xyz[j]+a.scale*[x,y,z][j]-v)
  for(const n of points)if(n.path.includes(i)){
   const w=world[n.id]
   world[n.id]={...w,xyz:w.xyz.map((v,j)=>v+delta[j])}
  }
  if(col)world[i].color=nodes[i].color=col
 }
 for(const [k,arr] of Object.entries(layout12)){
  localRows12(k).forEach(([,ids],r)=>ids.forEach((i,j)=>{
   const [x,y]=arr[r][j]
   if(i!==theme)move(k,i,x,y,.16*(r-1)+.085*Math.cos(j*3),colors10[r])
  }))
 }
 for(const k of families12){
  const ids=U[k].members
  ids.forEach((i,j)=>{
   const outer=ids.length>9&&j>=6,total=ids.length>9?(outer?ids.length-6:6):ids.length
   const t=(outer?j-6:j)*Math.PI*2/total+(total===3?Math.PI/2:.19)
   const radius=ids.length>9?(outer?1:.55):.79
   move(k,i,Math.cos(t)*radius,Math.sin(t)*radius*.84,Math.sin(t+.4)*.22)
  })
 }
}
let names12=[]
function paintPlanet(n,a,panorama){
 if(a<.08||!U[n.id].members.length||n.r<5||route||eco||comparison||mode!=='off')return
 const strength=a*smooth(5,25,n.r)*(n.path.at(-2)===focus||n.path.length===1?1:.34)
 const r=Math.min(panorama?6:9,2.5+n.size*.98)
 g.save();g.translate(n.x,n.y);g.rotate(-.36)
 const ring=(start,end)=>{
  g.beginPath();g.ellipse(0,0,r*1.98,r*.66,0,start,end);g.strokeStyle=n.color
  g.globalAlpha=.92*strength;g.lineWidth=1.45;g.stroke()
 }
 ring(Math.PI,2*Math.PI)
 const m=g.createRadialGradient(-r*.35,-r*.4,0,0,0,r)
 m.addColorStop(0,'white');m.addColorStop(.48,n.color);m.addColorStop(1,'#12263b')
 circle(0,0,r,m,strength);ring(0,Math.PI)
 g.restore()
}
function haze12(x,y,rx,ry,c,a){
 g.save();g.translate(x,y);g.scale(rx,ry)
 halo(0,0,1,c,.26*a)
 halo(-.28,.16,1,c,.09*a)
 halo(.33,-.12,1,c,.11*a)
 g.restore()
}
function drawSections(){
 names12=[]
 if(eco||route||comparison||mode!=='off')return
 const look=$('look').value,anchor=nodes[focus]
 if(!anchor){
  if(look!=='orbit')for(const [k] of atlas){
   const p=nodes[k]
   if(p?.inView)haze12(p.x,p.y,Math.min(228,p.r*1.75),Math.min(164,p.r*1.3),p.color,.53)
  }
  return
 }
 const k=anchor.r/unit,alpha=smooth(.45,.76,k)*(1-smooth(1.16,1.9,k))
 if(!alpha||!anchor.inView)return
 const ids=U[focus].members.filter(i=>i!==theme)
 if(!ids.length)return
 const row=localRows12(focus),family=families12.has(focus)
 g.save()
 if(look!=='orbit'){
  for(const [r,[title,members]] of (row||[['',ids]]).entries()){
   const near=members.map(i=>nodes[i]).filter(p=>p?.inView&&p.id!==theme)
   if(!near.length)continue
   const xs=near.map(n=>n.x),ys=near.map(n=>n.y)
   const x=(Math.min(...xs)+Math.max(...xs))/2,y=(Math.min(...ys)+Math.max(...ys))/2
   const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys)
   const c=layout12[focus]?colors10[r]:near[0].color
   const pad=Math.min(127,anchor.r*.38)
   haze12(x,y,dx*.73+pad,dy*.76+pad,c,alpha*(row?1:.6))
   if(labels&&title&&alpha>.55&&Math.abs(view.y)<.48&&Math.abs(view.p)<.45)
    names12.push({x,y:Math.min(...ys)-Math.min(54,pad*.67),title,c})
  }
 }
 // 仅对有真实整体的家族绘制成员轨迹。多中心区域不添加虚构恒星。
 const centered=!regions[focus]&&(family||look==='orbit'||['macro-os','macro-hardware','macro-programs','foundations','macro-network','macro-ai','data-structures'].includes(focus))
 if(look!=='cloud'&&centered&&ids.every(i=>Math.hypot(nodes[i].x-anchor.x,nodes[i].y-anchor.y)>39)){
  const x=anchor.x,y=anchor.y
  if(family){
   for(const radius of ids.length>9?[.55,1]:[.79]){
    g.beginPath()
    for(let j=0;j<=100;j++){
     const t=j*Math.PI/50
     const v=anchor.pos.clone().add(new V(Math.cos(t)*radius,-Math.sin(t)*radius*.84,Math.sin(t+.4)*.22).multiplyScalar(anchor.scale))
     if(flat)v.sub(view.c).applyQuaternion(orient(view).invert()).multiplyScalar(unit/view.s)
     else v.project(camera)
     const px=X+v.x*(flat?1:X),py=Y-v.y*(flat?1:H/2)
     if(!j)g.moveTo(px,py);else g.lineTo(px,py)
    }
    g.globalAlpha=.31*alpha;g.strokeStyle=anchor.color;g.lineWidth=1;g.stroke()
   }
  }
  halo(x,y,67,'#ffab56',alpha*.65);halo(x,y,28,'#ffdd9c',alpha)
  circle(x,y,11,'#ffbe64',alpha);circle(x,y,8,'#fff4cc',alpha)
  if(labels&&alpha>.55)names12.push({x,y:y+28,title:U[focus].label,c:'#ffdb9c'})
 }
 g.restore()
}
function paintHeadings12(){
 g.save();g.textAlign='center';g.font='500 12px "Microsoft YaHei",sans-serif'
 const placed=boxes.slice()
 for(const {x,y,title,c} of names12){
  const w=g.measureText(title).width+14,h=21,l=clamp(x-w/2,5,W-w-5)
  for(const dy of [0,-23,23]){
   const top=y+dy-h/2
   if(top<(W<540?102:63)||top+h>H-44||placed.some(b=>l<b.l+b.w&&l+w>b.l&&top<b.top+b.h&&top+h>b.top)||points.some(p=>p.alpha>.32&&p.x>l-9&&p.x<l+w+9&&p.y>top-10&&p.y<top+h+10))continue
   g.globalAlpha=.97;g.fillStyle=c;g.fillText(title,l+w/2,top+15);placed.push({l,top,w,h});break
  }
 }
 g.restore()
}
