# Universe Concept MVP v0.2（universe-02）

> 用于验证“实体构成星群、星群构成区域、关系构成结构”的实体优先原型。
> 当前样本全部为 `candidate`；AI 内部区域为 provisional。视觉本体见 D019。

## 运行

在仓库根目录执行：

```bash
python -m http.server 5181 --bind 127.0.0.1 --directory prototypes/universe-02
```

打开 `http://127.0.0.1:5181/`。无构建步骤；Three.js 已本地内置。

## 当前机制

- **实体优先**：实体坐标是主布局；匿名聚合的质心、半径和柔光边界由成员实体派生。
- **局部聚焦**：默认只显示 11 个顶层大域；点击某个大域/星系后，**只展开当前分支**，其他大域保持收起并变暗。
- **递归塌缩**：聚合体展开时是星群，收起时是实体点；例如 `Transformer` 收起时是一个点，展开后才出现 BERT/GPT。
- **远景收束**：匿名聚合在收起尺度有一个核心亮点 + 柔光边界 + 成员尘埃；不是硬框或大节点。
- **关系光流**：去掉箭头；关系线低亮，线上有断续流动光脉冲，方向由流动表达。远景不铺关系线；聚焦后出现低亮骨架，选中实体/透镜时高亮相关路径。
- **稳定布局**：点击、搜索、筛选只改变聚焦/折叠/可见性，不重排实体坐标。

## 样本

75 个节点：56 个实体、19 个匿名聚合、6 个可实体化聚合；35 条语义关系、5 个透镜。

### 上层 11 大域

| 大域 | 薄覆盖示例 |
|---|---|
| 计算理论与算法 | Algorithms、Complexity；数学锚点 Linear Algebra、Probability |
| 硬件与体系结构 | CPU、GPU |
| 程序语言与程序执行 | Python、C++、Compiler |
| 操作系统与计算平台 | Linux、Process |
| 网络与分布式计算 | TCP/IP、HTTP、Consensus |
| 数据管理与检索 | SQL、PostgreSQL、Information Retrieval、Vector Search、Reranking、Elasticsearch、Vector Database、Qdrant |
| 软件工程与应用构建 | Git、Testing；AI 工程子聚合：PyTorch、TensorFlow、Hugging Face |
| 人工智能 | 见下面的候选树 |
| 人机交互 | Human-Computer Interaction、Accessibility |
| 图形与可视化 | Computer Graphics、Rendering |
| 安全与隐私 | Cryptography、Authentication |

### AI 内部暂定树

```text
人工智能
├─ 机器学习
│  ├─ 神经网络架构
│  │  ├─ CNN / RNN
│  │  └─ Transformer → BERT / GPT
│  ├─ 训练与适配 → Fine-tuning / LoRA / RLHF
│  ├─ LLM
│  ├─ Embedding
│  └─ Diffusion Model
├─ 知识表示与推理 → Knowledge Graph / Ontology
├─ 搜索与约束求解 → A* / CSP
├─ 规划与决策 → MDP / POMDP
└─ 机器感知
   └─ 计算机视觉（聚合视图）→ 目标检测 → YOLO；图像分割 → SAM
```

`NLP`、`RAG`、`Agent`、`Multimodal`、`Generative AI` 是透镜，不拥有永久星体/星系。

## 聚焦尺度

| 当前聚焦 | 可见节点 / 实体 | 关键结果 |
|---|---|---|
| 宇宙概览 | 11 / 0 | 11 个顶层大域核心，只有 8 条聚合边 |
| 人工智能 | 16 / 0 | 机器学习、知识表示与推理、搜索与约束求解、规划与决策、机器感知 |
| 机器学习 | 21 / 4 | Neural Network、LLM、Embedding、Diffusion Model；Transformer 仍隐藏 |
| Neural Network | 20 / 7 | CNN、RNN、Transformer 出现；BERT/GPT 仍隐藏 |
| Transformer | 18 / 6 | BERT/GPT 出现，关系光流点亮 |
| Information Retrieval | 19 / 8 | 检索产品/方法展开 |

## 操作

- 左键拖动平移、滚轮缩放、右键旋转。
- 点击大域/星系：只展开当前分支；其他大域变暗。
- 搜索 `BERT`、`RAG`、`YOLO`、`机器学习`。
- 底部可显示全部关系、按关系家族筛选、返回/回到宇宙。
- 搜索 RAG：打开关系透镜并点亮 Embedding → Vector Search → Reranking → Qdrant → LLM/GPT。
- 搜索 BERT：展开 BERT 所在局部路径并点亮 `BERT → Transformer`、`PyTorch → BERT`。

## 验证

```bash
node prototypes/universe-02/scripts/validate-data.mjs
node prototypes/universe-02/scripts/test-universe.mjs
```

数据校验检查聚合树、实体/聚合规则、关系端点、透镜引用和坐标派生。局部聚焦测试检查：概览只有 11 大域；机器学习聚焦不出现 Transformer；Neural Network 聚焦不出现 BERT/GPT；Transformer 聚焦才出现 BERT/GPT；透镜可解析；投影线保留来源。

浏览器走查见 [MVP 证据](../../work/active/INIT-003-universe-concept-mvp/evidence/prototype-03-mvp.md)。

## 已知限制

- 这是机制验证版，不是最终视觉：星系密度、标签可读性、光流速度和取景仍需继续调。
- 布局是手工种子 + 派生质心；不是经过优化的力导向或美学布局。
- 11 大域与 AI 内部树均为候选；AI 内部区域 provisional，不能当作正式分类基线。
- 只完成工程走查；没有真实初访用户测试、移动端验证或 2D/3D 对照。
