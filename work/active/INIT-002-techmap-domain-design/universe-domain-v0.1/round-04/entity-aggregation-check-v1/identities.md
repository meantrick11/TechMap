# 身份与路径核对

A3 与 A8 各自保留原路径。— 表示该快照未定位。本次根以上不作裁决。所有行待审。来源链接支持定义和机制，末列为本轮判断。

|身份|A3 提案|A8 展示|当前路径|技术依据|单独定位收益与边界|
|---|---|---|---|---|---|
|nn · A2|macro-ai → ml → dl → nn|ml → nn|nn|[MLP](https://www.deeplearningbook.org/contents/mlp.html) [CNN](https://www.deeplearningbook.org/contents/convnets.html) [RNN](https://www.deeplearningbook.org/contents/rnn.html) [TR](https://arxiv.org/html/1706.03762v7) [SURVEY](https://arxiv.org/abs/1901.00596) [S4](https://arxiv.org/abs/2111.00396)|比较网络结构，排除训练算法和框架。|
|SU015 · A2|macro-ai → ml → dl → nn → SU015|—|nn → SU015|[MLP](https://www.deeplearningbook.org/contents/mlp.html)|辨认全连接基型，CNN 也可前馈计算，不能由此归入 MLP。|
|mlp-mixer · 独立建设候选|—|—|nn → SU015 → mlp-mixer|[MIXER](https://arxiv.org/abs/2105.01601)|保留双轴混合方案，ViT 也切块但以注意力混合。|
|SU016 · A2|macro-ai → ml → dl → nn → SU016|ml → nn → SU016|nn → SU016|[CNN](https://www.deeplearningbook.org/contents/convnets.html) [TCN](https://arxiv.org/abs/1803.01271)|寻找卷积主干，排除仅用卷积做输入投影的网络。|
|alexnet · A2|macro-ai → ml → dl → nn → SU016 → alexnet|ml → nn → SU016 → alexnet|nn → SU016 → alexnet|[ALEXNET](https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks)|定位特定深层卷积方案，不能把 ReLU 当作 AlexNet 专有构件。|
|vgg · A2|macro-ai → ml → dl → nn → SU016 → vgg|ml → nn → SU016 → vgg|nn → SU016 → vgg|[VGG](https://arxiv.org/abs/1409.1556)|比较小核串行堆叠，排除 Inception 的并行分支。|
|googlenet · A2|macro-ai → ml → dl → nn → SU016 → googlenet|ml → nn → SU016 → googlenet|nn → SU016 → googlenet|[INCEPTION](https://arxiv.org/abs/1409.4842)|保留同层多尺度设计，区别于 DenseNet 跨层拼接。|
|resnet · A2|macro-ai → ml → dl → nn → SU016 → resnet|ml → nn → SU016 → resnet|nn → SU016 → resnet|[RESNET](https://arxiv.org/abs/1512.03385)|定位视觉残差骨干，普通残差连接不等同于整个家族。|
|densenet · A2|macro-ai → ml → dl → nn → SU016 → densenet|ml → nn → SU016 → densenet|nn → SU016 → densenet|[DENSENET](https://arxiv.org/abs/1608.06993)|比较跨层特征复用，区别于 ResNet 相加。|
|mobilenet-v1 · A2|macro-ai → ml → dl → nn → SU016 → mobilenet-v1|—|nn → SU016 → mobilenet-v1|[MOBILENET](https://arxiv.org/abs/1704.04861)|辨认卷积分解方案，设备用途不能界定网络。|
|unet · A2|macro-ai → ml → dl → nn → SU016 → unet|—|nn → SU016 → unet|[UNET](https://arxiv.org/abs/1505.04597)|比较跨尺度跳接，分割任务本身不限定为卷积架构。|
|tcn-bai · 独立建设候选|—|—|nn → SU016 → tcn-bai|[TCN](https://arxiv.org/abs/1803.01271)|比较序列的非循环路径，普通一维卷积未必因果。|
|SU017 · A2|macro-ai → ml → dl → nn → SU017|ml → nn → SU017|nn → SU017|[RNN](https://www.deeplearningbook.org/contents/rnn.html) [GRU](https://arxiv.org/abs/1406.1078)|比较显式循环状态，排除仅因输入有顺序的 TCN。|
|SU018 · A2|macro-ai → ml → dl → nn → SU017 → SU018|ml → nn → SU017 → SU018|nn → SU017 → SU018|[RNN](https://www.deeplearningbook.org/contents/rnn.html)|比较双状态与 GRU，不能将整套网络等同于一个单元。|
|convlstm · 独立建设候选|—|—|nn → SU017 → SU018 → convlstm|[CONVLSTM](https://arxiv.org/abs/1506.04214)|保留空间状态转移这一变体，排除串联流水线。|
|gru · A2|macro-ai → ml → dl → nn → SU017 → gru|ml → nn → SU017 → gru|nn → SU017 → gru|[RNN](https://www.deeplearningbook.org/contents/rnn.html) [GRU](https://arxiv.org/abs/1406.1078)|可与 LSTM 比较状态设计，不能按门的数量认作其子型。|
|bidirectional-rnn · A2|macro-ai → ml → dl → nn → SU017 → bidirectional-rnn|ml → nn → SU017 → bidirectional-rnn|nn → SU017 → bidirectional-rnn|[RNN](https://www.deeplearningbook.org/contents/rnn.html)|独立解释上下文可见性，双向自注意力并无此循环要求。|
|transformer-family · A2|macro-ai → ml → dl → nn → transformer-family|ml → nn → transformer-family|nn → transformer-family|[TR](https://arxiv.org/html/1706.03762v7) [T5](https://arxiv.org/abs/1910.10683)|保留共同块结构，排除仅使用注意力的 GAT。|
|encoder-decoder-transformer · 独立建设候选|—|—|nn → transformer-family → encoder-decoder-transformer|[TR](https://arxiv.org/html/1706.03762v7) [T5](https://arxiv.org/abs/1910.10683)|提取可复用构型，排除也有编码与解码角色的循环网络。|
|SU019 · A2|macro-ai → ml → dl → nn → transformer-family → SU019|ml → nn → transformer-family → SU019|nn → transformer-family → encoder-decoder-transformer → SU019|[TR](https://arxiv.org/html/1706.03762v7)|锚定原论文配置，后续双栈方案不自动继承全部细节。|
|encoder-transformer · A2|macro-ai → ml → dl → nn → transformer-family → encoder-transformer|ml → nn → transformer-family → encoder-transformer|nn → transformer-family → encoder-transformer|[BERT](https://arxiv.org/abs/1810.04805) [VIT](https://arxiv.org/abs/2010.11929)|保留跨模态编码骨架，排除任意名为编码器的组件。|
|vit · A2|macro-ai → ml → dl → nn → transformer-family → vit|—|nn → transformer-family → encoder-transformer → vit|[VIT](https://arxiv.org/abs/2010.11929)|定位图块到编码器的结构设计，排除同样切块的 Mixer。|
|decoder-transformer · A2|macro-ai → ml → dl → nn → transformer-family → decoder-transformer|ml → nn → transformer-family → decoder-transformer|nn → transformer-family → decoder-transformer|[T5](https://arxiv.org/abs/1910.10683) [GPT3](https://arxiv.org/abs/2005.14165)|区分单栈与双栈生成，排除仅因执行自回归的 RNN。|
|gnn · A2|macro-ai → ml → dl → nn → gnn|ml → nn → gnn|nn → gnn|[SURVEY](https://arxiv.org/abs/1901.00596) [GCN](https://arxiv.org/abs/1609.02907) [GAT](https://arxiv.org/abs/1710.10903)|区分图上的学习规则与图容器，排除图遍历。|
|gcn · A2|macro-ai → ml → dl → nn → gnn → gcn|ml → nn → gnn → gcn|nn → gnn → gcn|[GCN](https://arxiv.org/abs/1609.02907)|定位结构决定权重的方案，排除泛称的所有图卷积。|
|gat · A2|macro-ai → ml → dl → nn → gnn → gat|ml → nn → gnn → gat|nn → gnn → gat|[GAT](https://arxiv.org/abs/1710.10903)|比较内容相关权重与 GCN 归一化，注意力不推出 Transformer 身份。|
|graphsage · 独立建设候选|—|—|nn → gnn → graphsage|[SAGE](https://arxiv.org/abs/1706.02216)|比较归纳生成与逐节点记忆，普通图采样没有表示更新职责。|
|gin · 独立建设候选|—|—|nn → gnn → gin|[GIN](https://arxiv.org/abs/1810.00826)|定位多重集区分能力，使用 MLP 不决定家族。|
|neural-ssm · 独立建设候选|—|—|nn → neural-ssm|[S4](https://arxiv.org/abs/2111.00396) [S4D](https://arxiv.org/abs/2206.11893) [MAMBA](https://arxiv.org/abs/2312.00752)|比较动力学参数化，排除一般控制系统模型及泛称有状态的网络。|
|s4 · 独立建设候选|—|—|nn → neural-ssm → s4|[S4](https://arxiv.org/abs/2111.00396)|比较结构化核与输入选择性，固定卷积核不等同于普通 CNN 设计。|
|s4d · 独立建设候选|—|—|nn → neural-ssm → s4 → s4d|[S4D](https://arxiv.org/abs/2206.11893)|区分直接对角参数化与原方案低秩修正，排除仅变更状态维度。|
|mamba · 独立建设候选|—|—|nn → neural-ssm → mamba|[MAMBA](https://arxiv.org/abs/2312.00752)|比较选择性与固定动力学，排除把任意带门网络视为 Mamba。|
