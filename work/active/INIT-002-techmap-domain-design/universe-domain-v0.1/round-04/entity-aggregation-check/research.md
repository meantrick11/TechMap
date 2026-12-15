# 研究覆盖与技术依据

2026-12-12。先读 ego-browser 的 SKILL.md，按要求执行 ego-browser skill（2.2.1）。Ego Lite 0.6.4.33 可用，访问 [Dive into Deep Learning](https://d2l.ai/) 核对课程广度，并用同一任务空间验证离线 Demo。CLI 提示有更新，未升级。另用网页检索核对教材、综述、论文摘要及关键正文。下表记录技术事实与取样盲区。逐项来源见[身份表](identities.md)，默认归属见[实树](tree.md)，不把论文作者的目录视为项目决策。

## 从问题看覆盖

|研究问题|可核查事实与定位|本轮处置|
|---|---|---|
|位置之间怎样交换信息？|《Deep Learning》[第 6 章](https://www.deeplearningbook.org/contents/mlp.html)、[第 9 章](https://www.deeplearningbook.org/contents/convnets.html) 区分前馈计算与卷积共享。[Mixer 摘要](https://arxiv.org/abs/2105.01601)说明分别跨图块与通道使用 MLP。|保留 MLP 及 Mixer，卷积族另建。前馈性横跨多支。|
|如何改变信息路径？|[ResNet §3](https://arxiv.org/abs/1512.03385) 的加法与 [DenseNet §3](https://arxiv.org/abs/1608.06993) 的拼接不同。[U-Net 图 1](https://arxiv.org/abs/1505.04597)连接收缩与扩张路径，[MobileNet §3](https://arxiv.org/abs/1704.04861)分离空间与通道计算。|与 AlexNet、VGG、GoogLeNet 并看。分辨率、步幅和模型规格留在内部。|
|顺序是否必然要求循环？|[第 10 章](https://www.deeplearningbook.org/contents/rnn.html)覆盖状态、双向组织和门控。[GRU §2.3](https://arxiv.org/abs/1406.1078) 和 [ConvLSTM 摘要](https://arxiv.org/abs/1506.04214)区分更新规则与卷积状态转移。[TCN 图 1](https://arxiv.org/pdf/1803.01271#page=4)展示空洞因果卷积和残差块。|循环单元、方向、序列卷积分开。TCN 限定 Bai 等方案，避免名称泛化。|
|构型与模型怎样拆开？|[原论文 §3](https://arxiv.org/html/1706.03762v7)描述双栈，[T5 §3.2](https://arxiv.org/pdf/1910.10683)比较结构与目标。[BERT §3](https://arxiv.org/abs/1810.04805)限定预训练表示，[ViT §3.1](https://arxiv.org/pdf/2010.11929)描述图块序列编码。|对比双栈、仅编码器、仅解码器。模型名、训练目标、架构名分开处理。|
|图结构怎样参与计算？|[综述](https://arxiv.org/abs/1901.00596)还涵盖循环、图自编码和时空设计。[GCN](https://arxiv.org/abs/1609.02907)、[GAT](https://arxiv.org/abs/1710.10903)、[GraphSAGE](https://arxiv.org/abs/1706.02216)、[GIN §4–5](https://arxiv.org/pdf/1810.00826)分别提供归一化传播、学习邻域权重、采样聚合与多重集区分依据。|本轮只深看邻域聚合。V2 的图和邻接表示留在原处。|
|同样可递推的系统有何区别？|[S4](https://arxiv.org/abs/2111.00396)的结构化参数化、[S4D](https://arxiv.org/abs/2206.11893)的对角限制与初始化、[Mamba](https://arxiv.org/abs/2312.00752)的输入选择性分别见摘要。|限定神经序列层及骨干，保留谱系。不能把数学等价计算直接当成分类。|
|重构目标是否定义网络连接？|[第 14 章](https://www.deeplearningbook.org/contents/autoencoders.html)讨论编码、解码与重构约束。不同结构可服务同一目标。|自编码器 SU028 沿用 A3 表示学习候选位置，架构视角未消失。|

## 覆盖核算

- 本地实体逐行见实树。选样以能否比较连接、状态、共享与交互为准，允许层深不同。将同一任务下的 ViT、U-Net、Mixer 放在不同家族，反过来让 TCN 和视觉 CNN 共存。
- 外部身份核对 [A2](../r4-a2/structure.json) 和 [A3](../r4-a3/navigation.json)。图 graph、绳索字符串 text-rope 直接沿用 V2，邻接表 adjacency-list 仍指向 graph 卡片。旋转位置编码 rope 留在外部。注意力 SU054、自注意力 SU021、多头注意力 SU022、位置编码 SU023、层归一化 SU053、残差连接 residual、编码与解码角色 SU055/SU056 不在新分支复制。也不把 bert、t5、seq2seq、SU013、pytorch 迁入。外部只核对身份和解释去向，Demo 中没有额外可点击实体或关系。
- 内部解释直接存于 card。门值、图块尺寸、步幅等可由宿主说明。若出现独立更新方案或变体，再比较其结构收益，例如 ConvLSTM。共享机制虽可在卡片中提及，原引用仍指向自身。
- 暂缓图自编码、时空图网络及混合注意力与状态空间骨干。前两者涉及目标、拓扑与时间交叉，后者可能同时拥有两条强谱系。需要逐例核实主干、替代结构和已有身份，不能设一个“混合类”收纳。
- 实际缺口是经典联想记忆网络与脉冲神经网络尚未得到同等研究，未形成可审核的成员选择。当前六条路径不能代表全部网络架构。仅解码器构型也缺少能与 ViT 同等深度比较的具体结构样本。保留缺口，不按模型知名度填充。
