import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'),base=read('../computing-universe-03/universe.json')
const old=JSON.parse(base),data=structuredClone(old),{U,E,world,review,areas}=data
const sources=JSON.parse(read('sources.json')),C=JSON.parse(read('../technology-focus-c/branch-c.json')).units
data.sha256=createHash('sha256').update(base).digest('hex')
const archived={},newIds=[],reuse=[],moves=[],regions=data.regions={}
function refs(keys){return keys.split(' ').map(k=>{assert(sources[k],k);return sources[k]})}
// 上级未通过时保留身份记录。导航区域单独建索引，不接收事实边。
for(const id of ['software','systems','application-frameworks']){
 assert(!E.some(e=>e.a===id||e.b===id))
 archived[id]={unit:U[id],review:review.decisions[id],area:areas[id],location:world[id]}
 delete U[id];delete world[id];delete areas[id];delete review.decisions[id]
}
function unit(id,label,en,summary,detail,keys){
 assert(!U[id]&&!archived[id],id)
 U[id]={id,label,name:label+' · '+en,aliases:[en],summary,detail,refs:refs(keys),members:[],origin:'04 候选'}
 newIds.push(id);review.decisions[id]=detail
}
function restoreC(id,keys){
 const n=C[id]
 unit(id,n.label,n.name,n.summary,n.card,keys)
 Object.assign(U[id],{name:n.name,aliases:n.aliases,origin:'数据管理 C · 04 复用'})
 reuse.push(id)
}
function revise(id,summary,detail,keys){
 const n=U[id];Object.assign(n,{summary,detail,refs:[...new Set([...refs(keys),...n.refs])]})
 if(n.guide)n.guide[1]=summary
 if(areas[id])Object.assign(areas[id],{why:summary,refs:n.refs})
 review.decisions[id]=detail
}
function region(id,label,aliases,summary,detail){
 regions[id]={id,label,aliases,name:label+' · 导航区域',summary,detail,members:[],scope:true}
}
region('~dev','软件开发',['软件','软件开发技术','Software'],'写程序、搭界面、接入数据和交付版本，各有自己的技术体系。','沿左侧认识编程语言与实现，上方比较 Web 和客户端界面，右侧看应用与数据访问，下面看构建和工程。这里只将相邻星系放在一起观察。')
region('~systems','系统与计算',['计算机系统','系统','Computer systems'],'谁分配资源，怎样让工作同时推进，多台机器怎样达成一致？','操作系统管理资源。并行计算可以发生在一台机器内，分布式计算还要面对网络与节点失效。这里也能比较虚拟机和容器。')
unit('jvm-apps','JVM 应用框架','JVM application frameworks','围绕 JVM 应用，比较框架怎样装配组件、配置依赖并启动服务。','Spring 家族以 Framework 为核心，Quarkus 与 Micronaut 可比较构建期处理方式。能在 JVM 使用的测试包不因此纳入。原生构建等其他执行目标仍然成立。','spring quarkus micronaut')
U['jvm-apps'].aliases.push('应用开发框架')
revise('web','从浏览器呈现页面，到服务端处理请求，再看同时参与两端的框架。','HTML 表达文档结构，CSS 负责样式。JavaScript 留在语言体系，HTTP 留在网络协议。这里只展开有独立比较价值的开发路线。','web ui html css')
revise('ui-web','声明式界面如何随状态变化？比较 React 的组件库、Vue 的响应式更新、Angular 的整合能力与 Svelte 的编译方式。','以 Web 界面开发为共同问题。组件、指令与普通 API 留在详情。React 也有跨 Web 的用途。','ui react vue angular svelte')
unit('angular','Angular','Angular framework','将组件、模板和依赖注入组织在统一的 Web 框架中。','常用的路由等能力可由官方工具提供，适合与只负责视图的库对照。','angular')
unit('svelte','Svelte','Svelte framework','用编译器把组件描述转换为更新界面的代码。','其主要对象是界面组件。用到编译器不足以将整个框架放入通用编译器家族。','svelte')
unit('web-fullstack','全栈 Web 框架','Full-stack Web frameworks','同一应用怎样同时组织页面、路由和服务端代码？','比较围绕两种组件体系的框架。也可只使用部分能力，不能要求每个应用都有专属服务器。','next nuxt')
unit('nextjs','Next.js','Next','以 React 为基础组织页面、路由和服务端能力。','React 可以离开 Next.js 使用。它不是 React 内部的组件。','next react')
unit('nuxt','Nuxt','Nuxt.js','基于 Vue 组织页面、渲染与服务端功能。','按项目需要选择渲染方式。Vue 同样可用于其他项目。','nuxt vue')
unit('app-ui','客户端界面开发','Application UI development','如何为移动和桌面应用构造界面、响应输入并部署到设备？','这里只取安装运行的客户端样本。比较平台工具包与跨平台实现，部署目标可交叉。浏览器页面开发另见 Web。','qt flutter dev swift desktop')
unit('qt','Qt','Qt framework','通过 C++ 或 Qt Quick 等方式构建图形界面和跨平台应用。','Qt 也有非界面模块。按其界面工具体系定位，移动与桌面不重复建立。','qt')
unit('flutter','Flutter','Flutter SDK','以组件组合构建跨平台应用界面。','桌面、移动和 Web 都是可选部署目标，不按目标复制身份。','flutter')
unit('compose-android','Jetpack Compose','Android Compose','用 Kotlin 函数描述 Android 界面与状态。','这里限定 Android 工具包，Kotlin 本身可用于其他任务。','dev')
unit('swiftui','SwiftUI','SwiftUI framework','用声明式视图组织 Apple 平台的应用界面。','视图响应数据变化。SwiftUI 这个框架与 Swift 语言需要区分。','swift')
unit('electron','Electron','Electron framework','将 Chromium 和 Node.js 的能力用于构建桌面应用。','界面可以用 Web 技术实现。主要交付对象是桌面应用。','desktop')
unit('persistence','关系数据映射','Relational data mapping','应用中的对象如何与关系表、SQL 和结果集对应？','比较对象关系映射与显式 SQL 映射。这里看应用与数据间的适配，数据库服务器和存储引擎另有本位。','hibernate mybatis gorm')
unit('hibernate-orm','Hibernate ORM','Hibernate','把 Java 对象的状态与关系数据库记录映射起来。','会话负责跟踪持久对象。框架可以生成 SQL，事务持久性仍需数据库支持。','hibernate')
unit('mybatis','MyBatis','MyBatis mapper','围绕指定的 SQL 语句映射参数和查询结果。','开发者可以直接控制 SQL，不应把它与自动生成查询的实现视为完全等价。','mybatis')
unit('sqlalchemy-orm','SQLAlchemy ORM','SQLAlchemy object relational mapper','把 Python 类与关系表映射，并通过会话管理对象。','当前只讨论 ORM 部分。底层 Core 提供的 SQL 表达能力不在本局部展开。','gorm')
revise('requirements-engineering',U['requirements-engineering'].summary,'例如明确谁在什么条件下可以修改订单，再据此设计验收场景。','se')
revise('software-testing',U['software-testing'].summary,'选择测试框架比较测试的组织与执行。测试方法、覆盖率、边界值等尚未系统展开。','se junit pytest')
unit('test-frameworks','自动化测试框架','Test frameworks','如何发现测试、组织用例并报告执行结果？','JUnit 和 pytest 服务不同语言环境。它们与构建工具协作，测试的目的仍是检验行为。','junit pytest')
unit('junit','JUnit','JUnit Jupiter','在 JVM 环境下编写和执行自动化测试。','JUnit Jupiter 提供编程模型，JUnit Platform 支持发现与启动。注解和参数作为内部知识。','junit')
unit('pytest','pytest','Python pytest','发现并执行 Python 测试，使用断言和夹具组织测试条件。','夹具用于准备与释放资源。Python 语言并不要求使用这个框架。','pytest')
unit('version-control','版本控制','Version control','管理文件演化、协作与历史版本。','用集中仓库与分布式仓库比较协作方式。版本控制与项目构建可以分开使用。','git svn')
unit('git','Git','Git VCS','允许在本地保存历史、产生提交并与其他仓库交换修改。','分布式仓库也可以采用集中协作。代码托管服务有自己的身份。','git')
unit('svn','Subversion','SVN','以集中式版本库管理项目历史与提交。','工作副本与中央版本库职责不同。与 Git 比较提交记录通常保存在哪里。','svn')
revise('macro-software','需求明确目标，架构划分职责，测试提供反馈，版本控制保留变更轨迹。','局部按工程问题展开，不要求所有在开发中使用的产品都成为子项。','se git')
unit('cargo','Cargo','Rust Cargo','管理 Rust 包、依赖和构建任务。','可调度 rustc 编译代码。工具本身仍有跨越单次编译的项目职责。','cargo')
unit('llvm','LLVM','LLVM compiler infrastructure','以中间表示、优化和代码生成为核心的可复用编译基础设施。','Clang 可作为语言前端使用 LLVM。这里不把整个 LLVM 项目当作一个与 javac 同级的具体编译器。','llvm clang')
revise('macro-programs','先比较语言本身，再辨认编译器、运行时和共享基础设施。类型系统回答程序中的值能怎样组合。','LLVM 的公共能力与具体编译器有区别；只有采用关系不足以收走采用者。','llvm clang')
unit('virtualization','机器虚拟化','Machine virtualization','如何在同一物理主机上为多个来宾系统提供虚拟机器？','KVM 和 Hyper-V 都可承载来宾系统。操作系统级容器通常共享宿主内核，需要另行比较。','kvm vs')
unit('kvm','KVM','Kernel-based Virtual Machine','借助 Linux 内核与处理器虚拟化扩展支持运行虚拟机。','完整机器通常还要配合用户空间组件。KVM 虽是 Linux 内核的一部分，当前按虚拟化技术定位。','kvm')
unit('hyper-v','Hyper-V','Microsoft Hyper-V','用虚拟化层向多个虚拟机提供隔离的执行环境。','在此比较承载来宾系统的能力，不展开管理工具与配置。','vs')
unit('container-tools','容器运行与管理','Container operations','怎样启动一个隔离进程，怎样管理分布在多台机器上的容器工作负载？','本组比较单机工具和集群编排的职责，不应把 Docker 和 Kubernetes 理解为可直接替换的同类产品。','docker podman kube')
unit('docker','Docker','Docker platform','围绕镜像的构建、分发与容器运行提供工具。','由镜像创建运行实例。Docker 自身也有其他产品，这里只讨论容器工作流。','docker')
unit('podman','Podman','Podman container engine','管理镜像、容器与 Pod 的无守护进程容器引擎。','用来比较本地运行与管理方式。Pod 这一术语不足以将其当作集群编排系统。','podman')
unit('kubernetes','Kubernetes','K8s','通过声明期望状态来调度并管理容器化工作负载。','控制器持续协调实际状态。集群并不要求使用 Docker 作为底层运行环境。','kube')
for(const [id,k] of [['distributed-processing','spark flink'],['spark','spark'],['flink','flink'],['kv-db','redis'],['redis','redis']])restoreC(id,k)
revise('data-management','比较数据库系统、存储引擎与分布式数据处理。保存数据、访问记录与计算结果分别由什么技术承担？','以 Spark、Flink 对照处理模型。数据建模、集成与治理仍只在历史样板。','spark flink redis')
revise('dbms',U.dbms.summary,'比较表、文档、图、键值与向量访问方式。同一产品可以支持多种操作，不据此复制身份。','redis')
const nav=i=>({software:'~dev',systems:'~systems'}[i]||i)
const roots=Object.fromEntries(old.U['@'].members.map(i=>[nav(i),[...old.world[i].xyz,old.world[i].scale]]))
const group=(names,rows)=>Object.fromEntries(names.split(' ').map((i,j)=>[i,rows[j]]))
const pair=[[-.46,-.12,.08,.32],[.42,.14,-.12,.32]]
const tri=[[-.42,-.33,.1,.32],[.38,-.22,-.15,.31],[.01,.48,.11,.32]]
const quad=[[-.44,-.32,.08,.29],[.38,-.41,-.16,.3],[-.31,.41,-.09,.29],[.46,.31,.12,.27]]
const five=[[-.48,-.32,.08,.26],[.16,-.54,-.15,.25],[.56,.04,.14,.25],[-.47,.36,-.12,.24],[.21,.5,.08,.27]]
const layout={
 '@':roots,
 '~dev':group('macro-programs web app-ui jvm-apps persistence build-tools macro-software',[[-.53,-.06,.05,.35],[-.19,-.61,.11,.255],[.39,-.57,-.04,.22],[.62,-.1,.11,.23],[.57,.39,-.1,.2],[-.46,.54,-.05,.19],[.04,.42,.08,.245]]),
 '~systems':group('macro-os container-tools distributed-computing virtualization parallel-computing',[[-.4,-.12,.1,.35],[.08,-.56,-.13,.24],[.58,-.18,.09,.27],[-.29,.48,-.15,.24],[.38,.45,.16,.25]]),
 'macro-programs':group('languages compiler runtime type-system llvm',[[-.28,-.29,.1,.49],[.49,.34,.03,.24],[.54,-.29,-.11,.24],[-.51,.49,-.07,.16],[.01,.58,.13,.16]]),
 web:group('ui-web web-frameworks web-fullstack',tri),
 'ui-web':group('react-ui vue angular svelte',quad),
 'web-fullstack':group('nextjs nuxt',pair),
 'jvm-apps':group('spring quarkus micronaut',[[-.42,-.25,.12,.46],[.46,-.27,-.1,.24],[.14,.47,.12,.26]]),
 'app-ui':group('qt flutter compose-android electron swiftui',five),
 persistence:group('hibernate-orm mybatis sqlalchemy-orm',tri),
 'macro-software':group('requirements-engineering software-architecture software-testing version-control',quad),
 'software-testing':group('test-frameworks',[[.08,.06,.03,.56]]),
 'test-frameworks':group('junit pytest',pair),
 'version-control':group('git svn',pair),
 'build-tools':group('maven gradle cargo',tri),
 virtualization:group('kvm hyper-v',pair),
 'container-tools':group('docker podman kubernetes',[[-.44,-.24,.05,.25],[-.42,.3,.1,.24],[.46,-.08,-.14,.32]]),
 'data-management':group('dbms storage-engines distributed-processing',[[-.32,-.24,.04,.49],[.49,-.14,-.13,.29],[.09,.53,.14,.29]]),
 dbms:group('relational-databases document-db graph-db vector-databases kv-db',five),
 'kv-db':group('redis',[[.14,-.08,.03,.48]]),
 'distributed-processing':group('spark flink',pair)
}
const colors={'app-ui':'#88caff','jvm-apps':'#80e0be',persistence:'#ffcc85','web-fullstack':'#b2b3ff',virtualization:'#a29eff','container-tools':'#8ddfd5','distributed-processing':'#f6b394'}
const all={...U,...regions},seen=new Set()
for(const [id,row] of Object.entries(layout))all[id].members=Object.keys(row)
U['@'].members=Object.keys(roots).flatMap(i=>regions[i]?.members||[i])
// 导航坐标参与变换，但不写入知识路径。
function walk(id,path,xyz,scale,color){
 const n=all[id];assert(n&&!seen.has(id),id);seen.add(id)
 n.path=path.concat(id)
 color=colors[id]||old.world[id]?.color||color
 world[id]={xyz,scale,color,role:regions[id]?'导航区域':id==='@'||id==='SU064'?old.world[id].role:path.length===1?'独立候选':n.members.length?'递归整体':'技术对象'}
 for(const k of id==='@'?Object.keys(roots):n.members){
  const a=old.world[id],b=old.world[k]
  const row=layout[id]?.[k]||[...b.xyz.map((x,t)=>(x-a.xyz[t])/a.scale),b.scale/a.scale]
  walk(k,regions[id]?path:n.path,xyz.map((x,t)=>x+scale*row[t]),scale*row[3],color)
 }
}
walk('@',[],[0,0,0],1)
assert.equal(seen.size,Object.keys(all).length)
for(const e of E)assert(U[e.a]&&U[e.b],e.id)
for(const i of Object.keys(U)){
 const n=U[i]
 assert(n.path.every(k=>U[k])&&world[i].xyz.every(Number.isFinite),i)
 if(n.path.some(k=>['macro-math','foundations','languages'].includes(k)))assert.deepEqual(n.members,old.U[i].members)
}
for(const [a,b,keys] of [['nextjs','react-ui','next'],['nuxt','vue','nuxt']]){
 review.facts['CU4-'+a]=U[a].detail
 E.push({id:'CU4-'+a,a,b,v:'基于',note:U[a].summary,kind:'Association',refs:refs(keys),origin:'04 候选',display:'link',group:'Web 开发',why:U[a].detail})
}
data.mapping=old.U['@'].members.map(i=>({before:old.U[i].label,id:nav(i),after:[nav(i)]}))
data.mapping.push({before:'应用开发框架（收窄）',id:'jvm-apps',after:['jvm-apps']})
const write=(f,s)=>fs.writeFileSync(f,(typeof s==='string'?s:JSON.stringify(s,null,2))+'\n')
const names=(p,u=U)=>p.slice(1).map(i=>u[i].label).join(' › ')
const ledger=Object.keys({...old.U,...U}).map(i=>{
 const a=old.U[i],b=U[i]
 assert(b||archived[i])
 const state=!b?'撤出试放':reuse.includes(i)?'C 版复用':!a?'新增':a.path.at(-2)!==b.path.at(-2)?'直接改挂':names(a.path,old.U)!==names(b.path)?'随上级移动':JSON.stringify(a.members)!==JSON.stringify(b.members)?'成员调整':'保留'
 return {id:i,state,before:a?.path,after:b?.path}
})
write('audit.json',{sha256:data.sha256,archived,ledger})
write('universe.json',data)
function tree(ids,max=Infinity,depth=0){
 return ids.flatMap(i=>['  '.repeat(depth)+U[i].label+'  ['+i+']'+(i==='SU064'?' 〈观察主题〉':''),...depth<max?tree(U[i].members,max,depth+1):[]])
}
for(const [file,title,ids,max] of [['tree','完整实际聚合树',U['@'].members],['macro-tree','宏观与直接成员',U['@'].members,1],['software-tree','软件开发区域内的独立体系',regions['~dev'].members]]){
 write(file+'.md','# 04 · '+title+'\n\n首列为独立入口。计算宇宙是导航索引。〔软件开发〕和〔系统与计算〕只参与定位。主题索引不绘制实体。\n\n~~~text\n'+tree(ids,max).join('\n')+'\n~~~')
}
write('entity-audit.md',['# 身份去向 · 03 → 04','','路径保留不代表条目已复审。撤出记录与原始内容见 audit.json。','','ID | 处置 | 03 | 04','---|---|---|---',...ledger.map(r=>[r.id,r.state,r.before?names(r.before,old.U):'—',r.after?names(r.after):'—'].join(' | '))].join('\n'))
write('boundaries.md',['# 抽查依据 · 新增与调整对象',...[...new Set([...U['@'].members,...Object.keys(layout),...newIds])].filter(i=>i!=='@'&&U[i]).map(i=>['## '+names(U[i].path),U[i].summary+' '+U[i].detail,(U[i].refs||[]).map((x,k)=>'[资料 '+(k+1)+']('+x+')').join(' · ')].join('\n\n'))].join('\n\n'))
console.log(Object.keys(U).length,E.length)
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}') 
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
const html=read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','interface.js'].map(read).join('\n'))
fs.writeFileSync('index.html',html)
