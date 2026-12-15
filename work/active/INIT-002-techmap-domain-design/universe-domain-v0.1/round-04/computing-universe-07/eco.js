// 语言只是观察焦点。复用事实端点，保持原导航位置。
let eco=null
const languagesOf=i=>Object.keys(DATA.profiles).filter(lang=>lang===i||DATA.profiles[lang].list.some(x=>x.i===i))
// 仅用于直接成员的可选提示，复用带有角色的候选观察记录。
const hints={}
for(const [lang,{list}] of Object.entries(DATA.profiles)){
 for(const x of list){
  if(DATA.profiles[x.i])continue
  const set=hints[x.i]??=new Set()
  set.add(lang==='java-language'?'Java':U[lang].label)
 }
}
function languageHint(id){
 return hints[id]?[...hints[id]].join(' · '):''
}
function softwareHome(){
 return '<span class="tag">SOFTWARE　/　07</span><h2>软件开发</h2>'+mapGuide(true)+
 '<div class="eco-entry">'+btn('python','观察语言生态　↗','eco','action') +btn('spring','Spring 家族','family','chip')+'</div>'+
 devEntries.map(([i,t])=>({web:'<h3>界面与服务</h3>','macro-programs':'<h3>程序表达与执行</h3>','dev-tools':'<h3>工具与工程方法</h3>'}[i]||'')+btn(i,dot(i)+'<b>'+U[i].label+'</b><small>'+t+'</small>','fly','atlas')).join('')+
 '<h3>快速对照</h3>'+regionButtons(['languages','web-frameworks','packages','orm'])+'<hr>'+btn('all','返回全域','op')
}
const devEntries=[
 ['macro-programs','语言、编译器、引擎与运行环境'],['paradigms','不同语言可以共享的编程思想'],
 ['web','浏览器界面、全栈与 HTTP API 设计'],['app-ui','移动与桌面界面，原生与跨平台'],
 ['app-frameworks','服务端请求、组件与应用生命周期'],['data-access','数据库接口、对象与 SQL 映射'],
 ['dev-tools','编辑、调试、构建与包管理'],['macro-software','需求、设计、测试、版本与集成']
]
const spring=DATA.family.members
function openFamily(){
 const origin=eco?.origin||snapshot()
 remember();route=comparison=fact='';mode='off';focus='~dev';selected='spring-boot'
 eco={lang:selected,family:true,r:-1,edge:'',origin}
 flat=auto=tilted=false;target.y=target.p=0
 frameIds(spring,false);ui()
}
function familyPanel(){
 let html='<div class="row"><span class="tag">跨区域观察</span>'+btn('exit','退出 ×','observe')+'</div><h2>Spring 家族</h2><p>高亮同一技术家族的不同职责。选择项目，回到它与同类技术相邻的位置。</p>'
 for(const [name,ids] of [['装配与启动',spring.slice(0,3)],['处理 Web 请求',spring.slice(3,4)],['访问数据',spring.slice(4)]]){
  html+='<h3>'+name+'</h3>'+ids.map(i=>btn(i,dot(i)+U[i].label+'<small>'+U[i].summary+'</small>','fly','atlas')).join('')
 }
 return html+'<hr>'+refs(DATA.family)
}
function ecoEntry(i){
 if(spring.includes(i))return '<div class="eco-entry">'+btn('spring','观察 Spring 家族 ↗','family','chip')+languagesOf(i).map(k=>btn(k,U[k].label+' 生态','eco','chip')).join('')+'</div>'
 if(i==='languages')return btn('python','按语言探索关联技术 →','eco','action')
 const langs=languagesOf(i)
 return langs.length?'<div class="eco-entry">'+langs.map(k=>btn(k,U[k].label+' 生态 ↗','eco','chip')).join('')+'</div>':''
}
function openEco(lang,r=-1,edge=''){
 const origin=eco?.origin||snapshot()
 remember()
 eco={lang,r,edge,origin}
 route=comparison='';fact=edge;mode=edge?'facts':'off';selected=lang;focus='~dev'
 auto=false;tilted=flat=false;target.y=target.p=0;$('filter').value='all'
 updateLayout()
 const ids=edge?[byId(edge).a,byId(edge).b]:[lang,...ecoList().map(x=>x.i)]
 frameIds(ids,false)
 target.s=Math.max(target.s,edge?.018:.12)
 ui()
}
const ecoList=()=>eco.family?spring.map(i=>({i})):DATA.profiles[eco.lang].list.filter(x=>eco.r<0||x.r===eco.r)
function ecoPanel(){
 const {lang,r,edge}=eco,profile=DATA.profiles[lang],list=ecoList()
 const title='<div class="row"><span class="tag">语言生态　/　'+profile.list.length+' 条联系</span>'+btn('exit','退出 ×','observe')+'</div>'
 const choose='<select id="language" aria-label="切换语言">'+Object.keys(DATA.profiles).map(k=>'<option value="'+k+'" '+(lang===k?'selected':'')+'>'+U[k].label+'</option>').join('')+'</select>'
 const filters='<div class="eco-entry">'+[-1,0,1,2,3,4].filter(n=>n<0||profile.list.some(x=>x.r===n)).map(n=>btn(n,n<0?'全部':DATA.roles[n],'role',n===r?'on':'')).join('')+'</div>'
 let result=title+choose+'<p>'+profile.description+'</p>'+filters
 if(edge){
  const e=byId(edge)
  result+='<div class="note">'+sentence(e)+'<p>'+e.note+'</p>'+refs(e)+'<p>'+regionButtons([e.a,e.b])+'</p>'+btn('clear','返回点亮范围','observe')+'</div>'
 }else result+='<small>选择一条联系查看两端与依据。点星体可回到它所属的体系。</small>'
 for(const [idx,name] of DATA.roles.entries()){
  const group=list.filter(x=>x.r===idx)
  if(!group.length)continue
  result+='<h3>'+name+'</h3>'+group.map(x=>btn(x.id,dot(x.i)+U[x.i].label+'<small>'+sentence(byId(x.id))+'</small>','edge','atlas'+(x.id===edge?' on':''))).join('')
 }
 return result+'<hr>'+btn(lang,'进入 '+U[lang].label+' 的知识位置')
}
document.addEventListener('change',e=>{if(e.target.id==='language')openEco(e.target.value)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const d=b.dataset
 if(d.family)openFamily()
 else if(d.eco)openEco(d.eco)
 else if(d.role!==undefined)openEco(eco.lang,Number(d.role))
 else if(d.edge)openEco(eco.lang,eco.r,d.edge===eco.edge?'':d.edge)
 else if(d.observe==='clear')openEco(eco.lang,eco.r)
 else if(d.observe==='exit')restore(eco.origin)
})
