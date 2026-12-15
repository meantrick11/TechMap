const {areas,mapping}=DATA
const contrasts=[
 ['macro-math','computation-theory','图有哪些性质，问题是否可计算？'],
 ['macro-os','macro-hardware','运行程序时，指令和资源分别由谁管理？'],
 ['algorithms','data-structures','选择下一条路径，和维护优先队列有什么区别？'],
 ['ir','data-management','找到相关资料，和可靠地保存资料有什么区别？'],
 ['parallel-computing','distributed-computing','一台机器也能并行，多台机器还要解决什么？'],
 ['macro-programs','macro-software','把程序翻译成指令，和验证软件需求有什么不同？'],
 ['computer-graphics','visualization','生成图像与用图解释数据，目标有何不同？'],
 ['computer-security','information-privacy','有权限处理，是否意味着没有隐私风险？'],
 ['macro-network','distributed-computing','消息能送达，副本就能一致吗？'],
 ['macro-ai','ir','检索什么时候需要学习模型？']
]
const dot=i=>'<i class="dot" style="--c:'+world[i].color+'"></i>'
function regionButtons(ids,action='fly'){
 return '<div class="sibling">'+ids.map(i=>btn(i,dot(i)+U[i].label,action)).join('')+'</div>'
}
function treeView(id){
 const n=U[id],title=dot(id)+n.label
 if(!n.members.length)return btn(id,title,'fly','leaf')
 return '<details class="twig"><summary>'+title+' <small>'+n.members.length+'</small></summary>'+btn(id,id===theme?'观察主题':'进入整体 ↗','fly','leaf')+n.members.map(treeView).join('')+'</details>'
}
function overview(){
 const tabs='<div class="switch">'+[['guide','看边界'],['browse','领域树'],['audit','旧版对照']].map(([k,t])=>btn(k,t,'tab',tab===k?'on':'')).join('')+'</div>'
 if(tab==='audit')return tabs+'<span class="tag">A2 → A3 → 04 → 01 → 02</span><h2>原来的入口去了哪里？</h2><p><a href="../computing-universe-01/index.html" target="_blank">打开 01 ↗</a>　02 保留探索入口，调整了星群位置与内部成员。以下按原入口追溯。</p><button data-layout="switch" class="action">'+(legacy?'恢复 02 方位':'仅换成 01 中心位置')+'</button><p>保留 02 的知识与局部形态。复位恢复新版。</p>'+mapping.map(m=>'<hr><small>'+m.id+' · '+(m.wasReserved?'04 预留':'04 部分接入')+'</small><h3>'+m.A2+(m.A2===m.A3?'':' → '+m.A3)+'</h3><p>'+(m.ids.length>1?'分开观察，保留旧导航。':m.A2!==m.A3?'沿用 A3 收窄后的范围。':'保留入口，限定首批切片。')+'</p>'+regionButtons(m.ids)).join('')
 if(tab==='browse')return tabs+'<span class="tag">默认路径 · 待审</span><h2>19 个探索入口</h2><p>展开查看直接成员。数字是当前收录的分支数。检索增强生成保留主题入口。</p>'+U['@'].members.map(treeView).join('')+'<hr><a href="tree.md" target="_blank">完整实际聚合树 ↗</a>　<a href="boundaries.md" target="_blank">审核与依据 ↗</a>'
 return tabs+'<span class="tag">COMPUTING UNIVERSE　/　02</span><h2>从两种基础出发</h2><p class="lead">'+(legacy?'对照中 · 沿用 01 中心位置，知识仍为 02。':'左下从数学走向算法，右下从电路走向系统。向上看，哪些技术在一起解决问题？方位只提示背景。')+'</p>'+contrasts.map(([a,b,q])=>'<button class="pair" data-compare="'+a+'|'+b+'"><span>↗</span><strong>'+dot(a)+U[a].label+'　'+dot(b)+U[b].label+'</strong><small>'+q+'</small></button>').join('')+'<p>位置只提示探索方向。试切换舒展、紧凑和转向观察，检查边界是否仍能辨认。</p>'
}
function comparePanel(){
 const ids=comparison.split('|')
 return '<span class="tag">边界对照　/　同一空间</span><h2>'+ids.map(i=>U[i].label).join(' 与 ')+'</h2><div class="note">'+(comparison==='macro-network|distributed-computing'?'TCP 在连接内传输有序字节。多个节点采用哪份更新，还要由副本协议决定。':areas[ids[0]].contrast)+'</div>'+ids.map(i=>'<h3>'+dot(i)+U[i].label+'</h3><p class="lead">'+areas[i].q+'</p><p>'+areas[i].why+'</p><small>'+U[i].members.slice(0,4).map(k=>U[k].label).join(' · ')+'</small><p></p>'+btn(i,'靠近 '+U[i].label)+'<hr>').join('')+btn('all','返回全域','op')
}
function updateLayout(){
 for(const n of points){
  const anchor=world[n.path[0]].xyz,v=world[n.id].xyz
  const center=legacy?DATA.previousCenters[n.path[0]]:anchor
  const xyz=v.map((u,i)=>u-anchor[i]+(compact?1:1.22)*center[i])
  n.pos.set(xyz[0],-xyz[1],xyz[2])
 }
 $('wide').classList.toggle('on',!compact)
 $('tight').classList.toggle('on',compact)
 $('angle').classList.toggle('on',tilted)
}
function toggleDistance(value){
 if(compact===value)return
 remember()
 const anchor=nodes[focus]||nodes[selected]
 const prev=anchor?.pos.clone(),mid=comparison&&comparison.split('|').map(k=>nodes[k].pos.clone())
 compact=value;updateLayout()
 if(comparison){comparison.split('|').forEach((i,j)=>target.c.addScaledVector(nodes[i].pos.clone().sub(mid[j]),.5));ui()}
 else if(route)fit(false)
 else if(anchor&&focus!=='@'){target.c.add(anchor.pos.clone().sub(prev));ui()}
 else ui()
}
function compare(key){
 remember();auto=false;comparison=key;selected=route=fact='';focus='@';mode='off'
 frameIds(key.split('|'),false)
}
function home(reset=false){
 remember();auto=false;selected=route=fact=comparison='';focus='@';mode='off';prior=null
 if(reset){legacy=false;compact=true;flat=false;tab='guide';labels=true;$('labels').classList.add('on');$('query').value='';$('filter').value='all'}
 tilted=false;target=initial();updateLayout();ui()
}
$('wide').onclick=()=>toggleDistance(false)
$('tight').onclick=()=>toggleDistance(true)
$('angle').onclick=()=>{remember();tilted=!tilted;flat=false;target.y=tilted?.44:0;target.p=tilted?-.46:0;updateLayout();ui()}
