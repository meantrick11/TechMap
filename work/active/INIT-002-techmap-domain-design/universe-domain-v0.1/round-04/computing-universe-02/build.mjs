import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'),base=read('../computing-universe-01/universe.json')
const data=JSON.parse(base),{U,E,world,review,areas}=data,prior=JSON.parse(base)
data.sha256=createHash('sha256').update(base).digest('hex')
// 紧凑视角下的中心坐标。y 向下，z 朝观察者，最后一列是局部定位依据。
const positions={
 'macro-math':[-1.12,1.02,-.14,'保留理论侧的共享基础。离散结构靠近计算理论，优化与 AI 的远距联系由具体方法说明。'],
 'computation-theory':[-.56,.89,-.06,'靠近数学和算法，以可计算性和资源界限区别具体求解。'],
 algorithms:[-.99,.47,.04,'与数据结构邻近。路径搜索要决定访问顺序，优先队列可支持选择。'],
 'data-structures':[-.48,.39,.08,'在算法与数据管理之间。存取结构可以服务多种算法和索引。'],
 'macro-hardware':[1.09,1.02,.12,'机器侧的基础。指令接口连接编译与系统软件，逻辑电路解释机器如何实现。'],
 'macro-os':[1.12,.45,.11,'靠近机器和网络，内核管理处理器和内存，并可向应用提供通信接口。'],
 'macro-programs':[.18,.61,-.09,'在形式理论和机器之间。语言规定表达方式，实现负责翻译和执行。'],
 'macro-software':[.08,.13,-.17,'靠近语言实现，保留需求、验证和长期演化的独立视角。'],
 'parallel-computing':[.64,.37,.18,'靠近处理器与分布式协作。核间和机间都能拆分工作。'],
 'macro-network':[1.36,-.02,.03,'贴近系统和分布式协作。传输能送达字节，不能单独保证副本一致。'],
 'distributed-computing':[.84,-.12,.12,'在并行与网络之间。并发任务跨机后还要处理失效和副本分歧。'],
 'computer-security':[1.19,-.49,-.09,'靠近网络、系统和隐私。访问控制可保护服务，但安全也覆盖本地资源。'],
 'information-privacy':[.78,-.78,-.13,'邻近安全与交互设计。数据收集本身也可能产生风险。'],
 'data-management':[-.54,-.1,.12,'在数据结构与检索之间。数据能保存、能取回和结果相关是不同目标。'],
 ir:[-.99,-.45,.14,'索引连接存储与查找，学习模型可以参与排序。'],
 'macro-ai':[-1.26,-.97,.03,'靠近检索与图形学。学习可用于排序或生成图像，算法和数学仍有独立位置。'],
 'computer-graphics':[-.55,-1.07,-.13,'沿图像生成接近可视化和 AI，渲染也可以完全不依赖学习模型。'],
 visualization:[-.07,-.71,-.06,'居于数据与图形表达之间。编码设计要结合人的分析任务。'],
 'macro-hci':[.29,-1.06,.04,'贴近可视化。人的任务与反馈也可用于非视觉界面。']
}
assert.deepEqual(Object.keys(positions).sort(),[...U['@'].members].sort())
for(const [id,[x,y,z,reason]] of Object.entries(positions)){
 areas[id].placement=reason
 for(const u of Object.values(U))if(u.path[1]===id){
  world[u.id].xyz=[x,y,z].map((v,j)=>v+world[u.id].xyz[j]-prior.world[id].xyz[j])
 }
}
const source={
 discrete:'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/',
 stats:'https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/',
 logic:'https://www.nand2tetris.org/course',
 hw:'https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/',
 os:'https://pages.cs.wisc.edu/~remzi/OSTEP/',
 xv:'https://pdos.csail.mit.edu/6.828/2025/xv6.html',
 linux:'https://docs.kernel.org/mm/index.html',
 pg:'https://www.postgresql.org/docs/current/tutorial-arch.html',
 sqlite:'https://www.sqlite.org/serverless.html',
 java:'https://docs.oracle.com/javase/specs/jls/se21/html/index.html',
 jvm:'https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html',
 javac:'https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html',
 tcp:'https://www.rfc-editor.org/rfc/rfc9293.html'
}
function define(parent,id,label,en,summary,detail,keys){
 assert(!U[id]&&U[parent])
 U[parent].members.push(id)
 U[id]={id,label,name:label+' · '+en,aliases:[en],summary,detail,refs:keys.split(' ').map(k=>source[k]),origin:'02 待审',members:[]}
 review.decisions[id]=detail
 world[id]={role:'代表对象',color:world[parent].color}
}
function revise(i,label,q,why,peer,contrast,keys){
 const n=U[i],a=areas[i]
 n.aliases=[...new Set([...n.aliases,n.label])]
 n.label=label;n.guide=[q,why,contrast];n.summary=why;n.detail=contrast
 n.refs=[...new Set([...keys.split(' ').map(k=>source[k]),...n.refs])]
 Object.assign(a,{q,why,peer,contrast,refs:n.refs})
 review.decisions[i]=a.placement
}
define('macro-math','discrete-math','离散数学','Discrete mathematics','研究可逐个区分的对象及其关系。','从命题如何组合到顶点怎样连接。连续函数的变化率留在微分学。','discrete')
define('discrete-math','graph-theory','图论','Graph theory','用顶点与边研究连通、路径和结构。','同一张图可以用邻接表或矩阵保存。图论关心结构性质，表示方法可在数据结构中找到。','discrete')
define('discrete-math','propositional-logic','命题逻辑','Propositional logic','研究命题经否定、合取等运算组合后的真假与推理。','一个公式何时为真与用何种电路实现它，是两个可分别讨论的问题。','discrete')
define('macro-math','statistics','统计学','Statistics','从样本估计总体特征，表达结论的不确定性。','给定概率模型预测样本与根据样本反推未知参数形成对照。这里先讲推断，未展开方法体系。','stats')
revise('macro-math','数学基础','什么可以用来描述结构、变化与不确定性？','离散数学研究关系，线性代数表达向量与变换，微分与优化讨论变化和选择，概率与统计处理不确定性。','computation-theory','讨论图的性质与讨论一个问题能否被计算，要区分研究对象。这是数学的共享切片。','discrete stats')
define('macro-hardware','digital-logic','数字逻辑','Digital logic','用离散信号构成可以运算、保存状态的电路。','比较输出只看当前输入的电路和需要记住过去的电路。指令含义由体系结构规定。','logic hw')
define('digital-logic','combinational-circuit','组合逻辑电路','Combinational circuit','稳定后的输出只由当前输入决定。','例如二进制加法器根据输入位和进位产生和及进位。无需为每一种位宽建立身份。','logic hw')
define('digital-logic','sequential-circuit','时序逻辑电路','Sequential circuit','输出或下一状态还取决于已经保存的状态。','例如计数器在时钟边沿依据旧值更新。能保存状态是它与纯组合加法器的区别。','logic hw')
define('macro-hardware','computer-architecture','计算机体系结构','Computer architecture','研究机器向程序提供的接口以及如何组织硬件执行计算。','指令集约定可见行为，流水线和缓存体现实现取舍。同一指令集可以有多种实现。','hw')
U['computer-architecture'].members=U['macro-hardware'].members.splice(0,3)
revise('macro-hardware','计算机硬件','怎样从可以记住状态的电路构造执行程序的机器？','数字逻辑解释运算与记忆的构件，体系结构解释指令、执行和存储如何配合。','macro-os','用硬件完成地址转换与由系统决定分配哪些页，是两种职责。这里仅覆盖数字计算机。','hw logic')
define('macro-os','os-kernels','操作系统内核','Operating system kernels','管理处理器、内存和设备并提供系统调用的核心软件。','比较内核实现。发行版、桌面和一般应用软件另有边界。','os xv linux')
define('os-kernels','linux-kernel','Linux 内核','Linux kernel','用于多种设备与服务器的通用操作系统内核。','可从进程地址空间和内存管理认识内核职责。此处只指内核，不含整个发行版。','linux')
define('os-kernels','xv6','xv6','xv6 teaching kernel','用于研究操作系统原理的小型教学系统，此处聚焦其内核。','MIT 当前教学实现面向 RISC-V。可对照 Linux 理解相同内核职责的不同实现规模。','xv')
revise('macro-os','操作系统','程序如何共享一台机器？','先看内核实例，再比较调度、虚拟内存与文件系统怎样管理计算时间、地址空间与持久数据。','macro-hardware','硬件定义指令及地址转换能力，操作系统决定何时为谁分配资源。内核实例与资源机制分开放置。','os xv linux')
define('macro-programs','java-language','Java 语言','Java','以类和接口等构造组织程序的静态类型语言。','语言规范规定源程序的含义。javac 是翻译工具，JVM 规定执行环境，三者可独立定位。','java javac')
define('macro-programs','jvm','Java 虚拟机','JVM','规定类文件格式、指令和运行时数据区的抽象机器。','JVM 可以执行由其他语言编译得到的兼容类文件。具体实现的垃圾回收策略留在详情。','jvm')
define('compiler','javac','javac','Java compiler tool','将 Java 源声明编译为类文件的具体编译器。','例如把一个类编译为 .class 文件。类文件由虚拟机加载执行，编译器本身不承担这一职责。','javac jvm')
revise('macro-programs','编程语言与实现','写下的程序怎样成为可执行的指令？','从语言和类型规则，到翻译工具和执行环境。以 Java 对照 javac 和 JVM，三者各有独立职责。','macro-software','软件工程研究怎样持续交付和验证。这里的 Java 例子不代表每种语言都需要虚拟机。','java jvm javac')
define('relational-databases','postgresql','PostgreSQL','Postgres','采用客户端与服务器架构的对象关系数据库系统。','客户端将请求交给服务器进程。可以通过网络连接，同机也可使用本地套接字。','pg')
define('relational-databases','sqlite','SQLite','SQLite 3','直接在调用程序的进程内执行的嵌入式 SQL 数据库引擎。','应用可直接读写数据库文件，无需单独的数据库服务器进程。嵌入方式不改变其关系表模型。','sqlite')
review.decisions['relational-databases']='保留 C 版身份。用 MySQL、PostgreSQL 与 SQLite 对照独立服务与进程内实现。'

