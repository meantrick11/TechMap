# Computing Universe 02 · 第一轮宏观骨架修订，待体验审核

[离线演示](index.html) · [完整实际聚合树](tree.md) · [逐域定义、直接成员、反例、实际邻居和专业依据](boundaries.md) · [变更与关系端点](audit.json) · [完整数据](universe.json) · [01 原版](../computing-universe-01/index.html)

## 审核顺序

1. 默认紧凑、无连线。先不读卡片，找出程序在哪里运行、数据怎样组织、相关资料如何找到。左下沿数学、理论、算法和数据结构观察，右下从硬件向操作系统及网络观察。中间的语言连接程序表达与执行。上下只提示当前观察中的基础方向。
2. 在「旧版对照」里点「仅换成 01 中心位置」。保持 02 的知识与局部坐标，比较哪些邻近更好解释。切回 02 后再独立试「舒展」和「转向观察」。该对照只借用 01 紧凑中心，完整旧体验见原版。
3. 看边界 → 操作系统与计算机硬件 → 靠近计算机硬件 → 计算机体系结构。分辨指令集与流水线，随后返回。再从数据结构找到优先队列，比较与栈、队列的差别。
4. 搜索 PostgreSQL，选择技术关系，点选 TCP 的联系后「聚焦两端」。能否解释数据库为何不与网络摆成一簇，以及什么情况下不走 TCP？回到关系数据库系统比较 SQLite。再试 javac，区分它接受的语言与输出面向的机器。

## 宏观资格与整组选择

