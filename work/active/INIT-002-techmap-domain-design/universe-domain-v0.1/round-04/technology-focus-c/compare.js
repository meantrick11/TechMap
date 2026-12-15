const dm='data-management', dialog=$('compare')
function snapshot(patch,previous){
 const units={...base.units}
 for(const i of Object.keys(changes))delete units[i]
 return {...base,units:{...units,...patch.units},sources:{...previous.sources,...patch.sources},
  cardOwners:{...base.cardOwners,...patch.cardOwners}}
}
const trial=snapshot(delta,base), focus=snapshot(extra,trial)
const versions={A:base,B:trial,C:focus}
const record=i=>focus.units[i]||trial.units[i]||base.units[i]
const dmRows=()=>data===focus?routes:data===trial?changes:{}
const hostOf=(view,id)=>view===base?null:view===trial?changes[id]?.host:routes[id]?.host
let counterpart=null
function topicButton(t,u){
 return '<button data-topic="'+t.id+'">'+esc(t.label+' · 见'+u.label+'卡片')+'</button>'
}
function notesFor(u){
 if(data===base||!routes[u.id])return ''
 return u.topics.map(t=>{
  const v=base.units[t.id]||trial.units[t.id]
  return '<details class="topic" id="note-'+t.id+'"><summary>'+esc(v.label)+' · 内部知识</summary><p>'+esc(v.summary)+'</p><p>'+esc(v.card)+'</p><small>'+esc(v.id)+'</small></details>'
 }).join('')
}
function includesTerm(u,q){
 return [u.id,u.name,u.label,...u.aliases].some(v=>v.toLowerCase().includes(q))
}
function outside(q){
 const ids=Object.keys(routes).filter(i=>!data.units[i]&&!hostOf(data,i)&&includesTerm(record(i),q))
 if(!ids.length)return ''
 return '<div class="notice">本版未展开'+ids.map(i=>'<button data-review="'+i+'">'+esc(record(i).label)+' · '+(dmRows()[i]?.action||'其他版本')+'</button>').join('')+'</div>'
}
function switchTo(version,id){
 const to=versions[version], host=hostOf(to,id)
 const origin=data.units[id]||record(id)
 const target=id===root||to.units[id]?id:host||origin.path.slice().reverse().find(k=>to.units[k])||dm
 data=to
 U={...to.units,[root]:U[root]}
 for(const v in versions)$(v.toLowerCase()).setAttribute('aria-pressed',String(version===v))
 if(!U[current])current=root
 enter(target)
 if(target!==id){
  const row=dmRows()[id]
  counterpart={id,target}
  panel.innerHTML='<div class="notice"><b>'+esc(record(id).label)+' · '+(row?.action||'本版未收录')+'</b><p>'+esc(row?.reason||'此身份在其他试验版本中加入。')+'</p>'+
   '<small>'+(host?'已定位至说明卡片':'已返回可用的共同上级')+'</small><button data-review="'+id+'">查看三版路径与依据</button></div>'+panel.innerHTML
  if(host)$('note-'+id).open=true
 }
}
function toggleVersion(v){
 if(data!==versions[v])switchTo(v,counterpart?.target===selected?counterpart.id:selected)
}
for(const v in versions)$(v.toLowerCase()).onclick=()=>toggleVersion(v)
function pathText(view,id){
 const host=hostOf(view,id)
 return (host?'卡片 · ':'')+(view.units[host||id]?.path.map(k=>view.units[k].label).join(' › ')||'—')
}
function showChanges(only){
 const filters=['全部',...new Set(Object.values(routes).map(r=>r.action))]
 dialog.innerHTML='<div class="controls row"><b>数据管理 · A / B / C</b><select aria-label="C 版处置" id="action">'+
  filters.map(x=>'<option value="'+x+'">C · '+x+'</option>').join('')+'</select><input id="findChange" aria-label="查找变化" placeholder="名称、别名、ID 或路径"><small id="total"></small><button id="closeCompare">关闭</button></div><div id="results"></div>'
 const find=$('findChange'),sel=$('action')
 function render(){
  const q=find.value.trim().toLowerCase()
  const ids=Object.keys(routes).filter(i=>(!only||only===i)&&(sel.value==='全部'||sel.value===routes[i].action)&&
   (includesTerm(record(i),q)||[...Object.values(versions).map(v=>pathText(v,i)),routes[i].reason].join(' ').toLowerCase().includes(q)))
  $('total').textContent=ids.length+' 项'
  $('results').innerHTML=ids.map(i=>{
   const u=record(i),r=routes[i]
   const paths=Object.entries(versions).map(([v,d])=>{
    const members=d.units[i]?.members.map(k=>d.units[k].label).join('、')
    const status=pathText(d,i)==='—'?(v==='B'?changes[i]?.action:v==='C'?r.action:null):null
    return '<p>'+v+'　'+esc(status||pathText(d,i))+'</p>'+(members?'<p class="muted">'+esc(members)+'</p>':'')
   }).join('')
   const links=Object.entries(versions).map(([v,d])=>d.units[i]||hostOf(d,i)?
    '<button data-view="'+v+'" data-id="'+i+'">'+(d.units[i]?'定位 ':'查看卡片 ')+v+'</button>':'').join('')
   return '<article><div class="row"><b>'+esc(u.label)+'</b><span class="accent">C · '+r.action+'</span><small>'+i+'</small></div>'+
    paths+(changes[i]?'<p class="muted">B · '+esc(changes[i].reason)+'</p>':'')+
    '<p>C · '+esc(r.reason)+'</p><div class="row">'+links+'</div><details><summary>原理与来源</summary><p>'+esc(u.summary)+'</p>'+
    u.sourceIds.map(k=>'<a target="_blank" rel="noreferrer" href="'+esc(focus.sources[k])+'">'+esc(k)+'</a>').join('')+'</details></article>'
  }).join('')||'<article>无匹配项</article>'
  dialog.scrollTop=0
 }
 if(only)find.value=only
 find.oninput=()=>{only=null;render()}
 sel.onchange=()=>{only=null;find.value='';render()}
 $('closeCompare').onclick=()=>dialog.close()
 dialog.onclick=e=>{
  const button=e.target.closest('[data-view]')
  if(button){dialog.close();switchTo(button.dataset.view,button.dataset.id)}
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
  switchTo(data===focus?'C':'B',id)
  $('note-'+id).scrollIntoView({block:'nearest'})
 }
})
