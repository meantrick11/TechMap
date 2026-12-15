# 第二轮 · 建设前审核

2026-12-12。核对 AGENTS 启动链及前轮已完整读取的实体、聚合模型，本轮重读建设指南七步、实体 §3.3 与聚合 §2.3、§8。沿用 D030–032、Q03 和[首轮权威依据记录](../entity-aggregation-check-v1/README.md)，不修改正式认知。以[前版实际数据](../entity-aggregation-check-v1/branch.json)为对照，先查独立专业资料，再比较原目录。A2、A3、A7、A8、原型及工作项检索用于复核所指。研究以网页检索、教材与原论文为主，沿用前轮已核实资料。

## 重新界定覆盖

神经网络架构关注神经单元如何组织计算，包括状态、交互、读写和传播约束。除模态和家族外，还从局部响应、连续动力学、随机建模、能量与记忆、事件计算、结构化输入和长上下文反查。研究维度不直接转成父级。

|外部复核依据|前版缺口与候选处理|
|---|---|
|[CNN 综述图 3](https://arxiv.org/pdf/1901.06032#page=13)、[Inception 后续](https://arxiv.org/abs/1602.07261)、[MobileNetV2](https://arxiv.org/abs/1801.04381)|GoogLeNet 与 V1 均为特定原型。直挂 CNN 在原版成立，出现新方案后会混淆代际和家族。设两个有独立定义的家族，分别迁入原型，排除仅有并行分支或仅能在手机上运行的网络。|
|[Transformer 综述](https://arxiv.org/abs/2106.04554)、[高效变体综述](https://arxiv.org/abs/2009.06732)、[Longformer](https://arxiv.org/abs/2004.05150)|仅解码器分支只见定义。补跨段记忆、稀疏因果生成，编码端比较移动窗口和局部加全局，双栈补 LED。长上下文本身跨构型，避免复制整个家族。|
|[图网络综述](https://arxiv.org/abs/1901.00596)、[Tree-LSTM](https://arxiv.org/abs/1503.00075)、[储备池综述](https://pubmed.ncbi.nlm.nih.gov/30981085/)|前版 GNN 偏邻域聚合，RNN 偏链式门控。扩大比较到门控图传播、时空卷积、多子状态与固定动态储备池。RNN 摘要需覆盖非线性链拓扑。|
|[经典联想记忆](https://pubmed.ncbi.nlm.nih.gov/6953413/)、[现代 Hopfield](https://arxiv.org/abs/2008.02217)、[深度学习第 20 章](https://www.deeplearningbook.org/contents/generative_models.html)|前版没有明确处置吸引子记忆与随机网络。分别试建 Hopfield 与玻尔兹曼机，不能因为都用能量就把一方放入另一方。DBN 还含有向层，不沿 RBM 误收。|
|[脉冲综述](https://link.springer.com/article/10.1007/s11063-025-11832-z)、[神经 ODE](https://arxiv.org/abs/1806.07366)、[径向基课程](https://www.csc.kth.se/utbildning/kth/kurser/DD2432/ann13/rbf.pdf#page=2)|原版漏掉分别以离散发放、连续深度与中心距离为关键约束的成熟设计。直接试放，默认不造“其他架构”。|
|[S4D](https://arxiv.org/abs/2206.11893)、[Mamba-2](https://arxiv.org/abs/2405.21060)、[gMLP](https://arxiv.org/abs/2105.08050)|保留 S4D 和 Mixer，增加可以解释不同传播机制的同族设计。Mamba 原 ID 限定首版，不把它改名为整个家族。|

数据结构按抽象契约、内存组织、查询与更新、不变量、时间版本、存储层次和验证需求检查。[MIT 6.851](https://courses.csail.mit.edu/6.851/spring12/lectures/) 和 [A7 的 19 项研究](../r4-a7-data-structures/coverage.md)说明整数、字符串、动态、几何和紧凑结构已有代表，仍不能用数量推断充分。

- [ODS §4.3](https://opendatastructures.org/ods-java/4_3_SkiplistList_Efficient_.html)展示按位置导航的跳表。旧摘要容易被读成必须按键排序。保留身份与父级，补有跨度不变量的变体。普通随机高度和更新步骤留详情。
- A7 §19 已研究认证但未在树中表达。[RFC 9162 §2.1](https://www.rfc-editor.org/rfc/rfc9162.html#section-2.1)给出二叉散列树实例。选择树下的 Merkle 树，抽象范围不限定二叉；排除共享子对象的任意 DAG。哈希表关注寻址，不能解释子树摘要如何提交内容。仅收此结构，密码学本体不迁入。
- V2 将树的说明写成单棵有根树，动态森林等却是组织多个树的结构。补充范围，保留路径。多路搜索树 → B 树仍可区分类别与平衡家族。集合体系 → 集合、队列 → FIFO 核对后保留，前者有多重集合等反例，后者必须保护 R081。前缀和是否代表独立结构、缓冲区结构是否过宽仍待审。暂不迁移 HAMT、Y-fast Trie 或认证 Trie。单纯采用 X-fast 索引不足以把 Y-fast 当其严格子类。
- 持久化、并发、外存与追溯结构覆盖不均。已有持久化线段树、外存 B 树等锚点；追溯操作序列与并发专门实现缺少本轮逐例研究。避免把交叉性质都变成新上层。

## 去层与反例预审

旧路径优先保留。新增中间层必须能在隐藏清单后说出共同约束，且移去会丢失比较对象。候选全目录见 [groups.txt](groups.txt) 与 [数据结构增量](structure-additions.txt)，后者只补原树。将储备池限定为神经循环储备池，排除物理介质的全体储备计算。对 LSTM 和 GRU 不增加“门控类”容器，它会让方向组织更像互斥类别。Mamba 系列用选择性状态空间骨干限定，版本差异须涉及核心层。没有把所有使用自注意力或门控的技术依赖复制为成员。
