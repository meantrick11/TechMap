# 03 · 02 的入口去向与实际建设证据

| 原入口 | 03 默认路径 |
|---|---|
| 人机交互 | 人机交互 |
| 计算机图形学 | 计算机图形学 |
| 数据可视化 | 数据可视化 |
| 人工智能 | 人工智能 |
| 信息检索 | 信息检索 |
| 软件工程 | 软件 → 软件工程 |
| 编程语言与实现 | 软件 → 编程语言与实现 |
| 计算机安全 | 计算机安全 |
| 信息隐私 | 信息隐私 |
| 数据管理 | 数据管理 |
| 操作系统 | 计算机系统 → 操作系统 |
| 并行计算 | 计算机系统 → 并行计算 |
| 分布式计算 | 计算机系统 → 分布式计算 |
| 计算机网络 | 计算机网络 |
| 数据结构 | 计算基础 → 数据结构 |
| 计算机硬件 | 计算机硬件 |
| 数学基础 | 数学基础 |
| 计算理论 | 计算基础 → 计算理论 |
| 算法 | 计算基础 → 算法 |

## 重点审核

### 数学基础

离散数学研究关系，线性代数表达向量与变换，微分与优化讨论变化和选择，概率与统计处理不确定性。 讨论图的性质与讨论一个问题能否被计算，要区分研究对象。这是数学的共享切片。

展开 · 线性代数、微分学、概率论、数值优化、离散数学、统计学