source.clang='https://clang.llvm.org/docs/UsersManual.html'
define('compiler','clang','Clang','Clang compiler','面向 C、C++ 等语言的编译器。','比较处理的源语言与目标形式。同样是编译器，不必输出 Java 类文件。','clang')
source.netpg='https://www.postgresql.org/docs/current/runtime-config-connection.html'
function link(id,a,b,v,note,why,keys){
 const refs=keys.split(' ').map(k=>source[k])
 E.push({id,a,b,v,note,why,refs,kind:'Association',origin:'02 候选',display:'link',group:'基础实例'})
 review.facts[id]=why
}
link('CU201','javac','java-language','可编译的源语言是','以 Java SE 21 工具为例，输入为源文件，输出为类文件。','区分语言规范与执行翻译的程序。','javac java')
link('CU202','javac','jvm','编译输出可供以下机器加载','类文件版本必须兼容。这里表示产物的目标，不表示编译器负责运行程序。','区分编译和执行，也不要求所有 JVM 输入都来自 javac。','javac jvm')
link('CU203','postgresql','tcp','可选用的传输协议包括','仅当服务器监听 IP 地址并允许相应连接时。同机连接可选 Unix 域套接字。','远程数据库会话借用传输能力，数据库事务语义仍由数据库处理。','pg netpg tcp')
source.adt='https://xlinux.nist.gov/dads/HTML/abstractDataType.html'
source.ops='https://opendatastructures.org/versions/edition-0.1f/ods-cpp.pdf#page=19'
define('data-structures','adt','抽象数据类型','Abstract data type','用可执行的操作和结果约束来规定一种数据对象。','先比较谁应当先取出，不限定存放方式。数组或链表都可支撑多种契约。','adt ops')
define('adt','stack','栈','Stack','后放入的元素先取出。','入栈和出栈只在栈顶进行。这里讨论操作契约，调用栈是使用场景。','adt ops')
define('adt','queue','队列','FIFO queue','先放入的元素先取出。','这里限定先进先出。按优先键取出的情形单独比较。','adt ops')
U.adt.members.push(...U['data-structures'].members.splice(2,1))
revise('data-structures','数据结构','怎样组织数据，又怎样约定对数据的操作？','数组、图和树呈现组织形态。另一侧的抽象数据类型只约定行为，可比较栈、队列与优先队列。','algorithms','搜索算法选择下一步，优先队列维护取出顺序。把队列用于搜索不会改变它的身份。','adt ops')
U['data-structures'].refs=[...new Set([...U['data-structures'].refs,'https://opendatastructures.org/'])]
areas['data-structures'].refs=U['data-structures'].refs
data.previousCenters=Object.fromEntries(Object.keys(areas).map(k=>[k,prior.world[k].xyz.map(v=>v*.66)]))
// 每组偏移仅限本父空间。移动已有整体时统一变换后代，避免改变内部布局。
function place(id,rows){
 const p=world[id],items=U[id].members
 assert.equal(rows.length,items.length,id)
 items.forEach((k,j)=>{
  const [x,y,z,r]=rows[j],w=world[k],scale=p.scale*r,xyz=[x,y,z].map((a,t)=>a*p.scale+p.xyz[t])
  if(w.xyz){
   for(const desc of Object.values(prior.U))if(desc.id!==k&&desc.path.includes(k)){
    const child=world[desc.id]
    child.xyz=child.xyz.map((a,t)=>xyz[t]+(a-w.xyz[t])*scale/w.scale)
    child.scale*=scale/w.scale
   }
  }
  Object.assign(w,{xyz,scale})
  if(U[k].members.length&&!prior.U[k])w.role='局部整体'
 })
}
place('data-structures',[[-.53,-.33,.05,.235],[-.13,.38,.09,.2],[-.57,.14,-.09,.21],[.48,-.08,.11,.36]])
place('adt',[[-.49,-.27,.11,.24],[-.36,.34,-.09,.24],[.52,.07,.03,.26]])
place('macro-hardware',[[-.46,.18,-.13,.41],[.46,-.19,.13,.43]])
place('digital-logic',[[-.47,.12,.06,.24],[.43,-.12,-.1,.24]])
place('computer-architecture',[[-.49,-.26,.15,.23],[.48,-.19,-.04,.23],[.15,.45,.08,.24]])
place('macro-math',[[.13,-.56,.16,.205],[-.54,-.34,.01,.19],[.26,.47,.08,.2],[-.55,.08,-.18,.19],[.63,-.12,.06,.23],[-.21,.55,.05,.18]])
place('discrete-math',[[-.43,.19,.06,.24],[.43,-.18,-.13,.24]])
place('macro-os',[[.19,-.48,.04,.21],[.56,-.05,-.14,.21],[.21,.43,.03,.21],[-.51,-.04,.13,.37]])
place('os-kernels',[[-.49,-.14,.12,.28],[.49,.17,-.12,.28]])
place('macro-programs',[[-.54,-.28,-.03,.21],[.12,.38,.11,.32],[-.47,.26,.04,.21],[.56,-.27,-.11,.24]])
place('compiler',[[-.47,-.15,.1,.25],[.46,.18,-.13,.25]])
place('relational-databases',[[-.51,-.28,.1,.26],[-.22,.37,-.11,.26],[.55,-.04,.08,.27]])
const old=prior.U,seen=new Set(),moves=[],tree=['# Computing Universe 02 · 完整实际聚合树','','范围根只供导航。首层为探索入口，成员包含类别、实例和独立机制。SU064 为主题索引，不绘制星体。','']
function walk(i,path){
 const n=U[i]
 assert(n&&world[i]&&!seen.has(i),i)
 seen.add(i);n.path=[...path,i]
 if(old[i]&&n.path.join('/')!==old[i].path.join('/'))moves.push({id:i,from:old[i].path,to:n.path})
 tree.push('  '.repeat(path.length)+'- '+n.label+' · `'+i+'`'+(areas[i]?' （'+world[i].role+'）':i==='SU064'?' （主题索引）':''))
 n.members.forEach(k=>walk(k,n.path))
}
walk('@',[])
assert.equal(seen.size,Object.keys(U).length)
assert.equal(new Set(Object.values(world).map(x=>x.xyz.join())).size,seen.size)
assert(E.every(e=>seen.has(e.a)&&seen.has(e.b)))

