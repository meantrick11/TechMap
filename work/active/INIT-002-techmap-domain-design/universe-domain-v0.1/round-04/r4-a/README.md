# R4-A：技术宇宙广度建设

状态：广度建设和必要审核工具接入已完成，交用户阶段审核；不代表全部事实、聚合或默认位置准入。本次只执行R4-A，R4-B/C/D未执行。Round04总计划见[plan.md](../plan.md)。

先打开 **[实体、聚合与成员语义审核](review.html)**，也可检查[关系与来源](relations.html)、[空间复核](space.html)。空间页沿用观察专项的递归替换逻辑，不是新的Concept Demo；默认不绘制全部分类线。试验坐标和标签仍可能重叠，身份及语义以树状审核为准。

## 实际扩充

| 项目 | Round03 | R4-A |
|---|---:|---:|
| 活跃知识单元 | 211 | 334 |
| 当前可展开整体 | 63 | 94 |
| 当前没有内部结构的单元 | 148 | 240 |
| 有效语义关系 | 237 | 269 |
| 不同层级的独立入口 | 18 | 21 |

新增123个活跃记录：121个新身份、2个从延期候选恢复（SU065 Agent、SU066 NLP），继承的211个身份全部保留。94个可展开整体包含31个本轮新增展开结构，不等于31个新领域。未确定默认位置的余弦相似度和泛称Ranking仍保留。

沿用237条真实关系，本阶段没有冒充R4-C系统复审；新增32条明确类别/家族事实。来源共144条，新增41条；具体来源支持定义及范围，不代替空间组织审核。数量是实际结果，不是为满足500-800参考指标而补齐。

## 实际组织结果

| 局部方向 | 本轮实际内容 | 组织及成熟度边界 |
|---|---|---|
| 机器学习 | 聚类中间层：k-means、DBSCAN、层次/谱聚类；朴素贝叶斯展开Gaussian/Multinomial变体；GP回归、GMM/密度估计、NMF | 概率预测、密度与聚类交叉，不能用导航树宣布互斥全集 |
| 神经网络架构 | CNN增加AlexNet、VGG、GoogLeNet、DenseNet、MobileNet、U-Net；RNN增加双向结构 | 原架构身份与机制保留；具体权重实例和家族内机制留B深建 |
| 计算机制 | RoPE、RMSNorm、Cross-Attention、因果掩码、逐位置前馈 | 不把训练目标、机制和模型当同类；必要组成/支撑关系留C |
| NLP | 成熟NLP入口向下组织语言建模、分词和语言任务；BPE移入分词，增加WordPiece/SentencePiece、NER/词性/依存/翻译/摘要及解码样本 | NLP是局部成熟领域入口，不是预定AI一级星系；分词工具不等同算法 |
| 视觉与语音 | 计算机视觉向上组织原视觉任务入口，增加分类/实例分割与Mask R-CNN；语音暂只ASR/TTS | 视觉模型与任务的默认组织仍待审；语音有意保持浅建设 |
| 生成与强化学习 | 流模型/RealNVP、得分SDE；SARSA、TD、SAC、TD3 | 得分与扩散、Actor-Critic与策略/价值维度交叉，不强制互斥分类 |
| 搜索规划与知识表示 | 约束回溯/弧一致性，经典规划及动作/前向/回归表示；RDF/OWL2局部体系 | CSP问题与算法不同，RDF不是所有知识图谱的通用必要条件 |
| 检索 | 查询扩展/反馈/Rocchio，SPLADE稀疏路线、ColBERT后期交互，PQ、Faiss，mAP/MRR | PQ为编码支撑，Faiss为工具；各环节不视为同类算法；混合检索与排序留B/C |
| 数学与计算基础 | 矩阵分解层（SVD/特征分解）、向量/矩阵/秩/内积、概率分布/统计量、MAP/EM、Jacobian/前向AD、数值条件性和LogSumExp、拟Newton/BFGS/L-BFGS | 围绕实际技术补缺，未建设完整数学体系；数学对象与框架Tensor分开 |
| 执行与训练 | 混合精度、编译、KV缓存、分布式训练/数据并行/DDP、蒸馏 | 不宣称所有执行都依赖这些组件；并行、精度和工具是不同角色 |
| Agent与相邻数据系统 | 恢复通用Agent定义，控制与LLM方法局部组织，ReAct归入后者；工具调用独立限定；数据管理下放关系/向量系统及PostgreSQL/Qdrant代表 | 不把所有Agent等同LLM系统，Qdrant不自动成为RAG必备组成 |

这些方向不构成完整AI一级分类，不要求同层、同深或同密度。宏观入口仍可未确定共同上级，基础体系继续独立存在。

## 身份、语义及组织调整

`structure.json`为本批唯一权威编辑数据。复用此前字段，新增：