[依据 1](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/) · [依据 2](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/) · [依据 3](https://www.deeplearningbook.org/) · [依据 4](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm) · [依据 5](https://csed.acm.org/knowledge-areas/)

### 计算基础

计算理论研究能力和代价，算法给出求解过程，数据结构组织计算所需的数据。 三者共同解释问题、表示与求解。具体硬件的实现代价另看计算机硬件。

展开 · 计算理论、算法、数据结构

[依据 1](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/) · [依据 2](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

### 计算机硬件

数字逻辑解释运算与记忆的构件，体系结构解释指令、执行和存储如何配合。 用硬件完成地址转换与由系统决定分配哪些页，是两种职责。这里仅覆盖数字计算机。

展开 · 数字逻辑、计算机体系结构

[依据 1](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/) · [依据 2](https://www.nand2tetris.org/course)

### 计算机系统

操作系统管理共享资源，并行计算拆分同时推进的任务，分布式计算面对跨机协调和局部失效。 单机可以并行，跨机传输也不能代替副本协议。这里取资源组织与协作视角。

展开 · 操作系统、并行计算、分布式计算

[依据 1](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/)

### 软件

语言描述程序，编译器和运行时使程序可执行。Web 是开发场景，框架提供组件，工具执行构建，工程方法管理变更。可以从一门语言出发，也可以从要解决的问题进入。 这里看软件的构造与演化。数据库管理系统和操作系统虽由软件实现，仍按其专门职责独立定位。

展开 · 编程语言与实现、Web 开发、应用开发框架、构建工具、软件工程

[依据 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [依据 2](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks) · [依据 3](https://docs.gradle.org/current/userguide/java_plugin.html)

### 计算机网络

DNS 可以查地址，路由器转发分组，传输协议连接端点，HTTP 规定请求和响应的含义。 通信范围更宽，还包括信号、编码与调制。本区聚焦联网设备、互联协议与服务。DNS 可能命中缓存，图中没有固定执行顺序。

展开 · 网络协议、DNS、路由器

[依据 1](https://www.rfc-editor.org/rfc/rfc1122.html) · [依据 2](https://www.rfc-editor.org/rfc/rfc1034.html) · [依据 3](https://www.rfc-editor.org/rfc/rfc9110.html) · [依据 4](https://www.rfc-editor.org/rfc/rfc1812.html) · [依据 5](https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/) · [依据 6](https://gaia.cs.umass.edu/kurose_ross/) · [依据 7](https://www.rfc-editor.org/rfc/rfc8200.html) · [依据 8](https://www.rfc-editor.org/rfc/rfc9293.html)

### 数据管理

研究如何表达、保存、查询、整合和维护数据，让不同使用者能在约束下持续使用可信数据。 本轮只接入数据库管理系统与存储引擎。建模、集成、质量等仍在本次观察范围之外。

展开 · 数据库管理系统、数据库存储引擎

[依据 1](https://www.db-book.com/) · [依据 2](https://nlp.stanford.edu/IR-book/) · [依据 3](https://www.ibm.com/think/topics/data-management) · [依据 4](https://2026.sigmod.org/calls_papers_sigmod_research.shtml) · [依据 5](https://www.ibm.com/think/topics/data-governance)

### 信息检索

从信息集合中找出满足需求的材料，并研究怎样判断结果是否有用。 本轮从索引、相关性评分和候选排序观察检索。评估方法留在历史样板。

展开 · 稠密检索、向量近邻检索、BM25、排序与重排、倒排索引

[依据 1](https://nlp.stanford.edu/IR-book/) · [依据 2](https://web.stanford.edu/class/cs276/)

### 人工智能

研究学习、推理、感知和行动等智能能力的计算方法。 

展开 · 机器学习、生成模型、规划与决策、知识表示与规则推理、检索增强生成、自然语言处理、语音处理、计算机视觉、智能体

[依据 1](https://aima.cs.berkeley.edu/contents.html) · [依据 2](https://www.deeplearningbook.org/) · [依据 3](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm) · [依据 4](https://csed.acm.org/knowledge-areas/)

### 计算机图形学

如何由场景描述生成图像？ 几何对象、光照、材质与相机共同决定像素。这里取渲染为窗口。

展开 · 光线追踪、体绘制

[依据 1](https://www.pbr-book.org/4ed/contents)

### 数据可视化

怎样把数据差异变成可辨认的视觉差异？ 先辨认数据类型与观察任务，再选择位置、形状和颜色等视觉通道。

展开 · 散点图、节点链接图

[依据 1](https://www.cs.ubc.ca/~tmm/vadbook/)

### 人机交互

人怎样理解、操作和评价一个系统？ 从任务和人的反馈观察界面。原型让设计可试用，可用性测试让理解偏差变得可见。

展开 · 交互原型、可用性测试

[依据 1](https://csed.acm.org/human-computer-interaction/)

### 计算机安全

系统如何保护资源免受未授权访问？ 以身份验证和访问控制为例，区分确认请求者与决定允许的操作。

展开 · 身份验证、访问控制

[依据 1](https://www.nist.gov/cyberframework) · [依据 2](https://www.nist.gov/publications/security-and-privacy-controls-information-systems-and-organizations-0)

### 信息隐私

数据处理会给个人带来什么影响？ 从收集范围与统计发布两处观察风险。隐私涉及处理目的、个人影响和保护技术。

展开 · 数据最小化、差分隐私

[依据 1](https://www.nist.gov/privacy-framework) · [依据 2](https://www.nist.gov/publications/guidelines-evaluating-differential-privacy-guarantees)

### 软件 → 软件工程

需求界定目标，架构组织职责，测试检查行为。这里取三个可独立探索的问题。 软件工程可研究不同技术的交付与维护，不能据此将每种开发工具收为工程方法。

展开 · 需求工程、软件架构、软件测试

[依据 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [依据 2](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)

### 软件 → 软件工程 → 软件架构

系统怎样划分职责、通信与演化？ 从服务边界与事件协作两种关注点看架构决策。它们可以组合，不是互斥选项。

展开 · 微服务架构、事件驱动架构

[依据 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [依据 2](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)

### 软件 → 编程语言与实现

先从编程语言辨认写法与设计，再对照编译器和运行时。类型系统解释允许怎样组合值与操作。 编译技术、类型规则和运行时不作为某一种语言的专属成员。

展开 · 编程语言、编译器、语言运行时、类型系统

[依据 1](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) · [依据 2](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) · [依据 3](https://docs.python.org/3/glossary.html) · [依据 4](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) · [依据 5](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) · [依据 6](https://web.stanford.edu/class/cs143/syllabus.html) · [依据 7](https://web.stanford.edu/class/cs143/)

### 软件 → 编程语言与实现 → 编程语言

用怎样的规则表达计算？ 比较 C、C++ 与 Rust 的资源管理，或 Java、Kotlin 与 C# 的类型和平台。另一侧从脚本、Web 和函数式语言切入。邻近提示比较角度，多范式语言不强制归入单一类别。

展开 · C、C++、Rust、Go、Java 语言、Kotlin、C#、Python、Ruby、JavaScript、TypeScript、Lisp 家族、Haskell

[依据 1](https://en.cppreference.com/w/c/language.html) · [依据 2](https://www.stroustrup.com/bs_faq.html) · [依据 3](https://kotlinlang.org/docs/command-line.html) · [依据 4](https://docs.python.org/3/tutorial/) · [依据 5](https://developer.mozilla.org/en-US/docs/Web/JavaScript) · [依据 6](https://www.haskell.org/)

### 软件 → 编程语言与实现 → 编程语言 → Lisp 家族

共享符号表达式与代码可作为数据操作的传统。 比较不同方言的宏与求值环境。只因支持函数式编程不会使 Haskell 成为 Lisp。

展开 · Scheme、Common Lisp、Clojure

[依据 1](https://www.scheme.org/) · [依据 2](https://clojure.org/about/rationale) · [依据 3](https://lisp-lang.org/)

### 软件 → 编程语言与实现 → 编译器

分析源程序并翻译为目标表示。目标可以是另一种语言、中间表示或机器指令。 在「编程语言与实现」中观察。语言的语法和类型约束界定程序，编译器分析并翻译程序。选择两者交界处的具体对象。

展开 · javac、Clang、rustc

[依据 1](https://web.stanford.edu/class/cs143/syllabus.html) · [依据 2](https://web.stanford.edu/class/cs143/)

### 软件 → 编程语言与实现 → 语言运行时

程序交给谁加载、执行和管理？ JVM、CLR 规定或提供托管执行环境。Node.js 是应用运行时，CPython 同时包含编译与执行。它们不是同一层次的虚拟机。

展开 · Java 虚拟机、CLR、CPython、Node.js

[依据 1](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) · [依据 2](https://learn.microsoft.com/en-us/dotnet/standard/clr) · [依据 3](https://docs.python.org/3/glossary.html) · [依据 4](https://nodejs.org/en/about)

### 软件 → Web 开发

浏览器里展示的界面和服务器处理的请求怎样分工？ 一侧关注组件和交互，另一侧按请求选择处理逻辑并组织响应。服务端渲染可以跨越两侧。

展开 · Web 界面开发、服务端 Web 框架

[依据 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks) · [依据 2](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction)

### 软件 → Web 开发 → Web 界面开发

如何把状态和交互组织成可复用的界面？ 以组件为共同问题，允许库和框架共存。HTTP 定义消息语义，留在网络中。

展开 · React · UI、Vue

[依据 1](https://react.dev/) · [依据 2](https://vuejs.org/guide/introduction.html)

### 软件 → Web 开发 → 服务端 Web 框架

怎样把 HTTP 请求交给应用逻辑并返回响应？ 比较内置能力丰富的框架和小核心框架。Spring MVC 在 Spring Framework 内保留本位，可从此处关联进入。

展开 · Django、Flask、Express

[依据 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks) · [依据 2](https://www.djangoproject.com/start/overview/) · [依据 3](https://flask.palletsprojects.com/en/stable/) · [依据 4](https://expressjs.com/) · [依据 5](https://docs.spring.io/spring-framework/reference/web/webmvc.html)

### 软件 → 应用开发框架

如何让应用组件协作、获得依赖并随应用启动？ 以三个 JVM 生态的应用框架体系为例。比较组件装配和启动方式，Web 请求仅是其中一种场景。并非所有框架或 Java 包都属于这里。

展开 · Spring 技术体系、Quarkus、Micronaut

[依据 1](https://docs.spring.io/spring-framework/reference/overview.html) · [依据 2](https://docs.spring.io/spring-framework/reference/core/beans/introduction.html) · [依据 3](https://quarkus.io/about/) · [依据 4](https://micronaut.io/)

### 软件 → 应用开发框架 → Spring 技术体系

一组围绕 Spring 应用编程模型协作的项目。 Framework 提供核心机制，Boot 简化启动和配置，Data 提供数据访问抽象。共同品牌不表示所有项目必须同时安装。

展开 · Spring Framework、Spring Boot、Spring Data

[依据 1](https://spring.io/projects) · [依据 2](https://docs.spring.io/spring-framework/reference/overview.html) · [依据 3](https://spring.io/projects/spring-boot) · [依据 4](https://spring.io/projects/spring-data)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Framework

提供依赖注入、事务管理和 Web 编程支持的框架。 容器管理对象的创建与协作。Spring MVC 是其 Web 子体系，Spring Boot 独立演进。

展开 · Spring MVC、Spring IoC 容器

[依据 1](https://docs.spring.io/spring-framework/reference/overview.html) · [依据 2](https://docs.spring.io/spring-framework/reference/web/webmvc.html)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Data

为不同数据存储提供一致的访问抽象。 比较面向持久化 API 与直接面向键值存储的项目。数据库服务不因此属于 Spring。

展开 · Spring Data JPA、Spring Data Redis

[依据 1](https://spring.io/projects/spring-data)

### 软件 → 构建工具

如何组织编译、测试、依赖解析和打包？ Maven 按生命周期组织目标，Gradle 用任务和依赖组织执行。二者均能调用具体编译器。

展开 · Maven、Gradle

[依据 1](https://docs.gradle.org/current/userguide/java_plugin.html) · [依据 2](https://docs.gradle.org/current/userguide/what_is_gradle.html) · [依据 3](https://maven.apache.org/what-is-maven.html)

### 计算机网络 → 网络协议

不同设备用哪些约定交换信息？ IP 处理寻址与转发，TCP 提供可靠字节流，UDP 传递数据报，QUIC 在 UDP 上提供安全的多路传输，HTTP 规定应用语义。

展开 · IPv6、TCP、UDP、QUIC、HTTP

[依据 1](https://www.rfc-editor.org/rfc/rfc1122.html) · [依据 2](https://www.rfc-editor.org/rfc/rfc8200.html) · [依据 3](https://www.rfc-editor.org/rfc/rfc768.html) · [依据 4](https://www.rfc-editor.org/rfc/rfc9000.html) · [依据 5](https://www.rfc-editor.org/rfc/rfc9110.html)

### 数据管理 → 数据库管理系统

提供数据定义、存取和受控更新等能力，管理数据库的软件系统。 从关系表、文档、图和向量检索需求对照。产品可支持多个模型，这里只选主要定位。

展开 · 关系数据库系统、文档数据库系统、图数据库系统、向量数据库系统

[依据 1](https://www.db-book.com/slides-dir/PDF-dir/ch1.pdf) · [依据 2](https://www.db-book.com/slides-dir/PDF-dir/ch10.pdf) · [依据 3](https://www.postgresql.org/docs/current/intro-whatis.html) · [依据 4](https://qdrant.tech/documentation/overview/)

### 数据管理 → 数据库管理系统 → 文档数据库系统

以可嵌套的文档组织记录。 可把同一对象的字段和子对象放入文档。支持 JSON 字段的系统不一定以文档为主体。

展开 · MongoDB

[依据 1](https://www.mongodb.com/docs/manual/core/document/)

### 数据管理 → 数据库管理系统 → 图数据库系统

把节点和关系作为主要建模与查询对象。 图数据结构有独立本位。这里关注持续管理和查询图数据的系统。

展开 · Neo4j

[依据 1](https://neo4j.com/docs/getting-started/graph-database/)

### 人工智能 → 机器学习 → 深度学习 → 深度学习框架

如何把模型写成可以求导和执行的程序？ 框架提供张量、求导和模型构建能力。架构规定信息如何流动，同一架构可以有不同实现。

展开 · PyTorch、TensorFlow

[依据 1](https://docs.pytorch.org/cppdocs/frontend.html) · [依据 2](https://www.tensorflow.org/guide/keras) · [依据 3](https://www.tensorflow.org/guide/basics)

### 人工智能 → 机器学习 → 深度学习

以多层可学习表示和深层模型形成的机器学习子体系。 架构、计算机制、目标与训练是不同角色，不是互斥同类模型。

展开 · 神经网络架构、模型微调、神经网络计算机制、损失函数与学习目标、训练与正则化、深度学习框架

[依据 1](https://www.deeplearningbook.org/contents/ml.html) · [依据 2](https://www.deeplearningbook.org/contents/mlp.html)

### 计算机网络 → 网络协议 → UDP

通过端口交换数据报，保留消息边界。 UDP 本身不承诺送达和顺序。采用它的上层协议仍可以实现可靠传输。

当前停止于此对象。

[依据 1](https://www.rfc-editor.org/rfc/rfc768.html)

### 计算机网络 → 网络协议 → QUIC

在 UDP 数据报之上构造安全连接与多条流。 不同流可以独立推进。QUIC 并非把 UDP 本身变成可靠协议。

当前停止于此对象。

[依据 1](https://www.rfc-editor.org/rfc/rfc9000.html)

### 计算机网络 → 网络协议 → HTTP

约定资源、请求方法、响应状态与表示的语义。 例如 GET 请求取得资源的表示。不同 HTTP 版本可采用不同传输协议。

当前停止于此对象。

[依据 1](https://www.rfc-editor.org/rfc/rfc9110.html)

### 计算机网络 → DNS

按分层名称查找资源记录的分布式命名系统。 地址记录能帮助客户端定位主机。DNS 还包含其他记录，查名字与转发分组是两件事。

当前停止于此对象。

[依据 1](https://www.rfc-editor.org/rfc/rfc1034.html) · [依据 2](https://www.cloudflare.com/learning/dns/what-is-dns/)

### 计算机网络 → 路由器

在网络之间根据目的地址等信息转发分组。 转发选下一跳，不替用户解释网页内容。家用设备常把路由和无线接入整合在一起。

当前停止于此对象。

[依据 1](https://www.cloudflare.com/learning/network-layer/what-is-a-router/) · [依据 2](https://www.rfc-editor.org/rfc/rfc1812.html)

### 软件 → 编程语言与实现 → 语言运行时 → CLR

.NET 的公共语言运行时为托管代码提供执行服务。 类型信息和垃圾回收由运行时支持。C# 与 CLR 分属语言和执行环境。

当前停止于此对象。

[依据 1](https://learn.microsoft.com/en-us/dotnet/standard/clr)

### 软件 → 编程语言与实现 → 语言运行时 → Node.js

在浏览器之外运行 JavaScript 的运行时。 它使用 V8 引擎并提供网络与文件等接口。V8 还可嵌入其他宿主。

当前停止于此对象。

[依据 1](https://nodejs.org/en/about) · [依据 2](https://nodejs.org/en/learn/getting-started/the-v8-javascript-engine)

### 软件 → 编程语言与实现 → 语言运行时 → CPython

Python 语言的一种实现，会把代码编译为字节码并执行。 实现相关行为不必适用于其他 Python 实现。

当前停止于此对象。

[依据 1](https://docs.python.org/3/glossary.html)

### 软件 → 编程语言与实现 → 编译器 → rustc

将 Rust 源码编译为库或可执行程序的编译器。 Cargo 可以调度构建。构建管理与翻译一个 crate 的职责分开。

当前停止于此对象。

[依据 1](https://doc.rust-lang.org/rustc/what-is-rustc.html)

### 软件 → 编程语言与实现 → 编程语言 → C

以函数、指针和显式布局操作数据。 能直接处理地址不代表所有语言都要暴露相同的内存模型。

当前停止于此对象。

[依据 1](https://en.cppreference.com/w/c/language.html)

### 软件 → 编程语言与实现 → 编程语言 → C++

以类、模板和资源管理支持多种抽象方式。 与 C 共享许多语法。模板与对象生命周期有自己的规则，并非所有 C 程序都能原样编译。

当前停止于此对象。

[依据 1](https://www.stroustrup.com/bs_faq.html)

### 软件 → 编程语言与实现 → 编程语言 → Rust

通过所有权与借用规则约束资源的使用。 借用允许在不转移所有权时访问值。编译器负责检查规则。

当前停止于此对象。

[依据 1](https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html)

### 软件 → 编程语言与实现 → 编程语言 → Go

用接口组合行为，使用 goroutine 和通道组织并发。 并发描述任务如何组织，不保证每个任务都在独立处理器上执行。

当前停止于此对象。

[依据 1](https://go.dev/doc/effective_go)

### 软件 → 编程语言与实现 → 编程语言 → Kotlin

支持空安全类型、函数与类的静态类型语言。 Kotlin/JVM 可以生成类文件。语言本身还有其他目标平台。

当前停止于此对象。

[依据 1](https://kotlinlang.org/docs/command-line.html) · [依据 2](https://kotlinlang.org/docs/jvm-get-started.html)

### 软件 → 编程语言与实现 → 编程语言 → C#

面向 .NET 生态，支持类、泛型与异步编程。 在托管执行场景中可使用 CLR，语言规则与运行时实现分开。

当前停止于此对象。

[依据 1](https://learn.microsoft.com/en-us/dotnet/csharp/tour-of-csharp/overview) · [依据 2](https://learn.microsoft.com/en-us/dotnet/standard/clr)

### 软件 → 编程语言与实现 → 编程语言 → Python

以缩进表达语句块，动态类型与高级数据结构便于组合程序。 CPython 是实现，Django 和 PyTorch 则各自解决专门问题。

当前停止于此对象。

[依据 1](https://docs.python.org/3/tutorial/) · [依据 2](https://www.python.org/about/)

### 软件 → 编程语言与实现 → 编程语言 → Ruby

强调对象、消息和代码块的动态语言。 可比较把行为作为块传给迭代方法与显式书写循环。

当前停止于此对象。

[依据 1](https://www.ruby-lang.org/en/about/)

### 软件 → 编程语言与实现 → 编程语言 → JavaScript

以函数、对象原型和动态类型组织程序。 浏览器和 Node.js 都能执行它。宿主提供的接口要与语言区分。

当前停止于此对象。

[依据 1](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

### 软件 → 编程语言与实现 → 编程语言 → TypeScript

在 JavaScript 上增加静态类型检查。 类型标注帮助开发时发现问题，通常在生成 JavaScript 时擦除。

当前停止于此对象。

[依据 1](https://www.typescriptlang.org/docs/handbook/typescript-from-scratch.html)

### 软件 → 编程语言与实现 → 编程语言 → Haskell

以纯函数和非严格求值表达计算。 通过组合函数表达数据变换，函数式编程也能在其他语言中使用。

当前停止于此对象。

[依据 1](https://www.haskell.org/)

### 软件 → 编程语言与实现 → 编程语言 → Lisp 家族 → Scheme

强调小型核心、词法作用域和过程抽象的 Lisp 方言。 可以在小型核心之上构造较复杂的控制与抽象。

当前停止于此对象。

[依据 1](https://www.scheme.org/) · [依据 2](https://r7rs.org/)

### 软件 → 编程语言与实现 → 编程语言 → Lisp 家族 → Common Lisp

包含宏、条件系统与对象系统的标准化 Lisp 方言。 与 Scheme 可对照语言所预置的设施。

当前停止于此对象。

[依据 1](https://lisp-lang.org/)

### 软件 → 编程语言与实现 → 编程语言 → Lisp 家族 → Clojure

以不可变数据结构与函数为中心的现代 Lisp 方言。 常见实现运行于 JVM，平台共同性没有替代语言谱系。

当前停止于此对象。

[依据 1](https://clojure.org/about/rationale)

### 软件 → Web 开发 → Web 界面开发 → React · UI

用组件描述界面的 JavaScript 库。 组件可以组合，状态变化触发新的渲染。这里只取 Web 使用场景。

当前停止于此对象。

[依据 1](https://react.dev/)

### 软件 → Web 开发 → Web 界面开发 → Vue

以声明式模板和响应式状态构建界面的框架。 把状态绑定到视图，数据改变时更新对应部分。

当前停止于此对象。

[依据 1](https://vuejs.org/guide/introduction.html)

### 软件 → Web 开发 → 服务端 Web 框架 → Django

用 Python 组织路由、视图、模型与模板的 Web 框架。 内置对象关系映射和管理界面。模型层仍可使用独立数据库。

当前停止于此对象。

[依据 1](https://www.djangoproject.com/start/overview/)

### 软件 → Web 开发 → 服务端 Web 框架 → Flask

围绕路由与视图函数组织请求的轻量 Python Web 框架。 数据库等能力可以按需选择扩展。与 Django 对照默认集成范围。

当前停止于此对象。

[依据 1](https://flask.palletsprojects.com/en/stable/)

### 软件 → Web 开发 → 服务端 Web 框架 → Express

以路由和中间件组织 Node.js 上的 Web 应用。 请求可经过多个中间件，运行时与请求处理框架各有职责。

当前停止于此对象。

[依据 1](https://expressjs.com/) · [依据 2](https://nodejs.org/en/about)

### 软件 → 应用开发框架 → Quarkus

面向 Java 应用，把部分框架初始化工作提前到构建期。 可在 JVM 上运行，也有原生构建路线。构建期处理不意味着所有工作都能提前完成。

当前停止于此对象。

[依据 1](https://quarkus.io/about/)

### 软件 → 应用开发框架 → Micronaut

使用编译期依赖注入来组织应用组件。 以 JVM 应用为例，编译时产生依赖装配所需的信息。可从启动过程对比常规运行期处理。

当前停止于此对象。

[依据 1](https://micronaut.io/) · [依据 2](https://docs.micronaut.io/latest/guide/)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Framework → Spring MVC

基于 Servlet API 的 Web 框架，以控制器处理请求。 归入 Spring Framework 以保留模块边界。按职责也可与 Django 或 Express 对照。

当前停止于此对象。

[依据 1](https://docs.spring.io/spring-framework/reference/web/webmvc.html)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Framework → Spring IoC 容器

读取配置、创建并连接应用组件的容器。 依赖注入是交付依赖的方式，Servlet 容器则负责另一种运行环境。

当前停止于此对象。

[依据 1](https://docs.spring.io/spring-framework/reference/overview.html) · [依据 2](https://docs.spring.io/spring-framework/reference/core/beans/introduction.html)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Boot

借助约定和自动配置快速启动 Spring 应用。 可按依赖配置 Web 支持，也可用于非 Web 程序。

当前停止于此对象。

[依据 1](https://spring.io/projects/spring-boot) · [依据 2](https://docs.spring.io/spring-boot/reference/web/servlet.html)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Data → Spring Data JPA

在 JPA 之上支持仓储接口和查询方法。 它提供访问抽象，不负责实现数据库的存储引擎。

当前停止于此对象。

[依据 1](https://spring.io/projects/spring-data-jpa)

### 软件 → 应用开发框架 → Spring 技术体系 → Spring Data → Spring Data Redis

为 Spring 应用提供访问 Redis 的适配与操作抽象。 这里是客户端集成项目，Redis 服务器另有身份。

当前停止于此对象。

[依据 1](https://spring.io/projects/spring-data-redis)

### 软件 → 构建工具 → Maven

用项目对象模型声明依赖与构建规则。 生命周期中的目标由插件执行。项目描述文件只在详情解释。

当前停止于此对象。

[依据 1](https://maven.apache.org/what-is-maven.html)

### 软件 → 构建工具 → Gradle

用任务及其依赖组织构建。 应用 Java 插件后可获得编译、测试与打包任务，Gradle 也支持其他构建。

当前停止于此对象。

[依据 1](https://docs.gradle.org/current/userguide/java_plugin.html) · [依据 2](https://docs.gradle.org/current/userguide/what_is_gradle.html)

### 人工智能 → 机器学习 → 深度学习 → 深度学习框架 → PyTorch

通过张量运算、自动求导和模块组合构造模型。 Python 是常用入口，也提供 C++ 前端。框架不归入某一门语言。

当前停止于此对象。

[依据 1](https://pytorch.org/get-started/locally/) · [依据 2](https://docs.pytorch.org/cppdocs/frontend.html)

### 人工智能 → 机器学习 → 深度学习 → 深度学习框架 → TensorFlow

支持张量计算、自动求导和计算图执行。 可通过 Keras 高层接口构建模型。接口与底层计算系统需要区分。

当前停止于此对象。

[依据 1](https://www.tensorflow.org/guide/basics) · [依据 2](https://www.tensorflow.org/guide/keras)

### 数据管理 → 数据库管理系统 → 文档数据库系统 → MongoDB

把记录以 BSON 文档存入集合。 嵌套字段和数组可以表达复合对象。

当前停止于此对象。

[依据 1](https://www.mongodb.com/docs/manual/core/document/)

### 数据管理 → 数据库管理系统 → 图数据库系统 → Neo4j

用带属性的节点与关系表达数据。 例如沿购买关系找出同购商品的顾客。

当前停止于此对象。

[依据 1](https://neo4j.com/docs/getting-started/graph-database/)

### 软件 → 软件工程 → 软件架构 → 微服务架构

把业务能力组织为可独立部署的服务。 要处理跨服务通信和数据一致性。单纯多进程并不能说明采用了微服务。

当前停止于此对象。

[依据 1](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/microservices)

### 软件 → 软件工程 → 软件架构 → 事件驱动架构

事件生产者发布已发生的变化，由消费者响应。 可以让不同组件独立处理同一事件。采用消息工具本身不能决定整个架构。

当前停止于此对象。

[依据 1](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/event-driven)
