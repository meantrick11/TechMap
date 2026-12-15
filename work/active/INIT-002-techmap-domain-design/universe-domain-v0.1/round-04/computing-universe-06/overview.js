const {areas,mapping}=DATA
const contrasts=[
 ['ui-web','web-fullstack','已有 React，为什么还会用 Next.js？'],
 ['app-frameworks','test-frameworks','运行应用和验证其行为，各自需要什么？'],
 ['persistence','dbms','映射对象与管理数据分别由谁负责？'],
 ['virtualization','container-tools','虚拟机与容器隔离什么？'],
 ['languages','runtime','一门语言只能在一种环境运行吗？'],
 ['web','spring','为什么 Spring MVC 出现在 Spring 内？'],
 ['~dev','~systems','做出软件和调度机器有什么不同？'],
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
 const keys={'~dev':['compile','shared','app'],languages:['compile','shared','pythoncase'],'java-language':['compile','shared','app'],javac:['compile'],kotlin:['shared'],jvm:['compile','shared'],web:['app'],'jvm-apps':['app'],spring:['app'],'spring-boot':['app'],python:['pythoncase'],pytorch:['pythoncase'],'dl-frameworks':['pythoncase']}[id]||[]
 return keys.length?'<h3>选择观察问题</h3>'+keys.map(k=>btn(k,questions[k],'route','card')).join(''):''
}
// 这些简介只控制远景阅读，不产生新的知识父级。
const atlas=[
 ['macro-math','描述结构、变化和不确定性'],
 ['foundations','计算的边界、求解步骤与数据组织'],
 ['macro-hardware','电路、处理器与指令执行'],
 ['~systems','资源管理、隔离、并行与多机协调'],
 ['~dev','语言、应用框架、构建与工程实践'],
 ['macro-network','设备寻址、通信与数据传输'],
 ['data-management','组织、保存与访问数据'],
 ['ir','从资料中找出相关内容'],
 ['macro-ai','学习、感知、推理与决策'],
 ['~visual','成像、视觉表达与人的操作'],
 ['~trust','保护系统、控制访问与数据使用']
]
let independent=false
function overview(){
 const tabs='<div class="switch">'+[['guide','全域'],['browse','领域树'],['audit','对照']].map(([k,t])=>btn(k,t,'tab',tab===k?'on':'')).join('')+'</div>'
 if(tab==='audit')return tabs+'<h2>辨认技术边界</h2><p>将两个位置放进同一视野，比较它们各自解决的问题。</p>'+contrasts.map(([a,b,q])=>'<button class="pair" data-compare="'+a+'|'+b+'"><span>↗</span><strong>'+dot(a)+U[a].label+'　'+dot(b)+U[b].label+'</strong><small>'+q+'</small></button>').join('')+'<a href="../computing-universe-05/index.html" target="_blank">打开 Universe 05 ↗</a>'
 if(tab==='browse')return tabs+'<h2>知识聚合</h2><p>展开查看成员，点名称定位。〔 〕只标示地图位置。RAG 仅作主题入口。</p>'+U['@'].members.map(treeView).join('')+'<hr><a href="tree.md" target="_blank">完整树 ↗</a>　<a href="boundaries.md" target="_blank">局部审核依据 ↗</a>'
 if(independent)return tabs+btn('panorama','← 区域合览','op','action')+'<h2>25 个独立入口</h2><p>同一空间，直接标出知识整体。小屏会自动避让部分名称，可从下表进入。</p>'+U['@'].members.map(i=>btn(i,dot(i)+'<b>'+U[i].label+'</b><small>'+(U[i].guide?.[0]||U[i].summary)+'</small>','fly','atlas')).join('')
 return tabs+btn('panorama','查看 25 个独立入口 →','op','action')+'<h2>计算机技术全景</h2><p>选择一处靠近。〔 〕内是相邻体系的合览，展开后可分别进入各个领域。</p>'+atlas.map(([i,t])=>btn(i,dot(i)+'<b>'+(regions[i]?'〔'+U[i].label+'〕':U[i].label)+'</b><small>'+t+'</small>','fly','atlas')).join('')+
 '<h3>从一个问题出发</h3>'+['database','compile','attention'].map(k=>btn(k,questions[k],'route','card')).join('')+'<hr><a href="../computing-universe-05/index.html" target="_blank">对照 05 ↗</a>'
}
function comparePanel(){
 const ids=comparison.split('|')
 const note={'app-frameworks':'应用框架组织服务与组件，测试框架发现用例并报告结果。两者都可能跨语言使用。','~dev':'两个区域都能找到软件。左侧关注如何开发，右侧关注谁管理资源、如何组织计算。括号标示导航位置。','ui-web':'React 描述组件。Next.js 基于 React，进一步组织路由和服务端渲染。只做组件时也能单独使用 React。','jvm-apps':'Spring 帮助装配应用组件，JUnit 运行测试。共用一种语言不会使两者承担同一工作。',persistence:'MyBatis 把查询结果映射为应用对象。数据库负责执行查询和管理记录。',virtualization:'虚拟机可以运行来宾内核。普通 Linux 容器共享宿主内核，隔离进程等资源。',languages:'JVM 可执行来自多种语言的类文件。Python 也有多种实现。',web:'Web 以开发任务为主，Spring 以项目共同的编程模型为主。Spring MVC 是 Framework 的组成部分，同时也是服务端 Web 框架。'}[ids[0]]||areas[ids[0]].contrast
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
 if(eco)openEco(eco.lang,eco.r,eco.edge)
 else if(comparison)frameIds(comparison.split("|"),false)
 else if(route)fit(false)
 else if(anchor&&focus!=='@'){target.c.add(anchor.pos.clone().sub(prev));ui()}
 else ui()
}
function compare(key){
 remember();eco=null;auto=false;comparison=key;selected=route=fact='';focus='@';mode='off'
 frameIds(key.split('|'),false)
}
function home(reset=false){
 remember();eco=null;auto=false;selected=route=fact=comparison='';focus='@';mode='off';prior=null
 if(reset){independent=false;compact=true;flat=false;tab='guide';labels=true;$('labels').classList.add('on');$('query').value='';$('filter').value='all'}
 tilted=false;target=initial();updateLayout();ui()
}
$('wide').onclick=()=>toggleDistance(false)
$('tight').onclick=()=>toggleDistance(true)
$('angle').onclick=()=>{remember();tilted=!tilted;flat=false;target.y=tilted?.44:0;target.p=tilted?-.46:0;updateLayout();ui()}
