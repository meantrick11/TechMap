const stars=Array.from({length:370},(_,i)=>[Math.sin(i*7919)*6.8,Math.cos(i*8191)*4.91,-1.4-Math.cos(i)*1.3])
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
function paint(anchor,animate=false){
 const {nodes,lines}=scene(),w=map.clientWidth,h=map.clientHeight,cam=S.cam
 const {sin,cos}=Math,yaw=S.flat?0:cam.yaw,pitch=S.flat?0:cam.pitch
 const top=w<630?108:74,base=h-(S.tour?148:95),height=base-top
 const unit=Math.min(w/8.65,height/5.92)*cam.z
 function project([x,y,z]){
  const u=x*cos(yaw)-y*sin(yaw),v=x*sin(yaw)+y*cos(yaw),d=v*sin(pitch)+z*cos(pitch)
  const k=S.flat?1:12/(12-d)
  return [w/2+cam.x+u*k*unit,(top+base)/2+cam.y+(v*cos(pitch)-z*sin(pitch))*k*unit,k,d]
 }
 const points=new Map(nodes.map(n=>[n.id,project(n.pos)]))
 const colors=[...palette,'#97accc']
 let html='<defs><marker id="arrow" markerWidth="6" markerHeight="6" refX="6" refY="3" orient="auto"><path d="M0 0L6 3L0 6Z" fill="#ffcf90"/></marker>'+colors.map((c,i)=>'<radialGradient id="glow'+i+'"><stop stop-color="'+c+'" stop-opacity=".22"/><stop offset="1" stop-color="'+c+'" stop-opacity="0"/></radialGradient>').join('')+'</defs>'
 const circle=(x,y,r,fill,o=1,stroke='none',more='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+fill+'" stroke="'+stroke+'" opacity="'+o+'" '+more+'/>'
 for(const [i,s] of stars.entries()){const [x,y,k]=project(s);html+=circle(x,y,i%9?.77:1.21,'#acd6f5',.12+(i%7)*.047)}
 // 参照环随相机透视变化，不指示技术关系。
 for(const r of [1.42,2.91,4.42]){
  const pts=Array.from({length:91},(_,i)=>project([r*cos(i*Math.PI/45),r*.77*sin(i*Math.PI/45),-.51]).slice(0,2).join(','))
  html+='<polyline points="'+pts.join(' ')+'" fill="none" stroke="#609ac2" opacity=".12" stroke-dasharray="3 6"/>'
 }
 const obstacles=[],ctx=document.createElement('canvas').getContext('2d')
 const occupied=([x,y,w,h])=>obstacles.some(([a,b,c,d])=>Math.abs(x-a)<(w+c)/2+3&&Math.abs(y-b)<(h+d)/2+2)
 for(const n of nodes){
  const [x,y,k]=points.get(n.id)
  if(n.role!=='context')html+=circle(x,y,Math.max(46,unit*.99*k),'url(#glow'+colors.indexOf(n.col)+')')
  obstacles.push([x,y,n.role==='context'?14:36,n.role==='context'?13:34])
 }
 let edges='',badges=''
 for(const e of lines){
  const [x,y]=points.get(e.a),[u,v]=points.get(e.b),d=Math.hypot(u-x,v-y)
  if(d<45)continue
  const dx=(u-x)/d,dy=(v-y)/d
  const hot=e.id===S.rel,opacity=!S.rel||hot?1:.32
  const path='M'+(x+dx*17)+' '+(y+dy*17)+'L'+(u-dx*19)+' '+(v-dy*19)
  const i=lines.indexOf(e)+1
  const short={R146:'可引入',R240:'用于重排',R147:'采用检索器',R148:'采用生成器',R112:'初始化自',R114:'检索候选',R136:'沿用双栈',R138:'协同生成',R068:'提供求导规则',R038:'矩阵运算',R037:'归一化',R085:'可用邻接表'}
  const verb=short[e.id]||e.v
  let text,width,mx,my
  // 两点之间放不下谓词时用序号，避免覆盖真实端点。
  place:for(const candidate of [verb.length<=9&&d>118&&w>600?verb:String(i),String(i)]){
   text=candidate;width=text.length*12+16
   for(const t of [.51,.38,.62,.27,.73,.5]){
    mx=x+(u-x)*t;my=y+(v-y)*t
    if(!occupied([mx,my,width,20]))break place
   }
  }
  obstacles.push([mx,my,width,20])
  edges+='<g class="edge" data-rel="'+e.id+'" opacity="'+opacity+'"><path d="'+path+'" fill="none" stroke="#f3c184" stroke-width="'+(hot?2.5:1.3)+'" marker-end="url(#arrow)"/><path d="'+path+'" stroke="transparent" stroke-width="12"/></g>'
  badges+='<g class="edge" data-rel="'+e.id+'" role="button" tabindex="0" aria-label="'+esc(e.v)+'" opacity="'+opacity+'"><rect x="'+(mx-width/2)+'" y="'+(my-10)+'" width="'+width+'" height="20" rx="9" fill="#292322" stroke="#806441"/><text x="'+mx+'" y="'+(my+4)+'" text-anchor="middle" fill="#ffda9d" font-size="12">'+text+'</text></g>'
 }
 html+=edges
 const anchorPoint=prev.get(anchor)
 nodes.sort((a,b)=>points.get(a.id)[3]-points.get(b.id)[3])
 for(const {id,col,role,pos} of nodes){
  const [x,y,k]=points.get(id),group=kids(id).length,active=S.pick===id||S.topic&&id==='rag-2020'
  const small=role==='context',r=small?3:Math.max(5,(active?12:group?8.5:6)*k)
  const size=small?11:w<620?11:active?15:14
  const name=label(id)
  ctx.font='500 '+size+'px "Microsoft YaHei", sans-serif'
  const width=ctx.measureText(name).width+14
  let tx=Math.max(width/2+5,Math.min(w-width/2-5,x))
  if(Math.abs(tx-x)>width/2)tx=x
  let ty=y+30
  for(const off of (small?[17,-17,39,-39]:[33,-33,55,-55,77,-77])){
   const test=y+off
   if(!occupied([tx,test,width,22])&&test>top-6&&test<base+8){ty=test;break}
  }
  obstacles.push([tx,ty,width,22])
  html+='<g class="node" transform="translate('+x+' '+y+')" data-id="'+id+'" tabindex="0" role="button" aria-label="'+esc(name)+'" opacity="'+(small?.58:1)+'">'
  if(Math.abs(ty-y)>36||Math.abs(x-tx)>12)html+='<path d="M0 0L'+(tx-x)+' '+(ty-y)+'" stroke="'+col+'" opacity=".4"/>'
  if(!small){
   html+=circle(0,0,r+14,col,.07)+circle(0,0,r+6,col,.16)
   if(group||active)html+=circle(0,0,r+7,'none',.75,col)
   if(S.bg&&group&&!active){
    // 微点数对应真实直接成员，展开后由同一身份接替。
    kids(id).forEach((child,j)=>{
     const a=j*6.283/group+.3,dist=.26+.037*(j%3)
     const [px,py]=project([pos[0]+dist*cos(a),pos[1]+dist*sin(a),pos[2]+.082*sin(j)])
     html+=circle(px-x,py-y,1.8,col,.77,'none','data-child="'+child+'"')
    })
   }
   if(active)html+=circle(0,0,r+14,'none',.86,'#fff','stroke-dasharray="3 5"')
  }
  html+=circle(0,0,r,col,1,'#e2fcff')+circle(0,0,Math.max(14,r),'transparent')
  const lx=tx-x,ly=ty-y
  html+='<rect x="'+(lx-width/2)+'" y="'+(ly-12)+'" rx="6" width="'+width+'" height="24" fill="'+(active?col:'#0a1829')+'"/><text x="'+lx+'" y="'+(ly+5)+'" fill="'+(active?'#102032':small?col:'#eff7ff')+'" text-anchor="middle" font-size="'+size+'" font-weight="500">'+esc(name)+'</text></g>'
 }
 map.innerHTML=html+badges
 if(animate&&!reduced){
  for(const n of map.querySelectorAll('.node')){
   const id=n.dataset.id,to=points.get(id),from=prev.get(id)||anchorPoint
   if(from)n.animate([{transform:'translate('+from[0]+'px,'+from[1]+'px)',opacity:prev.has(id)?1:.08},{transform:'translate('+to[0]+'px,'+to[1]+'px)'}],{duration:420,easing:'cubic-bezier(.19,.74,.18,1)'})
  }
  for(const g of map.querySelectorAll('.edge'))g.animate([{opacity:0},{opacity:0},{opacity:1}],{duration:445})
 }
 prev=points
 $('scale').textContent=(S.flat?'正视':Math.round(cam.pitch*57.3)+'°')+'　'+Math.round(cam.z*100)+'%'
}
