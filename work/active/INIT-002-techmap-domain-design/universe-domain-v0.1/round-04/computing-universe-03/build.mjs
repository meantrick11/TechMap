import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'),base=read('../computing-universe-02/universe.json')
const prior=JSON.parse(base),data=structuredClone(prior),{U,world,E,areas,review}=data
data.sha256=createHash('sha256').update(base).digest('hex')
const source=JSON.parse(read('sources.json'))
function refs(keys){return keys.split(' ').map(k=>{assert(source[k],k);return source[k]})}
// 目录与坐标分别定义。旧子树没有显式重组时，按原局部比例映射。
function add(id,label,en,summary,detail,keys){
 assert(!U[id],id)
 U[id]={id,name:label+' · '+en,label,aliases:[en],summary,detail,refs:refs(keys),members:[],origin:'03 试放'}
 review.decisions[id]=detail
}
function focus(id,label,q,why,contrast,peer,placement,keys){
 const a=areas[id]||{},n=U[id]
 if(n.label!==label)n.aliases.push(n.label)
 Object.assign(n,{label,summary:why,detail:contrast,guide:[q,why,contrast],refs:[...new Set([...refs(keys),...n.refs])]})
 areas[id]={...a,q,why,contrast,peer,placement,refs:n.refs}
 review.decisions[id]=contrast
}
add('software','软件','Software','','','se web')
focus('software','软件','一个想法如何变成可以运行和维护的软件？','语言描述程序，编译器和运行时使程序可执行。Web 是开发场景，框架提供组件，工具执行构建，工程方法管理变更。可以从一门语言出发，也可以从要解决的问题进入。','这里看软件的构造与演化。数据库管理系统和操作系统虽由软件实现，仍按其专门职责独立定位。','systems','位于算法与机器系统之间。软件工程研究整个生命周期，开发框架只解决其中的具体技术问题。','se web gradle')
add('systems','计算机系统','Computer systems','','','systems')
focus('systems','计算机系统','一台或多台机器怎样共同完成工作？','操作系统管理共享资源，并行计算拆分同时推进的任务，分布式计算面对跨机协调和局部失效。','单机可以并行，跨机传输也不能代替副本协议。这里取资源组织与协作视角。','macro-network','紧邻硬件、软件和网络。网络仍独立解释互联问题。','systems')
add('foundations','计算基础','Foundations of computing','','','csf theory')
focus('foundations','计算基础','一个问题能算吗，怎样算，用什么表示？','计算理论研究能力和代价，算法给出求解过程，数据结构组织计算所需的数据。','三者共同解释问题、表示与求解。具体硬件的实现代价另看计算机硬件。','macro-math','在数学与软件之间试放。数据结构和算法各自独立，未互相收编。','csf theory')
focus('macro-network','计算机网络','输入网址后，机器如何找到对方、把请求送过去？','DNS 可以查地址，路由器转发分组，传输协议连接端点，HTTP 规定请求和响应的含义。','通信范围更宽，还包括信号、编码与调制。本区聚焦联网设备、互联协议与服务。DNS 可能命中缓存，图中没有固定执行顺序。','distributed-computing','靠近计算机系统与安全。沿一次网页访问，可以分别找到协议、设备和服务。','net dns http ip comm')
add('net-protocols','网络协议','Networking protocols','不同设备用哪些约定交换信息？','IP 处理寻址与转发，TCP 提供可靠字节流，UDP 传递数据报，QUIC 在 UDP 上提供安全的多路传输，HTTP 规定应用语义。','net cn udp quic http')
add('udp','UDP','User Datagram Protocol','通过端口交换数据报，保留消息边界。','UDP 本身不承诺送达和顺序。采用它的上层协议仍可以实现可靠传输。','udp')
add('quic','QUIC','QUIC transport','在 UDP 数据报之上构造安全连接与多条流。','不同流可以独立推进。QUIC 并非把 UDP 本身变成可靠协议。','quic')
add('http','HTTP','Hypertext Transfer Protocol','约定资源、请求方法、响应状态与表示的语义。','例如 GET 请求取得资源的表示。不同 HTTP 版本可采用不同传输协议。','http')
add('dns','DNS','Domain Name System','按分层名称查找资源记录的分布式命名系统。','地址记录能帮助客户端定位主机。DNS 还包含其他记录，查名字与转发分组是两件事。','dns dns2')
add('router','路由器','Router','在网络之间根据目的地址等信息转发分组。','转发选下一跳，不替用户解释网页内容。家用设备常把路由和无线接入整合在一起。','router ip')
focus('macro-programs','编程语言与实现','程序怎么写，机器怎么执行？','先从编程语言辨认写法与设计，再对照编译器和运行时。类型系统解释允许怎样组合值与操作。','编译技术、类型规则和运行时不作为某一种语言的专属成员。','macro-software','靠近构建工具，内部让语言占据更大空间。','java jvm python')
add('languages','编程语言','Programming languages','用怎样的规则表达计算？','比较 C、C++ 与 Rust 的资源管理，或 Java、Kotlin 与 C# 的类型和平台。另一侧从脚本、Web 和函数式语言切入。邻近提示比较角度，多范式语言不强制归入单一类别。','c cpp k py js haskell')
add('runtime','语言运行时','Language runtimes','程序交给谁加载、执行和管理？','JVM、CLR 规定或提供托管执行环境。Node.js 是应用运行时，CPython 同时包含编译与执行。它们不是同一层次的虚拟机。','jvm sclr python node')
add('clr','CLR','Common Language Runtime','.NET 的公共语言运行时为托管代码提供执行服务。','类型信息和垃圾回收由运行时支持。C# 与 CLR 分属语言和执行环境。','sclr')
add('nodejs','Node.js','Node','在浏览器之外运行 JavaScript 的运行时。','它使用 V8 引擎并提供网络与文件等接口。V8 还可嵌入其他宿主。','node lib')
add('cpython','CPython','CPython interpreter','Python 语言的一种实现，会把代码编译为字节码并执行。','实现相关行为不必适用于其他 Python 实现。','python')
add('rustc','rustc','Rust compiler','将 Rust 源码编译为库或可执行程序的编译器。','Cargo 可以调度构建。构建管理与翻译一个 crate 的职责分开。','rustc')
const languages=[
 ['c-language','C','C language','以函数、指针和显式布局操作数据。','能直接处理地址不代表所有语言都要暴露相同的内存模型。','c'],
 ['cpp','C++','C plus plus','以类、模板和资源管理支持多种抽象方式。','与 C 共享许多语法。模板与对象生命周期有自己的规则，并非所有 C 程序都能原样编译。','cpp'],
 ['rust','Rust','Rust language','通过所有权与借用规则约束资源的使用。','借用允许在不转移所有权时访问值。编译器负责检查规则。','rust'],
 ['go','Go','Golang','用接口组合行为，使用 goroutine 和通道组织并发。','并发描述任务如何组织，不保证每个任务都在独立处理器上执行。','go'],
 ['kotlin','Kotlin','Kotlin language','支持空安全类型、函数与类的静态类型语言。','Kotlin/JVM 可以生成类文件。语言本身还有其他目标平台。','k kotlin'],
 ['csharp','C#','C sharp','面向 .NET 生态，支持类、泛型与异步编程。','在托管执行场景中可使用 CLR，语言规则与运行时实现分开。','csharp sclr'],
 ['python','Python','Python language','以缩进表达语句块，动态类型与高级数据结构便于组合程序。','CPython 是实现，Django 和 PyTorch 则各自解决专门问题。','py python2'],
 ['ruby','Ruby','Ruby language','强调对象、消息和代码块的动态语言。','可比较把行为作为块传给迭代方法与显式书写循环。','rb'],
 ['javascript','JavaScript','ECMAScript','以函数、对象原型和动态类型组织程序。','浏览器和 Node.js 都能执行它。宿主提供的接口要与语言区分。','js'],
 ['typescript','TypeScript','TS','在 JavaScript 上增加静态类型检查。','类型标注帮助开发时发现问题，通常在生成 JavaScript 时擦除。','ts'],
 ['haskell','Haskell','Haskell language','以纯函数和非严格求值表达计算。','通过组合函数表达数据变换，函数式编程也能在其他语言中使用。','haskell'],
 ['lisp-family','Lisp 家族','Lisp family','共享符号表达式与代码可作为数据操作的传统。','比较不同方言的宏与求值环境。只因支持函数式编程不会使 Haskell 成为 Lisp。','scheme clj cl'],
 ['scheme','Scheme','Scheme language','强调小型核心、词法作用域和过程抽象的 Lisp 方言。','可以在小型核心之上构造较复杂的控制与抽象。','scheme lisp'],
 ['common-lisp','Common Lisp','CL','包含宏、条件系统与对象系统的标准化 Lisp 方言。','与 Scheme 可对照语言所预置的设施。','cl'],
 ['clojure','Clojure','Clojure language','以不可变数据结构与函数为中心的现代 Lisp 方言。','常见实现运行于 JVM，平台共同性没有替代语言谱系。','clj']]
