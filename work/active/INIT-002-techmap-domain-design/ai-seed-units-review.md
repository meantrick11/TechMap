# AI Seed Unit 候选审核：第一轮

> **状态：候选初筛，待用户审核。** 研究完成日期：2026-12-08。本文落实 D020 的暂定方法，不把候选、关系或聚合写成共享 Universe 的正式结构。A 表示优先审核，不表示已经准入。
>
> 权威规则：[知识单元与准入](../../../docs/domain/entity-system.md)、[组织与多尺度](../../../docs/domain/organization-system.md)。本稿只记录研究与建议，不另立长期规则。

## 1. 研究边界与读法

先找身份相对稳定的知识单元，再检查真实共同问题与关系。这里的“基础”不是最小不可分，也不表示用户必须先学完；架构、任务、算法、形式化对象均可有独立认识价值。类型是描述字段，不是永久空间分类。数学、通用搜索和检索基础只作为必要跨域锚点，不默认归 AI 独占。

借 [ACM CS2023 的 AI 范围](https://csed.acm.org/ai-general/) 和 [AIMA 第四版目录](https://aima.cs.berkeley.edu/contents.html) 检查覆盖、发现术语；具体定义依据教材章节、论文和课程讲义。**不复制这些来源的分类树，也不从选词顺序推导一级星系。**

下表的定义与技术联系尽量有可追溯来源；“值得独立定位”“A/B/C 判断”“挑选哪条关系”“聚合是否成立”是 Agent 的研究建议，不是来源替 TechMap 作出的产品判决。关系中的谓词与范围是待审核语句，不代表已建立图边。C 类中的宽泛用语只以代表性实践说明其范围，不能把一个案例当通用定义。

- **A：强候选。** 当前范围足以讨论独立定位，仍需用户准入审核。
- **B：可疑候选。** 有认知价值，但身份、语义或粒度仍需明确。
- **C：本轮暂不作为永久单元。** 写明搜索入口、视图、属性或消歧等替代表达；不意味着这些概念永远不能成为单元。
- “过度聚合”指本次名称是否把多个不同身份/机制/任务混作一个对象，不等同“内部含有部件”。一个单元近看可展开、远看可收拢，但缩略表示本身不赋予独立语义身份。

## 2. 第一批候选

下表按审核便利顺序排列，不是归属树；所有编号只在本研究中引用，不是正式实体 ID。每行“价值与初筛理由”同时说明为何保留或暂缓；没有最终主位置、父节点或正式坐标。

### A. 强 Seed Unit 候选

| 编号 / 名称 | 类型与一句话说明 | 主要问题 | 独立定位价值与初筛理由 | 明显歧义 / 边界 | 强关系建议（限定范围） | 疑似过度聚合 | 依据 |
|---|---|---|---|---|---|---|---|
| SU001 · **Linear Regression（线性回归）** | 预测模型；用输入特征的线性组合估计数值目标。 | 估计输入与连续目标的关系。 | A：可独立比较假设、误差与拟合方法。 问题清楚，模型与求解方法可分开认识。 | 非所有回归；对参数线性不要求原始输入只能一次项。 | SU010 可用于优化其平方误差；也有解析求解，并非必须迭代。 | 否 | [ML][ML] |
| SU002 · **Logistic Regression（二元逻辑回归）** | 概率分类模型；用 sigmoid 将线性得分映射到二类概率。 | 估计二元标签的条件概率。 | A：能澄清名字含回归但承担分类的身份。 输入输出与假设明确。 | 本项限定二元形式；多类推广另说明。 | SU009 可作为其训练损失；SU010 可优化该损失。 | 否（已限范围） | [ML][ML] |
| SU003 · **Decision Tree（预测决策树）** | 预测模型；沿特征测试分支产生类别或数值预测。 | 用可递归的条件划分拟合预测关系。 | A：分支结构具有独立解释与比较价值。 明确排除同名图示后身份稳定。 | 限定分类/回归树，不指决策流程图或搜索树。 | 与 SU002 是分类任务中的不同模型选择；不表示彼此依赖。 | 否（已消歧） | [TREE][TREE] |
| SU004 · **Support Vector Machine（SVM）** | 间隔模型；通过间隔及约束构造分类决策函数。 | 控制分类分界与误差之间的取舍。 | A：最大间隔与核扩展有独立认知价值。 不是以应用场景定义的模型。 | 本项先限定分类 SVM；回归变体留内部说明。 | 与 SU002 可比较分类假设；可包含 SU008 所对应的平方范数惩罚。 | 否（已限范围） | [ML][ML] |
| SU005 · **k-means** | 聚类算法；交替分配样本与更新质心以降低簇内平方距离。 | 寻找给定数量的紧凑向量分组。 | A：目标与适用限制可以单独定位。 优化目标与迭代过程清楚。 | 区分算法与任意聚类；初始化变体不另造单元。 | 可在 SU006 降维后的向量上运行；这是可选组合，不是必需前置。 | 否 | [ML][ML] |
| SU006 · **Principal Component Analysis（PCA）** | 线性表示方法；寻找保留最大方差的正交方向。 | 在较低维空间保留主要线性变化。 | A：可对照非线性表示与降维方法。 对象稳定且能澄清表示方法的边界。 | 区分主成分结果与求解算法。 | 与 SU028 都可构造低维表示；不把一般自编码器等同 PCA。 | 否 | [ML][ML] |
| SU007 · **Empirical Risk Minimization（经验风险最小化）** | 学习原则；以训练样本上的平均损失选择模型。 | 把样本拟合写成可比较的优化目标。 | A：可分清学习目标、模型与优化器。 形式化作用明确。 | 不是保证泛化的定理，也不是某个优化算法。 | SU009 可构成其损失项；SU008 可加入形成正则化目标。 | 否 | [MLB][MLB] |
| SU008 · **L2 Regularization（参数平方范数正则化）** | 正则化机制；在目标中加入参数平方范数惩罚。 | 约束拟合参数规模。 | A：可辨认损失之外的约束机制。 机制明确且易被混淆，值得解释。 | 与解耦 weight decay 在自适应优化器下不应直接等同。 | 可加入 SU007 的目标；与 SU012 的组合需区分耦合 L2 与解耦衰减。 | 否（限定参数惩罚） | [REG][REG] |
| SU009 · **Cross-entropy Loss（分类交叉熵损失）** | 损失函数；度量目标类别分布与预测分布的交叉熵。 | 惩罚概率分类预测与目标不符。 | A：区分损失、概率输出与优化过程。 数学对象明确，跨模型复用。 | 限定分类训练用法；不混同熵、KL 散度。 | SU002 可用它训练；SU025、SU026 的词元预测常用它。 | 否（已限范围） | [MLP][MLP] |
| SU010 · **Gradient Descent（梯度下降）** | 优化算法；沿目标函数负梯度更新参数。 | 迭代寻找可微目标的较小值。 | A：是训练解释的稳定跨域基础。 更新规则明确；不归 AI 独占。 | 全量梯度版本与随机估计区分；不保证任意目标全局最优。 | SU011 使用随机样本梯度估计；SU013 可为可微网络计算所需梯度，但不是所有梯度下降都靠反传。 | 否 | [OPT][OPT] |
| SU011 · **Stochastic Gradient Descent（SGD）** | 随机优化算法；以样本或小批量梯度估计更新参数。 | 降低每次优化更新的样本计算量。 | A：能说明训练随机性与批量的作用。 变体边界可说明。 | 教材纯 SGD 与工程中含动量的 SGD 配置需区分。 | 是 SU010 的随机估计变体；可使用 SU013 计算批量梯度。 | 否 | [OPT][OPT] |
| SU012 · **Adam** | 优化算法；结合梯度一阶与二阶矩估计调整参数更新。 | 对随机梯度采用逐参数自适应步长。 | A：明确算法、可与其他优化器比较。 原论文定义可追溯。 | 不把 AdamW 当作同一更新式。 | 与 SU011 是优化器选择；训练网络时可消费 SU013 计算的梯度。 | 否 | [ADAM][ADAM] |
| SU013 · **Backpropagation（反向传播）** | 求导算法；反向应用链式法则计算目标对中间量及参数的导数。 | 高效求可微计算的梯度。 | A：能消除反传等同学习或参数更新的误解。 与优化器职责不同，独立认识必要。 | 本项指求导过程，不指整个训练循环。 | 沿 SU014 反向求导；结果可供 SU010、SU011、SU012 更新参数。 | 否 | [MLP][MLP] |
| SU014 · **Computational Graph（可微计算图）** | 计算表示；用节点与有向依赖表示复合数值运算。 | 显式表达计算依赖以执行计算和求导。 | A：是解释前向计算与反向求导的共同对象。 与图中具体算法区分后边界清楚。 | 限定可微表达式图；不泛指业务流程图、知识图谱。 | SU013 使用其运算依赖传播导数；SU015 可表示为这种图。 | 否（已限范围） | [MLP][MLP] |
| SU015 · **Multilayer Perceptron（MLP）** | 前馈网络架构；多层参数变换与非线性组成输入到输出映射。 | 拟合可组合的非线性映射。 | A：可作为网络结构比较的基础对象。 结构身份稳定，可展开内部机制。 | 不是所有神经网络的同义词；层数与宽度是配置。 | 可表示为 SU014；可由 SU013 求梯度。 | 否 | [MLP][MLP] |
| SU016 · **Convolutional Neural Network（CNN）** | 网络架构族；至少部分层采用卷积结构处理具有局部结构的数据。 | 利用局部连接与参数共享。 | A：共享结构原则明确，虽是家族仍可独立认识。 不能因为是家族就自动当宽泛标签。 | 不限图像；不把所有视觉模型归入 CNN。 | 可用于 SU051、SU052；这些是应用任务关系，不是架构的父类。 | 否（架构族边界可述） | [CNN][CNN] |
| SU017 · **Recurrent Neural Network（RNN）** | 网络架构族；循环状态与共享参数表达序列依赖。 | 在顺序处理中传递历史信息。 | A：递归状态机制具有独立比较价值。 结构机制稳定。 | 具体单元、单双向、层数不是同一划分维度。 | SU018 是门控循环结构；RNN 可用于 SU026 但不等同语言模型。 | 否 | [RNN][RNN] |
| SU018 · **Long Short-Term Memory（LSTM）** | 循环网络单元；通过门控调节记忆状态的信息保留与更新。 | 缓解长序列中信息与梯度传播困难。 | A：可与普通循环单元直接比较。 明确结构而不是应用标签。 | LSTM 单元与整套多层网络需区别。 | 是 SU017 的具体结构家族；训练时可使用 SU013。 | 否 | [RNN][RNN] |
| SU019 · **Transformer（2017 原始架构）** | 编码器—解码器架构；以注意力和前馈层构建序列转换模型。 | 无需循环结构完成序列到序列建模。 | A：以原论文为身份锚点，可解释部件及后续变体。 先固定身份再展开演化，避免同名范围漂移。 | 泛称 Transformer 也覆盖 encoder-only / decoder-only；本项不把所有变体当原始结构。 | 采用 SU022、SU023；编码器与解码器角色分别见 SU055、SU056。 | 否（限定原始架构） | [TR][TR] |
| SU020 · **Scaled Dot-Product Attention** | 注意力计算机制；以缩放的查询—键点积形成权重并汇聚值。 | 根据查询选择并组合相关表示。 | A：公式及输入角色足够明确。 比 Attention 总称更适合作为首批具体锚点。 | 不代表全部 Attention；缩放与归一化是机制组成。 | SU022 的原始实现并行使用它；SU021 可采用此计算。 | 否 | [TR][TR] |
| SU021 · **Self-Attention（自注意力）** | 注意力使用方式；查询、键、值由同一组输入表示经各自投影得到。 | 建立同一序列或集合内部的相关性。 | A：信息来源边界可以明确比较。 独立定位可解释 self 与 cross 的差别。 | 不等同无掩码全连接；是否因果遮罩另作属性。 | 可使用 SU020；SU019 含自注意力，解码器还存在跨注意力。 | 否（限定信息来源） | [TR][TR] |
| SU022 · **Multi-Head Attention（多头注意力）** | 组合机制；在不同投影子空间并行计算注意力后合并结果。 | 并行表达不同的关联信息。 | A：组成与单头比较有清楚价值。 结构明确，不另按每个头造单元。 | 头数是配置；多头不等于多个独立模型。 | 原始 SU019 使用它；其每个头采用 SU020。 | 否 | [TR][TR] |
| SU023 · **Positional Encoding（Transformer 位置编码）** | 表示机制；给注意力网络提供词元位置或相对顺序信息。 | 使网络可区分序列位置。 | A：能解释无循环注意力为何仍可利用顺序。 作用明确，具体方案不在此轮枚举。 | 限定 Transformer 场景下的机制族；绝对、相对方案待内部细分。 | SU019 使用正弦位置编码；与 SU057 的词元向量组合并非同一概念。 | 否（已限范围） | [TR][TR]、[SLP7][SLP7] |
| SU024 · **Byte Pair Encoding（子词 BPE）** | 分词算法；通过反复合并符号对学习子词词表。 | 平衡固定词表规模与未登录词表达。 | A：算法与输入输出可单独认识。 有明确可替代算法，值得独立比较。 | 限定子词用法；原始压缩算法是来源，BERT 的 WordPiece 不等同 BPE。 | 其输出词元可送入 SU057 的词元嵌入，再用于 SU026；这不是所有语言模型的必需分词。 | 否（已限范围） | [BPE][BPE] |
| SU025 · **Masked Language Modeling（掩码语言建模）** | 训练目标；根据上下文恢复被遮蔽的词元。 | 从文本学习利用双侧上下文的表示。 | A：可把训练任务与模型架构分开。 具体预测任务比 NLP 标签更可定位。 | 目标不是 BERT 模型本身；遮蔽策略可变化。 | 可使用 SU009；BERT（非本轮候选）以 Transformer 编码器变体结合该目标。 | 否 | [BERT][BERT] |
| SU026 · **Causal Language Modeling（自回归语言建模）** | 概率建模/训练目标；按前缀预测后续词元并分解序列概率。 | 建模序列分布并支持逐词元生成。 | A：能解释生成行为与架构之间的区别。 稳定任务定义，不依赖热门产品名。 | 不等同 decoder-only Transformer；RNN 也可实现。 | 可由 SU017 或 SU019 的解码器变体实现；常采用 SU009。 | 否 | [SLP7][SLP7] |
| SU027 · **Skip-gram（word2vec 的 Skip-gram）** | 表示学习方法；用中心词预测邻近上下文以学习词向量。 | 从共现信号学习词的分布式表示。 | A：训练问题与表示产物可清晰对应。 身份与训练作用明确。 | 不是整个 word2vec；负采样是可选训练方案。 | 学习 SU057 的词向量实例；SU049 可比较所学向量方向。 | 否（限定方法） | [SKIP][SKIP] |
| SU028 · **Autoencoder（自编码器）** | 表示学习模型；经中间表示重建输入。 | 通过受约束重建学习表示。 | A：重建目标与编码/解码结构有独立解释价值。 内部可展开，不因包含部件而取消自身身份。 | 无约束恒等复制不等同学到有用表示；本项不把所有变体混为一个具体算法。 | 由 SU055、SU056 角色协作；与 SU006 可比较表示压缩方式。 | 否（模型族明确） | [AE][AE] |
| SU029 · **Breadth-First Search（BFS，广度优先搜索）** | 图/状态空间遍历算法；优先扩展深度较浅的节点。 | 按层探索可达状态。 | A：明确的扩展策略，可与其他搜索比较。 跨域算法，不因被 AI 使用而成为 AI 专属。 | 只有等边代价等条件下，最浅路径才对应最小代价。 | 与 SU030 是不同扩展顺序；等步长代价时与 SU031 的代价排序有对应。 | 否 | [SEARCH][SEARCH] |
| SU030 · **Depth-First Search（DFS，深度优先搜索）** | 图/状态空间遍历算法；优先沿当前分支向深处探索。 | 以较少前沿存储探索分支。 | A：可说明搜索策略对空间与完备性的影响。 跨域算法，边界和限制清楚。 | 图搜索需处理重复状态；无限分支不能泛称保证找到解。 | 与 SU029 形成搜索策略比较；可用于 SU033 的回溯求解框架。 | 否 | [SEARCH][SEARCH]、[CSP][CSP] |
| SU031 · **Uniform-Cost Search（一致代价搜索）** | 路径搜索算法；优先扩展累计路径代价最小的候选。 | 在适当非负代价条件下寻找低代价路径。 | A：区分步数最少与代价最小。 独立作用明确。 | 需说明图搜索与终止条件；不把零代价无限路径的完备性省略。 | 是 SU032 在启发式恒为零时对应的搜索策略。 | 否 | [SEARCH][SEARCH]、[ASTAR][ASTAR] |
| SU032 · **A\*** | 启发式路径搜索算法；按已付代价与剩余代价估计之和选择扩展。 | 用目标距离估计引导低代价路径搜索。 | A：可单独理解启发式如何影响搜索。 规则与保证条件稳定；跨域基础。 | 最优性依赖启发式和重复节点处理条件，不是无条件保证。 | SU031 对应其零启发式情形；不与 SU050 的近邻搜索建立类型等同。 | 否 | [ASTAR][ASTAR] |
| SU033 · **Constraint Satisfaction Problem（CSP）** | 形式化问题；给变量赋值并满足规定约束。 | 表达离散可行性求解。 | A：可把问题描述与求解算法分开。 变量、域、约束给出清楚身份。 | 不是特定求解器；与带目标函数的优化问题区分。 | 可用 SU030 风格的回溯枚举；启发式与约束传播是求解策略，非本轮独立候选。 | 否 | [CSP][CSP] |
| SU034 · **Monte Carlo Tree Search（MCTS）** | 搜索方法族；依据采样结果逐步选择和扩展搜索树。 | 在难以穷举时分配模拟与搜索预算。 | A：采样搜索机制可与确定性启发式搜索比较。 原理稳定，不把应用范围限成下棋。 | 不仅用于对抗博弈；具体选择准则及回传方式须限定。 | 可在 SU035 的规划问题中使用模拟模型搜索；与 SU032 都属搜索但评价机制不同。 | 否（方法族范围明确） | [MCTS][MCTS] |
| SU035 · **Markov Decision Process（MDP）** | 序贯决策模型；用状态、动作、转移、奖励描述决策过程。 | 形式化具有马尔可夫状态的累计回报决策。 | A：模型与求解方法可清楚分开。 形式化对象稳定。 | 有限/连续、折扣/有限时域需说明；本轮算法关系限定有限折扣情形。 | SU037 描述最优价值的一致条件；SU038 可求解；SU036 扩展到部分可观测。 | 否 | [MDP][MDP] |
| SU036 · **Partially Observable MDP（POMDP）** | 序贯决策模型；行动者依据不完全观测而非直接获得真实状态。 | 处理状态不完全可见的决策。 | A：可解释观测、真实状态与信念的区别。 与 MDP 的差异可精确陈述。 | 不是任意缺数据问题；信念更新需要模型假设。 | 扩展 SU035 的观测条件；信念更新使用 SU040 所表达的条件概率原则。 | 否 | [POMDP][POMDP] |
| SU037 · **Bellman Optimality Equation（贝尔曼最优性方程）** | 价值递归条件；将最优价值写成即时奖励与后续最优价值的组合。 | 表达最优序贯决策的递归一致性。 | A：可将方程、模型、迭代算法分开。 有独立形式化身份。 | 本项限定有限折扣 MDP；不混同固定策略的评估方程。 | 针对 SU035；SU038 迭代对应算子，SU039 采样式更新与其动作价值形式相关。 | 否（已限范围） | [MDP][MDP]、[QLEARN][QLEARN] |
| SU038 · **Value Iteration（价值迭代）** | 动态规划算法；重复最优性更新逼近最优价值。 | 在模型已知时求解有限折扣决策问题。 | A：清楚展示模型到策略求解的途径。 算法和适用条件明确。 | 不等同所有强化学习；有限折扣条件下的收敛结论不可随意推广。 | 对 SU035 应用 SU037 的更新；与 SU039 的样本更新区分。 | 否 | [MDP][MDP] |
| SU039 · **Q-learning** | 时序差分控制算法；从转移样本更新动作价值估计。 | 通过经验学习行动价值。 | A：可解释无需显式转移模型的价值学习。 原理清楚，先限定表格形式。 | 表格算法与神经近似版不混为同一收敛保证。 | 针对 SU035；更新目标与 SU037 的动作价值最优性相关，和 SU038 的全模型更新不同。 | 否 | [QLEARN][QLEARN] |
| SU040 · **Bayes' Theorem（贝叶斯定理）** | 概率恒等式；以似然、先验和证据概率表达条件概率更新。 | 反转条件概率方向以更新信念。 | A：推断解释中稳定的跨域数学锚点。 必要基础，非 AI 独占。 | 不是一个完整学习算法；不为它扩展整套数学星系。 | 支持 SU036 的信念更新解释；SU041 可用于组织计算所需的联合分布。 | 否 | [BAYES][BAYES] |
| SU041 · **Bayesian Network（贝叶斯网络）** | 概率图模型；以有向无环图和局部条件分布表示联合分布。 | 利用条件独立结构表达概率关系。 | A：可分清图结构、概率语义与推断算法。 正式概率语义明确。 | 图边不自动意味着因果；不等同任意知识图谱。 | SU042 可表示为时序展开的该类图；SU043 可进行其离散推断。 | 否 | [BN][BN] |
| SU042 · **Hidden Markov Model（HMM）** | 序列概率模型；隐状态按马尔可夫转移并产生观测。 | 解释不可直接观察的序列状态。 | A：能单独比较状态转移与观测机制。 模型假设明确。 | 不是 RNN 的同义词；常见一阶假设须明示。 | 可作为 SU041 的时序结构实例；后验计算使用 SU040 所表述的概率原则。 | 否 | [HMM][HMM] |
| SU043 · **Variable Elimination（概率推断的变量消元）** | 精确推断算法；通过因子乘积与求和消去非查询变量。 | 计算有限离散模型中的边缘/条件概率。 | A：可区别表示模型与执行推断。 步骤及适用对象清楚。 | 限定概率求和消元，不泛指代数、数据库等一切消元。 | 可对 SU041 的因子分解执行推断；也可应用于 SU042 的展开图。 | 否（已消歧） | [VE][VE] |
| SU044 · **First-Order Logic（一阶逻辑）** | 形式语言与语义；以对象、谓词和量词表达断言。 | 表达对象及其关系的可解释约束。 | A：稳定表示基础，可区分表达与推理。 跨域形式化基础，不展开全部逻辑学。 | 不声称任何知识图谱都具备完整一阶逻辑语义。 | 可为 SU058 中明确采用逻辑语义的关系表达提供基础；SU045 是更受限的命题规则推理，非完整一阶推理。 | 否 | [FOL][FOL] |
| SU045 · **命题定子句前向推理** | 规则推理算法；反复应用前提已满足的规则推出新事实。 | 从有限命题事实与定子句推出可导结论。 | A：输入语言和推导步骤都有明确边界。 可将规则表示与执行过程分别解释。 | 限定命题定子句；不是全称“推理”、也不是完整一阶归结。 | 相对 SU044 使用更受限语言；不把 SU041 的概率推断当作同一种关系。 | 否（已限范围） | [HORN][HORN] |
| SU046 · **Inverted Index（倒排索引）** | 检索数据结构；把词项映射到出现它的文档/位置记录。 | 快速找到包含指定词项的记录。 | A：稳定数据结构，能解释检索如何执行。 跨域检索基础，不归 AI 独占。 | 本轮限定文本词项倒排；索引不是排序算法。 | 可提供 SU047、SU048 评分需要的词项信息；不要求必须搭配某一种评分。 | 否 | [INDEX][INDEX] |
| SU047 · **TF-IDF** | 词项加权方法族；结合词频与逆文档频率描述词项权重。 | 抑制普遍词并突出文档中有区分力的词。 | A：权重含义可与评分模型分开比较。 尽管有变体，核心机制稳定。 | 存在不同归一化与平滑公式；入库时需写明采用的定义。 | 可建立文档向量并由 SU049 比较；SU046 可支撑统计和检索。 | 否（方法族明确） | [TFIDF][TFIDF] |
| SU048 · **BM25** | 检索评分函数族；结合词项匹配、词频饱和与文档长度校正评分。 | 估计查询与文档的相关性。 | A：独立比较稀疏检索评分的价值明确。 稳定对象，不由应用场景命名。 | 具体参数与变体需注明；不等同完整搜索引擎。 | 可使用 SU046 的索引信息；是 SU060 中文本相关性排序的一种评分机制。 | 否（需记录变体） | [BM25][BM25] |
| SU049 · **Cosine Similarity（余弦相似度）** | 相似度函数；计算非零向量归一化后的点积。 | 比较向量方向的接近程度。 | A：可澄清表示与相似性判断的区别。 跨域数学工具，关系比 AI 归类更重要。 | 零向量需单独处理；不保证等于人的语义相似。 | 可比较 SU047 稀疏向量或 SU057 稠密向量；不是稠密检索专属。 | 否 | [COS][COS] |
| SU050 · **Hierarchical Navigable Small World（HNSW）** | 近邻索引/搜索算法；通过分层邻接图近似寻找近邻。 | 减少高维近邻检索的搜索开销。 | A：有明确索引结构与近似搜索策略。 是具体机制，不与 Vector Search 总称并列为同级类型。 | 近似不保证每次得到精确最近邻；支持的距离由实现限定。 | 可实现 SU059 的一种近似检索路径；SU049 可对应部分实现的相似性选择。 | 否 | [HNSW][HNSW] |
| SU051 · **Object Detection（目标检测）** | 视觉任务；定位图像中的目标实例并判断其类别。 | 回答哪些目标在什么位置。 | A：输入输出边界明确，任务也可有独立定位价值。 不是因为非算法就降为标签。 | 不等同分类、语义分割；模型名另作实现关系。 | SU016 可用于实现该任务；与 SU052 是不同输出粒度的视觉任务。 | 否 | [VISION][VISION] |
| SU052 · **Semantic Segmentation（语义分割）** | 视觉任务；为图像中的像素分配语义类别。 | 得到密集的类别区域解释。 | A：输出粒度稳定，能与检测/实例分割对照。 任务定义可以独立理解。 | 同类不同实例无需被区分；实例分割另属任务，非本轮候选。 | SU016 可实现该任务；与 SU051 区别在预测输出而不是使用的模型。 | 否 | [VISION][VISION] |
| SU053 · **Layer Normalization（层归一化）** | 归一化机制；在单个样本的指定特征维度统计并变换激活值。 | 调节层内激活尺度以支持训练。 | A：统计范围与作用可以明确比较。 可独立辨认的机制。 | 归一化轴须说明；不等同对一个 batch 统计。 | SU019 使用它；与 SU012 是训练链路中不同职责，非同类方法。 | 否 | [LN][LN] |

### B. 可疑候选

| 编号 / 名称 | 类型与一句话说明 | 主要问题 | 独立定位价值与初筛理由 | 明显歧义 / 边界 | 强关系建议（限定范围） | 疑似过度聚合 | 依据 |
|---|---|---|---|---|---|---|---|
| SU054 · **Attention（注意力）** | 机制族总称；按相关性选择或加权组合信息。 | 使计算关注与当前需求相关的信息。 | B：值得认识，但先作为机制说明/入口；需限定哪一类注意力再判断独立身份。 保留其认知价值，不自动把机制族升级成永久区域。 | 加性/点积、self/cross、单头/多头属于不同维度。 | SU020 是具体计算机制；SU021 按信息来源限定；SU022 按并行组合限定，不能三者直接当同一划分的互斥子类。 | 可能：泛称覆盖多种机制 | [TR][TR] |
| SU055 · **Encoder（神经模型中的编码器）** | 架构角色；把输入转换为供后续计算使用的表示。 | 生成适合后续处理的内部表示。 | B：先用角色说明或消歧入口；具体架构/功能边界明确后再推荐单元。 必须区分角色、实现和外领域同名物。 | 与压缩、音视频编码器同名；神经编码器也不等同一种网络。 | SU028 与 SU019 都有编码器，但任务和结构不同；可由 SU016 或 SU017 实现某些编码器。 | 可能：角色被误当具体结构 | [AE][AE]、[RNN][RNN]、[TR][TR] |
| SU056 · **Decoder（神经模型中的解码器）** | 架构角色；从表示或上下文产生输出。 | 把内部表示转成重建或预测结果。 | B：先作为角色说明/消歧入口；不把 decoder-only 全家族塞入同一结构定义。 单独解释有价值，永久身份范围待定。 | 自编码器重建解码器、序列生成解码器、音视频解码器不同。 | 在 SU028 中承担重建；在 SU019 中结合上下文生成序列；不必与 SU055 一一配对出现。 | 可能：角色多义 | [AE][AE]、[RNN][RNN]、[TR][TR] |
| SU057 · **Embedding（嵌入表示）** | 表示概念；将对象映射到向量空间以供计算。 | 为离散或复杂对象提供可操作表示。 | B：先作搜索入口与表示说明；需分清映射机制、参数表、向量产物。 界定对象身份后才能审核是否合并或拆分。 | 数学嵌入含更强结构条件；词元、句子、图嵌入并非一个具体算法。 | SU027 学习词向量；SU049 可比较向量；与 SU024 是表示阶段和分词阶段的协作。 | 可能：产物/方法混称 | [EMB][EMB]、[SKIP][SKIP] |
| SU058 · **Knowledge Graph（知识图谱）** | 知识表示概念族；用图组织实体及其关系。 | 使关系性知识可查询、关联或推断。 | B：暂作解释入口；明确图数据模型、语义与身份后再选具体稳定单元。 来源展示多种建模选择，不能仅凭“图”归为同类实现。 | RDF 图、属性图、概念性知识组织常被同称；不等同图数据库。 | 可连接 SU044 说明特定逻辑语义；与 SU041 都用图，但不共享默认概率/因果语义。 | 可能：不同数据模型与用途混称 | [KG][KG] |
| SU059 · **Vector Search（向量检索）** | 检索问题/方法集合；依据向量相似性寻找候选。 | 从向量表示中找相近对象。 | B：先作任务解释视图；需限定近邻问题、相似函数及精确/近似范围。 先把形式化问题与实现区分，避免与信息检索错误切开。 | 不是专指稠密语义检索；也不能等同向量数据库产品。 | SU050 可实现一种近似方案；SU049 可比较 SU047 稀疏向量或 SU057 稠密表示。 | 可能：任务/方法/系统混称 | [HNSW][HNSW]、[COS][COS]、[TFIDF][TFIDF] |
| SU060 · **Ranking（排序/排名）** | 任务概念；按某个目标为候选分配顺序。 | 明确什么候选在当前目标下应优先出现。 | B：先作消歧入口；若限定查询—文档相关性排名，可再审任务单元。 缺少输入、输出与评价目标，暂不硬定位置。 | 检索排序、推荐排序、数值排序算法不是同一问题。 | SU048 是文本相关性评分机制；SU049 也可为特定向量检索给分，均不穷尽 Ranking。 | 是：未限定目标的广义用语 | [BM25][BM25]、[COS][COS] |
| SU061 · **Fine-tuning（预训练模型微调）** | 适配方法族；在已有参数基础上继续训练以适应目标任务或数据。 | 复用已学参数并改变模型能力或行为。 | B：可作训练关系视图；参数范围、目标与原模型边界清楚后再审。 本轮避免把一组阶段和算法包装成一个无边界实体。 | 全参数、部分参数、监督任务适配等范围不同，不是单一算法。 | BERT（非本轮候选）可在 SU025 预训练后做任务微调；SU063 的一些流程含监督微调，但两者不等同。 | 可能：多种适配流程 | [BERT][BERT]、[RLHF][RLHF] |
| SU062 · **Diffusion Model（扩散模型）** | 生成模型家族；通过噪声过程及学习的逆过程构造采样。 | 学习复杂分布并生成样本。 | B：暂作家族入口；可下一轮将 DDPM 作为更明确的具体候选。 有稳定内核，但本轮需决定对象范围和展开粒度。 | DDPM、连续时间表述、评分模型等联系不应直接当完全同义。 | 与 SU026 是生成分布的不同路线，不能因为都生成而视为同一模型类型；训练可采用 SU012。 | 可能：当前名称范围较大 | [DDPM][DDPM] |
| SU063 · **RLHF（从人类反馈中强化学习）** | 训练方法集合；以人类反馈形成学习信号并调整策略。 | 使策略行为更符合人的评价。 | B：先作有范围的流程视图；明确反馈、奖励建模与优化方式后再判断独立单元。 原始实例支持流程说明，但不足以固定所有 RLHF 的组成。 | 不限语言模型；人类反馈学习也并非一律属于 RLHF。 | InstructGPT 实例（非本轮候选）将 SU061、奖励模型及策略优化串联；不把 SU039 当 RLHF 必备算法。 | 可能：多阶段流程的统称 | [RLHF][RLHF]、[PREF][PREF] |

### C. 本轮暂不作为永久单元

| 编号 / 名称 | 类型与一句话说明 | 主要问题 | 独立定位价值与初筛理由 | 明显歧义 / 边界 | 强关系建议（限定范围） | 疑似过度聚合 | 依据 |
|---|---|---|---|---|---|---|---|
| SU064 · **RAG** | 组合方法称呼；让检索材料参与生成。 | 让生成模型利用外部可检索资料。 | C：本轮用搜索入口＋有范围的关系视图和说明卡；不新开永久单元。 先用现有对象解释信息流；若后续有不可替代定位价值再提议。 | 原始论文形式与今天宽泛系统用法不同；不必是向量检索。 | 可把 SU046/SU048 或 SU059 的检索输出，送入按 SU026 方式建模的生成模型作为上下文；具体接入方式须注明。 | 是：组合路线 | [RAG][RAG] |
| SU065 · **Agent** | 行为主体/系统称呼；感知环境并采取行动。 | 描述目标、环境、观测与行动之间的闭环。 | C：本轮作消歧入口＋交互关系视图；不能直接把所有行动系统设为星系。 宽泛术语先说明具体主体和环境，再考虑具体对象。 | 经典 agent 不等于 LLM agent，也不必具备语言模型。 | 采用 SU035/SU036 建模是部分 agent 的一种选择；不将其设为所有 agent 的依赖。 | 是：跨系统形态总称 | [AGENT][AGENT] |
| SU066 · **Natural Language Processing（NLP）** | 研究领域入口；涵盖人类语言的计算处理与建模。 | 连接多个关于语言的理解、表达与处理问题。 | C：本轮作搜索入口/语言相关聚合视图；不因领域名成熟就预设永久一级区域。 暂缓空间身份不是否认其学术地位。 | 既可指学科也可指工程活动；内部任务与方法维度不同。 | 可点亮 SU024、SU025、SU026、SU027；这些不是由 NLP 一词推出的同类互斥子类。 | 是：领域总称 | [SLP][SLP] |
| SU067 · **Generative AI（生成式 AI）** | 能力/方法集合称呼；涵盖生成文本、图像等内容的不同模型与系统。 | 帮助用户比较生成行为及其机制。 | C：本轮作能力筛选与跨模型解释视图。 关系和属性足以先解释共同能力，暂不新增区域。 | “能生成”不足以确定共同内部结构或独占边界。 | 可点亮 SU026 和 SU062 说明不同建模路线；生成能力不能自动建立它们的分类父节点。 | 是：能力聚合 | [SLP7][SLP7]、[DDPM][DDPM] |
| SU068 · **Multimodal AI（多模态 AI）** | 能力/研究标签；联合处理多种模态的数据或任务。 | 解释不同模态如何对齐、融合或转换。 | C：本轮作模态属性＋组合关系视图；具体机制另行候选。 先说明具体交互而非把所有含图像文本的对象聚成一类。 | 输入多模态、跨模态检索、多模态生成不等同一个任务。 | CLIP 实例（非本轮候选）把图像/文本编码到可比较表示，可连接 SU055、SU057、SU049 解释；不是全部多模态方法。 | 是：跨模态任务集合 | [CLIP][CLIP]、[MULTI][MULTI] |
| SU069 · **Reasoning Model（推理模型）** | 能力/产品类别称呼；强调复杂推断或多步骤求解表现。 | 帮助辨认声称具备推理能力的模型及训练方式。 | C：本轮作搜索消歧入口与能力说明，不建永久单元。 应先指明模型、任务和证据，标签本身不构成身份。 | 没有由一个代表论文确立的统一必要充分结构；也不等同形式逻辑推理器。 | 可用 SU026 解释某些语言模型的生成底座；不能把 SU045 或 SU063 写成所有此类模型的必需组成。 | 是：能力与产品标签混用 | [REASON][REASON] |
| SU070 · **Hugging Face** | 组织/平台/生态名称；常被用来指公司、Hub 或多个开源库。 | 帮助用户找到具体工具与模型资源。 | C：本轮作消歧入口，转到具体产品/库候选；生态整体不直接变成技术星体。 来源可确认多个产品并存，应先明确被指对象。 | Hugging Face 不等于 Transformers 库，更不等于 SU019 架构。 | 其生态工具可支持 SU061 等工作；仅“支持”不能确立技术归属。 | 是：组织、平台和库混称 | [HF][HF] |
| SU071 · **AI Application（AI 应用）** | 应用集合/工作标签；使用 AI 能力满足具体业务需求的软件或系统。 | 描述技术用于什么目的。 | C：本轮作应用场景属性与解释视图，不作为单个永久对象。 标签无法给出单一独立身份，需具体系统才能审。 | 未指定业务对象、系统边界或技术身份；本研究不声称有统一正式定义。 | 可将具体实例与 SU051、SU026 等能力连成“用于”关系；不能据此迁移基础单元位置。 | 是：场景总括 | [COVER][COVER] |
| SU072 · **AI Engineering（AI 工程）** | 实践集合/工作标签；涉及模型、数据、训练、部署和运行等工作。 | 解释构建和维护 AI 系统所需的协作。 | C：本轮作工作流程/资源入口；具体算法、框架、运行机制分别审。 更适合流程组织，不据“用于 AI”建立杂货区域。 | 学科、岗位、工程活动或工具集合常混用；此处不制定通用定义。 | 可呈现 SU061 的适配与 SU059 的检索等活动如何进入具体工程；不把它们当同类子技术。 | 是：活动与工具总括 | [HF][HF]、[COVER][COVER] |



## 3. 初筛统计与覆盖检查

共 **72 项：A 53 项、B 10 项、C 9 项**。A 是较清楚的审核对象，不是 53 个已经批准的新星体。B/C 也计入本轮候选总数，没有把解释入口伪装成准入数量。

| 覆盖检查视角（不是空间分类） | 本轮代表候选 |
|---|---|
| 机器学习基础 | SU001–SU009 |
| 神经网络与表示 | SU014–SU028、SU053–SU057 |
| 搜索与求解 | SU029–SU034 |
| 规划与决策 | SU035–SU039 |
| 概率与推理 | SU040–SU043 |
| 知识表示与规则推理 | SU044、SU045、SU058 |
| 视觉基础任务 | SU051、SU052 |
| 语言模型基础 | SU024–SU027 |
| 信息检索 | SU046–SU050、SU059、SU060 |
| 模型训练与优化 | SU007–SU013、SU053、SU061–SU063 |
| 宽泛概念的替代表达压力测试 | SU064–SU072 |

本轮有意保留 Encoder、Decoder、Attention、Embedding、Knowledge Graph、Vector Search、Ranking 等用户提出的基础候选，但不因被列为示例就直接判 A。另一方面，Object Detection 与 Semantic Segmentation 即使是任务而非算法，只要问题边界明确，也可以是 A。

## 4. 最明显的局部自然聚合候选

以下只是从上述记录归纳的**审核提案**。每项都说明关系性质；“能一起解释”不必然意味着“应属于同一个永久聚合”。同类项不用互相画满连线，协作项也不应仅因常一起出现就变成包含树。

| 提案 | 共同问题与候选成员 | 纳入 / 排除边界与反例 | 关系性质及依据 | 当前建议 |
|---|---|---|---|---|
| 状态空间中的路径探索 | SU029 BFS、SU030 DFS、SU031 UCS、SU032 A*：怎样选择下一条待扩展路径？ | 纳入按搜索前沿策略展开路径的算法。SU050 HNSW 也叫“搜索”，但本轮不因名称相同直接纳入；SU033 CSP 是问题描述，也不与算法同层混排。 | 同类策略比较；A* 与 UCS 有具体退化关系。[SEARCH][SEARCH]、[ASTAR][ASTAR] | **较强局部聚合候选**。可继续按扩展策略和是否使用启发式比较，不推出整个 AI 父域。 |
| 序贯决策模型 | SU035 MDP、SU036 POMDP：怎样描述行动、状态、奖励与可观测性？ | 模型共同服务决策表达。SU038、SU039 是求解/学习算法，不能仅因服务这些模型就当同类子模型。 | 模型扩展关系；部分可观测是明确的区分维度。[MDP][MDP]、[POMDP][POMDP] | **较强局部聚合候选**。与求解算法跨单元连接。 |
| 梯度驱动的参数更新 | SU010 GD、SU011 SGD、SU012 Adam：如何依据梯度调整参数？ | 纳入参数更新规则。SU013 计算梯度，SU009 定义损失，SU008 修饰目标，均不因位于训练流程就成为更新算法。 | 算法比较/变体；反传到优化器是数据与计算协作。[OPT][OPT]、[ADAM][ADAM] | **较强局部聚合候选**。层级要反映 GD/SGD/Adam 的族与具体算法差别，不能简单平铺后宣称同级。 |
| 网络连接结构的比较 | SU015 MLP、SU016 CNN、SU017 RNN、SU019 Transformer：怎样组织参数共享和信息交互？ | 这里只按网络结构比较；不能把 SU025 的目标、SU051 的任务、SU061 的训练阶段混到同一层。SU018 是循环结构的一类，不与整个 RNN 家族无解释地平铺。 | 架构族/具体架构混有粒度差；而且真实网络可组合卷积、循环、注意力。[MLP][MLP]、[CNN][CNN]、[RNN][RNN]、[TR][TR] | **先做局部比较视图**。有共同问题，但还不足以认定互斥分类；“神经网络架构”不能未经粒度检查就成为新星系。 |
| 概率模型中的结构与推断 | SU041 Bayesian Network、SU042 HMM，连接 SU043：怎样表达概率依赖并回答概率查询？ | SU041/SU042 是模型；SU043 是算法。SU058 Knowledge Graph 不能仅因也是图就归入概率模型。 | 前两者有时序结构特化关系；变量消元与模型是“用于推断”而非类型包含。[BN][BN]、[HMM][HMM]、[VE][VE] | **模型间可候选聚合；模型—算法整体先作协作视图**。不把一张工作链路误当同类树。 |
| 文本检索的表示、索引与评分 | SU046 倒排索引、SU047 TF-IDF、SU048 BM25、SU049 cosine：怎样找到并比较文档？ | 共同参与检索，但分别是结构、加权、评分、相似度。TF-IDF 稀疏向量可用 cosine；“词项检索”与“向量检索”并非完全互斥。 | 协作与可选替换，不是同类关系。[INDEX][INDEX]、[TFIDF][TFIDF]、[BM25][BM25]、[COS][COS] | **有力的关系视图，暂不足以直接批准一个新的永久聚合**。需更具体的问题边界再审。 |
| 图像中的空间语义输出 | SU051 目标检测、SU052 语义分割：图像中有哪些对象/类别、位于哪里？ | 以输出要求比较任务；检测给实例位置，语义分割给像素类别。SU016 是可用架构，不是该任务族的同类子任务；实例分割为外部比较项，尚非本轮候选。 | 任务比较，类型维度一致；仍需审核这个共同问题是否具有长期聚合价值。[VISION][VISION] | **局部聚合候选**。仅含两个任务还不能证明整个视觉区域如何递归。 |

另一个适合多尺度解释的样本是 SU019：近看可展示 SU020–SU023 等机制，远看仍可识别原始 Transformer。这里的关系包含“采用”和“组成”，不能自动把每个部件都视为其独占孩子；共享机制应能被其他单元引用。SU055、SU056 则先作为角色说明，不因画在内部就自动取得永久实体身份。

## 5. 本轮发现与下一轮审核重点

1. **自下而上可以产出可检验材料，但尚未证明完整 Universe 规则有效。** 当前已有明确边界的对象，也有“角色”“机制族”“能力标签”混称。候选数多不能代替用户能否理解的验证。
2. **粒度必须明示，不应把“基础”等同单个算法。** 网络架构族、预测任务、形式化模型都可能有独立定位价值；然而同层比较必须识别族、成员、部件、任务之间的区别。
3. **关系的含义比关系数量更先要明确。** 本表已经需要类型/变体、组成/采用、输入输出协作、求解/推断、可选应用与比较等不同陈述。“相关”不能替代这些内容；也不在本轮直接宣布必须新增多少关系枚举。
4. **跨域基础不随使用场景迁移。** BFS、DFS、梯度下降、贝叶斯定理、倒排索引与余弦相似度可以支持 AI 解释，仍须保留其通用身份。稀疏向量与稠密向量可共享数学工具，也不能仅靠视觉分区切断联系。
5. **B/C 的替代表达本身可以被验证。** 搜索 RAG、Agent、Embedding 时，能否用已审核单元、少量明确关系和说明卡解释其机制？不能解释清楚时，先查缺失的机制或语义范围，不立即新开星系。
6. **用户审核顺序建议：**先核对 SU019/020–023 的单元与组成边界、SU010–014 的计算/更新区别、SU035–039 的模型/算法区别，再审 B 类身份。局部聚合与单元分别作决定；任何一项未获确认都不写入正式 Universe。

本轮没有确定 AI 一级星系、实体永久主位置、坐标、正式关系类型或生产数据；也没有把缩放时的星体/星团表现固化为互斥数据类型。只有用户审核后的单元与聚合，才能进入下一步结构试验。

## 6. 来源索引与证据限制

来源代码在每行就近引用。教材章节支持稳定定义，论文支持具体方法，课程讲义支持任务边界。KG、MCTS 与 MULTI 为成熟学术综述，用来检查范围；不将综述分类树作为产品结构。COVER、SLP、HF 是覆盖/生态核对入口，不用它们证明具体算法关系。

检索日期为 2026-12-07 至 2026-12-08。Stanford 的 SLP 是持续更新草稿，本轮阅读页标注 2026-08-19；后续编辑时应核对版本。Stanford IR HTML 部分页面直开有工具访问失败，已通过同站搜索索引及[作者提供的整书 PDF](https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf)交叉查看相关章节，不把访问失败记成内容不存在。没有逐一实现或运行这些算法；表中是文献核对与领域初筛，不是性能验证。

- **COVER**：[ACM/IEEE-CS/AAAI CS2023 · AI General（仅范围覆盖，不作为具体术语定义）](https://csed.acm.org/ai-general/)
- **ML**：[Stanford CS229 · Main Notes：线性/逻辑回归、SVM、k-means、PCA 对应章节](https://cs229.stanford.edu/main_notes.pdf)
- **TREE**：[Stanford CS229 · Decision Trees，§1–1.1](https://cs229.stanford.edu/cs229-notes-decision_trees.pdf)
- **MLB**：[Goodfellow 等 · Deep Learning，第5章 Machine Learning Basics](https://www.deeplearningbook.org/contents/ml.html)
- **MLP**：[Deep Learning，第6章 Deep Feedforward Networks（损失、计算图及反传）](https://www.deeplearningbook.org/contents/mlp.html)
- **REG**：[Deep Learning，第7章 Regularization，§7.1 参数范数惩罚](https://www.deeplearningbook.org/contents/regularization.html)
- **OPT**：[Deep Learning，第8章 Optimization for Training Deep Models](https://www.deeplearningbook.org/contents/optimization.html)
- **ADAM**：[Kingma & Ba，2014 · Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980)
- **CNN**：[Deep Learning，第9章 Convolutional Networks](https://www.deeplearningbook.org/contents/convnets.html)
- **RNN**：[Deep Learning，第10章 Sequence Modeling（循环网络、LSTM、编码器—解码器）](https://www.deeplearningbook.org/contents/rnn.html)
- **TR**：[Vaswani 等，2017 · Attention Is All You Need，§3 架构与组成](https://arxiv.org/html/1706.03762v7)
- **SLP7**：[Jurafsky & Martin · Speech and Language Processing，第7章（2026-08-19 草稿）：Transformer 与语言模型](https://web.stanford.edu/~jurafsky/slp3/7.pdf)
- **BPE**：[Sennrich 等，2016 · Neural Machine Translation of Rare Words with Subword Units](https://aclanthology.org/P16-1162/)
- **BERT**：[Devlin 等，2018 · BERT（MLM、WordPiece 与微调）](https://arxiv.org/abs/1810.04805)
- **SKIP**：[Mikolov 等，2013 · Distributed Representations of Words and Phrases and their Compositionality](https://arxiv.org/abs/1310.4546)
- **AE**：[Deep Learning，第14章 Autoencoders](https://www.deeplearningbook.org/contents/autoencoders.html)
- **SEARCH**：[Poole & Mackworth · Artificial Intelligence: Foundations of Computational Agents，3e，§3.5 Uninformed Search Strategies](https://artint.info/3e/html/ArtInt3e.Ch3.S5.html)
- **ASTAR**：[Poole & Mackworth，§3.6 Heuristic Search](https://artint.info/3e/html/ArtInt3e.Ch3.S6.html)
- **CSP**：[Poole & Mackworth，第4章 Reasoning with Constraints（问题定义与求解）](https://artint.info/3e/html/ArtInt3e.Ch4.html)
- **MCTS**：[Browne 等，2012 · A Survey of Monte Carlo Tree Search Methods（作者机构存档）](https://repository.essex.ac.uk/4117/1/MCTS-Survey.pdf)
- **MDP**：[Poole & Mackworth，§12.5 Sequential Decisions（MDP、价值方程与迭代）](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html)
- **POMDP**：[Kaelbling、Littman & Cassandra，1998 · Planning and Acting in Partially Observable Stochastic Domains（MIT 作者存档）](https://people.csail.mit.edu/lpk/papers/aij98-pomdp.pdf)
- **QLEARN**：[Poole & Mackworth，§13.4 Learning from Experience（Q-learning）](https://artint.info/3e/html/ArtInt3e.Ch13.S4.html)
- **BAYES**：[Poole & Mackworth，§9.1 Probability（条件概率及 Bayes 定理）](https://artint.info/3e/html/ArtInt3e.Ch9.S1.html)
- **BN**：[Poole & Mackworth，§9.3 Belief Networks](https://artint.info/3e/html/ArtInt3e.Ch9.S3.html)
- **HMM**：[Poole & Mackworth，§9.6 Probabilistic Reasoning over Time](https://artint.info/3e/html/ArtInt3e.Ch9.S6.html)
- **VE**：[Poole & Mackworth，§9.5 Exact Inference（变量消元）](https://artint.info/3e/html/ArtInt3e.Ch9.S5.html)
- **FOL**：[Poole & Mackworth，§15.3 Predicate Calculus](https://artint.info/3e/html/ArtInt3e.Ch15.S3.html)
- **HORN**：[Poole & Mackworth，§5.3 Propositional Definite Clauses（含自底向上推导）](https://artint.info/3e/html/ArtInt3e.Ch5.S3.html)
- **INDEX**：[Manning、Raghavan & Schütze · Introduction to Information Retrieval，§1.1 检索问题与倒排索引](https://nlp.stanford.edu/IR-book/html/htmledition/an-example-information-retrieval-problem-1.html)
- **TFIDF**：[Introduction to Information Retrieval，§6.2.2 Tf-idf weighting](https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html)
- **BM25**：[Introduction to Information Retrieval，§11.4.3 Okapi BM25](https://nlp.stanford.edu/IR-book/html/htmledition/okapi-bm25-a-non-binary-model-1.html)
- **COS**：[Introduction to Information Retrieval，§6.3.2 Queries as vectors（含归一化点积）](https://nlp.stanford.edu/IR-book/html/htmledition/queries-as-vectors-1.html)
- **HNSW**：[Malkov & Yashunin，2016 · Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs](https://arxiv.org/abs/1603.09320)
- **VISION**：[Stanford CS231n，2021 Lecture 15 · Detection and Segmentation（任务对照）](https://cs231n.stanford.edu/slides/2021/lecture_15.pdf)
- **LN**：[Ba、Kiros & Hinton，2016 · Layer Normalization](https://arxiv.org/abs/1607.06450)
- **EMB**：[Jurafsky & Martin · Speech and Language Processing，第5章 Embeddings（2026-08-19 草稿）](https://web.stanford.edu/~jurafsky/slp3/5.pdf)
- **KG**：[Hogan 等，2020 · Knowledge Graphs（数据模型、语义与身份范围综述）](https://arxiv.org/abs/2003.02320)
- **DDPM**：[Ho、Jain & Abbeel，2020 · Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239)
- **RLHF**：[Ouyang 等，2022 · Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155)
- **PREF**：[Christiano 等，2017 · Deep reinforcement learning from human preferences](https://arxiv.org/abs/1706.03741)
- **RAG**：[Lewis 等，2020 · Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401)
- **AGENT**：[Poole & Mackworth，§2.1 Agents and Environments](https://www.artint.info/3e/html/ArtInt3e.Ch2.S1.html)
- **SLP**：[Jurafsky & Martin · Speech and Language Processing（研究范围；不借用目录为 Universe 分类）](https://stanford.edu/~jurafsky/slp3/)
- **CLIP**：[Radford 等，2021 · Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020)
- **MULTI**：[Baltrušaitis 等，2017 · Multimodal Machine Learning: A Survey and Taxonomy（只用于范围辨别，不复制分类）](https://arxiv.org/abs/1705.09406)
- **REASON**：[DeepSeek-AI，2025 · DeepSeek-R1（推理模型代表案例，不是类别通用定义）](https://arxiv.org/abs/2501.12948)
- **HF**：[Hugging Face 官方文档入口（用于核对平台与库的多重指代）](https://huggingface.co/docs)

[COVER]: https://csed.acm.org/ai-general/ "ACM/IEEE-CS/AAAI CS2023 · AI General（仅范围覆盖，不作为具体术语定义）"
[ML]: https://cs229.stanford.edu/main_notes.pdf "Stanford CS229 · Main Notes：线性/逻辑回归、SVM、k-means、PCA 对应章节"
[TREE]: https://cs229.stanford.edu/cs229-notes-decision_trees.pdf "Stanford CS229 · Decision Trees，§1–1.1"
[MLB]: https://www.deeplearningbook.org/contents/ml.html "Goodfellow 等 · Deep Learning，第5章 Machine Learning Basics"
[MLP]: https://www.deeplearningbook.org/contents/mlp.html "Deep Learning，第6章 Deep Feedforward Networks（损失、计算图及反传）"
[REG]: https://www.deeplearningbook.org/contents/regularization.html "Deep Learning，第7章 Regularization，§7.1 参数范数惩罚"
[OPT]: https://www.deeplearningbook.org/contents/optimization.html "Deep Learning，第8章 Optimization for Training Deep Models"
[ADAM]: https://arxiv.org/abs/1412.6980 "Kingma & Ba，2014 · Adam: A Method for Stochastic Optimization"
[CNN]: https://www.deeplearningbook.org/contents/convnets.html "Deep Learning，第9章 Convolutional Networks"
[RNN]: https://www.deeplearningbook.org/contents/rnn.html "Deep Learning，第10章 Sequence Modeling（循环网络、LSTM、编码器—解码器）"
[TR]: https://arxiv.org/html/1706.03762v7 "Vaswani 等，2017 · Attention Is All You Need，§3 架构与组成"
[SLP7]: https://web.stanford.edu/~jurafsky/slp3/7.pdf "Jurafsky & Martin · Speech and Language Processing，第7章（2026-08-19 草稿）：Transformer 与语言模型"
[BPE]: https://aclanthology.org/P16-1162/ "Sennrich 等，2016 · Neural Machine Translation of Rare Words with Subword Units"
[BERT]: https://arxiv.org/abs/1810.04805 "Devlin 等，2018 · BERT（MLM、WordPiece 与微调）"
[SKIP]: https://arxiv.org/abs/1310.4546 "Mikolov 等，2013 · Distributed Representations of Words and Phrases and their Compositionality"
[AE]: https://www.deeplearningbook.org/contents/autoencoders.html "Deep Learning，第14章 Autoencoders"
[SEARCH]: https://artint.info/3e/html/ArtInt3e.Ch3.S5.html "Poole & Mackworth · Artificial Intelligence: Foundations of Computational Agents，3e，§3.5 Uninformed Search Strategies"
[ASTAR]: https://artint.info/3e/html/ArtInt3e.Ch3.S6.html "Poole & Mackworth，§3.6 Heuristic Search"
[CSP]: https://artint.info/3e/html/ArtInt3e.Ch4.html "Poole & Mackworth，第4章 Reasoning with Constraints（问题定义与求解）"
[MCTS]: https://repository.essex.ac.uk/4117/1/MCTS-Survey.pdf "Browne 等，2012 · A Survey of Monte Carlo Tree Search Methods（作者机构存档）"
[MDP]: https://artint.info/3e/html/ArtInt3e.Ch12.S5.html "Poole & Mackworth，§12.5 Sequential Decisions（MDP、价值方程与迭代）"
[POMDP]: https://people.csail.mit.edu/lpk/papers/aij98-pomdp.pdf "Kaelbling、Littman & Cassandra，1998 · Planning and Acting in Partially Observable Stochastic Domains（MIT 作者存档）"
[QLEARN]: https://artint.info/3e/html/ArtInt3e.Ch13.S4.html "Poole & Mackworth，§13.4 Learning from Experience（Q-learning）"
[BAYES]: https://artint.info/3e/html/ArtInt3e.Ch9.S1.html "Poole & Mackworth，§9.1 Probability（条件概率及 Bayes 定理）"
[BN]: https://artint.info/3e/html/ArtInt3e.Ch9.S3.html "Poole & Mackworth，§9.3 Belief Networks"
[HMM]: https://artint.info/3e/html/ArtInt3e.Ch9.S6.html "Poole & Mackworth，§9.6 Probabilistic Reasoning over Time"
[VE]: https://artint.info/3e/html/ArtInt3e.Ch9.S5.html "Poole & Mackworth，§9.5 Exact Inference（变量消元）"
[FOL]: https://artint.info/3e/html/ArtInt3e.Ch15.S3.html "Poole & Mackworth，§15.3 Predicate Calculus"
[HORN]: https://artint.info/3e/html/ArtInt3e.Ch5.S3.html "Poole & Mackworth，§5.3 Propositional Definite Clauses（含自底向上推导）"
[INDEX]: https://nlp.stanford.edu/IR-book/html/htmledition/an-example-information-retrieval-problem-1.html "Manning、Raghavan & Schütze · Introduction to Information Retrieval，§1.1 检索问题与倒排索引"
[TFIDF]: https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html "Introduction to Information Retrieval，§6.2.2 Tf-idf weighting"
[BM25]: https://nlp.stanford.edu/IR-book/html/htmledition/okapi-bm25-a-non-binary-model-1.html "Introduction to Information Retrieval，§11.4.3 Okapi BM25"
[COS]: https://nlp.stanford.edu/IR-book/html/htmledition/queries-as-vectors-1.html "Introduction to Information Retrieval，§6.3.2 Queries as vectors（含归一化点积）"
[HNSW]: https://arxiv.org/abs/1603.09320 "Malkov & Yashunin，2016 · Efficient and robust approximate nearest neighbor search using Hierarchical Navigable Small World graphs"
[VISION]: https://cs231n.stanford.edu/slides/2021/lecture_15.pdf "Stanford CS231n，2021 Lecture 15 · Detection and Segmentation（任务对照）"
[LN]: https://arxiv.org/abs/1607.06450 "Ba、Kiros & Hinton，2016 · Layer Normalization"
[EMB]: https://web.stanford.edu/~jurafsky/slp3/5.pdf "Jurafsky & Martin · Speech and Language Processing，第5章 Embeddings（2026-08-19 草稿）"
[KG]: https://arxiv.org/abs/2003.02320 "Hogan 等，2020 · Knowledge Graphs（数据模型、语义与身份范围综述）"
[DDPM]: https://arxiv.org/abs/2006.11239 "Ho、Jain & Abbeel，2020 · Denoising Diffusion Probabilistic Models"
[RLHF]: https://arxiv.org/abs/2203.02155 "Ouyang 等，2022 · Training language models to follow instructions with human feedback"
[PREF]: https://arxiv.org/abs/1706.03741 "Christiano 等，2017 · Deep reinforcement learning from human preferences"
[RAG]: https://arxiv.org/abs/2005.11401 "Lewis 等，2020 · Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks"
[AGENT]: https://www.artint.info/3e/html/ArtInt3e.Ch2.S1.html "Poole & Mackworth，§2.1 Agents and Environments"
[SLP]: https://stanford.edu/~jurafsky/slp3/ "Jurafsky & Martin · Speech and Language Processing（研究范围；不借用目录为 Universe 分类）"
[CLIP]: https://arxiv.org/abs/2103.00020 "Radford 等，2021 · Learning Transferable Visual Models From Natural Language Supervision"
[MULTI]: https://arxiv.org/abs/1705.09406 "Baltrušaitis 等，2017 · Multimodal Machine Learning: A Survey and Taxonomy（只用于范围辨别，不复制分类）"
[REASON]: https://arxiv.org/abs/2501.12948 "DeepSeek-AI，2025 · DeepSeek-R1（推理模型代表案例，不是类别通用定义）"
[HF]: https://huggingface.co/docs "Hugging Face 官方文档入口（用于核对平台与库的多重指代）"
