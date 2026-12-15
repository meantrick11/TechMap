# 神经网络架构 · 第二轮实际树

缩进为默认导航，括号为角色和 ID。

~~~text
神经网络架构（架构体系 · nn）
├── MLP（前馈架构 · SU015）
│   ├── MLP-Mixer（具体架构 · mlp-mixer）
│   └── gMLP（具体架构 · gmlp）
├── CNN（架构家族 · SU016）
│   ├── AlexNet（具体架构 · alexnet）
│   ├── VGG（架构家族 · vgg）
│   ├── Inception 家族（卷积家族 · inception-family）
│   │   ├── GoogLeNet（具体架构 · googlenet）
│   │   ├── Inception-v3（具体架构 · inception-v3）
│   │   └── Inception-ResNet（混合架构 · inception-resnet）
│   ├── ResNet（架构家族 · resnet）
│   │   └── ResNeXt（派生架构 · resnext）
│   ├── DenseNet（架构家族 · densenet）
│   ├── MobileNet 家族（卷积家族 · mobilenet-family）
│   │   ├── MobileNet V1（具体架构 · mobilenet-v1）
│   │   ├── MobileNet V2（具体架构 · mobilenet-v2）
│   │   └── MobileNet V3（架构设计 · mobilenet-v3）
│   ├── U-Net（具体架构 · unet）
│   └── TCN（具体架构 · tcn-bai）
├── RNN（架构家族 · SU017）
│   ├── LSTM（循环单元 · SU018）
│   │   ├── ConvLSTM（单元变体 · convlstm）
│   │   └── Tree-LSTM（单元变体 · tree-lstm）
│   ├── GRU（循环单元 · gru）
│   ├── 双向 RNN（方向组织 · bidirectional-rnn）
│   └── 神经储备池网络（循环架构家族 · neural-reservoir）
│       ├── 回声状态网络（储备池架构 · echo-state）
│       └── 液体状态机（储备池架构 · liquid-state）
├── Transformer 架构族（架构家族 · transformer-family）
│   ├── 编码器–解码器型（架构构型 · encoder-decoder-transformer）
│   │   ├── Transformer 原型（具体架构 · SU019）
│   │   └── Longformer 双栈版（具体架构 · longformer-encoder-decoder）
│   ├── 仅编码器型（架构构型 · encoder-transformer）
│   │   ├── ViT（具体架构 · vit）
│   │   ├── Swin Transformer（层次编码架构 · swin）
│   │   └── Longformer 编码器（编码架构 · longformer-encoder）
│   └── 仅解码器型（架构构型 · decoder-transformer）
│       ├── Transformer-XL（自回归架构 · transformer-xl）
│       └── Sparse Transformer（自回归架构 · sparse-transformer）
├── 图神经网络（架构家族 · gnn）
│   ├── GCN（图网络方案 · gcn）
│   ├── GAT（图网络方案 · gat）
│   ├── GraphSAGE（图学习框架 · graphsage）
│   ├── GIN（图网络方案 · gin）
│   ├── GGNN（图传播架构 · ggnn）
│   └── STGCN（Yu 等）（时空图架构 · stgcn-yu）
├── 状态空间序列网络（架构家族 · neural-ssm）
│   ├── S4（序列模型 · s4）
│   │   └── S4D（结构变体 · s4d）
│   └── Mamba 架构族（选择性状态空间家族 · mamba-family）
│       ├── Mamba（具体架构 · mamba）
│       └── Mamba-2（具体架构 · mamba-2）
├── 径向基函数网络（前馈架构 · rbf-network）
├── Hopfield 网络（联想记忆家族 · hopfield-family）
│   ├── 经典 Hopfield 网络（离散联想记忆 · hopfield-classic）
│   └── 现代 Hopfield 网络（连续联想记忆 · hopfield-modern）
├── 玻尔兹曼机（随机网络家族 · boltzmann-machine）
│   ├── 受限玻尔兹曼机（随机网络架构 · rbm）
│   └── 深度玻尔兹曼机（随机网络架构 · dbm）
├── 脉冲神经网络（事件计算家族 · spiking-nets）
│   ├── SEW-ResNet（脉冲残差架构 · sew-resnet）
│   └── Spikformer（脉冲注意力架构 · spikformer）
└── 神经常微分方程（连续深度架构 · neural-ode）
~~~

[逐项变化](identities.md)