for(const row of languages)add(...row)

add('web','Web 开发','Web development','浏览器里展示的界面和服务器处理的请求怎样分工？','一侧关注组件和交互，另一侧按请求选择处理逻辑并组织响应。服务端渲染可以跨越两侧。','web web2')
add('ui-web','Web 界面开发','Web UI','如何把状态和交互组织成可复用的界面？','以组件为共同问题，允许库和框架共存。HTTP 定义消息语义，留在网络中。','react vue')
add('react-ui','React · UI','React','用组件描述界面的 JavaScript 库。','组件可以组合，状态变化触发新的渲染。这里只取 Web 使用场景。','react')
add('vue','Vue','Vue.js','以声明式模板和响应式状态构建界面的框架。','把状态绑定到视图，数据改变时更新对应部分。','vue')
add('web-frameworks','服务端 Web 框架','Server-side web frameworks','怎样把 HTTP 请求交给应用逻辑并返回响应？','比较内置能力丰富的框架和小核心框架。Spring MVC 在 Spring Framework 内保留本位，可从此处关联进入。','web django flask express mvc')
add('django','Django','Django framework','用 Python 组织路由、视图、模型与模板的 Web 框架。','内置对象关系映射和管理界面。模型层仍可使用独立数据库。','django')
add('flask','Flask','Flask framework','围绕路由与视图函数组织请求的轻量 Python Web 框架。','数据库等能力可以按需选择扩展。与 Django 对照默认集成范围。','flask')
add('express','Express','Express.js','以路由和中间件组织 Node.js 上的 Web 应用。','请求可经过多个中间件，运行时与请求处理框架各有职责。','express node')
add('application-frameworks','应用开发框架','Application frameworks','如何让应用组件协作、获得依赖并随应用启动？','以三个 JVM 生态的应用框架体系为例。比较组件装配和启动方式，Web 请求仅是其中一种场景。并非所有框架或 Java 包都属于这里。','sf container quarkus micronaut')
add('quarkus','Quarkus','Quarkus framework','面向 Java 应用，把部分框架初始化工作提前到构建期。','可在 JVM 上运行，也有原生构建路线。构建期处理不意味着所有工作都能提前完成。','quarkus')
add('micronaut','Micronaut','Micronaut framework','使用编译期依赖注入来组织应用组件。','以 JVM 应用为例，编译时产生依赖装配所需的信息。可从启动过程对比常规运行期处理。','micronaut jvmfw')
add('spring','Spring 技术体系','Spring projects','一组围绕 Spring 应用编程模型协作的项目。','Framework 提供核心机制，Boot 简化启动和配置，Data 提供数据访问抽象。共同品牌不表示所有项目必须同时安装。','spring sf boot springdata')
add('spring-framework','Spring Framework','Spring Framework core','提供依赖注入、事务管理和 Web 编程支持的框架。','容器管理对象的创建与协作。Spring MVC 是其 Web 子体系，Spring Boot 独立演进。','sf mvc')
add('spring-mvc','Spring MVC','Spring Web MVC','基于 Servlet API 的 Web 框架，以控制器处理请求。','归入 Spring Framework 以保留模块边界。按职责也可与 Django 或 Express 对照。','mvc')
add('spring-container','Spring IoC 容器','Spring IoC container','读取配置、创建并连接应用组件的容器。','依赖注入是交付依赖的方式，Servlet 容器则负责另一种运行环境。','sf')
add('spring-boot','Spring Boot','Spring Boot project','借助约定和自动配置快速启动 Spring 应用。','可按依赖配置 Web 支持，也可用于非 Web 程序。','boot sboot')
add('spring-data','Spring Data','Spring Data projects','为不同数据存储提供一致的访问抽象。','比较面向持久化 API 与直接面向键值存储的项目。数据库服务不因此属于 Spring。','springdata')
add('spring-jpa','Spring Data JPA','Spring Data JPA project','在 JPA 之上支持仓储接口和查询方法。','它提供访问抽象，不负责实现数据库的存储引擎。','sdj')
add('spring-redis','Spring Data Redis','Spring Data Redis project','为 Spring 应用提供访问 Redis 的适配与操作抽象。','这里是客户端集成项目，Redis 服务器另有身份。','jredis')
add('build-tools','构建工具','Build tools','如何组织编译、测试、依赖解析和打包？','Maven 按生命周期组织目标，Gradle 用任务和依赖组织执行。二者均能调用具体编译器。','gradle gradle2 maven')
add('maven','Maven','Apache Maven','用项目对象模型声明依赖与构建规则。','生命周期中的目标由插件执行。项目描述文件只在详情解释。','maven')
add('gradle','Gradle','Gradle Build Tool','用任务及其依赖组织构建。','应用 Java 插件后可获得编译、测试与打包任务，Gradle 也支持其他构建。','gradle gradle2')
add('dl-frameworks','深度学习框架','Deep learning frameworks','如何把模型写成可以求导和执行的程序？','框架提供张量、求导和模型构建能力。架构规定信息如何流动，同一架构可以有不同实现。','torch tf ml')
add('pytorch','PyTorch','Torch Python','通过张量运算、自动求导和模块组合构造模型。','Python 是常用入口，也提供 C++ 前端。框架不归入某一门语言。','pytorch torch')
add('tensorflow','TensorFlow','TensorFlow framework','支持张量计算、自动求导和计算图执行。','可通过 Keras 高层接口构建模型。接口与底层计算系统需要区分。','ml tf')
add('document-db','文档数据库系统','Document databases','以可嵌套的文档组织记录。','可把同一对象的字段和子对象放入文档。支持 JSON 字段的系统不一定以文档为主体。','mongo')
add('mongodb','MongoDB','MongoDB database','把记录以 BSON 文档存入集合。','嵌套字段和数组可以表达复合对象。','mongo')
add('graph-db','图数据库系统','Graph databases','把节点和关系作为主要建模与查询对象。','图数据结构有独立本位。这里关注持续管理和查询图数据的系统。','neo')
add('neo4j','Neo4j','Neo4j database','用带属性的节点与关系表达数据。','例如沿购买关系找出同购商品的顾客。','neo')
add('software-architecture','软件架构','Software architecture','系统怎样划分职责、通信与演化？','从服务边界与事件协作两种关注点看架构决策。它们可以组合，不是互斥选项。','se arch')
add('microservices','微服务架构','Microservices architecture','把业务能力组织为可独立部署的服务。','要处理跨服务通信和数据一致性。单纯多进程并不能说明采用了微服务。','micro')
add('event-driven-architecture','事件驱动架构','Event-driven architecture','事件生产者发布已发生的变化，由消费者响应。','可以让不同组件独立处理同一事件。采用消息工具本身不能决定整个架构。','event')
focus('macro-software','软件工程','怎样把需求变成可验证、可持续修改的系统？','需求界定目标，架构组织职责，测试检查行为。这里取三个可独立探索的问题。','软件工程可研究不同技术的交付与维护，不能据此将每种开发工具收为工程方法。','macro-programs','靠近构建工具。工具自动执行任务，工程还要判断应该交付什么。','se arch')
U['spring-container'].refs.push(source.container)
// 局部坐标以父域半径为单位，最后一列为子域尺度。
const layout={
 '@':{
 'macro-math':[-1.06,.97,-.11,.205],'foundations':[-.56,.59,.07,.28],
 'macro-hardware':[.97,.94,.09,.212],systems:[.69,.33,.12,.265],
 software:[.02,.02,.24,.355],'macro-network':[1.34,-.09,.02,.205],
 'data-management':[-.73,-.06,.1,.225],ir:[-1.31,-.43,.13,.16],
 'macro-ai':[-1.04,-1.03,.02,.25],'computer-graphics':[-.32,-1.04,-.12,.158],
 visualization:[.04,-.64,-.07,.154],'macro-hci':[.44,-1.02,.05,.151],
 'computer-security':[1.18,-.56,-.09,.159],'information-privacy':[.93,-.94,-.12,.126]},
 'macro-software':{'requirements-engineering':[-.47,-.29,.04,.21],'software-architecture':[.35,-.24,.08,.37],'software-testing':[-.18,.43,-.12,.21]},
 'software-architecture':{microservices:[-.42,-.18,.06,.24],'event-driven-architecture':[.44,.16,-.08,.24]},
 foundations:{'computation-theory':[-.34,.42,-.11,.29],algorithms:[-.43,-.26,.12,.34],'data-structures':[.4,-.22,.03,.36]},
 systems:{'macro-os':[.43,.38,.14,.35],'parallel-computing':[-.44,.12,-.1,.33],'distributed-computing':[.31,-.45,.04,.32]},
 software:{'macro-programs':[-.46,.02,.09,.405],web:[.16,-.53,.02,.28],'application-frameworks':[.57,-.04,-.07,.316],'build-tools':[.02,.52,.14,.23],'macro-software':[.51,.46,-.16,.21]},
 'macro-programs':{languages:[-.28,-.29,.1,.49],compiler:[.45,.34,.03,.27],runtime:[.54,-.29,-.11,.24],'type-system':[-.42,.49,-.07,.16]},
 languages:{'c-language':[-.69,-.46,.08,.12],cpp:[-.43,-.63,.08,.12],rust:[-.37,-.29,.1,.12],go:[-.76,-.12,-.04,.12],
 'java-language':[.14,-.52,.03,.135],kotlin:[.54,-.6,.02,.12],csharp:[.68,-.26,-.07,.12],
 python:[-.7,.36,.05,.12],ruby:[-.47,.61,.06,.12],javascript:[-.18,.23,-.03,.12],typescript:[-.08,.51,-.04,.12],
 'lisp-family':[.55,.35,.09,.23],haskell:[.33,.72,.05,.12]},
 'lisp-family':{scheme:[-.44,-.23,.1,.24],'common-lisp':[.43,-.21,-.11,.25],clojure:[.04,.48,.03,.24]},
 compiler:{javac:[.43,-.31,.07,.22],clang:[-.47,-.17,.06,.24],rustc:[-.06,.46,-.13,.25]},
 runtime:{jvm:[-.47,-.26,.1,.21],clr:[.31,-.45,-.05,.2],cpython:[-.38,.39,.04,.22],nodejs:[.51,.32,.05,.22]},
 web:{'ui-web':[-.45,-.08,.09,.34],'web-frameworks':[.42,.1,-.05,.42]},
 'ui-web':{'react-ui':[-.42,.15,.06,.23],vue:[.44,-.18,-.04,.23]},
 'web-frameworks':{django:[-.38,-.26,.07,.25],flask:[-.35,.34,.07,.25],express:[.51,.01,-.11,.25]},
 'application-frameworks':{spring:[-.3,-.21,.1,.49],quarkus:[.54,-.05,-.11,.23],micronaut:[.1,.55,.01,.22]},
 spring:{'spring-framework':[-.4,-.18,.1,.39],'spring-boot':[.36,-.41,.02,.23],'spring-data':[.31,.37,-.08,.33]},
 'spring-framework':{'spring-mvc':[-.45,-.14,.11,.24],'spring-container':[.42,.21,-.1,.24]},
 'spring-data':{'spring-jpa':[-.46,.05,.1,.25],'spring-redis':[.38,-.18,-.09,.25]},
 'build-tools':{maven:[-.41,.2,.05,.26],gradle:[.39,-.14,-.07,.26]},
 'macro-network':{'net-protocols':[-.34,-.17,.11,.46],dns:[.47,-.25,-.04,.22],router:[.24,.46,.03,.22]},
 'net-protocols':{ipv6:[-.47,.42,.05,.21],tcp:[-.46,-.19,.02,.21],udp:[.36,.36,.1,.23],quic:[.54,-.13,.11,.21],http:[-.04,-.6,-.08,.2]},
 dbms:{'relational-databases':[-.49,-.12,.12,.32],'document-db':[.28,-.48,.04,.23],'graph-db':[.46,.15,-.11,.23],'vector-databases':[-.12,.5,.03,.28]},
 'document-db':{mongodb:[.21,-.14,.05,.42]},'graph-db':{neo4j:[-.18,.12,-.04,.43]},
 'dl-frameworks':{pytorch:[-.45,.06,.1,.23],tensorflow:[.44,-.18,-.08,.24]}}
