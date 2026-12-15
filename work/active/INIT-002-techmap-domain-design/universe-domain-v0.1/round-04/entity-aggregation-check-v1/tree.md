# 神经网络架构 · 实际试放树

缩进表示默认位置。括号标明成员角色与 ID。

~~~text
神经网络架构（架构体系 · nn）
├── MLP（前馈架构 · SU015）
│   └── MLP-Mixer（具体架构 · mlp-mixer）
├── CNN（架构家族 · SU016）
│   ├── AlexNet（具体架构 · alexnet）
│   ├── VGG（架构家族 · vgg）
│   ├── GoogLeNet（具体架构 · googlenet）
│   ├── ResNet（架构家族 · resnet）
│   ├── DenseNet（架构家族 · densenet）
│   ├── MobileNet V1（具体架构 · mobilenet-v1）
│   ├── U-Net（具体架构 · unet）
│   └── TCN（具体架构 · tcn-bai）
├── RNN（架构家族 · SU017）
│   ├── LSTM（循环单元 · SU018）
│   │   └── ConvLSTM（单元变体 · convlstm）
│   ├── GRU（循环单元 · gru）
│   └── 双向 RNN（方向组织 · bidirectional-rnn）
├── Transformer 架构族（架构家族 · transformer-family）
│   ├── 编码器–解码器型（架构构型 · encoder-decoder-transformer）
│   │   └── Transformer 原型（具体架构 · SU019）
│   ├── 仅编码器型（架构构型 · encoder-transformer）
│   │   └── ViT（具体架构 · vit）
│   └── 仅解码器型（架构构型 · decoder-transformer）
├── 图神经网络（架构家族 · gnn）
│   ├── GCN（图网络方案 · gcn）
│   ├── GAT（图网络方案 · gat）
│   ├── GraphSAGE（图学习框架 · graphsage）
│   └── GIN（图网络方案 · gin）
└── 状态空间序列网络（架构家族 · neural-ssm）
    ├── S4（序列模型 · s4）
    │   └── S4D（结构变体 · s4d）
    └── Mamba（具体架构 · mamba）
~~~

[逐项路径、依据与反例](identities.md)
