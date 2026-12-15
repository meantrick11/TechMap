# 抽查依据 · 新增与调整对象

## 数学基础

离散数学研究关系，线性代数表达向量与变换，微分与优化讨论变化和选择，概率与统计处理不确定性。 讨论图的性质与讨论一个问题能否被计算，要区分研究对象。这是数学的共享切片。

[资料 1](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/) · [资料 2](https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/) · [资料 3](https://www.deeplearningbook.org/) · [资料 4](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm) · [资料 5](https://csed.acm.org/knowledge-areas/)

## 计算基础

计算理论研究能力和代价，算法给出求解过程，数据结构组织计算所需的数据。 三者共同解释问题、表示与求解。具体硬件的实现代价另看计算机硬件。

[资料 1](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/) · [资料 2](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## 计算机硬件

数字逻辑解释运算与记忆的构件，体系结构解释指令、执行和存储如何配合。 用硬件完成地址转换与由系统决定分配哪些页，是两种职责。这里仅覆盖数字计算机。

[资料 1](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/) · [资料 2](https://www.nand2tetris.org/course)

## 操作系统

先看内核实例，再比较调度、虚拟内存与文件系统怎样管理计算时间、地址空间与持久数据。 硬件定义指令及地址转换能力，操作系统决定何时为谁分配资源。内核实例与资源机制分开放置。

[资料 1](https://pages.cs.wisc.edu/~remzi/OSTEP/) · [资料 2](https://pdos.csail.mit.edu/6.828/2025/xv6.html) · [资料 3](https://docs.kernel.org/mm/index.html)

## 容器运行与管理

怎样启动一个隔离进程，怎样管理分布在多台机器上的容器工作负载？ 本组比较单机工具和集群编排的职责，不应把 Docker 和 Kubernetes 理解为可直接替换的同类产品。

[资料 1](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/) · [资料 2](https://docs.podman.io/en/latest/) · [资料 3](https://kubernetes.io/docs/concepts/overview/)

## 分布式计算

多台机器怎样在延迟或故障下共同工作？ 远程调用提供交互方式，共识处理多个节点如何作出一致决定。只选两个代表问题。

[资料 1](https://pdos.csail.mit.edu/6.824/) · [资料 2](https://raft.github.io/)

## 机器虚拟化

如何在同一物理主机上为多个来宾系统提供虚拟机器？ KVM 和 Hyper-V 都可承载来宾系统。操作系统级容器通常共享宿主内核，需要另行比较。

[资料 1](https://www.linux-kvm.org/page/Main_Page) · [资料 2](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/about/)

## 并行计算

一个计算怎样拆分，使不同部分同时推进？ 看可并行的工作、依赖和合并代价。按数据划分与按任务划分可以组合。

[资料 1](https://www.cs.cmu.edu/~guyb/paralg/) · [资料 2](https://www.openmp.org/specifications/)

## 编程语言与实现

先比较语言本身，再辨认编译器、运行时和共享基础设施。类型系统回答程序中的值能怎样组合。 LLVM 的公共能力与具体编译器有区别；只有采用关系不足以收走采用者。

[资料 1](https://llvm.org/) · [资料 2](https://clang.llvm.org/) · [资料 3](https://docs.oracle.com/en/java/javase/21/docs/specs/man/java.html) · [资料 4](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) · [资料 5](https://docs.python.org/3/glossary.html) · [资料 6](https://docs.oracle.com/javase/specs/jls/se21/html/index.html) · [资料 7](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) · [资料 8](https://web.stanford.edu/class/cs143/syllabus.html) · [资料 9](https://web.stanford.edu/class/cs143/)

## Web 开发

从浏览器呈现页面，到服务端处理请求，再看同时参与两端的框架。 HTML 表达文档结构，CSS 负责样式。JavaScript 留在语言体系，HTTP 留在网络协议。这里只展开有独立比较价值的开发路线。

[资料 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/First_steps/Web_frameworks) · [资料 2](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction) · [资料 3](https://developer.mozilla.org/en-US/docs/Web/HTML) · [资料 4](https://developer.mozilla.org/en-US/docs/Web/CSS)

## 客户端界面开发

如何为移动和桌面应用构造界面、响应输入并部署到设备？ 这里只取安装运行的客户端样本。比较平台工具包与跨平台实现，部署目标可交叉。浏览器页面开发另见 Web。

[资料 1](https://doc.qt.io/qt-6/supported-platforms.html) · [资料 2](https://docs.flutter.dev/reference/supported-platforms) · [资料 3](https://developer.android.com/develop/ui/compose) · [资料 4](https://developer.apple.com/documentation/swiftui/) · [资料 5](https://www.electronjs.org/docs/latest/)

## JVM 应用框架

围绕 JVM 应用，比较框架怎样装配组件、配置依赖并启动服务。 Spring 家族以 Framework 为核心，Quarkus 与 Micronaut 可比较构建期处理方式。能在 JVM 使用的测试包不因此纳入。原生构建等其他执行目标仍然成立。

[资料 1](https://docs.spring.io/spring-framework/reference/overview.html) · [资料 2](https://quarkus.io/about/) · [资料 3](https://micronaut.io/)

## 关系数据映射

应用中的对象如何与关系表、SQL 和结果集对应？ 比较对象关系映射与显式 SQL 映射。这里看应用与数据间的适配，数据库服务器和存储引擎另有本位。

[资料 1](https://hibernate.org/orm/) · [资料 2](https://mybatis.org/mybatis-3/) · [资料 3](https://docs.sqlalchemy.org/en/20/orm/)

## 构建工具

如何组织编译、测试、依赖解析和打包？ Maven 按生命周期组织目标，Gradle 用任务和依赖组织执行。二者均能调用具体编译器。

[资料 1](https://docs.gradle.org/current/userguide/java_plugin.html) · [资料 2](https://docs.gradle.org/current/userguide/what_is_gradle.html) · [资料 3](https://maven.apache.org/what-is-maven.html)

## 软件工程

需求明确目标，架构划分职责，测试提供反馈，版本控制保留变更轨迹。 局部按工程问题展开，不要求所有在开发中使用的产品都成为子项。

[资料 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [资料 2](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) · [资料 3](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)

## 计算机网络

DNS 可以查地址，路由器转发分组，传输协议连接端点，HTTP 规定请求和响应的含义。 通信范围更宽，还包括信号、编码与调制。本区聚焦联网设备、互联协议与服务。DNS 可能命中缓存，图中没有固定执行顺序。

[资料 1](https://www.rfc-editor.org/rfc/rfc1122.html) · [资料 2](https://www.rfc-editor.org/rfc/rfc1034.html) · [资料 3](https://www.rfc-editor.org/rfc/rfc9110.html) · [资料 4](https://www.rfc-editor.org/rfc/rfc1812.html) · [资料 5](https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/) · [资料 6](https://gaia.cs.umass.edu/kurose_ross/) · [资料 7](https://www.rfc-editor.org/rfc/rfc8200.html) · [资料 8](https://www.rfc-editor.org/rfc/rfc9293.html)

## 数据管理

比较数据库系统、存储引擎与分布式数据处理。保存数据、访问记录与计算结果分别由什么技术承担？ 以 Spark、Flink 对照处理模型。数据建模、集成与治理仍只在历史样板。

[资料 1](https://spark.apache.org/docs/latest/) · [资料 2](https://flink.apache.org/what-is-flink/flink-architecture/) · [资料 3](https://redis.io/docs/latest/develop/data-types/) · [资料 4](https://www.db-book.com/) · [资料 5](https://nlp.stanford.edu/IR-book/) · [资料 6](https://www.ibm.com/think/topics/data-management) · [资料 7](https://2026.sigmod.org/calls_papers_sigmod_research.shtml) · [资料 8](https://www.ibm.com/think/topics/data-governance)

## 信息检索

从信息集合中找出满足需求的材料，并研究怎样判断结果是否有用。 本轮从索引、相关性评分和候选排序观察检索。评估方法留在历史样板。

[资料 1](https://nlp.stanford.edu/IR-book/) · [资料 2](https://web.stanford.edu/class/cs276/)

## 人工智能

研究学习、推理、感知和行动等智能能力的计算方法。 

[资料 1](https://aima.cs.berkeley.edu/contents.html) · [资料 2](https://www.deeplearningbook.org/) · [资料 3](https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm) · [资料 4](https://csed.acm.org/knowledge-areas/)

## 计算机图形学

如何由场景描述生成图像？ 几何对象、光照、材质与相机共同决定像素。这里取渲染为窗口。

[资料 1](https://www.pbr-book.org/4ed/contents)

## 数据可视化

怎样把数据差异变成可辨认的视觉差异？ 先辨认数据类型与观察任务，再选择位置、形状和颜色等视觉通道。

[资料 1](https://www.cs.ubc.ca/~tmm/vadbook/)

## 人机交互

人怎样理解、操作和评价一个系统？ 从任务和人的反馈观察界面。原型让设计可试用，可用性测试让理解偏差变得可见。

[资料 1](https://csed.acm.org/human-computer-interaction/)

## 计算机安全

系统如何保护资源免受未授权访问？ 以身份验证和访问控制为例，区分确认请求者与决定允许的操作。

[资料 1](https://www.nist.gov/cyberframework) · [资料 2](https://www.nist.gov/publications/security-and-privacy-controls-information-systems-and-organizations-0)

## 信息隐私

数据处理会给个人带来什么影响？ 从收集范围与统计发布两处观察风险。隐私涉及处理目的、个人影响和保护技术。

[资料 1](https://www.nist.gov/privacy-framework) · [资料 2](https://www.nist.gov/publications/guidelines-evaluating-differential-privacy-guarantees)

## Web 开发 › Web 界面开发

声明式界面如何随状态变化？比较 React 的组件库、Vue 的响应式更新、Angular 的整合能力与 Svelte 的编译方式。 以 Web 界面开发为共同问题。组件、指令与普通 API 留在详情。React 也有跨 Web 的用途。

[资料 1](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction) · [资料 2](https://react.dev/) · [资料 3](https://vuejs.org/guide/introduction.html) · [资料 4](https://angular.dev/overview) · [资料 5](https://svelte.dev/)

## Web 开发 › 全栈 Web 框架

同一应用怎样同时组织页面、路由和服务端代码？ 比较围绕两种组件体系的框架。也可只使用部分能力，不能要求每个应用都有专属服务器。

[资料 1](https://nextjs.org/docs) · [资料 2](https://nuxt.com/docs/4.x/getting-started/introduction)

## 软件工程 › 软件测试

通过设计和执行测试发现偏差，提供行为证据。通过有限测试不能证明没有缺陷。 选择测试框架比较测试的组织与执行。测试方法、覆盖率、边界值等尚未系统展开。

[资料 1](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf) · [资料 2](https://docs.junit.org/current/overview.html) · [资料 3](https://docs.pytest.org/en/stable/)

## 软件工程 › 软件测试 › 自动化测试框架

如何发现测试、组织用例并报告执行结果？ JUnit 和 pytest 服务不同语言环境。它们与构建工具协作，测试的目的仍是检验行为。

[资料 1](https://docs.junit.org/current/overview.html) · [资料 2](https://docs.pytest.org/en/stable/)

## 软件工程 › 版本控制

管理文件演化、协作与历史版本。 用集中仓库与分布式仓库比较协作方式。版本控制与项目构建可以分开使用。

[资料 1](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F) · [资料 2](https://subversion.apache.org/)

## 数据管理 › 数据库管理系统

提供数据定义、存取和受控更新等能力，管理数据库的软件系统。 比较表、文档、图、键值与向量访问方式。同一产品可以支持多种操作，不据此复制身份。

[资料 1](https://redis.io/docs/latest/develop/data-types/) · [资料 2](https://www.db-book.com/slides-dir/PDF-dir/ch1.pdf) · [资料 3](https://www.db-book.com/slides-dir/PDF-dir/ch10.pdf) · [资料 4](https://www.postgresql.org/docs/current/intro-whatis.html) · [资料 5](https://qdrant.tech/documentation/overview/)

## 数据管理 › 数据库管理系统 › 键值数据库系统

以键标识值，围绕按键读写提供主要访问接口。 值可以是字节串或丰富的数据结构。即便内部有散列表，完整系统还涉及生命周期和访问语义。

[资料 1](https://redis.io/docs/latest/develop/data-types/)

## 数据管理 › 分布式数据处理

将数据计算分配给多个并行执行者，协调分区、状态与结果。 这里比较执行框架、引擎和可分布到多实例的计算库。计算可以读取已有数据，也可以持续接收更新。

[资料 1](https://spark.apache.org/docs/latest/) · [资料 2](https://flink.apache.org/what-is-flink/flink-architecture/)

## Web 开发 › Web 界面开发 › Angular

将组件、模板和依赖注入组织在统一的 Web 框架中。 常用的路由等能力可由官方工具提供，适合与只负责视图的库对照。

[资料 1](https://angular.dev/overview)

## Web 开发 › Web 界面开发 › Svelte

用编译器把组件描述转换为更新界面的代码。 其主要对象是界面组件。用到编译器不足以将整个框架放入通用编译器家族。

[资料 1](https://svelte.dev/)

## Web 开发 › 全栈 Web 框架 › Next.js

以 React 为基础组织页面、路由和服务端能力。 React 可以离开 Next.js 使用。它不是 React 内部的组件。

[资料 1](https://nextjs.org/docs) · [资料 2](https://react.dev/)

## Web 开发 › 全栈 Web 框架 › Nuxt

基于 Vue 组织页面、渲染与服务端功能。 按项目需要选择渲染方式。Vue 同样可用于其他项目。

[资料 1](https://nuxt.com/docs/4.x/getting-started/introduction) · [资料 2](https://vuejs.org/guide/introduction.html)

## 客户端界面开发 › Qt

通过 C++ 或 Qt Quick 等方式构建图形界面和跨平台应用。 Qt 也有非界面模块。按其界面工具体系定位，移动与桌面不重复建立。

[资料 1](https://doc.qt.io/qt-6/supported-platforms.html)

## 客户端界面开发 › Flutter

以组件组合构建跨平台应用界面。 桌面、移动和 Web 都是可选部署目标，不按目标复制身份。

[资料 1](https://docs.flutter.dev/reference/supported-platforms)

## 客户端界面开发 › Jetpack Compose

用 Kotlin 函数描述 Android 界面与状态。 这里限定 Android 工具包，Kotlin 本身可用于其他任务。

[资料 1](https://developer.android.com/develop/ui/compose)

## 客户端界面开发 › SwiftUI

用声明式视图组织 Apple 平台的应用界面。 视图响应数据变化。SwiftUI 这个框架与 Swift 语言需要区分。

[资料 1](https://developer.apple.com/documentation/swiftui/)

## 客户端界面开发 › Electron

将 Chromium 和 Node.js 的能力用于构建桌面应用。 界面可以用 Web 技术实现。主要交付对象是桌面应用。

[资料 1](https://www.electronjs.org/docs/latest/)

## 关系数据映射 › Hibernate ORM

把 Java 对象的状态与关系数据库记录映射起来。 会话负责跟踪持久对象。框架可以生成 SQL，事务持久性仍需数据库支持。

[资料 1](https://hibernate.org/orm/)

## 关系数据映射 › MyBatis

围绕指定的 SQL 语句映射参数和查询结果。 开发者可以直接控制 SQL，不应把它与自动生成查询的实现视为完全等价。

[资料 1](https://mybatis.org/mybatis-3/)

## 关系数据映射 › SQLAlchemy ORM

把 Python 类与关系表映射，并通过会话管理对象。 当前只讨论 ORM 部分。底层 Core 提供的 SQL 表达能力不在本局部展开。

[资料 1](https://docs.sqlalchemy.org/en/20/orm/)

## 软件工程 › 软件测试 › 自动化测试框架 › JUnit

在 JVM 环境下编写和执行自动化测试。 JUnit Jupiter 提供编程模型，JUnit Platform 支持发现与启动。注解和参数作为内部知识。

[资料 1](https://docs.junit.org/current/overview.html)

## 软件工程 › 软件测试 › 自动化测试框架 › pytest

发现并执行 Python 测试，使用断言和夹具组织测试条件。 夹具用于准备与释放资源。Python 语言并不要求使用这个框架。

[资料 1](https://docs.pytest.org/en/stable/)

## 软件工程 › 版本控制 › Git

允许在本地保存历史、产生提交并与其他仓库交换修改。 分布式仓库也可以采用集中协作。代码托管服务有自己的身份。

[资料 1](https://git-scm.com/book/en/v2/Getting-Started-What-is-Git%3F)

## 软件工程 › 版本控制 › Subversion

以集中式版本库管理项目历史与提交。 工作副本与中央版本库职责不同。与 Git 比较提交记录通常保存在哪里。

[资料 1](https://subversion.apache.org/)

## 构建工具 › Cargo

管理 Rust 包、依赖和构建任务。 可调度 rustc 编译代码。工具本身仍有跨越单次编译的项目职责。

[资料 1](https://doc.rust-lang.org/cargo/)

## 编程语言与实现 › LLVM

以中间表示、优化和代码生成为核心的可复用编译基础设施。 Clang 可作为语言前端使用 LLVM。这里不把整个 LLVM 项目当作一个与 javac 同级的具体编译器。

[资料 1](https://llvm.org/) · [资料 2](https://clang.llvm.org/)

## 机器虚拟化 › KVM

借助 Linux 内核与处理器虚拟化扩展支持运行虚拟机。 完整机器通常还要配合用户空间组件。KVM 虽是 Linux 内核的一部分，当前按虚拟化技术定位。

[资料 1](https://www.linux-kvm.org/page/Main_Page)

## 机器虚拟化 › Hyper-V

用虚拟化层向多个虚拟机提供隔离的执行环境。 在此比较承载来宾系统的能力，不展开管理工具与配置。

[资料 1](https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/about/)

## 容器运行与管理 › Docker

围绕镜像的构建、分发与容器运行提供工具。 由镜像创建运行实例。Docker 自身也有其他产品，这里只讨论容器工作流。

[资料 1](https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container/)

## 容器运行与管理 › Podman

管理镜像、容器与 Pod 的无守护进程容器引擎。 用来比较本地运行与管理方式。Pod 这一术语不足以将其当作集群编排系统。

[资料 1](https://docs.podman.io/en/latest/)

## 容器运行与管理 › Kubernetes

通过声明期望状态来调度并管理容器化工作负载。 控制器持续协调实际状态。集群并不要求使用 Docker 作为底层运行环境。

[资料 1](https://kubernetes.io/docs/concepts/overview/)

## 数据管理 › 分布式数据处理 › Apache Spark

统一处理批数据、流与 SQL 分析等工作的分布式计算引擎。 Structured Streaming 建立在 Spark SQL 引擎上，可把连续输入理解为不断增长的表。

[资料 1](https://spark.apache.org/docs/latest/)

## 数据管理 › 分布式数据处理 › Apache Flink

在有界或无界数据流上执行有状态计算的分布式处理框架与引擎。 可跨并行任务维护状态。处理有界输入也成立，不能把持续运行当成唯一准入条件。

[资料 1](https://flink.apache.org/what-is-flink/flink-architecture/)

## 数据管理 › 数据库管理系统 › 键值数据库系统 › Redis

以键组织多种内存数据类型并提供针对这些类型操作的数据存储系统。 同一个键可指向字符串、列表或有序集合等不同类型之一。缓存是用途，不能覆盖其系统身份。

[资料 1](https://redis.io/docs/latest/develop/data-types/)
