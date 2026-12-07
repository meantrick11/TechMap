# Universe Concept MVP v0.4（universe-02）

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
- **局部聚焦**：进入某个分支后只显示当前尺度窗口；上层节点和上层光圈隐藏，不在内部视图里叠加 AI 等大域光环。
- **缩放尺度**：相机缩放决定可见深度。拉远时逐级显示上层聚合、收起当前子节点；拉近时逐级展开更深节点。聚焦分支仍保留，回到概览后可再拉近恢复。
- **递归塌缩**：聚合体展开时是星群，收起时是实体点；例如 `语言模型` 收起时是一个点，展开后才出现 BERT/GPT/LLM，Transformer 通过语义关系连接而不是成为父节点。
- **聚合光环**：每个可见聚合体有一圈淡薄光环圈住成员，名称锚定在光环顶部；上层聚合收起或移出窗口后，其光环同时隐藏。
- **远景收束**：匿名聚合在收起尺度有一个核心亮点 + 柔光边界 + 成员尘埃；不是硬框或大节点。
- **关系光流**：去掉箭头；关系线低亮，线上有断续流动光脉冲，方向由流动表达。远景不铺关系线；聚焦后出现低亮骨架，选中实体/透镜时高亮相关路径。叶子实体聚焦时，同大域的直接关系目标作为暗色上下文星体保留。
- **稳定布局**：点击、搜索、筛选只改变聚焦/折叠/可见性，不重排实体坐标。

## 样本

79 个节点：56 个实体（其中 5 个可实体化聚合：Information Retrieval、Neural Network、计算机视觉、Object Detection、Segmentation）、23 个匿名聚合；35 条语义关系、5 个透镜。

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
│  ├─ 神经网络架构（聚合）→ CNN / RNN / Transformer
│  ├─ 训练与适配 → Fine-tuning / LoRA / RLHF
│  └─ 模型与表示 → Embedding
├─ 语言与生成
│  ├─ 语言模型 → BERT / GPT / LLM
│  └─ 生成模型 → Diffusion Model
├─ 知识表示与推理 → Knowledge Graph / Ontology
├─ 搜索与约束求解 → A* / CSP
├─ 规划与决策 → MDP / POMDP
└─ 机器感知
   └─ 计算机视觉（聚合视图）→ 目标检测 → YOLO；图像分割 → SAM
```

`Transformer` 是神经网络架构叶子，不是 BERT/GPT 的父节点；`BERT → Transformer`、`GPT → Transformer` 是语义关系。`NLP`、`RAG`、`Agent`、`Multimodal`、`Generative AI` 是透镜，不拥有永久星体/星系。

## 聚焦尺度

缩放不只改变相机距离，也改变可见窗口。以下数字来自 `test-universe.mjs`。

| 当前视图 | 可见节点 / 实体 / 聚合边 | 关键结果 |
|---|---|---|
| 宇宙概览 | 11 / 0 / 8 | 11 个顶层大域；每个大域有淡薄光环 |
| 人工智能（默认） | 7 / 0 / 3 | 只显示 AI 与其 6 个子聚合；其他大域隐藏 |
| 机器学习（默认） | 4 / 1 / 0 | 只显示机器学习与 3 个子聚合；AI 及其光圈不显示，同级兄弟也不显示 |
| 机器学习 → 拉远一级 | 7 / 0 / 3 | AI 重新出现并将其子聚合收起；机器学习子节点消失 |
| 机器学习 → 拉远到概览 | 11 / 0 / 8 | 回到宇宙概览，相机自动回到全宇宙取景 |
| 机器学习 → 拉近一级 | 11 / 8 / 4 | CNN、RNN、Transformer、Embedding、Fine-tuning、LoRA、RLHF 等细节出现 |
| 语言与生成 | 3 / 0 / 0 | 只显示语言与生成、语言模型、生成模型 |
| 语言模型 | 4 / 3 / 1 | BERT、GPT、LLM；Transformer 不在该分支 |
| Neural Network | 4 / 4 / 3 | CNN、RNN、Transformer；不显示上层机器学习 |
| Transformer | 6 / 6 / 5 | NN、CNN、RNN、Transformer + 暗色上下文 BERT/GPT；`BERT/GPT → Transformer` 关系保留 |
| BERT | 5 / 4 / 3 | 语言模型、BERT/GPT/LLM + 暗色上下文 Transformer；不显示 AI/机器学习光圈 |
| RAG 透镜 | 22 / 7 / 5 | Embedding → Vector Search → Reranking → Qdrant/LLM/GPT，5 条底层关系 |

## 操作

- 左键拖动平移、滚轮缩放、右键旋转。
- 点击大域/星系：只保留当前分支窗口；上层节点与光环隐藏。
- 在分支内继续缩放：拉远逐级显示上层聚合、收起子节点；拉近逐级展开更深节点。
- 拉远到宇宙概览时，检查器自动隐藏，相机回到全宇宙取景；重新拉近会恢复面板。
- 搜索 `BERT`、`RAG`、`YOLO`、`机器学习`。
- 底部可显示全部关系、按关系家族筛选、返回/回到宇宙。
- 搜索 RAG：打开关系透镜并点亮 Embedding → Vector Search → Reranking → Qdrant → LLM/GPT。
- 搜索 BERT：展开语言模型局部路径并点亮 `BERT → Transformer`、`PyTorch → BERT`；Transformer 作为暗色上下文星体显示。

## 验证

```bash
node prototypes/universe-02/scripts/validate-data.mjs
node prototypes/universe-02/scripts/test-universe.mjs
```

数据校验检查聚合树、实体/聚合规则、关系端点、透镜引用和坐标派生。局部聚焦 / 缩放测试检查：概览只有 11 大域；机器学习默认不显示 AI、同级兄弟或不相关实体；拉远一级重新出现 AI 并收起机器学习子节点；拉远到 0 回到概览；拉近一级出现 CNN/RNN/Transformer 等细节；BERT 聚焦不显示 AI/机器学习，只保留语言模型上下文和暗色 Transformer；透镜可解析；投影线保留来源。

浏览器走查见 [MVP 证据](../../work/active/INIT-003-universe-concept-mvp/evidence/prototype-03-mvp.md)。

## 已知限制

- 这是机制验证版，不是最终视觉：星系密度、标签可读性、光流速度和取景仍需继续调。
- 布局是手工种子 + 派生质心；不是经过优化的力导向或美学布局。概览时 AI 与网络域距离较近，标签避让会隐藏部分大域名。
- 深度缩放时当前聚合自身的光环可能超出视口，环顶标签可能贴到顶栏；右侧检查器在小视口会遮住部分节点。
- 11 大域与 AI 内部树均为候选；AI 内部区域 provisional，不能当作正式分类基线。
- 只完成工程走查；没有真实初访用户测试、移动端验证或 2D/3D 对照；滚轮交互通过 CDP 相机缩放验证，尚未人工手感确认。
