# 关系逐项复核 · 04

link 为按需可绘制，card 为说明，topic 为主题条件。均待审。

| ID | 原端点与谓词 | 处置 | 用途及边界 | 依据 |
|---|---|---|---|---|
| R004 | BM25 · 可使用索引统计进行评分 · 倒排索引 | link / 检索与存取 | 基于词项匹配的BM25检索实现；不是唯一实现方式 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://nlp.stanford.edu/IR-book/html/htmledition/okapi-bm25-a-non-binary-model-1.html) [2](https://nlp.stanford.edu/IR-book/html/htmledition/an-example-information-retrieval-problem-1.html) |
| R005 | IVF · 可组合分区内原向量比较 · Flat | link / 检索与存取 | IVFFlat只在所探测分区内精确比较，不保证全局精确 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) |
| R006 | HNSW · 实现近似检索 · 向量近邻检索 | card / 卡片 | 使用分层近邻图搜索；不是所有近邻任务都必须使用 分类已由聚合表达。 | [1](https://arxiv.org/abs/1603.09320) |
| R010 | Transformer 原型 · 采用 · 多头注意力 | link / 架构机制 | 2017原始Transformer架构，不泛化到所有后续变体 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/html/1706.03762v7) |
| R011 | Transformer 原型 · 采用 · 位置编码 | link / 架构机制 | 2017原始Transformer架构，不泛化到所有后续变体 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/html/1706.03762v7) |
| R012 | Transformer 原型 · 采用 · 层归一化 | link / 架构机制 | 2017原始Transformer架构，不泛化到所有后续变体 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/html/1706.03762v7) |
| R013 | 多头注意力 · 每个头采用 · 缩放点积注意力 | link / 架构机制 | 原始Transformer的多头注意力定义 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/html/1706.03762v7) |
| R014 | MLP · 训练时可用其计算梯度 · 反向传播 | link / 训练选择 | 使用可微运算与基于梯度的训练方案；并非架构身份的运行依赖 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://arxiv.org/html/1706.03762v7) |
| R015 | CNN · 训练时可用其计算梯度 · 反向传播 | link / 训练选择 | 使用可微运算与基于梯度的训练方案；并非架构身份的运行依赖 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://arxiv.org/html/1706.03762v7) |
| R016 | RNN · 训练时可用其计算梯度 · 反向传播 | link / 训练选择 | 使用可微运算与基于梯度的训练方案；并非架构身份的运行依赖 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://arxiv.org/html/1706.03762v7) |
| R017 | Transformer 原型 · 训练时可用其计算梯度 · 反向传播 | link / 训练选择 | 使用可微运算与基于梯度的训练方案；并非架构身份的运行依赖 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://arxiv.org/html/1706.03762v7) |
| R018 | 反向传播 · 可提供更新所需梯度 · 梯度下降 | link / 训练选择 | 可微网络的训练场景；优化器并非必须通过反传获得梯度 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://www.deeplearningbook.org/contents/optimization.html) |
| R019 | 反向传播 · 可提供更新所需梯度 · 随机梯度下降 | link / 训练选择 | 可微网络的训练场景；优化器并非必须通过反传获得梯度 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://www.deeplearningbook.org/contents/optimization.html) |
| R020 | 反向传播 · 可提供更新所需梯度 · Adam | link / 训练选择 | 可微网络的训练场景；优化器并非必须通过反传获得梯度 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://www.deeplearningbook.org/contents/optimization.html) |
| R021 | 随机梯度下降 · 使用随机梯度估计的变体 · 梯度下降 | link / 方案演进 | 样本或小批量估计；不等同全量梯度的确定性迭代 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://www.deeplearningbook.org/contents/optimization.html) |
| R022 | A* · 零启发式时对应 · 一致代价搜索 | link / 方案演进 | 相同图搜索、代价与重复节点处理约定下 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://artint.info/3e/html/ArtInt3e.Ch3.S6.html) |
| R026 | BERT · 采用预训练目标 · 掩码语言建模 | link / 训练选择 | 原始BERT使用掩码语言建模并另有下一句预测目标。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/1810.04805) |
| R027 | BERT · 采用Transformer编码器实现该角色 · 编码器 | card / 卡片 | 原始BERT使用双向Transformer编码器；不等同完整原始编码器—解码器。 编码器角色与具体架构不能混为一谈，优先看 R092。 | [1](https://arxiv.org/abs/1810.04805) |
| R029 | BERT · 可进行任务适配 · 模型微调 | link / 训练选择 | 原始BERT用任务数据微调参数与输出层。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/1810.04805) |
| R031 | 线性代数 · 为低秩参数化提供矩阵基础 · LoRA | link / 原理依据 | 理解权重更新的矩阵形式与秩约束。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://arxiv.org/abs/2106.09685) [2](https://www.deeplearningbook.org/contents/linear_algebra.html) |
| R033 | ResNet · 采用残差结构 · 残差连接 | link / 架构机制 | 原始残差网络的捷径与残差变换。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1512.03385) |
| R034 | CNN · 采用局部共享核计算 · Convolution | link / 架构机制 | CNN定义中的卷积层；不要求网络全部由卷积层组成。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://www.deeplearningbook.org/contents/convnets.html) |
| R035 | CNN · 可采用局部汇聚 · Pooling | link / 实现路径 | 部分CNN采用池化，但不是所有CNN必需。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://www.deeplearningbook.org/contents/convnets.html) |
| R036 | MLP · 可采用为非线性激活 · ReLU | link / 实现路径 | ReLU是MLP激活的选项，非唯一选项。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://www.deeplearningbook.org/contents/mlp.html) |
| R037 | 缩放点积注意力 · 采用Softmax归一化注意力得分 · Softmax | link / 架构机制 | 原始缩放点积注意力沿key维度归一化。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/html/1706.03762v7) |
| R038 | 缩放点积注意力 · 使用查询键与值矩阵运算 · 矩阵乘法 | link / 架构机制 | 原始注意力QK转置及加权V。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/html/1706.03762v7) |
| R039 | Transformer 原型 · 训练中采用 · Dropout | link / 训练选择 | 原始Transformer训练正则化设置，不代表所有后续变体。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/html/1706.03762v7) |
| R040 | Transformer 原型 · 训练中使用 · Adam | link / 训练选择 | 原始Transformer实验采用特定Adam参数与学习率调度。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/html/1706.03762v7) |
| R041 | VAE · 变分训练目标包含KL项 · KL散度 | link / 训练选择 | AEVB常见ELBO中的近似后验/先验差异；不是VAE推理运行时必须显式计算的组件。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/1312.6114) |
| R043 | DDPM · 实验训练采用 · Adam | link / 训练选择 | 原始DDPM训练配置，非模型身份的必需依赖。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/2006.11239) |
| R044 | YOLO · 实现目标检测 · 目标检测 | card / 卡片 | 原始YOLO单网络检测方案。 任务与实例已由路径传达。 | [1](https://arxiv.org/abs/1506.02640) |
| R045 | YOLO · 采用卷积网络 · CNN | link / 架构机制 | 原论文检测网络的主要结构。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1506.02640) |
| R046 | DQN · 以神经近似扩展动作价值学习 · Q-learning | link / 方案演进 | 2013DQN方案，表格Q-learning的收敛性质不能直接移植。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/1312.5602) [2](https://artint.info/3e/html/ArtInt3e.Ch13.S4.html) |
| R047 | DQN · 用卷积网络估计动作价值 · CNN | link / 决策方法 | 原始Atari图像观测方案。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://arxiv.org/abs/1312.5602) |
| R048 | PPO · 可作为部分RLHF流程的策略优化 · 人类反馈强化学习 | link / 训练选择 | InstructGPT实例采用PPO；不声明所有RLHF都需要PPO。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/1707.06347) [2](https://arxiv.org/abs/2203.02155) |
| R049 | Q-learning · 用于决策模型上的控制学习 · 马尔可夫决策过程 | link / 决策方法 | 有限MDP表格算法，假设与探索条件须满足。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://artint.info/3e/html/ArtInt3e.Ch13.S4.html) [2](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html) |
| R050 | 价值迭代 · 反复应用最优性更新 · 贝尔曼最优方程 | link / 决策方法 | 有限折扣MDP中的价值迭代。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html) |
| R051 | 条件概率 · 为信念更新提供条件概率基础 · 部分可观测决策过程 | link / 原理依据 | 模型已知时根据动作和观测更新信念。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://people.csail.mit.edu/lpk/papers/aij98-pomdp.pdf) [2](https://www.deeplearningbook.org/contents/prob.html) |
| R053 | 条件概率 · 为贝叶斯恒等式提供条件概率基础 · 贝叶斯定理 | link / 原理依据 | 条件事件非零时的概率恒等式。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://artint.info/3e/html/ArtInt3e.Ch9.S1.html) |
| R054 | 随机森林 · 组合随机化决策树 · 预测决策树 | link / 架构机制 | 标准分类/回归随机森林。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://scikit-learn.org/stable/modules/ensemble.html) |
| R055 | 随机森林 · 采用重采样集成思想 · Bagging | link / 实现路径 | 典型实现另含特征随机化；可配置是否bootstrap。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://scikit-learn.org/stable/modules/ensemble.html) |
| R056 | Gradient · 为损失伪残差提供微分基础 · 梯度提升 | link / 原理依据 | 经典函数空间梯度提升。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://scikit-learn.org/stable/modules/ensemble.html) |
| R058 | 二元逻辑回归 · 可用作训练目标 · 交叉熵损失 | link / 训练选择 | 二元概率分类负对数似然。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://cs229.stanford.edu/main_notes.pdf) |
| R059 | PCA · 可通过矩阵分解求解 · SVD | link / 实现路径 | 中心化数据的主方向求解；PCA不等同任意SVD。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://www.deeplearningbook.org/contents/linear_algebra.html) [2](https://cs229.stanford.edu/main_notes.pdf) |
| R060 | Skip-gram · 学习词向量实例 · 嵌入表示 | link / 实现路径 | Skip-gram的词上下文训练设定。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1310.4546) |
| R061 | 子词 BPE · 可提供输入词元 · 自回归语言建模 | card / 卡片 | 某些自回归模型的子词分词，非必需方案。 词元通常送给具体模型，语言建模目标不是接收组件。 | [1](https://aclanthology.org/P16-1162/) |
| R062 | 嵌入表示 · 可提供待检索表示 · 向量近邻检索 | card / 卡片 | 稠密语义检索等具体方案；并非所有向量来自学习式嵌入。 任意嵌入并不必然适配同一检索空间，采用 R113 的具体对象。 | [1](https://web.stanford.edu/~jurafsky/slp3/5.pdf) [2](https://arxiv.org/abs/1603.09320) |
| R063 | 向量近邻检索 · 可使用该相似函数 · 余弦相似度 | link / 检索与存取 | 非零向量归一化方向比较；也可选择其他度量。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://nlp.stanford.edu/IR-book/html/htmledition/queries-as-vectors-1.html) |
| R068 | 链式法则 · 为反向传播提供局部导数组合规则 · 反向传播 | link / 原理依据 | 可微计算图中的反向传播，不包含优化器更新。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://www.deeplearningbook.org/contents/mlp.html) |
| R069 | 链式法则 · 为自动微分提供链式导数规则 · 自动微分 | link / 原理依据 | 按程序基本运算组合导数。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://www.tensorflow.org/guide/autodiff) |
| R070 | Gradient · 为下降更新提供方向信息 · 梯度下降 | link / 原理依据 | 可微目标，不保证任意非凸目标全局最优。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://www.deeplearningbook.org/contents/numerical.html) [2](https://www.deeplearningbook.org/contents/optimization.html) |
| R072 | Adam · 累计一阶与二阶矩估计 · Gradient | link / 训练选择 | 梯度逐元素二阶矩，不是Hessian。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/1412.6980) |
| R073 | L2 正则化 · 在目标中采用参数范数惩罚 · 向量范数 | link / 训练选择 | 参数平方L2范数正则化；数学运算使用不自动意味着空间组成或解耦weight decay。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/regularization.html) |
| R078 | 概率论 · 为期望提供概率分布基础 · Expectation | card / 卡片 | 可积条件成立时。 学科与其数学对象层次相差过大。 | [1](https://www.deeplearningbook.org/contents/prob.html) |
| R079 | 概率论 · 为分布差异提供概率与期望基础 · KL散度 | card / 卡片 | 绝对连续等支持条件影响有限性。 优先解释 KL 公式，避免把概率论整体当成运行组件。 | [1](https://www.deeplearningbook.org/contents/prob.html) |
| R080 | Entropy · 有助理解熵与交叉熵的区别 · 交叉熵损失 | card / 卡片 | 分类目标与预测分布；不是目标分布自身的熵。 有助理解不能推出技术依赖。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://www.deeplearningbook.org/contents/prob.html) |
| R083 | A* · 可维护按f值排序的前沿 · 优先队列 | link / 检索与存取 | 标准最佳优先图搜索实现，重复状态处理另述。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://artint.info/3e/html/ArtInt3e.Ch3.S6.html) [2](https://algs4.cs.princeton.edu/24pq/) |
| R085 | HNSW · 可用邻接结构保存近邻图 · 邻接表 | link / 检索与存取 | 图索引存储实现，具体工程布局可变。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/1603.09320) [2](https://algs4.cs.princeton.edu/41graph/) |
| R092 | BERT · 采用该架构实现 · 仅编码器型 | link / 实现路径 | 原始BERT双向Transformer编码器。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1810.04805) |
| R101 | 自编码器 · 通过重建学习表示 · 表示学习 | card / 卡片 | 普通自编码器不自动具有可采样生成分布。 表示学习是上级研究目标，不是重建步骤的去向。 | [1](https://www.deeplearningbook.org/contents/autoencoders.html) |
| R102 | VAE · 采用编码与重建思想并加入概率建模 · 自编码器 | link / 方案演进 | VAE有概率生成解释，不把所有Autoencoder宣称为生成器。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/1312.6114) [2](https://www.deeplearningbook.org/contents/autoencoders.html) |
| R107 | 2022方案 · 采用预训练自编码器构造潜空间 · 自编码器 | link / 架构机制 | 论文中使用感知压缩模型，不是任意普通AE都可直接替换。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2112.10752) |
| R108 | 自回归语言建模 · 可训练自回归语言生成模型 · 自回归生成模型 | link / 实现路径 | 训练目标与模型类别是不同对象。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://web.stanford.edu/~jurafsky/slp3/7.pdf) |
| R109 | 仅解码器型 · 可实现因果语言建模 · 自回归语言建模 | link / 实现路径 | 因果掩码和逐词元预测。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://web.stanford.edu/~jurafsky/slp3/7.pdf) |
| R112 | DPR · 用预训练BERT初始化编码器 · BERT | link / 训练选择 | 原论文问题/段落双编码器，不指任意BERT都可直接检索。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/2004.04906) |
| R113 | DPR · 学习查询与段落表示 · 嵌入表示 | link / 检索与存取 | 稠密向量表示用于候选检索。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/2004.04906) |
| R114 | DPR · 用近邻搜索查找高分段落 · 向量近邻检索 | link / 检索与存取 | 原DPR使用最大内积搜索；HNSW不是必需实现。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/2004.04906) |
| R115 | Sentence-BERT · 采用孪生BERT结构 · BERT | link / 方案演进 | 2019句向量学习方案。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/1908.10084) |
| R116 | Sentence-BERT · 可按余弦比较句向量 · 余弦相似度 | link / 检索与存取 | 原方法语义相似应用。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/1908.10084) |
| R117 | BERT 段落重排 · 采用BERT联合编码查询段落 · BERT | link / 检索与存取 | 初检后重评分，不移动BERT默认星系。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/1901.04085) |
| R121 | 策略梯度 · 用于奖励驱动的策略学习 · 强化学习 | card / 卡片 | 策略梯度是强化学习中直接优化期望回报的一类方法，不以领域空间归属代替算法类型。 目标背景已由强化学习路径交代。 | [1](https://spinningup.openai.com/en/latest/algorithms/vpg.html) |
| R122 | PPO · 采用策略梯度优化 · 策略梯度 | link / 决策方法 | 裁剪或KL约束方案，原论文包含变体。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://arxiv.org/abs/1707.06347) |
| R124 | Actor-Critic 方法 · 可用价值估计辅助策略梯度 · 策略梯度 | link / 决策方法 | 部分方法共享构件，不将分类当互斥。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://spinningup.openai.com/en/latest/algorithms/vpg.html) [2](https://arxiv.org/abs/1602.01783) |
| R125 | PPO · 常结合价值估计实现 · Actor-Critic 方法 | link / 决策方法 | 原论文及常见实现，非定义所有PPO变体必须结构。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://arxiv.org/abs/1707.06347) |
| R127 | 价值迭代 · 使用模型进行价值迭代求解 · 马尔可夫决策过程 | link / 决策方法 | 模型已知的有限折扣MDP，不是通过交互学习模型。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html) |
| R128 | 线性代数 · 支撑参数与表示运算的理解 · 神经网络架构 | card / 卡片 | 矩阵/向量运算，非强制学习路线。 线性代数作为认识背景，精确运算改循 R038、T140。 | [1](https://www.deeplearningbook.org/contents/linear_algebra.html) [2](https://www.deeplearningbook.org/contents/mlp.html) |
| R129 | 线性代数 · 支撑主方向与分解的理解 · PCA | card / 卡片 | PCA的线性投影与矩阵分解。 理解提示保留在内容，具体计算循 R059。 | [1](https://cs229.stanford.edu/main_notes.pdf) [2](https://www.deeplearningbook.org/contents/linear_algebra.html) |
| R130 | 微分学 · 提供导数与链式规则基础 · 自动微分 | card / 卡片 | 自动微分是程序机制，不是微分学全部。 计算方法与学科背景过宽，直接看 R069。 | [1](https://www.deeplearningbook.org/contents/mlp.html) [2](https://www.tensorflow.org/guide/autodiff) |
| R131 | 数据结构 · 提供前沿与图存储实现 · 搜索算法 | card / 卡片 | 队列/栈/优先队列按具体算法选择，不是所有算法都需全部结构。 两端过宽，换用 R083、R085 的实现事实。 | [1](https://artint.info/3e/html/ArtInt3e.Ch3.S5.html) [2](https://algs4.cs.princeton.edu/13stacks/) [3](https://algs4.cs.princeton.edu/24pq/) |
| R136 | BART · 采用编码器—解码器结构 · Transformer 架构族 | link / 实现路径 | 原始BART结合双向编码器与自回归解码器。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1910.13461) |
| R137 | BART · 采用条件自回归生成 · 自回归生成模型 | link / 实现路径 | 解码器根据编码输入逐词元生成；不是所有自编码器都具备同样生成模型。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1910.13461) |
| R138 | DPR · 在原始RAG中协同检索与生成 · BART | card / 卡片 | 2020RAG使用DPR式检索器和BART生成器；不是二者的一般强制依赖。 方案协作没有通用的单向依赖。在 2020 方案内用检索证据的去向解释。 | [1](https://arxiv.org/abs/2005.11401) [2](https://arxiv.org/abs/2004.04906) [3](https://arxiv.org/abs/1910.13461) |
| R146 | 检索增强生成 · 部分方案可引入重排 · 排序与重排 | topic / 主题条件 | 在初检候选之上进一步选择内容；原始2020RAG非必备。 可选方案说明，不把主题设为星体端点。 | [1](https://arxiv.org/abs/2312.10997) [2](https://arxiv.org/abs/1901.04085) |
| R147 | RAG · 2020 · 采用DPR式稠密检索器 · DPR | link / 架构机制 | 原论文固定文档编码器/索引并训练查询编码器等设置须按原文区分。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2005.11401) [2](https://arxiv.org/abs/2004.04906) |
| R148 | RAG · 2020 · 采用BART生成器 · BART | link / 架构机制 | 限定2020原论文的序列生成组件。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2005.11401) [2](https://arxiv.org/abs/1910.13461) |
| R156 | FiD · 采用T5编码器与解码器 · T5 | link / 架构机制 | 原FiD的开放域问答模型配置。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2007.01282) [2](https://arxiv.org/abs/1910.10683) |
| R158 | T5 · 采用编码器—解码器架构 · Transformer 架构族 | link / 实现路径 | 原始T5结构及文本到文本任务形式。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1910.10683) |
| R159 | RoBERTa · 扩展BERT预训练方案 · BERT | link / 方案演进 | 修改数据、训练规模和目标设置，不是替换所有BERT应用。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/1907.11692) |
| R160 | RoBERTa · 采用双向编码器结构 · 仅编码器型 | link / 实现路径 | 架构与预训练优化方法分开。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1907.11692) |
| R161 | RoBERTa · 采用动态掩码预训练 · 掩码语言建模 | link / 训练选择 | MLM保留，原论文对其他训练选择进行了比较。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/1907.11692) |
| R162 | ViT · 采用图像块序列编码 · 仅编码器型 | card / 卡片 | 原始ViT图像分类使用Transformer编码器。 图像块编码描述 ViT 的做法，箭头容易误读为整个编码器家族的要求。 | [1](https://arxiv.org/abs/2010.11929) |
| R163 | ViT · 计算投影与注意力矩阵运算 · 矩阵乘法 | link / 实现路径 | patch线性映射与注意力等网络运算，非所有算子都只是矩阵乘。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/2010.11929) [2](https://arxiv.org/html/1706.03762v7) |
| R166 | GAT · 采用邻居注意力权重 · 注意力机制 | link / 实现路径 | 原论文的注意力不是必须等同缩放点积公式。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/1710.10903) |
| R167 | GCN · 图结构可由邻接表示提供 · 邻接表 | link / 检索与存取 | 图结构语义可相同，具体稀疏矩阵计算实现未必直接使用邻接表。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/1609.02907) [2](https://algs4.cs.princeton.edu/41graph/) |
| R168 | DDIM · 可复用相同训练目标的模型 · DDPM | link / 方案演进 | 原论文非马尔可夫过程与采样方案，不是每次采样都必须重新训练。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/2010.02502) |
| R170 | SAM · 使用ViT图像编码器 · ViT | link / 架构机制 | 2023原始SAM架构，不概括全部后续SAM变体。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2304.02643) |
| R171 | SAM · 使用轻量掩码解码器角色 · 解码器 | link / 架构机制 | 原模型prompt编码和mask输出，角色不是Transformer解码器家族同义词。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2304.02643) |
| R172 | SAM · 实现提示式掩码预测 · 视觉感知任务 | card / 卡片 | 提示式分割不等同固定语义类别分割任务。 任务背景过宽，保留具体说明。 | [1](https://arxiv.org/abs/2304.02643) |
| R174 | CLIP · 用归一化图文表示相似性打分 · 余弦相似度 | link / 实现路径 | 原始CLIP归一化表示的点积/余弦解释；温度尺度另述。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/2103.00020) |
| R175 | CLIP · 采用对称分类式对比训练损失 · 交叉熵损失 | link / 训练选择 | 原论文批内图文匹配的双向交叉熵目标。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://arxiv.org/abs/2103.00020) |
| R176 | DPO · 直接优化偏好适配目标 · 模型微调 | card / 卡片 | 成对偏好下的闭式目标变换，不声称属于必须在线强化学习流程。 调优方法与上级间不画流程箭头。 | [1](https://arxiv.org/abs/2305.18290) |
| R177 | DPO · 提供另一种偏好策略优化路线 · PPO | card / 卡片 | 在模型偏好适配任务下比较；DPO不包含PPO运行步骤。 替代路线不等价，保留比较条件。 | [1](https://arxiv.org/abs/2305.18290) [2](https://arxiv.org/abs/2203.02155) |
| R178 | QLoRA · 结合低秩适配参数 · LoRA | link / 架构机制 | 冻结量化基础模型并训练低秩适配器。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/2305.14314) |
| R179 | QLoRA · 实现量化基础权重上的适配 · 模型微调 | card / 卡片 | 量化计算配置与训练目标需区分。 保留低秩参数联系 R178，微调由聚合解释。 | [1](https://arxiv.org/abs/2305.14314) |
| R180 | 原始方案 · 实现IO感知的精确注意力计算 · 缩放点积注意力 | link / 实现路径 | 原算法关注片上/显存读写，不把其称为近似注意力。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://arxiv.org/abs/2205.14135) |
| R197 | ReAct · 可用语言模型生成行动与推理轨迹 · 自回归语言建模 | card / 卡片 | 原论文交互任务，不把所有因果语言模型都视为Agent。 自回归语言建模是目标，不能代指 ReAct 所调用的具体语言模型。 | [1](https://arxiv.org/abs/2210.03629) |
| R198 | ReAct · 提供语言交互决策的具体方法 · 规划与决策 | card / 卡片 | 与经典规划/MDP形式模型分别理解。 规划与决策过宽，ReAct 与具体环境交互待补证。 | [1](https://arxiv.org/abs/2210.03629) |
| R201 | LSTM · 可用反向传播求参数梯度 · 反向传播 | link / 训练选择 | 时间展开的门控循环网络训练；不保证长程梯度永不衰减。 明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。 | [1](https://www.deeplearningbook.org/contents/rnn.html) |
| R202 | GRU · 实现门控循环状态更新 · RNN | card / 卡片 | 具体门控结构与已有家族关系分开。 门控结构属于家族内说明。 | [1](https://www.deeplearningbook.org/contents/rnn.html) |
| R203 | 仅编码器型 · 采用自注意力交互 · 自注意力 | link / 架构机制 | BERT等标准Transformer编码器结构，不包括任意神经编码器。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1810.04805) [2](https://arxiv.org/html/1706.03762v7) |
| R204 | 仅解码器型 · 采用因果遮罩自注意力 · 自注意力 | link / 架构机制 | 自回归解码结构；self不代表必须无mask。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://web.stanford.edu/~jurafsky/slp3/7.pdf) [2](https://arxiv.org/html/1706.03762v7) |
| R205 | BERT · 采用GELU非线性 · GELU | link / 架构机制 | 原始BERT架构配置，不推广所有编码器。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1810.04805) |
| R206 | BART · 以双向编码器处理输入 · 编码器 | link / 架构机制 | 原始BART的编码器角色。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1910.13461) |
| R207 | BART · 以自回归解码器重建输出 · 解码器 | link / 架构机制 | 角色与神经解码器具体架构类别区分。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1910.13461) |
| R208 | 自编码器 · 使用编码器构造潜在表示 · 编码器 | link / 架构机制 | 普通自编码器的编码/重建设定。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://www.deeplearningbook.org/contents/autoencoders.html) |
| R209 | 自编码器 · 使用解码器重建输入 · 解码器 | link / 架构机制 | 重建模型不自动提供可直接采样的生成分布。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://www.deeplearningbook.org/contents/autoencoders.html) |
| R210 | Skip-gram · 通过词上下文任务学习表示 · 表示学习 | card / 卡片 | Skip-gram训练目标，不等同整个word2vec软件包。 训练目的与默认归属重叠。 | [1](https://arxiv.org/abs/1310.4546) |
| R211 | k-means · 执行质心式聚类 · 聚类与降维 | card / 卡片 | 给定簇数与平方距离目标的k-means。 由聚合表达。 | [1](https://cs229.stanford.edu/main_notes.pdf) |
| R212 | PCA · 可提供线性低维表示 · 表示学习 | link / 实现路径 | 中心化数据的线性投影，默认空间仍为降维体系。 明确实现角色、计算方式或可复用技术，保留具体成立语境。 | [1](https://cs229.stanford.edu/main_notes.pdf) |
| R216 | Dropout · 提供随机屏蔽式正则化 · 训练与正则化 | card / 卡片 | 训练与推理缩放约定不同。 局部功能由正则化卡片解释。 | [1](https://www.deeplearningbook.org/contents/regularization.html) |
| R217 | 早停 · 通过验证表现控制停止 · 训练与正则化 | card / 卡片 | 泛化控制用途，不是强制使用交叉验证。 早停条件不是传给上级的数据。 | [1](https://www.deeplearningbook.org/contents/regularization.html) |
| R218 | 交叉验证 · 支持模型评估与选择 · 训练与正则化 | card / 卡片 | 体系内承担评估角色，不将CV称为正则化算法。 评估与选择不能直接解释为正则化依赖，待复核聚合范围。 | [1](https://scikit-learn.org/stable/modules/cross_validation.html) |
| R219 | 概率论 · 为随机转移提供形式基础 · 马尔可夫决策过程 | link / 原理依据 | 随机MDP模型的转移概率与期望回报。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html) [2](https://www.deeplearningbook.org/contents/prob.html) |
| R220 | Expectation · 为价值递归中的期望提供基础 · 贝尔曼最优方程 | link / 原理依据 | 有限折扣MDP的期望形式，非任意控制问题。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html) [2](https://www.deeplearningbook.org/contents/prob.html) |
| R221 | 马尔可夫决策过程 · 可扩展为部分可观测模型 · 部分可观测决策过程 | link / 方案演进 | 新增观测结构及信念状态，不把POMDP当作特定算法。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://people.csail.mit.edu/lpk/papers/aij98-pomdp.pdf) |
| R225 | A3C · 可用循环网络处理部分观测 · RNN | link / 决策方法 | 原论文的部分实验配置，不是A3C定义必需架构。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://arxiv.org/abs/1602.01783) |
| R226 | MCTS · 可用模拟搜索规划行动 · 马尔可夫决策过程 | link / 决策方法 | 在具有可查询模拟器的决策问题中应用MCTS，不宣称所有MDP必须MCTS。 限定策略、状态或任务环境，避免从一种实现推出普遍依赖。 | [1](https://repository.essex.ac.uk/4117/1/MCTS-Survey.pdf) [2](https://artint.info/3e/html/ArtInt3e.Ch12.S5.html) |
| R227 | 一致代价搜索 · 可用优先队列维护累计代价前沿 · 优先队列 | link / 检索与存取 | 一致代价搜索的常见实现。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://artint.info/3e/html/ArtInt3e.Ch3.S5.html) [2](https://algs4.cs.princeton.edu/24pq/) |
| R228 | 贪心最佳优先搜索 · 可按启发式值维护前沿 · 优先队列 | link / 检索与存取 | 贪心最佳优先搜索，最优性不保证。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://artint.info/3e/html/ArtInt3e.Ch3.S6.html) [2](https://algs4.cs.princeton.edu/24pq/) |
| R232 | 一阶逻辑 · 提供更广逻辑语言的对照 · 前向推理 | card / 卡片 | 命题定子句前向推理是更受限语言，不是完整一阶推理实现。 教学对照缺乏默认导航收益。 | [1](https://artint.info/3e/html/ArtInt3e.Ch15.S3.html) [2](https://artint.info/3e/html/ArtInt3e.Ch5.S3.html) |
| R234 | Flat · 实现原向量穷举近邻搜索 · 向量近邻检索 | card / 卡片 | 给定度量与原向量比较，不泛指所有含Flat名称的压缩索引。 与默认归属重复。 | [1](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) |
| R235 | IVF · 实现分区候选近邻检索 · 向量近邻检索 | card / 卡片 | 探测部分分区可能漏掉全局近邻；IVFFlat分区内不压缩向量。 与默认归属重复。 | [1](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) |
| R239 | Sentence-BERT · 可为语义检索提供句向量 · 稠密检索 | link / 检索与存取 | 原方法的句向量检索应用，不等同DPR训练目标。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://arxiv.org/abs/1908.10084) |
| R240 | BERT 段落重排 · 实现候选段落再评分 · 排序与重排 | card / 卡片 | 2019方案，初检候选来源与模型配置另述。 由聚合表达。 | [1](https://arxiv.org/abs/1901.04085) |
| T135 | Transformer 原型 · 子层使用残差连接 · 残差连接 | link / 架构机制 | 原始 Transformer 在各子层周围设置残差连接。借用这一机制不意味着它属于卷积网络。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/pdf/1706.03762#page=3) |
| T136 | ResNeXt · 扩展残差块 · ResNet | link / 方案演进 | ResNeXt 聚合多个相同拓扑的变换，考察分支数量。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/1611.05431) |
| T137 | Inception-ResNet · 引入残差捷径 · 残差连接 | link / 架构机制 | 多分支变换投影到合适的通道数后与捷径相加。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/abs/1602.07261) |
| T138 | ViT · 沿用编码器设计 · Transformer 原型 | link / 方案演进 | ViT 将图像块投影成序列，使用原始架构的编码器设计，不要求解码器。 对照具体设计变化，不推导完全替代或逆向继承。 | [1](https://arxiv.org/abs/2010.11929) |
| T139 | Transformer 原型 · 用自注意力汇集上下文 · 自注意力 | link / 架构机制 | 原始架构的编码器使用自注意力，解码器使用带掩码的自注意力。 解释信息经过哪些局部机制，原型采用不推广为所有变体必需。 | [1](https://arxiv.org/pdf/1706.03762#page=5) |
| T140 | 缩放点积注意力 · 按内积计算匹配分数 · 内积 | link / 原理依据 | 缩放前的查询和键逐对做内积。 联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。 | [1](https://arxiv.org/pdf/1706.03762#page=4) |
| T141 | Qdrant · 支持 HNSW 向量索引 · HNSW | link / 检索与存取 | 这里只说明该数据库可用的索引，不推断所有库都用它，也不属于 2020 年 RAG 论文的配置。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://qdrant.tech/documentation/concepts/indexing/) |
| T142 | 检索增强生成 · 有些实现可用词法检索 · BM25 | topic / 主题条件 | BM25 是可选的词法召回方式，区别于 Lewis 等人论文的 DPR 式稠密检索器。 可选方案说明，不把主题设为星体端点。 | [1](https://arxiv.org/abs/2312.10997) |
| T143 | DenseNet · 跨层组合方式不同 · ResNet | card / 卡片 | 在块内，DenseNet 拼接来自多层的特征，典型残差块把变换输出与捷径相加。 比较须限定特征组合方式，箭头容易误示演化，保留卡片。 | [1](https://arxiv.org/abs/1608.06993) |
| T144 | 注意力机制 · 支撑原型的信息交互 · Transformer 原型 | card / 卡片 | 编码器内部、解码器内部与编码解码之间使用注意力，三者输入来源不同。 与具体注意力机制论述重叠，避免粗粒度反向重复。 | [1](https://arxiv.org/pdf/1706.03762#page=5) |
| X01 | MySQL · 默认表引擎为 · InnoDB | link / 检索与存取 | MySQL 8.4 未修改默认设置的建表场景。可选择其他引擎。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://dev.mysql.com/doc/refman/8.4/en/innodb-introduction.html) [2](https://dev.mysql.com/doc/dev/mysql-server/8.4.13/classhandler.html) |
| X02 | InnoDB · 普通索引采用 · B 树 | link / 检索与存取 | MySQL 8.4，按手册使用 B-tree 表述，空间索引使用 R-tree。 说明索引、数据组织或评分依据；保留替换实现的条件。 | [1](https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html) |