assert.equal(new Set(E.map(e=>e.id)).size,E.length)
assert.deepEqual(E.slice(0,prior.E.length),prior.E)
assert(Object.keys(old).every(k=>seen.has(k)))
const additions=Object.values(U).filter(n=>!old[n.id])
assert(additions.every(n=>n.refs.length&&n.refs.every(Boolean)))
assert(E.slice(prior.E.length).every(e=>e.refs.every(Boolean)))
const save=(f,d)=>fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')
save('universe.json',data)
save('audit.json',{source:'computing-universe-01',sha256:data.sha256,moves,additions,links:E.slice(prior.E.length),positions})
fs.writeFileSync('tree.md',tree.join('\n')+'\n')
const names=ids=>ids.map(k=>U[k].label).join('、')
const sections=Object.entries(positions).map(([id,arr])=>{
 const a=areas[id],n=U[id],near=Object.keys(areas).filter(k=>k!==id).map(k=>[k,Math.hypot(...world[k].xyz.map((x,t)=>x-world[id].xyz[t]))]).sort((x,y)=>x[1]-y[1]).slice(0,3)
 return ['## '+n.label+' · '+id,a.q+' '+a.why,'成员 · '+names(n.members),'反例与边界 · '+a.contrast,'试放 · '+arr[3],'紧凑模式最近的三个中心 · '+near.map(([i,d])=>U[i].label+' '+d.toFixed(2)).join('、')+'。距离仅供核对位置。',a.refs.map((s,j)=>'[依据 '+(j+1)+']('+s+')').join(' · ')].join('\n\n')
})
fs.writeFileSync('boundaries.md',['# 02 宏观复核 · 入口、实际直接成员、排除边界与位置',...sections].join('\n\n')+'\n')
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}') 
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
const html=read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','interface.js'].map(read).join('\n'))
fs.writeFileSync('index.html',html)
console.log(seen.size-2,'stars',moves.length,'changed paths',additions.length,'added',E.length,'records')
