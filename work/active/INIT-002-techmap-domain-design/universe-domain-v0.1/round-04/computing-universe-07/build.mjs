import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const data=JSON.parse(read('../computing-universe-06/universe.json'))
const {U,world:W,E,regions,areas}=data,dev=regions['~dev']
const was=structuredClone(U),base=E.length
// 沿用 06 的身份和语言事实。导航区域、家族观察均不加入实体路径。
const family=['spring-framework','spring-container','spring-boot','spring-mvc','spring-data','spring-jpa','spring-redis']
data.family={...U.spring,members:family}
delete data.family.path
for(const i of ['spring','jvm-apps']){
 delete U[i];delete W[i];delete data.review.decisions[i]
}
data.mapping.find(m=>m.id==='jvm-apps').id='app-frameworks'
data.mapping.at(-1).after=['web-frameworks','assembly']
U.assembly={id:'assembly',label:'应用装配与启动',name:'应用装配与启动',aliases:['应用基础框架'],members:['spring-framework','spring-boot','quarkus','micronaut'],refs:['https://spring.io/projects/spring-boot/','https://quarkus.io/','https://micronaut.io/'],origin:'07 · 候选'}
U['app-frameworks'].members=['assembly','web-frameworks']
U['web-frameworks'].members.push('spring-mvc')
U['spring-framework'].members=['spring-container']
U['data-access'].members.push('spring-data')
function revise(i,summary,detail){
 Object.assign(U[i],{summary,detail,guide:null})
 data.review.decisions[i]=detail
}
revise('assembly','组织组件和配置，让应用能够启动。','Spring Framework 提供容器等基础能力，Boot 在此基础上简化配置。它们可以配合使用。')
revise('app-frameworks','应用怎样启动，又怎样处理外部请求？','装配和启动关注组件与配置。Web 框架组织路由和响应。一个项目可同时使用两种能力。')
revise('web-frameworks','在服务端组织 HTTP 路由、请求处理和响应。','从不同语言看同一职责。Spring MVC 处理 Web 请求，Spring Boot 可替它配置运行条件。')
revise('spring-framework','提供依赖注入、事务管理等应用基础能力。','展开看 IoC 容器。Web 模块 Spring MVC 在服务端 Web 框架中按职责定位。')
revise('spring-boot','简化 Spring 应用的配置与启动。','例如启动一个 HTTP 服务时，Boot 可自动配置 Spring MVC。处理请求的是 MVC，Boot 也能启动非 Web 应用。')
revise('spring-mvc','在服务端将 HTTP 请求交给控制器，并生成响应。','它是 Spring Framework 的 Web 模块。按用途可与其他服务端 Web 框架比较。')
revise('data-access','应用如何读写外部数据？','访问接口约定调用方式，映射技术转换记录与对象。Spring Data 提供更高层的仓库接口。')
revise('packages','项目怎样复用外部代码，并让团队安装相容的版本？','工具负责获取软件包，注册服务让人查找软件包。依赖解析选择满足约束的版本，锁文件可记录已选结果。')
revise('macro-software','从需求、设计到验证与维护，团队怎样持续建设软件？','需求决定要解决的问题，设计组织方案，测试检验结果。包管理工具可以辅助构建，属于开发工具区域。')
const wm=E.find(e=>e.id==='WM')
Object.assign(wm,{b:'spring-framework',v:'是以下框架的 Web 模块：',why:'保留技术组成事实，默认位置按请求处理职责。',kind:'Composition'})
Object.assign(dev,{detail:'客户端靠前，服务与数据访问靠后。工程方法和开发工具分居两侧，语言与实现靠近系统。'})
for(const [i,t] of Object.entries({'macro-programs':'靠近系统，语言表达程序，编译器和运行时帮助执行。','macro-software':'与开发工具隔开，便于分辨工程方法与具体工具。','macro-ai':'上方关注学习与推理，左侧可追溯到数学与算法。','data-management':'与检索相邻，软件区的数据访问接口连接应用和存储。','data-structures':'与算法相邻。结构组织数据，算法定义求解步骤。','macro-os':'位于语言实现与硬件之间，协调程序使用处理器和内存。','computer-security':'与隐私相邻，也涉及应用、系统和网络。','macro-network':'向纵深连接多机协作，提供寻址与传输。'}))areas[i].placement=t
// 文件中 Y 向下，视图中取反。+Z 朝向正视相机。区域平移时保留局部结构。
const atlas={
 'macro-math':[-1.27,-.04,.27],foundations:[-.79,.32,-.19],
 'macro-ai':[-.87,-.78,-.38],'~visual':[-.07,-.78,.5],
 '~dev':[0,0,0],'~trust':[1.25,-.48,.06],
 'data-management':[.78,.01,-.3],ir:[.64,-.81,-.12],
 'macro-network':[1.15,.62,-.96],'~systems':[.26,.59,-.58],
 'macro-hardware':[-.2,.97,.18]
}
function move(i,delta){
 W[i].xyz=W[i].xyz.map((v,k)=>v+delta[k])
 if(i==='~dev')return
 for(const j of (regions[i]||U[i]).members)move(j,delta)
}
for(const [i,pos] of Object.entries(atlas))move(i,pos.map((v,k)=>v-W[i].xyz[k]))
function offset(i,p,xyz){move(i,xyz.map((v,k)=>v*W[p].scale+W[p].xyz[k]-W[i].xyz[k]))}
offset('distributed-computing','~systems',[.62,-.16,-.68])
offset('macro-os','~systems',[-.49,-.1,.52])
offset('macro-hci','~visual',[.6,-.18,.44])
const layout={
 'macro-programs':[-.08,.55,-.16,.268,'#86c6ff'],
 paradigms:[-.57,.36,-.15,.153,'#b5a1ff'],
 web:[.16,-.57,.19,.215,'#f6b578'],
 'app-ui':[-.34,-.4,.58,.22,'#7ae3de'],
 'app-frameworks':[.04,-.06,-.49,.27,'#7ee3ae'],
 'data-access':[.61,-.32,-.37,.22,'#6cdbca'],
 'dev-tools':[.58,.28,.21,.27,'#f2cf86'],
 'macro-software':[-.67,-.08,-.32,.219,'#bdacf9']
}
// 仅在有明确分工的局部使用方向。包管理、语言实现和 Web 不套用同一模板。
const local={
 packages:{'package-tools':[.43,.02,.24,.39],registries:[-.45,-.21,-.31,.31],gomod:[-.26,.54,.12,.18]},
 'macro-programs':{languages:[0,-.49,.2,.39],compiler:[-.57,.12,-.07,.255],runtime:[.54,.15,-.23,.25],'type-system':[-.26,.56,.09,.21],llvm:[.23,.64,-.24,.14]},
 web:{'ui-web':[-.43,-.26,.45,.34],'web-fullstack':[.39,-.12,.02,.34],'api-design':[-.06,.49,-.47,.3]},
 'spring-framework':{'spring-container':[.58,-.42,.08,.35]},
 'app-frameworks':{assembly:[-.46,.22,.16,.4],'web-frameworks':[.43,-.2,-.13,.48]},
 'data-access':{'db-api':[-.47,-.31,.15,.32],persistence:[.36,-.35,-.2,.38],'spring-data':[.03,.47,.06,.33]},
 'dev-tools':{editors:[-.48,-.33,.2,.22],ide:[.16,-.56,.16,.22],debuggers:[.61,-.01,-.06,.21],'build-tools':[-.45,.36,-.31,.28],packages:[.24,.41,.22,.31]}
}
function locate(i,p,[x,y,z,s,color=p.color]){
 const n=U[i]
 W[i]={xyz:p.xyz.map((v,k)=>v+[x,y,z][k]*p.scale),scale:p.scale*s,color,role:n.members.length?'递归整体':'知识单元'}
 const count=n.members.length
 n.members.forEach((k,j)=>{
  const split=count>8?Math.ceil(count/3):count,outer=j>=split
  const theta=(j-(outer?split:0))*(Math.PI*2/(outer?count-split:split))+(outer?.2:-.45)
  const r=count===1?.12:count===2?.43:count<=4?.51:count<=8?.60:outer?.78:.31
  const scale=k==='package-tools'?.399:count===1?.4:count<=3?.305:count<=5?.246:count<=8?.19:.113
  locate(k,W[i],local[i]?.[k]||[Math.cos(theta)*r,Math.sin(theta)*r,Math.sin(theta*2+.4)*.15,scale])
 })
}
for(const [i,pos] of Object.entries(layout))locate(i,W['~dev'],pos)
assert(family.every(id=>U[id]&&W[id]))
const seen=new Set()
function walk(i,path=[]){
 const n=U[i]
 assert(n&&W[i]&&!seen.has(i),i)
 seen.add(i);n.path=[...path,i];n.members.forEach(k=>walk(k,n.path))
}
walk('@')
assert.equal(seen.size,Object.keys(U).length)
assert.equal(new Set(E.map(e=>e.id)).size,E.length)
for(const e of E)assert(U[e.a]&&U[e.b]&&e.refs.length,e.id)
for(const [lang,p] of Object.entries(data.profiles)){
 assert(U[lang].path.includes('languages'))
 const allowed=new Set([lang])
 for(const x of p.list){
  const e=E.find(e=>e.id===x.id)
  assert(e&&[e.a,e.b].includes(x.i)&&(allowed.has(e.a)||allowed.has(e.b)),lang+' '+x.id)
  allowed.add(x.i)
 }
}
const write=(f,s)=>fs.writeFileSync(f,s.trimEnd()+'\n')
const path=(i,u=U)=>u[i]?.path.slice(1).map(k=>u[k].label).join(' › ')||'新增'
const software=[...seen].filter(i=>dev.members.includes(U[i].path[1]))
for(const [file,ids] of [['tree',[...seen].slice(1)],['macro-tree',[...seen].slice(1).filter(i=>U[i].path.length<=3)],['software-tree',software]]){
 write(file+'.md','# Universe 07 · '+file+'\n\n区域不计入路径。RAG 仅为观察索引。\n\n~~~text\n'+ids.map(i=>'  '.repeat(U[i].path.length-2)+U[i].label+'  ['+i+']').join('\n')+'\n~~~')
}
write('boundaries.md','# 软件区实体去向与依据\n\n'+software.map(i=>'## '+path(i)+'\n\n06 · '+path(i,was)+'\n\n'+U[i].summary+' '+U[i].detail+'\n\n'+U[i].refs.map((r,k)=>'[资料 '+(k+1)+']('+r+')').join(' · ')).join('\n\n'))
write('ecology.md','# 语言生态观察 · 候选\n\n'+Object.entries(data.profiles).map(([i,p])=>'## '+U[i].label+'\n\n'+p.description+'\n\n'+p.list.map(x=>{const e=E.find(e=>e.id===x.id);return '- '+data.roles[x.r]+' · ['+U[e.a].label+' '+e.v+' '+U[e.b].label+(e.suffix||'')+']('+e.refs[0]+')'}).join('\n')).join('\n\n'))
write('universe.json',JSON.stringify(data,null,2))
console.log({software:software.length,delta:Object.keys(U).length-Object.keys(was).length,total:seen.size-2,relations:E.length-base,profiles:Object.keys(data.profiles).length})
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}')
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
write('index.html',read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','eco.js','interface.js'].map(read).join('\n')))
