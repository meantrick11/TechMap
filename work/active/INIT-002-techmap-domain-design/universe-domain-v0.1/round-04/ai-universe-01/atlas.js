const btn=(id,text,action='open',cls='')=>'<button class="'+cls+'" data-'+action+'="'+id+'">'+text+'</button>'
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
const refs=urls=>urls.map((url,i)=>'<a rel="noopener" href="'+esc(url)+'" target="_blank">'+(i+1)+' · '+esc(new URL(url).hostname.replace('www.',''))+'</a>').join('　')
function render(anchor,animate=true){
 const k=source(),u=U[k],g=u.guide,ids=kids(k),frame=scene(),selected=E.find(e=>e.id===S.rel)
 $('back').disabled=!historyStack.length
 $('up').disabled=k==='@'
 $('dim').textContent=S.flat?'2D':'3D'
 $('filter').value=S.filter
 $('context').classList.toggle('on',S.bg)
 $('routes').innerHTML=Object.entries(tours).map(([id,[name]])=>btn(id,name,'tour',S.tour===id?'on':'')).join('')
 $('crumb').innerHTML=u.path.map(i=>btn(i,esc(label(i)))).join(' › ')
 $('crumb').scrollLeft=9999
 $('scope').innerHTML='<small>'+(S.pair?'同屏比较 · '+S.pair.map(i=>kids(i).length).join(' + '):S.topic?'主题观察 · 论文路线':S.pick?'焦点观察 · '+frame.lines.length+' 条联系':'整体观察 · '+ids.length+' 个成员')+'</small><h1>'+esc(S.topic?'检索增强生成':label(k))+'</h1>'
 $('legend').innerHTML=S.tour||!S.bg?'':S.pair?S.pair.map((i,j)=>'<span style="color:'+palette[j]+'">● '+esc(label(i))+'</span>').join(''):S.pick?'<span>● 当前技术</span><span style="color:#ffcf88">→ 实际联系</span>':(groups[k]||[]).map(([title],i)=>'<span style="color:'+palette[i]+'">● '+title+'</span>').join('')
 $('guide').hidden=!S.tour
 if(S.tour){
  const name=S.tour,i=S.step,steps=tours[name][1].split(' ')
  $('guide').innerHTML='<div class="row">'+btn(-1,'‹','step')+'<div><small>'+tours[name][0]+'　'+(i+1)+' / '+steps.length+'</small><b>'+captions[name][i]+'</b></div>'+btn(1,i+1===steps.length?'结束':'下一步 →','step','cta')+btn(0,'×','exit')+'</div>'
 }
 const facts=S.topic||S.pair?frame.lines:filtered()
 const order=[...frame.lines,...facts.filter(e=>!frame.lines.includes(e))]
 const options=ids.filter(i=>kids(i).length)
 const intro=S.topic?'先查资料，再组织回答':g?g[0]:label(k)
 const role=parent(k)?label(parent(k)):'局部参考样本'
 let html='<div class="eyebrow">'+esc(role)+'　/　'+esc(label(k))+'</div><h2>'+esc(intro)+'</h2><p class="lead">'+esc(S.topic?'以 2020 年方案为例，DPR 式检索器查找候选段落，BART 结合段落和问题生成。金线表示具体技术采用和协作，箭头按动词阅读。':g?.[1]||u.summary)+'</p>'
 if(options.length>=2&&!S.topic&&!S.pick){
  const pair=S.pair||({nn:['SU016','transformer-family'],'macro-ai':['ml','SU066'],dl:['nn','mechanisms']}[k]||options)
  const select=j=>'<select aria-label="对照对象 '+(j+1)+'" id="pair'+j+'" style="width:47%;font-size:12px">'+options.map(i=>'<option value="'+i+'" '+(pair[j]===i?'selected':'')+'>'+esc(label(i))+'</option>').join('')+'</select>'
  html+='<div class="info"><small>同屏展开 · 比较两个整体</small><div class="row">'+select(0)+select(1)+'</div>'+btn('pair',S.pair?'更新对照':'并排探索','compare','card')+(S.pair?btn(k,'收起对照','open'):'')+'</div>'
 }
 if(S.pair)html+='<div class="row">'+S.pair.map((i,j)=>'<p style="color:'+palette[j]+'">'+esc(label(i))+' · '+esc(U[i].summary)+'</p>').join('')+'</div>'
 if(!S.pick&&!S.topic&&filtered().length)html+=btn(k,'◎　观察 '+esc(label(k))+' 的联系','inspect','card')
 if(S.pick||S.topic)html+='<div class="row action">'+btn(S.place,'返回整体','whole')+(ids.length?btn(k,'进入内部 →','enter','cta'):'')+'</div>'
 if(k==='SU064'&&!S.topic)html+=btn('rag','查看原始 RAG 路线 →','tour','card')
 if(selected){
  html+='<div class="info"><small>技术事实 · '+selected.id+'</small><h3>'+esc(label(selected.a))+' → '+esc(label(selected.b))+'</h3><p>'+esc(selected.v)+'。'+esc(selected.note)+'</p><small>'+refs(selected.refs)+'</small><div class="row action">'+btn(selected.a,'起点')+btn(selected.b,'终点')+'</div></div>'
 }
 html+=graphic(k)
 if(!S.pick&&!S.topic&&!S.pair&&ids.length){
  const quick={'macro-ai':'ml',ml:'dl',dl:'nn',nn:'SU016',SU016:'resnet','transformer-family':'encoder-decoder-transformer'}
  if(quick[k])html+='<div class="row action">'+btn(quick[k],'继续探索 · '+label(quick[k])+' →','open','cta')+'</div>'
 }
 if(order.length)html+='<hr><h3>技术联系 <small>　点开查看条件与来源</small></h3>'+order.map((e,i)=>btn(e.id,(i<frame.lines.length?'<small>'+(i+1)+'　</small>':'')+esc(label(e.a))+' <b>'+esc(e.v)+'</b> '+esc(label(e.b)),'fact','card'+(S.rel===e.id?' current':''))).join('')
 if(S.pick&&!order.length)html+='<p>当前筛选下没有已收录的直接联系。</p>'
 const details=[g?u.summary:'',g?.[2],u.detail!==u.summary?u.detail:''].filter(Boolean)
 if(details.length)html+='<hr><h3>进一步理解</h3>'+details.map(t=>'<p>'+esc(t)+'</p>').join('')
 if(u.refs.length)html+='<small>研究依据　'+refs(u.refs)+'</small>'
 if(ids.length)html+='<hr><h3>内部探索 · '+ids.length+'</h3>'+ids.map(i=>btn(i,'<span>'+(kids(i).length||'↗')+'</span>'+esc(label(i)),'open','card')).join('')
 html+='<hr><small>AI 参考样本 · 候选知识<br>浅色小点提示邻域，带环节点可展开。<br>先选中看联系，双击进入内部。</small>'
 $('panel').innerHTML=html
 $('panel').scrollTop=0
 paint(anchor,animate)
}
function save(){historyStack.push(structuredClone(S))}
function openUnit(id,focus=false,keep=false){
 if(!U[id])return
 if(!keep)save()
 const local=!focus&&kids(id).length
 S.place=local?id:parent(id)||'@'
 S.pick=local?null:id
 S.rel=null;S.topic=false;S.pair=null
 S.cam={...resetCam(),yaw:S.cam.yaw,pitch:S.cam.pitch}
 if(!keep)S.tour=null
 render(id)
}
function goStep(key,i){
 const steps=tours[key][1].split(' ')
 if(i<0||i>=steps.length){exitTour();return}
 if(!S.tour)save()
 S.pair=null;S.tour=key;S.step=i;S.filter='all';S.cam=resetCam()
 if(key==='rag'&&i===0){
  S.place='SU064';S.pick=null;S.topic=true;S.rel=null;render('SU064');return
 }
 const id=steps[i]
 openUnit(id,['resnet','SU019','SU020','SU013','SU016','rag-2020','dpr','SU050'].includes(id)&&!(key==='architecture'&&id==='SU016'),true)
}
function exitTour(){if(S.tour)back()}
function back(){
 if(historyStack.length){const old=source();S=historyStack.pop();render(old)}
}
function whole(){
 if(S.tour){exitTour();return}
 if(S.pick||S.rel||S.pair)openUnit(S.place)
}
function up(){
 if(S.tour)return exitTour()
 if(S.pair)return whole()
 const p=S.pick?S.place:parent(S.place)
 if(p)openUnit(p)
}
function fact(id){
 const e=E.find(x=>x.id===id)
 if(!e)return
 if(!S.topic&&!S.pick&&!S.pair&&!relevant(e,S.place)){
  save();S.pick=e.a;S.place=parent(e.a)
 }
 S.rel=S.rel===id?null:id
 render(null,false)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!e.target.closest('.search'))$('results').replaceChildren()
 if(!b)return
 const d=b.dataset
 if(d.compare){
  const pair=[$('pair0').value,$('pair1').value]
  if(pair[0]===pair[1]){$('pair1').setCustomValidity('请选择另一个整体');$('pair1').reportValidity();return}
  save();S.tour=null;S.pair=pair;S.cam=resetCam();S.rel=null;render()
 }else if(d.open){openUnit(d.open,!!b.closest('#results'));$('query').value='';$('query').blur();$('results').replaceChildren()}
 else if(d.inspect)openUnit(d.inspect,true)
 else if(d.enter)openUnit(d.enter)
 else if(d.whole)whole()
 else if(d.tour){$('results').replaceChildren();$('query').value='';$('query').blur();goStep(d.tour,0)}
 else if(d.step)goStep(S.tour,S.step+Number(d.step))
 else if(d.exit)exitTour()
 else if(d.fact)fact(d.fact)
 else if(b.id==='back')back()
 else if(b.id==='up')up()
 else if(b.id==='reset'){S.cam=resetCam();paint()}
 else if(b.id==='home'){openUnit('macro-ai');S.cam=resetCam();paint()}
 else if(b.id==='dim'){S.flat=!S.flat;render()}
 else if(b.id==='context'){S.bg=!S.bg;render()}
 else if(b.id==='plus'||b.id==='minus')zoom(b.id==='plus'?1.2:.83)
})
$('filter').onchange=e=>{S.filter=e.target.value;S.rel=null;render()}
$('query').oninput=e=>{
 const q=e.target.value.trim().toLowerCase()
 const results=Object.values(U).filter(u=>[u.name,u.label,u.id,...u.aliases].join(' ').toLowerCase().includes(q)).sort((a,b)=>Number(b.label.toLowerCase()===q)-Number(a.label.toLowerCase()===q))
 $('results').innerHTML=q?(q==='rag'?btn('rag','主题观察 · RAG','tour'):'')+(results.map(u=>btn(u.id,esc(u.label)+'<br><small>'+esc(u.path.slice(1,-1).map(label).join(' › '))+'</small>')).join('')||'未收录'):''
}
document.onkeydown=e=>{
 if(e.key==='Escape'){$('results').replaceChildren();$('query').blur();return}
 if(e.target===$('query')){if(e.key==='Enter')$('results').firstElementChild?.click();return}
 if(e.key==='/'){e.preventDefault();$('query').focus()}
 if(e.key==='Enter'&&e.target.dataset.id)openUnit(e.target.dataset.id,!e.shiftKey)
 if(e.key==='Enter'&&e.target.dataset.rel)fact(e.target.dataset.rel)
}
let last={},wheelLock=0
function zoom(factor,point){
 const now=performance.now()
 if(point&&now<wheelLock)return
 const c=S.cam
 c.z=Math.max(.56,Math.min(3,c.z*factor))
 if(point&&c.z>=1.56&&factor>1){
  const nearest=[...prev].filter(([id])=>kids(id).length&&kids(S.place).includes(id)).sort((a,b)=>dist(a[1])-dist(b[1]))[0]
  function dist([x,y]){return Math.hypot(x-point[0],y-point[1])}
  const id=S.pick&&kids(S.pick).length?S.pick:nearest&&dist(nearest[1])<135?nearest[0]:null
  if(id){wheelLock=now+520;openUnit(id);return}
 }
 if(point&&c.z<=.62&&factor<1&&source()!=='@'){wheelLock=now+520;up();return}
 paint()
}
map.onwheel=e=>{e.preventDefault();const r=map.getBoundingClientRect();zoom(Math.exp(-e.deltaY*.0016),[e.clientX-r.left,e.clientY-r.top])}
map.onpointerdown=e=>{
 drag={x:e.clientX,y:e.clientY,c:{...S.cam},id:e.target.closest('.node')?.dataset.id,rel:e.target.closest('.edge')?.dataset.rel,pan:S.flat||e.shiftKey||e.button===1}
 map.setPointerCapture(e.pointerId)
}
map.onpointermove=e=>{
 if(!drag)return
 const dx=e.clientX-drag.x,dy=e.clientY-drag.y,c=drag.c
 if(Math.hypot(dx,dy)<4&&!drag.moved)return
 drag.moved=true
 if(drag.pan){S.cam.x=c.x+dx;S.cam.y=c.y+dy}
 else{S.cam.yaw=c.yaw+dx*.007;S.cam.pitch=Math.max(-1.25,Math.min(1.25,c.pitch+dy*.006))}
 paint()
}
map.onpointercancel=()=>drag=null
map.onpointerup=e=>{
 if(!drag)return
 const {id,rel,moved}=drag;drag=null
 if(moved)return
 if(rel)return fact(rel)
 const now=performance.now()
 if(now-last.time<350&&Math.hypot(last.x-e.clientX,last.y-e.clientY)<7&&last.id&&kids(last.id).length){
  const k=last.id;last={};if(S.pick===k)historyStack.pop();openUnit(k);return
 }
 last={id,time:now,x:e.clientX,y:e.clientY}
 if(id)openUnit(id,true)
 else whole()
}
new ResizeObserver(()=>paint()).observe(map)
const start=location.hash.slice(1)
if(Object.hasOwn(tours,start))goStep(start,0)
else if(Object.hasOwn(U,start))openUnit(start,kids(start).length===1)
else render(null,false)
