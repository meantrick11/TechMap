const palette=['#86c8fa','#81e6ce','#ffcb86']
const guides={
 resnet:['输入 x','卷积变换 F','逐项相加','捷径保留输入，主路学习修改量。形状相同时 y = F(x) + x。'],
 residual:['输入 x','变换 F(x)','相加','捷径跨过主路。形状不同时需先对齐。'],
 SU016:['图像区域','共享卷积核','特征图','同一组权重在不同位置寻找相似的局部模式。'],
 SU019:['源句','编码器','解码器','解码器还读取已有译文。箭头表示读取编码结果。'],
 SU020:['Q Kᵀ / √d','Softmax','乘 V','先匹配，再归一化，最后汇集值。'],
 SU013:['局部导数','链式组合','参数梯度','反向计算梯度，权重更新由优化器完成。'],
 'rag-2020':['提问','DPR 检索','BART 生成','生成器同时读取问题与候选材料。'],
 dpr:['查询向量','内积匹配','候选段落','离线编码段落，在线计算问题与段落表示的匹配分数。'],
 vit:['图像块','序列投影','编码器','加入位置的信息，令注意力比较不同图像块。']
}
function graphic(k){
 const v=guides[k]
 if(!v)return ''
 const skip=['resnet','residual'].includes(k)
 return '<svg class="diagram" viewBox="0 0 300 '+(skip?116:77)+'" role="img" aria-label="'+v[3]+'">'+
 '<path d="M83 43H112M188 43H217M106 39L112 43L106 47M211 39L217 43L211 47" stroke="#81e6ce" fill="none"/>'+
 v.slice(0,3).map((t,i)=>'<rect x="'+(i*105+5)+'" y="24" width="80" height="38" rx="8" stroke="'+palette[i]+'" fill="#10263a"/><text x="'+(i*105+45)+'" y="47" fill="'+palette[i]+'" font-size="12" text-anchor="middle">'+t+'</text>').join('')+
 (skip?'<path d="M45 62V89H255V62M251 68L255 62L259 68" fill="none" stroke="#ffcf8c"/><text x="150" y="106" fill="#ffcf8c" text-anchor="middle" font-size="11">捷径 x</text>':'')+'</svg><small>'+v[3]+'</small>'
}