本轮回答计算如何得到形式描述、如何落实到机器、怎样组织程序与数据、怎样扩展到多机及面向人的系统。根只作导航。用 [CS2023](https://csed.acm.org/knowledge-areas/) 查漏，沿用 [01 的历史入口调查](../computing-universe-01/README.md)，再从各领域教材反查具体样本。下表每行是一项取舍，行内入口各自独立。逐项证据见 [19 个入口复核](boundaries.md)。

|入口|判断与代价|
|---|---|
|数学基础、计算理论|前者是共享窗口，后者研究可计算性与资源界限。合为“理论”会把概率推断误作计算理论分支。数学未来独立展开仍可复用现有 ID。|
|算法、数据结构|一侧比较解题步骤，另一侧比较表示与操作契约。[MIT 算法课](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)将它们合教有充分理由，但共同教学不要求多一颗联合父星。两者靠近，搜索仍在算法。|
|计算机硬件、操作系统|一侧从逻辑电路到机器组织，另一侧管理共享资源。先在硬件里试放体系结构，保留它独立展开为软硬件接口领域的可能。OS 适合对照内核与机制，完整发行版不放到内核下。|
|编程语言与实现、软件工程|前者围绕程序表达和执行，后者关注从需求到可维护交付。一个编译器也是软件项目，按定义仍作为语言工具定位。运行时本次只取 JVM。|
|并行计算、分布式计算、计算机网络|[并行](https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial)研究工作拆分和同步，[分布式](https://pdos.csail.mit.edu/6.824/)还要解决局部失效与一致性，网络提供通信。共享内存并行和多副本协调能分别成立。暂不加同名“分布式系统”父星。|
|数据管理、信息检索、人工智能|保存与事务、[检索相关性](https://www-nlp.stanford.edu/IR-book/)、学习与推理构成可分别探索的问题。检索连接两侧，保留独立入口。AI 只复核外部边界，内部 NLP 与学习方法混排、智能体和计算图归属仍未通过专项审核。|
|计算机图形学、数据可视化、人机交互|图像合成、[数据与任务编码](https://www.cs.ubc.ca/~tmm/vadbook/)、人如何完成任务各有研究对象。保留三处相邻入口。可视化只有两种图示，能否支撑独立宏观位置仍待验证。|
|计算机安全、信息隐私|资源保护与[处理个人数据产生的风险](https://www.nist.gov/privacy-framework)能分别成立。保护访问权限不能解决过度收集。保留技术切片，独立星位与仅作横切观察仍待比较。|

## 调整、复用与反例

- 保留 01 全部身份。19 个观察入口中，数学与优化改显示为数学基础，硬件与体系结构改显示为计算机硬件。旧标签仍可搜索。身份不按视角变化，未扩展正式分类。新增接入的 20 项中，statistics 沿 A2，adt、stack、queue 沿数据结构样板，postgresql、sqlite 沿 [C 版](../technology-focus-c/branch-c.json)。其余为本快照候选。具体定义、排除范围及来源逐项见 [audit.json](audit.json) 的 additions。
- [离散数学](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/)内对照图论与命题逻辑，图的存储表示留在数据结构。统计学与概率论并置，用已知模型推测样本、用样本估计未知参数来辨别。微分学与数值优化保留，数学全景和数值分析仍缺。
- 依照 [NIST ADT](https://xlinux.nist.gov/dads/HTML/abstractDataType.html) 建立契约比较区。优先队列从数据结构直下移到抽象数据类型下，对照栈与 FIFO 队列。去掉该层会再度将“取出规则”与“数据形态”平铺。原 R083、R227、R228 仍指向同一优先队列，未改接到父级。具体实现不按契约重复建设。
- [硬件课程](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/)和[电路项目](https://www.nand2tetris.org/course)支持区分数字逻辑与体系结构。组合与时序电路以状态区分，指令集、流水线、处理器缓存移到体系结构内。后者含接口和实现机制，不声称同级都是指令集。内核按教学与通用实现对照 [xv6](https://pdos.csail.mit.edu/6.828/2025/xv6.html) 与 [Linux](https://docs.kernel.org/mm/index.html)。调度等仍按独立问题保留，避免把所有系统机制都归到某个实现。
- 编译器内用 [javac](https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html) 和 [Clang](https://clang.llvm.org/docs/UsersManual.html) 比较输入与目标表示。[JVM 规范](https://docs.oracle.com/javase/specs/jvms/se21/html/jvms-2.html)支持区分类文件与执行环境。新增 CU201、CU202 只说明该工具处理 Java 源码与输出面向 JVM 的类文件。CU203 限定 [PostgreSQL 的连接配置](https://www.postgresql.org/docs/current/runtime-config-connection.html)，与 [SQLite](https://www.sqlite.org/serverless.html) 对比。其余 146 条历史记录逐条保持数据一致，未重新批准，RAG 仍为主题。
- [云计算](https://csrc.nist.gov/pubs/sp/800/145/final)的服务与部署视角不能由多机执行概括，暂留分布式与工程间的后续研究方向。[数据科学](https://dstf.acm.org/)需核对数据处理、统计与学科实践的共同主线。[嵌入式系统](https://ptolemy.berkeley.edu/books/leeseshia/)涉及物理环境与时间约束，[机器人](https://modernrobotics.northwestern.edu/nu-gm-book-resource/)还涉及运动、动力学与控制，均不能直接收进 AI。上述体系本轮未画空星。高性能计算、通信工程、信号处理及平台开发仍缺独立的整体研究。

## 位置如何复核

紧凑取实际三维中心，舒展只将中心距放大 22%。各簇内部坐标和技术端点不变。位置是人工候选。按具体技术联系优先核对算法与数据结构、检索与数据管理、操作系统与硬件、网络与分布式计算。另用数学与 AI、网络与数据库作为反例，检验远距联系是否可通过按需关系解释。远近不表示精确依赖、重要程度或课程顺序。

试放中首次发现分布式计算离隐私比网络还近，隐私离交互比安全更近。调整三个中心后，分布式计算最近的两个中心为并行与网络。图形学和 AI 在上方仍有误读成从属的可能，软件工程居中也可能被理解为所有领域的父级。旋转收窄局部间隙，局部星点数量反映样本深度。需要体验者判断这些取舍。

本目录执行 `node build.mjs` 可重建离线页、完整树、逐域证据和路径账本，输入为 01 冻结数据及仓库原 Three.js。用页面控制台执行 [checks.js](checks.js) 可检查几何与交互。在 1043 × 896 桌面验证默认与转向视野、两种间距、旧方位还原、十组边界、递归展开、关系聚焦和主题退出。未进行新手实验。当前等待人工审核，后续优先判断共享数学、隐私与可视化的宏观资格，再决定 AI 深建。
