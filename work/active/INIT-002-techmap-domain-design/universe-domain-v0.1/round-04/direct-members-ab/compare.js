// 仅切换数据管理视图。身份留在原快照中，未进入本版的对象不生成代理星体。
const trial={...base,units:{...base.units,...delta.units},sources:{...base.sources,...delta.sources},
 cardOwners:{...base.cardOwners,...delta.cardOwners}}
for(const i in changes)if(!delta.units[i])delete trial.units[i]
const dm='data-management', dialog=$('compare')
let counterpart=null
function topicButton(t,u){
 return '<button data-topic="'+t.id+'">'+esc(t.label+' · 见'+u.label+'卡片')+'</button>'
}
function notesFor(u){
 if(data!==trial||!changes[u.id])return ''
 return u.topics.map(t=>{
  const v=base.units[t.id]
  return '<details class="topic" id="note-'+t.id+'"><summary>'+esc(v.label)+' · 内部知识</summary><p>'+esc(v.summary)+'</p><p>'+esc(v.card)+'</p><small>'+esc(v.id)+'</small></details>'
 }).join('')
}
function includesTerm(u,q){
 return u&&[u.id,u.name,u.label,...u.aliases].some(v=>v.toLowerCase().includes(q))
}
function outside(q){
 const other=data===base?trial:base
 const ids=Object.keys(changes).filter(i=>!data.units[i]&&!changes[i].host&&includesTerm(other.units[i],q))
 if(!ids.length)return ''
 return '<div class="notice">本版未展开'+ids.map(i=>'<button data-review="'+i+'">'+esc(other.units[i].label)+' · '+changes[i].action+'</button>').join('')+'</div>'
}
function switchTo(version,id){
 const isB=version==='B',to=isB?trial:base,from=isB?base:trial
 const host=changes[id]?.host
 const target=id===root||to.units[id]?id:host||from.units[id].path.slice().reverse().find(k=>to.units[k])||dm
 data=to
 U={...data.units,[root]:U[root]}
 $('a').setAttribute('aria-pressed',String(!isB))
 $('b').setAttribute('aria-pressed',String(isB))
 // 上一层可能只在另一版存在，避免从失效节点计算退出动画。
 if(!U[current])current=root
 enter(target)
 counterpart=null
 if(target!==id){
  const u=from.units[id],c=changes[id]
  counterpart={id,target}
  panel.innerHTML='<div class="notice"><b>'+esc(u.label)+' · '+(isB?c.action:'仅 B 新增')+'</b><p>'+esc(c.reason)+'</p>'+
   '<small>'+(host?'已定位至说明所在卡片':'本版无该星体，已返回最近的共同上级')+'</small>'+
   '<button data-review="'+id+'">查看两版路径与依据</button></div>'+panel.innerHTML
  if(host)$('note-'+id).open=true
 }
}
function toggleVersion(v){
 if((data===trial)===(v==='B'))return
 switchTo(v,counterpart?.target===selected?counterpart.id:selected)
}
$('a').onclick=()=>toggleVersion('A')
$('b').onclick=()=>toggleVersion('B')
function pathText(view,id){
 return view.units[id]?.path.map(k=>view.units[k].label).join(' › ')||'—'
}
function showChanges(only){
 if(only&&!changes[only])only=null
 const filters=['全部','成员调整','新增','候选迁移','内部表达','暂缓','归属待审','保留']
 dialog.innerHTML='<div class="controls row"><b>数据管理 · A / B</b><select aria-label="按处置筛选" id="action">'+
  filters.map(x=>'<option>'+x+'</option>').join('')+'</select><input id="findChange" aria-label="查找变化" placeholder="名称、别名、ID 或路径"><small id="total"></small><button id="closeCompare">关闭</button></div><div id="results"></div>'
 const find=$('findChange'),sel=$('action')
 function render(){
  const q=find.value.trim().toLowerCase()
  const ids=Object.keys(changes).filter(i=>{
   const u=base.units[i]||trial.units[i]
   return (!only||i===only)&&(sel.value==='全部'||sel.value===changes[i].action)&&
    (includesTerm(u,q)||[pathText(base,i),pathText(trial,i),changes[i].reason].join(' ').toLowerCase().includes(q))
  })
  $('total').textContent=ids.length+' 项'
  $('results').innerHTML=ids.map(i=>{
   const a=base.units[i],b=trial.units[i],u=b||a,c=changes[i]
   const route=c.host?'卡片 · '+pathText(trial,c.host):b?pathText(trial,i):c.action
   const before=a?.members.map(k=>base.units[k].label).join('、')||'无'
   const after=b?.members.map(k=>trial.units[k].label).join('、')||'无'
   return '<article><div class="row"><b>'+esc(u.label)+'</b><span class="accent">'+c.action+'</span><small>'+i+'</small></div>'+
    '<p>A　'+esc(pathText(base,i))+'</p><p>B　'+esc(route)+'</p>'+
    (before!==after?'<p class="muted">A 成员　'+esc(before)+'<br>B 成员　'+esc(after)+'</p>':'')+
    '<p>'+esc(c.reason)+'</p><div class="row">'+
    (a?'<button data-view="A" data-id="'+i+'">定位 A</button>':'')+
    (b||c.host?'<button data-view="B" data-id="'+i+'">'+(c.host?'查看 B 卡片':'定位 B')+'</button>':'')+
    '</div><details><summary>原理与来源</summary><p>'+esc(u.summary)+'</p>'+u.sourceIds.map(k=>'<a target="_blank" rel="noreferrer" href="'+esc(trial.sources[k])+'">'+esc(k)+'</a>').join('')+'</details></article>'
  }).join('')||'<article>无匹配项</article>'
  dialog.scrollTop=0
 }
 if(only)find.value=only
 find.oninput=()=>{only=null;render()}
 sel.onchange=()=>{only=null;find.value='';render()}
 $('closeCompare').onclick=()=>dialog.close()
 dialog.onclick=e=>{
  const b=e.target.closest('[data-view]')
  if(b){dialog.close();switchTo(b.dataset.view,b.dataset.id)}
 }
 dialog.showModal()
 render()
}
$('list').onclick=()=>showChanges(null)
document.addEventListener('click',e=>{
 const link=e.target.closest('[data-review]')
 if(link)showChanges(link.dataset.review)
 const hit=e.target.closest('[data-topic]')
 if(hit){
  const id=hit.dataset.topic
  switchTo('B',id)
  $('note-'+id).scrollIntoView({block:'nearest'})
 }
})