const routes={
 ...Object.fromEntries(Object.entries(DATA.topics).map(([k,v])=>[k,[v[0],v[2]]])),
 rag:['RAG','生成模型可能缺少回答所需的资料。先找相关段落，再交给模型参考。以 2020 年论文为例，DPR 找到相关段落，BART 结合问题与段落生成回答。向量数据库是可选工程方案。'],
 attention:['注意力','从原始 Transformer 的多头注意力追到每个头的打分、归一化与矩阵运算。'],
 training:['训练','链式法则帮助计算梯度，优化器再据此调整参数。'],
 index:['向量索引','区分检索任务、图索引和数据库实现。DPR 使用近邻搜索，不限定 Qdrant。'],
 database:['数据库','MySQL 管理表的访问，InnoDB 负责记录的存取。沿普通索引继续追到数据结构中的 B 树。'],
 skip:['残差连接','比较卷积家族与原始 Transformer 如何复用跨层捷径。']
}
const byId=i=>E.find(e=>e.id===i)
const sentence=e=>U[e.a].label+' '+e.v+' '+U[e.b].label+(e.suffix||'')
const btn=(i,t,a='fly',cls='')=>'<button class="'+cls+'" data-'+a+'="'+i+'">'+t+'</button>'
const refs=u=>(u.refs||[]).map((r,i)=>'<a target="_blank" rel="noopener" href="'+r+'">来源 '+(i+1)+'</a>').join(' · ')
const next={[AI]:'ml',ml:'dl',dl:'nn',nn:'SU016',SU016:'resnet',resnet:'resnext'}
let prior=null,stack=[]
function snapshot(){return {eco,independent,target:{...target,c:target.c.clone()},focus,selected,route,fact,prior,flat,mode,step,paused,extended,compact,tilted,comparison,tab,filter:$('filter').value}}
function remember(){stack.push(snapshot());if(stack.length>50)stack.shift()}
function restore(s){
 if(!s)return
 ;({eco,independent,target,focus,selected,route,fact,prior,flat,mode,step,paused,extended,compact,tilted,comparison,tab}=s)
 updateLayout();$('filter').value=s.filter;auto=false;ui()
}
function revealPicked(){if($('picked'))$('panel').scrollTop=$('picked').getBoundingClientRect().top-$('panel').getBoundingClientRect().top-8}
function inspect(i){
 if(eco||i==='~dev')return fly(i)
 if(i===theme)return start('rag')
 if(i!==selected)remember()
 comparison='';auto=false;selected=i;fact='';ui();revealPicked()
}
function fly(i){
 if(i===theme)return start('rag')
 if(!nodes[i])return
 remember();if(eco){eco=null;mode="off"}comparison="";auto=false;focus=selected=i;fact=''
 if(!route&&i!=='~dev'&&viewPath(i).length>1){target.p=target.y=0;tilted=false;updateLayout()}
 const n=nodes[i];target.c.copy(n.pos);target.s=n.scale*(i==='~dev'?(W>740?.96:1.18):U[i].members.length?1.18:2.1)
 ui();revealPicked()
}
function start(key){
 if(route===key){selected=key==='rag'?theme:'';fact='';ui();return}
 remember()
 if(!route)prior=snapshot()
 eco=null
 comparison="";route=key;extended=false;step=0;mode='facts';fact='';auto=false;selected=key==='rag'?theme:''
 $('filter').value='all';ui()
}
function showFact(i){if(eco)return openEco(eco.lang,eco.r,i);remember();fact=fact===i?'':i;auto=false;ui()}
// 在原三维坐标中计算包围盒，只移动镜头。按视口预留文字空间。
function frameIds(ids,save=true){
 const list=ids.map(i=>nodes[i]).filter(Boolean)
 if(!list.length)return
 if(save)remember()
 const rot=orient(target),inv=rot.clone().invert(),lo=new V(Infinity,Infinity,Infinity),hi=lo.clone().negate()
 const xyz=list.map(n=>n.pos.clone().applyQuaternion(inv))
 for(const p of xyz){lo.min(p);hi.max(p)}
 const mid=lo.add(hi).multiplyScalar(.5)
 target.c.copy(mid).applyQuaternion(rot)
 const marginX=Math.max(80,X-90),marginY=Math.max(95,H*.5-152)
 target.s=Math.max(.0001,...xyz.map(p=>{
  const v=p.sub(mid)
  return unit*(Math.max(Math.abs(v.x)/marginX,Math.abs(v.y)/marginY)+(flat?0:v.z/(H*.5*camera.projectionMatrix.elements[5])))
 }),...list.map(n=>n.scale*1.82))
 auto=false;ui()
}
function fit(save=true){frameIds(visibleIds().flatMap(i=>[byId(i).a,byId(i).b]),save)}
function pair(){const e=byId(fact);frameIds([e.a,e.b])}
function card(e){
 const num=route?review.routes[route].indexOf(e.id)+1:0
 const title='<span style="--tone:'+tones[e.kind][0]+'"><span class="num">'+(num?String(num).padStart(2,'0')+' · ':'')+(e.display==='link'?tones[e.kind][1]:'')+'</span><br>'+(e.display==='link'?'':'<small>仅说明 · </small>')+U[e.a].label+' <b>'+e.v+'</b> '+U[e.b].label+(e.suffix||'')+'</span>'
 return btn(e.id,title,'fact','card'+(fact===e.id?' chosen':''))
}
function ui(){
 styleMode()
 over='';$('tip').hidden=true
 $('back').disabled=!stack.length
 $('flat').textContent=flat?'2D':'3D'
 $('routes').innerHTML=btn('~dev','软件开发','fly',focus==='~dev'&&!eco?'on':'')+btn(eco&&!eco.family?eco.lang:'python','语言生态','eco',eco&&!eco.family?'on':'')+btn('spring','Spring 家族','family',eco?.family?'on':'')+Object.entries(routes).filter(([id])=>['database','attention'].includes(id)).map(([k,v])=>btn(k,v[0],'route',k===route?'on':'')).join('')
 $('trail').innerHTML=focus==='@'?'计算宇宙':viewPath(focus).filter(i=>i!==theme).map(i=>btn(i,U[i].label)).join(' › ')
 $('trail').title=U[focus].path.slice(1).map(i=>U[i].label).join(' › ')
 $('scope').innerHTML='<small>探索位置 · '+(flat?'正投影':'三维透视')+'</small><b>'+(route?routes[route][0]:comparison?'边界对照':focus==='@'?'计算宇宙':U[focus].label)+'</b>'
 $('routebar').hidden=!route
 $('modes').style.display=eco?'none':''
 $('filter').style.display=eco?'none':''
 if(eco?.family){
  $('scope').innerHTML='<small>原位高亮 · 7 个项目与模块</small><b>Spring 家族</b>'
  $('panel').innerHTML=familyPanel();$('panel').scrollTop=0;drawSoon();return
 }
 if(eco){
  $('scope').innerHTML='<small>语言生态 · '+(eco.edge?'单条事实':'位置高亮')+'</small><b>'+U[eco.lang].label+'　/　'+(DATA.roles[eco.r]||'全部')+'</b>'
  $('panel').innerHTML=ecoPanel();$('panel').scrollTop=0;drawSoon();return
 }
 let html=''
 if(route){
  $('routebar').innerHTML='<div class="row"><b>'+routes[route][0]+'</b> <small id="visibleCount"></small> '+btn('fit','看全线','op')+btn('close','退出 ×','op')+'</div>'
  html='<span class="tag">'+routes[route][0]+'　/　'+(mode==='flow'?'按步观察':'主题观察')+'</span><h2>'+questions[route]+'</h2><p class="lead">'+routes[route][1]+'</p><small>点事实查依据、聚焦两端。看全线可找回视野外的参与者。</small>'
 }
 if(route&&mode==='flow')html+=flowPanel()
 if(route&&mode==='off')html+='<div class="note">先看空间。哪些对象在同一局部，哪些跨越了领域？再切到技术关系核对。</div>'
 if(!route&&!selected)html+=comparison?comparePanel():overview()
 if(route&&mode!=='flow')html+=stages().length?'<p>'+btn('flow','观察传递过程 →','mode','action')+'</p>':'<p>箭头表示卡片中的技术联系，序号便于对照，不表示执行顺序。</p>'
 if(fact){
  const e=byId(fact)
  html+='<div class="note">'+sentence(e)+'<p>'+e.note+'<br>'+e.why+'</p><small>'+refs(e)+'</small><p>'+[e.a,e.b].map(i=>btn(i,U[i].label)).join(' ')+'</p>'+(e.display==='link'?btn('pair','聚焦两端','op','action'):'')+' '+btn('clear','收起事实','op')+'</div>'
 }
 if(route){
  const ids=[...new Set(visibleIds().flatMap(i=>[byId(i).a,byId(i).b]))]
  html+='<p style="display:flex;gap:5px;flex-wrap:wrap">'+ids.map(i=>btn(i,U[i].label)).join('')+'</p>'
  if(mode!=='flow'){
   if(route==='rag')html+=btn('expand',extended?'收起模型背景':'＋ 追溯 BERT 与 Transformer','op')
   const shown=visibleIds().map(byId).filter(e=>mode==='off'||$('filter').value==='all'||kinds[e.kind]===$('filter').value)
   html+=shown.map(card).join('')||'<p>此主题没有该类关系，请选择全部联系。</p>'
  }
  html+='<hr>'
 }
 if(selected==="~dev"&&!route)html=softwareHome()
 else if(selected&&regions[selected]){
  const r=regions[selected]
  html+='<span class="tag">导航区域 · 无实体归属</span><h2>'+r.label+'</h2><p class="lead">'+r.summary+'</p><p>'+r.detail+'</p>'+btn(selected,'居中观察')+'<h3>区域内的独立体系</h3>'+regionButtons(r.members)+observations(selected)+'<hr>'+btn('all','返回全域','op')
 }else if(selected){
  if(route&&selected!==theme)html+='<div id="picked">'+btn('summary','↑ 主题与路线','op')+'</div>'
  const u=U[selected],go=next[selected]
  if(!route)html+='<div class="path">'+u.path.slice(1,-1).filter(k=>k!==theme).map(k=>btn(k,U[k].label)).join(' › ')+'</div>'
  html+='<span class="tag">'+(u.members.length?'可展开 · '+u.members.length+' 个入口':'知识对象')+'</span><h2>'+u.label+'</h2><p class="lead">'+(u.guide?.[0]||u.summary)+'</p><p>'+(u.guide?.[1]||u.detail||'')+'</p>'
  if(selected!==theme)html+=(go?btn(go,'靠近 '+U[go].label+' ↗','fly','action')+' ':'')+btn(selected,'居中观察')
  if(!route)html+=ecoEntry(selected)
  if(!route&&u.members.some(k=>languageHint(k)))html+='<p><small>名称下方标注已收录的语言示例，可能还有其他支持。</small></p>'
  html+=graphic(selected)
  if(u.guide?.[2])html+='<div class="note">'+u.guide[2]+'</div>'
  if(areas[selected])html+='<p>'+areas[selected].placement+'</p>'+btn(selected+'|'+areas[selected].peer,'对照 · '+U[areas[selected].peer].label,'compare')
  if(!route)html+=observations(selected)
  const adjacent={'app-frameworks':['Spring MVC 负责 Web 请求，Boot 可替它完成配置。',['spring-mvc','api-design']],web:['处理请求的服务端框架可在应用框架中找到。',['web-frameworks']],packages:['Cargo 负责 Rust 项目构建和包管理。',['cargo']],cargo:['从包管理体系对照其他工具与注册服务。',['packages','crates']], 'dev-tools':['测试与版本控制保留工程背景。',['test-frameworks','version-control']], 'api-design':['选择具体技术实现端点。',['fastapi','gin-go','aspnet']],'web-frameworks':['Boot 可自动配置 MVC。',['spring-boot']],'spring-mvc':['比较其他服务端 Web 框架。',['web-frameworks']],assembly:['同样使用 JVM，可以分别看测试与数据访问。',['junit','mybatis']],'software-testing':['运行测试与构建项目是不同工作。',['build-tools']],'container-tools':['比较另一种隔离方式。',['virtualization']],'persistence':['沿数据访问继续看数据库怎样管理记录。',['dbms']]}[selected]
  if(adjacent&&!route)html+='<h3>在其他体系中查看</h3><p>'+adjacent[0]+'</p>'+regionButtons(adjacent[1])
  if(!route&&focus==='@')html+=btn('all','返回入口列表','op')
  const relevant=E.filter(e=>e.a===selected||e.b===selected)
  if(u.members.length===1)html+='<p>此处只收录一个分支，不能据此概括整个体系。</p>'
  if(u.members.length)html+='<h3>继续探索</h3>'+u.members.map(i=>btn(i,'<i>'+(i===theme?'主题':'↗')+'</i>'+U[i].label,'fly','card')).join('')
  if(relevant.length)html+='<details '+(mode!=='off'||fact?'open':'')+'><summary>技术联系 · '+relevant.length+'</summary><small>选择事实查看依据，聚焦两端可在原位置对照。</small>'+relevant.map(card).join('')+'</details>'
  html+='<hr><details><summary>知识依据与准入复核</summary><p>'+u.summary+' '+u.detail+'</p><p>'+(review.decisions[selected]===u.detail?u.origin:review.decisions[selected]||'继承上版候选，尚未逐项复审。')+'</p>'+refs(u)+'</details>'
 }
 $('panel').innerHTML=html;$('panel').scrollTop=0;drawSoon()
}
const ops={panorama:()=>{home();independent=!independent;tab='guide';ui()},all:()=>home(),fit,pair,summary:()=>{$('panel').scrollTop=0},expand:()=>{extended=!extended;fact='';ui()},detail:()=>frameIds(stage().slice(0,2)),pause:()=>{paused=!paused;ui()},close:()=>restore(prior),clear:()=>{fact='';ui()}}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(b){
  const {fly:i,route:k,fact:j,op}=b.dataset
  if(b.dataset.tab){tab=b.dataset.tab;ui()}
  if(b.dataset.compare)compare(b.dataset.compare)
  if(b.dataset.inspect)inspect(b.dataset.inspect)
  if(b.dataset.mode)changeMode(b.dataset.mode)
  if(b.dataset.step!==undefined){step=+b.dataset.step;clock=0;fact='';ui()}
  if(i){if($('results').contains(b))$('query').blur();fly(i)}
  if(k){
   const previous=route
   start(k)
   if(k!==previous)fit(false)
  }
  if(j){showFact(j);if(fact&&mode==='off'){mode='facts';$('filter').value='all';ui()}}
  if(op)ops[op]()
 }
 if(e.target!==$('query'))$('results').innerHTML=''
})
$('query').oninput=e=>{
 const q=e.target.value.trim().toLowerCase()
 const matches=Object.values(U).filter(u=>u.id!=='@').map(u=>[u.id,Math.min(...[u.id,u.name,u.label,...(u.aliases||[])].map(t=>t===e.target.value.trim()?-2:t.toLowerCase()===q?-1:t.toLowerCase().includes(q)?t.toLowerCase().indexOf(q):Infinity))]).filter(a=>isFinite(a[1])).sort((a,b)=>a[1]-b[1]||Number(U[b[0]].aliases.includes(e.target.value.trim()))-Number(U[a[0]].aliases.includes(e.target.value.trim())))
 $('results').innerHTML=q?(['spring','spring 家族','spring 技术体系'].includes(q)?btn('spring','Spring 家族 · 跨区域观察','family'):'')+matches.slice(0,18).map(([i])=>btn(i,(i===theme?'主题 · RAG · ':'')+U[i].label)).join('')||'<p>　当前样本未收录</p>':''
}
$('query').onfocus=$('query').oninput
document.onkeydown=e=>{
 if(e.key==='Escape'){$('results').innerHTML='';$('query').blur();if(eco)restore(eco.origin);else if(route)restore(prior);else if(selected||comparison)home()}
 if(e.key==='Enter'&&e.target===$('query'))$('results').querySelector('button')?.click()
 if(e.key==='/'&&e.target!==$('query')){e.preventDefault();$('query').focus();$('query').select()}
}
$('filter').onchange=()=>{fact='';ui()}
$('flat').onclick=()=>{remember();flat=!flat;tilted=false;updateLayout();target.y=target.p=0;ui()}
$('labels').onclick=()=>{$('labels').classList.toggle('on',labels=!labels);drawSoon()}
$('home').onclick=()=>home()
$('back').onclick=()=>restore(stack.pop())
$('reset').onclick=()=>home(true)
$('plus').onclick=()=>zoom(.65)
$('minus').onclick=()=>zoom(1.54)
$('up').onclick=()=>{const i=nodes[focus]?.parent?.id;if(independent&&regions[i])return home();if(i)fly(i);else $('home').click()}
window.onresize=resize
resize();updateLayout();ui()
