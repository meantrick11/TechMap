const $=id=>document.getElementById(id), {units:U,roots,sources,notes}=DATA
let frames=DATA.frames
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const label=id=>id==='@'?'四样本':U[id].label
const colors=['#79e8d1','#8cb6ff','#ffbf80','#c1a2ff','#f393b5','#e0dc89']
const view=$('view'),map=$('map'),modes=[...document.querySelectorAll('.modes button')]
const kids=id=>id==='@'?roots:U[id].members
let here='data-management',selected='dbms',mode=3,help=true,topic='',drag=null
const fresh=()=>({yaw:-.15,tilt:.62,zoom:1,x:0,y:0})
let cam=fresh()
const memory=new Map()
function color(id){
 return mode&&help?colors[frames[here].points[id].zone]:'#99cfef'
}
function flat(i,n,w,h){
 const cols=Math.max(1,Math.min(n,n>12?5:n>6?4:3,Math.floor(w/166))),rows=Math.ceil(n/cols)
 const row=Math.floor(i/cols),count=Math.min(cols,n-row*cols)
 const a=2*Math.PI*i/n-Math.PI/2+(n===2?Math.PI/2:n===4?Math.PI/4:0)
 let x=(i%cols-(count-1)/2)*.94/cols,y=(row-(rows-1)/2)*.94/rows
 if(n<=6&&w>=640){x=Math.cos(a)*.30;y=Math.sin(a)*.30}
 else if(w>850){x+=Math.sin(2.3*i)*.014;y+=Math.cos(i*2)*.021}
 if(n===1)x=y=0
 return [w*(.5+x*cam.zoom)+cam.x,h*.5-15+(h-42)*y*cam.zoom+cam.y,1]
}
function draw(){
 const w=view.clientWidth,h=view.clientHeight,f=frames[here],ids=kids(here)
 const yaw=mode===3?cam.yaw:0,t=mode===3?cam.tilt:mode===2?.62:0
 const {sin,cos}=Math,s=Math.min(w/9.5,h/6.35)*cam.zoom
 // 相机沿观察方向距原点 13 个局部单位。固定斜视与正视使用正交投影。
 function project([x,y,z]){
  const u=x*cos(yaw)-y*sin(yaw),v=x*sin(yaw)+y*cos(yaw)
  const depth=v*sin(t)+z*cos(t),k=mode===3?13/(13-depth):1
  return [w/2+cam.x+s*u*k,h*.46+cam.y+s*(v*cos(t)-z*sin(t))*k,k,depth]
 }
 let html=''
 const line=([x,y],[a,b],c,opacity,dash='')=>'<line x1="'+x+'" y1="'+y+'" x2="'+a+'" y2="'+b+'" stroke="'+c+'" opacity="'+opacity+'" stroke-dasharray="'+dash+'"/>'
 if(mode){
  for(let i=-5;i<=5;i++)html+=line(project([i,-3,0]),project([i,3,0]),'#6ba1bd',.14)
  for(let i=-3;i<=3;i++)html+=line(project([-5,i,0]),project([5,i,0]),'#6ba1bd',.14)
 }
 const points=ids.map((id,i)=>{
  const p=f.points[id],a=mode?project(p.xyz):flat(i,ids.length,w,h)
  if(mode>=2&&p.reason){
   const foot=project([...p.xyz.slice(0,2),0])
   html+=line(foot,a,color(id),.85,'3 4')+'<circle cx="'+foot[0]+'" cy="'+foot[1]+'" r="4" fill="none" stroke="'+color(id)+'"/>'
  }
  return {id,a}
 }).sort((a,b)=>a.a[3]-b.a[3])
 const boxes=points.map(({a:[x,y]})=>[x-14,y-14,x+14,y+14])
 const ctx=document.createElement('canvas').getContext('2d')
 const size=w<600?11:13
 ctx.font='500 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif'
 for(const {id,a:[x,y,k]} of points){
  const c=color(id),active=id===selected,g=kids(id).length,r=(g?8:5)*k
  const name=label(id),width=ctx.measureText(name).width+12
  // 只挪文字，保留投影点。候选位均冲突时仍显示标签。
  let dx=0,dy=28
  for(const d of [28,-28,49,-49,70,-70]){
   dx=Math.max(width/2+2-x,Math.min(w-width/2-2-x,0))
   if(Math.abs(dx)>width/2)dx=0
   if(f.points[id].reason&&mode>=2&&d<0&&d>-40)continue
   if(y+d<12||y+d>h-20)continue
   if(!boxes.some(([l,b,u,v])=>x+dx+width/2>l&&x+dx-width/2<u&&y+d+11>b&&y+d-11<v)){dy=d;break}
  }
  boxes.push([x+dx-width/2,y+dy-11,x+dx+width/2,y+dy+11])
  html+='<g class="node" role="button" tabindex="0" aria-label="'+esc(name)+'" data-id="'+id+'" transform="translate('+x+' '+y+')">'
  if(Math.abs(dy)>30||Math.abs(dx)>14)html+=line([0,0],[dx,dy],c,.4)
  html+='<circle r="20" fill="'+c+'" opacity=".08"/><circle r="'+r+'" fill="'+c+'"/>'
  if(g||active)html+='<circle r="'+(r+5)+'" fill="none" stroke="'+c+'" opacity=".68"/>'
  if(active)html+='<circle r="'+(r+11)+'" fill="none" stroke="white" stroke-dasharray="3 4"/>'
  html+='<rect x="'+(dx-width/2)+'" y="'+(dy-11)+'" width="'+width+'" height="22" rx="5" fill="'+(active?c:'#0b1727')+'"/><text x="'+dx+'" y="'+(dy+4)+'" font-weight="500" font-size="'+size+'" text-anchor="middle" fill="'+(active?'#09202a':'#eef5ff')+'">'+esc(name)+'</text></g>'
 }
 if(mode>=2){
  const o=project([0,0,0])
  for(const [v,name] of [[[1,0,0],'X'],[[0,1,0],'Y'],[[0,0,1],'Z']]){
   const p=project(v),x=45+(p[0]-o[0])*31/s,y=h-58+(p[1]-o[1])*31/s
   html+=line([45,h-58],[x,y],'#8aa4bb',.75)+'<text x="'+x+'" y="'+y+'" fill="#acc6de" font-size="10">'+name+'</text>'
  }
 }
 map.innerHTML=html
 $('readout').textContent=(mode===3?'旋转 '+Math.round(yaw*180/Math.PI)%360+'°　倾角 '+Math.round(t*180/Math.PI)+'°　':'')+Math.round(cam.zoom*100)+'%'
}
const btn=(id,act,text,cls='')=>'<button class="'+cls+'" data-'+act+'="'+id+'">'+text+'</button>'
const links=ids=>ids.map(k=>/^https?:/.test(sources[k])?'<a target="_blank" rel="noopener" href="'+esc(sources[k])+'">'+esc(k)+'</a>':esc(k)).join(' · ')
function render(){
 const f=frames[here],u=U[selected],ids=kids(here),p=f.points[selected],z=f.zones[p.zone]
 $('trail').innerHTML=['@',...(U[here]?.path||[])].map(id=>btn(id,'go',esc(label(id)))).join(' › ')
 $('trail').parentNode.scrollLeft=9999
 $('back').disabled=here==='@'
 $('title').innerHTML=esc(label(here))+' <small>　'+ids.length+' 个'+(here==='@'?'样本':'直接成员')+'</small>'
 modes.forEach((b,i)=>b.classList.toggle('active',mode===i))
 $('help').disabled=!mode
 $('help').setAttribute('aria-pressed',!!mode&&help)
 $('hint').textContent=(mode===3?'拖动旋转 · Shift 拖动平移':'拖动平移')+' · 滚轮缩放 · 双击圆环进入'
 $('legend').innerHTML=help&&mode?f.zones.map(({title},i)=>'<span style="color:'+colors[i]+'">● '+title+'</span>').join(''):'单点为当前终点，圆环可进入'
 const support=Object.values(f.points).some(q=>q.reason)
 $('panel').innerHTML='<div class="eyebrow">'+esc(u.kind)+'　/　'+(kids(selected).length?'可展开':'当前终点')+'</div><h2>'+esc(u.name)+'</h2><p>'+esc(u.summary)+'</p><div class="row">'+btn(selected,'focus','聚焦')+(kids(selected).length?btn(selected,'go','进入内部 →','primary'):'')+'</div>'+
 (help&&mode?'<div class="callout"><h3 style="color:'+color(selected)+'">'+z.title+'</h3><p>'+esc(z.why)+'</p>'+(f.transition?'<p>'+esc(f.transition)+'</p>':'')+'<p>'+(support?(mode===1?'正视不显示相对偏移。':'虚线标出点到参照面的偏移。')+(p.reason===z.why?'':p.reason||'本点位于参照面。'):'同一平面，未指定深度角色。')+'</p><small>局部坐标　'+p.xyz.join(' / ')+'　·　'+(f.reviewed?'候选映射':'细分待审')+'</small></div>':'')+
 '<hr><h3>知识详情</h3><p>'+esc(u.card||u.rule||u.aliases.join(' / ')||u.id)+'</p>'+u.topics.map(t=>'<details '+(topic===t.id?'open':'')+'><summary>'+esc(t.label)+'</summary>'+esc(notes[t.id]||t.aliases.join(' / '))+'<br>'+links(t.sourceIds)+'</details>').join('')+'<small>'+links(u.sourceIds)+'</small><hr><h3>当前视野 · '+ids.length+'</h3>'+
 ids.map(id=>btn(id,'pick','<i class="dot" style="background:'+color(id)+'"></i>'+esc(label(id))+'<small>'+(kids(id).length||'')+'</small>','item')).join('')

 $('original').setAttribute('aria-pressed',frames===DATA.original)
 $('candidate').setAttribute('aria-pressed',frames===DATA.frames)
 $('question').textContent=!mode?'平铺只看成员顺序，两版相同。':help?(f.question|| (frames===DATA.original?'第一轮空间组织':'沿用第一轮局部组织')):''
 draw()
}
// 过渡只移动屏幕上的投影，不向数据写入临时位置。
function positions(){
 return new Map([...map.querySelectorAll('.node')].map(n=>{
  const m=n.transform.baseVal.getItem(0).matrix
  return [n.dataset.id,[m.e,m.f]]
 }))
}
function transition(old,anchor){
 if(matchMedia('(prefers-reduced-motion: reduce)').matches)return
 const current=positions()
 for(const n of map.querySelectorAll('.node')){
  const id=n.dataset.id,from=anchor||old.get(id)
  if(!from)continue
  const [x,y]=current.get(id)
  n.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)',opacity:anchor ? .22 : 1},
             {transform:'translate('+x+'px,'+y+'px)',opacity:1}],{duration:270,easing:'ease-out'})
 }
}
function navigate(id,pick,search=false){
 const anchor=!search&&positions().get(id)
 if(id!==here){
  memory.set(here,{...cam})
  cam=!search&&memory.has(id)?{...memory.get(id)}:{...fresh(),yaw:cam.yaw,tilt:cam.tilt}
 }
 here=id
 selected=pick||kids(id)[0]
 document.querySelector('aside').scrollTop=0
 render()
 if(anchor)transition(null,anchor)
}
function up(){if(here!=='@')navigate(U[here].path.at(-2)||'@',here)}
function focus(){
 cam.zoom=1.45;cam.x=cam.y=0;draw()
 const m=map.querySelector('[data-id="'+selected+'"]').transform.baseVal.getItem(0).matrix
 cam.x=view.clientWidth/2-m.e;cam.y=view.clientHeight/2-m.f;draw()
}
function locate(id){
 const owner=U[id]?id:Object.keys(U).find(i=>U[i].topics.some(t=>t.id===id))
 topic=owner===id?'':id
 navigate(U[owner].path.at(-2)||'@',owner,true)
 focus()
 $('query').value='';$('results').replaceChildren()
 if(topic)$('panel').querySelector('details[open]')?.scrollIntoView({block:'nearest'})
}
function zoom(by){cam.zoom=Math.min(4,Math.max(.42,cam.zoom*by));draw()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!e.target.closest('.search'))$('results').replaceChildren()
 if(!b)return
 const d=b.dataset
 if(d.find)return locate(d.find)
 if(!['original','candidate','help'].includes(b.id))topic=''
 if(d.go){
  const path=U[here]?.path||[],i=path.indexOf(d.go)
  navigate(d.go,d.go===here?selected:i>=0||d.go==='@'?path[i+1]:null)
 }else if(d.pick){selected=d.pick;render();focus();document.querySelector('aside').scrollTop=0}
 else if(d.focus)focus()
 else if(['original','candidate'].includes(b.id)){
  const old=positions()
  frames=b.id==='original'?DATA.original:DATA.frames
  render()
  transition(old)
 }else if(modes.includes(b)){mode=modes.indexOf(b);cam.x=cam.y=0;cam.zoom=1;render()}
 else if(b.id==='reset'){cam=fresh();draw()}
 else if(b.id==='help'){help=!help;render()}
 else if(b.id==='back')up()
 else if(b.id==='plus'||b.id==='minus')zoom(b.id==='plus'?1.2:1/1.2)
})
$('query').oninput=e=>{
 const q=e.target.value.trim().toLowerCase()
 const list=Object.values(U).flatMap(u=>[u,...u.topics].filter(t=>[t.id,t.name,t.label,...t.aliases].join(' ').toLowerCase().includes(q)).map(t=>btn(t.id,'find',esc(t.label)+'<br><small>'+esc(u.path.map(label).join(' › '))+'</small>')))
 $('results').innerHTML=q?list.join('')||'未找到匹配内容':''
}
document.onkeydown=e=>{
 if(e.key==='Escape'){$('results').replaceChildren();$('query').blur()}
 if(e.target===$('query')){
  if(e.key==='Enter')$('results').firstElementChild?.click()
  return
 }
 if(e.key==='/'){e.preventDefault();$('query').focus()}
 if((e.key==='Enter'||e.key===' ')&&e.target.dataset.id){e.preventDefault();choose(e.target.dataset.id,e.shiftKey)}
}
function choose(id,enter){
 topic=''
 if(enter&&kids(id).length)navigate(id)
 else{selected=id;render();document.querySelector('aside').scrollTop=0}
}
let last={}
view.onpointerdown=e=>{
 drag={x:e.clientX,y:e.clientY,start:{...cam},id:e.target.closest('.node')?.dataset.id,pan:e.shiftKey||e.button!==0||mode!==3}
 view.setPointerCapture(e.pointerId)
}
view.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y,c=drag.start
 if(Math.hypot(dx,dy)<4&&!drag.moved)return
 drag.moved=true
 if(drag.pan){cam.x=c.x+dx;cam.y=c.y+dy}
 else{cam.yaw=c.yaw+dx*.008;cam.tilt=Math.max(0,Math.min(1.47,c.tilt+dy*.006))}
 draw()
}
view.onpointercancel=()=>drag=null
view.onpointerup=()=>{
 const id=drag?.id
 if(id&&!drag.moved){choose(id,last.id===id&&performance.now()-last.time<400);last={id,time:performance.now()}}
 drag=null
}
view.onwheel=e=>{e.preventDefault();zoom(Math.exp(-e.deltaY*.001))}
new ResizeObserver(draw).observe(view)
const start=location.hash.slice(1)
if(Object.hasOwn(frames,start))navigate(start)
else render()
