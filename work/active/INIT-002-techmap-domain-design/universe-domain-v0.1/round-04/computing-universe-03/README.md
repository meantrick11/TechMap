# Computing Universe 03 · 软件星系与向上聚合

2026-12-14 · INIT-002 第一轮内的第三个宏观候选。等待人工审核。未改变权威认知与原型 02。

[打开离线页](index.html) · [完整实际树](tree.md) · [19 个旧入口去向及逐项证据](boundaries.md) · [变更账本](audit.json) · [完整数据](universe.json) · [02 原版](../computing-universe-02/index.html)

## 先体验，再读判断

1. 无连线远看，再把鼠标放在软件上连续滚入。观察同一片微光能否逐渐分辨为语言与实现、Web、应用框架、构建工具和软件工程。退回全域，尝试找到算法与操作系统。若必须搜索才找到，记下第一次迷失的父级。
2. 软件 → 编程语言与实现 → 编程语言 → Java 语言。先看 Java 自身，再选「Java 执行」。蓝线表达工具支持的语言和目标。点击「观察传递过程」，逐步选择源文件与类文件，检查第一条线反向时能否分清技术事实和载荷方向。退出应还原原焦点。
3. 从「共享 JVM」看 Kotlin 的另一条路线。从「Web 应用」定位 Spring MVC，再退回 Spring Framework 或探查它作为服务端框架的联系。点击「Python 与 AI」，看两种语言接口指向的共同框架。各例都限于具体问题。
4. 打开「旧版对照」逐项进入旧身份在新版的位置。要比较原始视觉、旧树与收录范围，打开独立 02。03 改了父子路径，不能把它误当作单纯换坐标的试验。

## 为什么远处是这些整体

