const {areas,mapping}=DATA
const contrasts=[
 ['languages','runtime','一门语言只能在一种环境运行吗？'],
 ['web','spring','为什么 Spring MVC 出现在 Spring 内？'],
 ['software','systems','做出软件和调度机器有什么不同？'],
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
function observations(id){
 const keys={software:['compile','shared','app'],languages:['compile','shared','pythoncase'],'java-language':['compile','shared','app'],javac:['compile'],kotlin:['shared'],jvm:['compile','shared'],web:['app'],'application-frameworks':['app'],spring:['app'],'spring-boot':['app'],python:['pythoncase'],pytorch:['pythoncase'],'dl-frameworks':['pythoncase']}[id]||[]
 return keys.length?'<h3>选择观察问题</h3>'+keys.map(k=>btn(k,questions[k],'route','card')).join(''):''
}
function overview(){
 const tabs='<div class="switch">'+[['guide','看边界'],['browse','领域树'],['audit','旧版对照']].map(([k,t])=>btn(k,t,'tab',tab===k?'on':'')).join('')+'</div>'
 if(tab==='audit')return tabs+'<h2>02 的入口去哪了？</h2><p><a href="../computing-universe-02/index.html" target="_blank">打开原版 02 ↗</a>　选择路径进入新版。</p>'+mapping.map(m=>btn(m.id,'<small>'+m.before+'</small><br>'+m.after.map(k=>U[k].label).join(' › '),'fly','card')).join('')
 if(tab==='browse')return tabs+'<h2>实际聚合树</h2><p>展开查看成员，点路径进入。RAG 仅作主题入口。</p>'+U['@'].members.map(treeView).join('')+'<hr><a href="tree.md" target="_blank">完整树 ↗</a>　<a href="boundaries.md" target="_blank">审核依据 ↗</a>'
 return tabs+'<span class="tag">COMPUTING UNIVERSE　/　03</span><h2>从软件出发</h2><p class="lead">左下看计算方法，右下看机器。靠近中间的软件星群，看看语言、框架和工具怎样分工。</p>'+regionButtons(['software','languages','web','spring'])+'<h3>比较相邻技术</h3>'+contrasts.map(([a,b,q])=>'<button class="pair" data-compare="'+a+'|'+b+'"><span>↗</span><strong>'+dot(a)+U[a].label+'　'+dot(b)+U[b].label+'</strong><small>'+q+'</small></button>').join('')+'<h3>更多观察</h3>'+['attention','index','skip'].map(k=>btn(k,routes[k][0],'route')).join(' ')
}
function comparePanel(){
 const ids=comparison.split('|')
 const note={languages:'JVM 可执行来自多种语言的类文件。Python 也有多种实现。',web:'Web 以开发任务为主，Spring 以项目共同的编程模型为主。Spring MVC 是 Framework 的组成部分，同时也是服务端 Web 框架。'}[ids[0]]||areas[ids[0]].contrast
 return '<span class="tag">边界对照　/　同一空间</span><h2>'+ids.map(i=>U[i].label).join(' 与 ')+'</h2><div class="note">'+note+'</div>'+ids.map(i=>'<h3>'+dot(i)+U[i].label+'</h3><p class="lead">'+U[i].summary+'</p><small>'+U[i].members.slice(0,5).map(k=>U[k].label).join(' · ')+'</small><p></p>'+btn(i,'靠近 '+U[i].label)+'<hr>').join('')+btn('all','返回全域','op')
}
function updateLayout(){
 for(const n of points){
  const anchor=world[n.path[0]].xyz,v=world[n.id].xyz
  const center=anchor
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
 const prev=anchor?.pos.clone()
 compact=value;updateLayout()
 if(comparison)frameIds(comparison.split("|"),false)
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
 if(reset){compact=true;flat=false;tab='guide';labels=true;$('labels').classList.add('on');$('query').value='';$('filter').value='all'}
 tilted=false;target=initial();updateLayout();ui()
}
$('wide').onclick=()=>toggleDistance(false)
$('tight').onclick=()=>toggleDistance(true)
$('angle').onclick=()=>{remember();tilted=!tilted;flat=false;target.y=tilted?.44:0;target.p=tilted?-.46:0;updateLayout();ui()}
