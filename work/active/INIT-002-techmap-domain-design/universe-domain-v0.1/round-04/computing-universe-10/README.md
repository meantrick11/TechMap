# Universe 10 · 上层命名与聚合试放

2026-12-15 · 待审核　[打开地图](index.html) · [复核清单](review.html) · [09 对照](../computing-universe-09/index.html)

保留 09 的宏观地图和入口，v0.1 未改。按本轮对话指定的领域与问题研究，已知原结构，因此不能当成独立盲测。09 的 133 个多成员整体和 24 个单成员整体，初筛建议保留 88、试调 15、待研 54。单成员不自动合并，例如二叉树有明确结构约束。全景区域、主题入口和临时导航不计入这些整体。

## 先看图，再展开理由

从首页选择样板，正视默认尺度看分区，再看侧栏“为什么这样分？”。旋转、拉远或查看关系时收起画布分区，避免标题错指。颜色仅对应当前区域。点击结构或技术可直接进入。分区不会出现在面包屑里。

| 样板 | 为什么使用这些名称 | 检验与边界 |
|---|---|---|
| [数据结构](index.html#data-structures) | 抽象与行为约定解释操作，常见数据结构保留教材中可辨认的入口。两者是阅读角度。 | 从数组到树均可直达。栈换用链表仍遵守后进先出。只有比较逻辑关系时才考虑线性与非线性。“基础”也能涵盖树，无法与非线性对举。[结构目录](https://opendatastructures.org/ods-java/Contents.html)和[接口与实现](https://opendatastructures.org/ods-java/1_2_Interfaces.html)分别支持两个角度。 |
| [信息检索](index.html#ir) | 查找候选文档、评分与排序、检验结果质量分别回答找哪些、怎么排、怎样判断好坏。 | 倒排索引是支持查找的结构，BM25 可以在查找时打分，不把标题读成强制流水线。检索评价具有独立定义和指标，进入后比较同一组文档的两个分母。[检索排序](https://www.elastic.co/docs/solutions/search/ranking)与[评价指标](https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html)。 |
| [操作系统](index.html#macro-os) | 继承 09 的职责和实例区，明确系统接口。 | 调度与内核实例分开，xv6 保持教学系统身份。[OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/)用于研究机制，未照搬其目录。 |
| [编程语言与实现](index.html#macro-programs) | 区分语言及其规则和语言实现。 | 类型系统与编译器分别定位。编译器可复用 [LLVM](https://llvm.org/) 组件，不能把两者视作同种编译器。 |
| [数据库管理系统](index.html#dbms) | 常见数据库系统供选型比较，事务与恢复机制解释系统行为。 | 向量检索能力能跨产品。并发时能否看见修改与重启后如何恢复是不同问题。[课程主题](https://15445.courses.cs.cmu.edu/fall2024/schedule.html)与[隔离示例](https://www.postgresql.org/docs/current/transaction-iso.html)。 |

另十处只调整阅读标题或角色说明，详见复核页的试调筛选。未增加点击层。新增检索评价、查准率、查全率、事务隔离、故障恢复五个候选。新增对象以成员路径和卡片表达，未增语义边。09 的 560 个实体和 253 条关系保留。回退可直接打开 09。

## 证据

- [研究问题](research.json)、[承载检查](answers.json)、[逐组判断](review.json)、[与 09 的差异](delta.json)。全域覆盖初筛未逐条验证知识真伪。脚本只核查承载、完整性与结构。
- 在本目录运行 `node build.mjs`，从 09 离线页面生成候选。使用已安装的 playwright-core 和 Edge 运行 `node verify.cjs [playwright-core模块路径]`。验证五个样板的直接成员与标题遮挡、十处侧栏、深链、上层返回、搜索、栈的实现关系及复核筛选。桌面 [数据结构](data-structures-1440.png) 与 [信息检索](ir-1440.png)，窄屏 [操作系统](macro-os-390.png) 与 [数据库管理系统](dbms-390.png)。
- 审核重点为标题能否让读者推断成员，删除标题是否会混淆，删除点击层是否损失独立知识。下一次可用“复核计算机体系结构，说明为什么分组和什么保持并列”做迁移测试，尚未执行。