参照 [CS2023](https://csed.acm.org/final-report/) 查遗漏，结合 [SWEBOK](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf)、[MIT 系统工程](https://ocw.mit.edu/courses/6-033-computer-system-engineering-spring-2018/)、[算法](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)和[计算理论](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/)核对范围。资料支持技术内容。下列父级和位置均为 TechMap 的候选判断。

|原 02 入口|03 处理与去层检验|排除边界与争议|
|---|---|---|
|计算理论、算法、数据结构|向上试聚合为计算基础。能否求解、怎样求解、如何表示是三个不同问题。去掉此层容易让表示形式和求解步骤失去共同背景。|三者共同性弱于语言家族。若用户只感到课程分组，退回三个相邻独立整体，保留局部身份。|
|操作系统、并行计算、分布式计算|计算机系统聚焦一台或多台机器如何组织资源、执行和协作。去层后单机与多机的对照较难发现。|并行也可从算法切入。这里取拆分和执行角度。纯算法设计不一概迁入系统。网络本可作为系统研究的一部分，本轮保留其跨机器互联主线。|
|编程语言与实现、软件工程|软件以构造、运行和演化为共同问题。补入应用框架、Web 开发与构建工具。软件工程保留需求、架构和验证的独立视角。|软件是宽泛名称，当前只承诺软件构建与演化。OS、数据库、PyTorch 有更具体的技术本位。Web 是开发方向，应用框架是跨场景技术，二者并置是本次最重要的待审点。|
|数学基础、计算机硬件|分别保留共享数学切片和物理实现。数学子树与 02 一致。|底部两个方向均可独立生长，空间高度不构成先修次序。|
|计算机网络|保留独立入口。由互联服务、设备与协议共同回答网络如何工作。|「网络与通信」仅为搜索别名。通信还可研究信号编码与调制，见 [MIT 数字通信](https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/)。不将信号工程整体纳入。|
|数据管理、信息检索、人工智能|保留相邻入口。持久管理、相关性和智能行为能各自成立。|RAG 需要多处知识协作，继续用主题入口。保留 AI 内部未决的学习方法、问题领域、Agent 和计算图位置。|
|计算机图形学、数据可视化、人机交互|靠近呈现。图像生成、编码数据与人的任务不能由一条分类轴解释。|暂不制造“视觉与人”父星。可视化独立宏观资格仍受代表性覆盖限制。|
|计算机安全、信息隐私|资源保护与个人数据处理风险并置，空间邻近。|合法访问也可能收集过量信息，暂不把隐私整体放到访问安全之下。|

19 个旧入口全部可追溯。8 个移入三个新上级，11 个保留原宏观位置，共 14 个远景入口。另有 Java、JVM、IPv6、TCP 调整直接上级。共 12 个旧对象改变直接上级，计及后代有 56 条路径变化。旧 ID 及原关系端点保留。远景中心按基础方向和局部共性手工放置，紧凑为默认，舒展改中心间距，拖动或旋转不会重建知识树。内部缩放沿用 02 相机，降低过早显示的孙级标签，保留微光。

## 软件建设中的取舍

- 编程语言以语言本身为主体。C、C++、Rust、Go 可比较资源管理和并发思路，Java、Kotlin、C# 可比较类型与执行平台，JavaScript、TypeScript 观察静态检查。只借用邻近，不新设排他家族。Lisp 保留 [Scheme](https://www.scheme.org/)、[Common Lisp](https://lisp-lang.org/) 与 [Clojure](https://clojure.org/about/rationale) 共享的谱系。多范式、静态类型、使用场景保留在卡片，尚无完整筛选器。
- [javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html)、[JVM](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html) 和 [Kotlin 编译目标](https://kotlinlang.org/docs/command-line.html)说明语言、翻译工具与运行平台可独立比较。类型系统保留为语言规则背景。CPython 是实现，Node.js 是宿主运行时，不能把它们全部叫虚拟机。
- 按请求处理与界面构造比较 Web 技术。[React](https://react.dev/) 是 UI 库，和 Vue 共享组件问题。react 已指 AI 的 ReAct 方法，UI 用 react-ui，精确大小写搜索优先。服务端拿 Django、Flask、Express 对照。开发活动没有成为每门语言的子树。
- 初稿把 Spring 直接与 Web 并列，复读时发现单一品牌承担了整个应用框架的角色。现以依赖注入、组件组织与应用启动为线索，比较 [Spring](https://spring.io/projects)、[Quarkus](https://quarkus.io/about/) 与 [Micronaut](https://micronaut.io/)。当前只覆盖偏 JVM 的样本。[Spring MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html) 保留在 Framework 内，WM 表达职责分类。Boot 与 Data 各有独立定位。共同使用的第三方包、Starter、配置和普通 API 不自动获准建点。
- 构建工具与框架分开，可观察 [Maven 与 Spring Boot 示例](https://spring.io/guides/gs/spring-boot)。软件架构暂归软件工程，对照[微服务和事件驱动](https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/)，可组合。若应用框架区域未来扩展多个平台，应重新核查与 Web 的边界。
- 深度学习框架是 AI 内的一处有限试放，沿用 pytorch、tensorflow 身份。[PyTorch C++ 前端](https://docs.pytorch.org/cppdocs/frontend.html)是排除“框架属于 Python”的反例。与神经网络架构共享深度学习背景，但工程体系成熟后仍可重审。数据管理复用 [C 版](../technology-focus-c/branch-c.json) document-db、graph-db、mongodb、neo4j，以文档和图对照表及向量访问。两类各举一例，未承诺产品全覆盖。
- 计算机网络以访问站点为例。[DNS](https://www.rfc-editor.org/rfc/rfc1034.html) 是分布式命名系统，路由器处理转发，[HTTP](https://www.rfc-editor.org/rfc/rfc9110.html) 则规定消息语义。DNS 也有协议层面，当前按系统定位。[QUIC 使用 UDP](https://www.rfc-editor.org/rfc/rfc9000.html) 是具体联系。没有凭此画一条所有网页访问都经过的固定路线。

## 状态与复现

新增接入 62 个身份，包含恢复的历史对象。413 个星位，1 个非星体主题索引和 1 个范围根。新增 14 条有来源的联系，CU202 补充启动器依据。共 163 条记录，含仅作说明的内容。四个新增观察问题里仅 Java 执行采用过程播放，其他编号只便于对照。旧关系、RAG 论文路线与 AI 内部没有全部重审。注意力、向量索引、残差连接移至「看边界」底部的更多观察。

移动端开发、桌面应用、语言家族全景、LLVM 等编译基础设施、云平台、嵌入式、机器人和数据科学保持研究留白，未用空星占位。构建数据引用历史快照，原有判断保留在 [02](../computing-universe-02/README.md)。来源登记见 [sources.json](sources.json)。

本目录执行 `node build.mjs`。构建验证身份、覆盖、路径、坐标和端点，使用仓库 Three.js 输出单页。浏览器打开后可运行 [checks.js](checks.js)。已在桌面检查默认及转向、间距切换、13 组边界、连续聚焦、Java 步骤、搜索消歧、四个新观察和退出还原。用户能否据此形成正确认知，仍待体验审核。