| 字段 | 用途与限制 |
|---|---|
| membershipAssertions | 每个导航成员的语义记录：引用已有分类/组成事实，或注明体系角色/导航待审；不从位置反推分类 |
| units.construction | 当前内部结构及覆盖成熟度，不等于当前观察显隐；permanentlyAtomic=false说明不声明永久不可分 |
| relationCarryForward | 237条原关系逐条引用并标记未重新审核；R4-C以后处理 |
| newRelationIdsR4A | 本阶段32条新增结构事实 |
| organizationAdjustmentsR4A | 6项既有单元的导航调整及理由 |
| derivedObservationCandidates | 基于明确类别事实的同类观察候选，不存永久两两边 |
| r4bInputs / r4cInputs | 下一任务的真实单元、问题及退出条件 |
| conceptDemoInputs | 10个后续产品验证输入：目标、身份、聚合路径、关系/派生依据、覆盖及缺口 |
| previousInputsDisposition | Round03的6项Round04输入逐项关联到B/C，未冒称关闭 |

成员语义中75项引用现有关系事实（含30项新增身份分类引用）；88项记录体系角色，5项为新增独立入口；166项既有归属仍只保留导航依据、等待语义细化。不能把166项直接用来派生同类，也不能把角色提案当用户已确认的分类。

6项导航调整：语言建模→NLP，视觉任务→计算机视觉，BPE→分词，k-means→聚类方法，SVD→矩阵分解，ReAct→语言模型驱动Agent方法。没有复制身份，也没有删掉原跨域关系；所有调整仍待审核。

新成员语义可以引用已有关系ID，避免复制同一陈述。当前仍用relations以兼容既有试验工具，不宣告生产数据必须独立存边。正式存储方式留Technical Design。

## 代表性同类观察依据

SAME-ARCH-01以Transformer架构族→神经网络架构的分类事实为查询依据，与CNN、RNN、MLP的明确类别事实配对；每个结果保留两个原始关系ID。不从普通共同导航位置推导，所以不是把nn的所有可见成员无条件列为同类，也不推导等价或可替代。

这是提供给R4-C的可追溯候选和数据检验，不是完整关系推理引擎；GNN等其他成员是否有足够类别事实须后续补审。

## 覆盖、成熟度与未决问题

18个覆盖研究方向在`coverage`中有实际单元和具体缺口，不是空间分类。核心样本nn/ir及基础体系/既有RAG列为B深建优先；语音、Agent和相邻数据库等保持代表性入口。没有将任何星系判为完整成熟或已经用户验收。

重点问题包括：NLP/语言建模/语音边界，任务和模型混排，统计/概率/优化的共享位置，通用向量与框架数组，复杂体系角色粒度，偏好优化多维分类，以及SVD等直接高层类别与新增中间类别的关系粒度。原R075与新增矩阵分解归属等是否合并或推导，交C审查，不能仅因不需画两条线而删除事实。

## 本阶段提供的B/C及Concept Demo输入

B有4组具体输入：神经网络家族深建、检索体系角色与路线、数学计算基础定向深化、RAG通用角色与具名实现。C有5组：原237条审计、类别派生和成员语义、机制/数学链、执行/偏好训练、共享身份及归属。具体ID及条件在数据和树状页底部可查。

10个Concept Demo输入覆盖：宏观进入ML、架构层、CNN、Transformer同类、原始Transformer机制、Attention数学、RAG、RAG上下文检索、反向缩放及不完整体系。每项明确现有事实和缺口，尤其Attention具体运算关系、新检索方法在RAG中的实际采用证据未补齐；不能只据已出现的节点就画演示连线。这些是后续输入，不是已通过的场景验收。

## 数据与工具校验

[统计](inventory-report.json)、[数据校验](validation.json)、[浏览器检查](browser-checks.json)、[身份截图](identity-review.png)、[CNN空间截图](cnn-space.png)。检查身份/别名、来源、端点、包含循环、成员引用、分类派生、场景路径、旧事实沿用和历史快照。

```powershell
python -X utf8 work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/r4-a/build.py
python -X utf8 work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/r4-a/verify.py
```

`build.py`读取structure.json并生成三种审核页，不调用`author.py`。后者只是本批初始录入研究记录，不是日常维护入口，不能用它覆盖后续审核修改。历史Round01-03及观察专项通过`historical-inputs.json`核对保持不变。

## 来源与验证边界

复用此前教材/论文及官方文档，新增来源支持具体身份及边界。例如[CNN架构论文](https://arxiv.org/abs/1409.1556)、[官方聚类文档](https://scikit-learn.org/stable/modules/clustering.html)、[ColBERT](https://arxiv.org/abs/2004.12832)、[RDF规范](https://www.w3.org/TR/rdf11-concepts/)和[数据库概念文档](https://www.postgresql.org/docs/current/tutorial-concepts.html)。组织选择仍是本项目候选判断，不照搬任何教材目录。

不是对所有来源逐页重审。Princeton和Sutton作者站点等部分直开受限，使用同站索引或作者课程材料交叉核对；相关单元仍待用户审核。没有算法性能实验或真实用户认知实验。

本批阶段性成果足以提交广度审核，不等于Round04综合完成或全部场景完整。审核后按计划进入B/C，D再判断R5准备度；不自动冻结或提前进入产品/技术架构。