layout.dl=Object.fromEntries(U.dl.members.map(k=>[k,[...world[k].xyz.map((x,t)=>(x-world.dl.xyz[t])/world.dl.scale),world[k].scale/world.dl.scale]]))
layout.dl['dl-frameworks']=[-.32,-.65,-.12,.18]

U.dl.guide[1]+='深度学习框架提供编写和执行这些模型的工具。'
U.dbms.detail='从关系表、文档、图和向量检索需求对照。产品可支持多个模型，这里只选主要定位。'
review.decisions.dbms=U.dbms.detail
U['macro-network'].aliases.push('网络与通信','Networking','网络互联')
U['macro-programs'].aliases=['Programming languages and implementation']
U['macro-programs'].name='编程语言与实现 · Programming languages and implementation'
U.languages.aliases.push('Programming languages')
U['java-language'].detail='在 JVM 路线中，javac 把源文件编译成类文件，虚拟机加载并执行。Spring 可以配合使用，但不属于语言规范。'
const routes={
 compile:['Java 执行','Java 程序怎样运行？','javac 把 Java 源文件编译为类文件，再通过 java 启动器启动 JVM。蓝线从工具指向它支持的语言和目标，切到「运行过程」看文件传递方向。',['CU201','CU202']],
 shared:['共享 JVM','Kotlin 必须变成 Java 吗？','两种语言可以分别编译出 JVM 类文件。共享执行平台不意味着共享源语言。',['CU201','CU202','KJ']],
 app:['Web 应用','一个 Spring Web 项目需要谁？','这里用 Java 写控制器，用 Maven 构建 Spring Boot 项目。MVC 负责请求分派，Maven 负责构建，运行时无需 Maven 参与每次请求。',['JB','BM','MB']],
 pythoncase:['Python 与 AI','PyTorch 属于 Python 吗？','Python 能调用框架，C++ 也可以。框架提供张量和求导能力，保留在深度学习内部。',['PT','PC']]
}
data.topics=routes
function link(id,a,b,v,note,why,keys,kind='Association'){
 E.push({id,a,b,v,note,why,refs:refs(keys),kind,origin:'03 候选',display:'link',group:'技术实例'})
 review.facts[id]=why
}
link('KJ','kotlin','jvm','可编译到','限定 Kotlin/JVM。由 Kotlin 编译器产生兼容类文件。','也有其他编译目标。这里省略工具节点。','k kotlin jvm')
link('JB','spring-boot','java-language','示例控制器使用','Spring 官方示例选用 Java 编写控制器。','该选择仅限这个例子。Spring Boot 也可用于其他语言。','springmvc grad')
link('BM','spring-boot','spring-mvc','可自动配置','限 Servlet Web 应用、相关类存在且满足自动配置条件。','响应式应用或非 Web 应用不必采用这一组合。','sboot mvc')
link('MB','maven','spring-boot','可用于构建','示例选择 Maven 和相应插件。Gradle 是可选路线。','描述构建选择，应用运行时不依赖 Maven 处理请求。','grad maven')
E.at(-1).suffix=' 项目'
link('PT','pytorch','python','提供接口支持','Python 包是常见使用方式。','接口不能决定框架的语义归属。','pytorch torch')
link('PC','pytorch','cpp','也提供前端支持','使用 LibTorch 的 C++ 前端。','并非所有 API 都与 Python 完全一致。','torch')
link('WM','spring-mvc','web-frameworks','按职责属于','作为 Servlet Web 框架处理请求。','默认路径保留与 Spring Framework 的组成关系。','mvc web')
link('DJ','django','python','使用的语言是','框架用 Python 编写应用逻辑。','应用也可同时使用其他语言。','django py')
link('FL','flask','python','使用的语言是','框架通过 Python 视图函数处理请求。','语言相同，默认提供的能力不同。','flask web')
link('EN','express','nodejs','运行于','此处按官方 Node.js 使用方式。','运行环境和处理请求的框架是不同对象。','express node')
link('JS','nodejs','javascript','可执行','以 V8 执行脚本。','浏览器外也能使用相同语言。','lib js')
link('TS','typescript','javascript','通常转译为','类型检查与生成代码也可交由不同工具。','类型标注通常不会原样保留。','ts')
link('QT','quic','udp','承载于','QUIC 包装在 UDP 数据报中。','流的可靠传输由 QUIC 实现。','quic udp')
link('RU','rustc','rust','编译的源语言是','取一个 Rust crate 作为编译单元。','编译器不等同于构建管理器。','rustc')
for(const [k,v] of Object.entries(routes))review.routes[k]=v[3]
review.flows.compile=[['java-language','javac','源文件','用 Java 写的 .java 文件交给 javac。起点代表书写语言，不表示语言自身调用程序。',['CU201']],['javac','jvm','类文件','javac 输出 .class 文件。用户再通过 java 启动器启动兼容 JVM，加载类并调用入口。',['CU202']]]
E.find(e=>e.id==='CU202').refs.push(source.java)
const old=prior.U,moves=[],seen=new Set(),tree=['# Computing Universe 03 · 实际聚合树','','根是导航范围。首层是宏观候选和共享窗口。子项包括分支、代表实例与组成，不能一概解读成子类。SU064 仅为主题索引。','']
const colors={software:'#82e5ca',foundations:'#eeb677',systems:'#7ac3ff',languages:'#75dcff',web:'#f3b382',spring:'#89d7a9','build-tools':'#cdabff','macro-programs':'#82ccff','macro-software':'#a599ff',compiler:'#b8b4ff',runtime:'#eda4cd','dl-frameworks':'#fed388'}
function walk(id,path,xyz,scale,color){
 const n=U[id]
 assert(n&&!seen.has(id),id)
 seen.add(id)
 n.path=[...path,id]
 color=colors[id]||prior.world[id]?.color||color
 if(id!=='@'){
  if(layout[id])n.members=Object.keys(layout[id])
  const role=path.length===1?(id==='macro-math'?'共享基础':'宏观候选'):id==='SU064'?'主题索引':n.members.length?'递归整体':'技术对象'
  world[id]={xyz,scale,color,role}
  if(old[id]&&old[id].path.join('/')!==n.path.join('/'))moves.push({id,from:old[id].path,to:n.path})
 }
 tree.push('  '.repeat(path.length)+'- '+n.label+' · `'+id+'`'+(id==='SU064'?' （主题索引）':''))
 for(const k of n.members){
  const p=prior.world[id],q=prior.world[k]
  const row=layout[id]?.[k]||[...q.xyz.map((a,t)=>(a-p.xyz[t])/p.scale),q.scale/p.scale]
  walk(k,n.path,xyz.map((a,t)=>a+row[t]*scale),scale*row[3],color)
 }
}
U['@'].members=Object.keys(layout['@'])
walk('@',[],[0,0,0],1,'#fff')
assert.equal(seen.size,Object.keys(U).length)
assert(E.every(e=>seen.has(e.a)&&seen.has(e.b)&&e.refs.length))
assert.equal(new Set(E.map(e=>e.id)).size,E.length)
assert.equal(new Set(Object.values(world).map(w=>w.xyz.join())).size,seen.size)
assert(Object.values(world).every(w=>w.xyz.every(Number.isFinite)))
for(const ids of Object.values(review.routes))for(const i of ids)assert(E.some(e=>e.id===i),i)
const roots=U['@'].members
data.mapping=old['@'].members.map(id=>({id,before:old[id].label,after:U[id].path.slice(1)}))
delete data.previousCenters
const additions=Object.keys(U).filter(i=>!old[i])
const save=(f,d)=>fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')
save('universe.json',data)
save('audit.json',{base:'02',sha256:data.sha256,entries:data.mapping,moves,additions:additions.map(i=>U[i]),links:E.slice(prior.E.length),updatedEvidence:['CU202']})
fs.writeFileSync('tree.md',tree.join('\n')+'\n')
const names=ids=>ids.map(i=>U[i].label).join(' → ')
const notes=['# 03 · 02 的入口去向与实际建设证据','','| 原入口 | 03 默认路径 |','|---|---|',...data.mapping.map(m=>'| '+m.before+' | '+names(m.after)+' |'),'','## 重点审核','']
for(const i of [...new Set([...roots,...Object.keys(layout).slice(1),...additions])]){
 const n=U[i]
 notes.push('### '+names(n.path.slice(1)), '',n.summary+' '+n.detail,'',n.members.length?'展开 · '+n.members.map(j=>U[j].label).join('、'):'当前停止于此对象。','',n.refs.map((r,j)=>'[依据 '+(j+1)+']('+r+')').join(' · '),'')
}
fs.writeFileSync('boundaries.md',notes.join('\n'))
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}') 
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
const html=read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','interface.js'].map(read).join('\n'))
fs.writeFileSync('index.html',html)
console.log(seen.size-2,'stars',moves.length,'changed paths',additions.length,'added',E.length,'records')
