# Universe Concept MVP（universe-02）

> 用于验证“实体构成星群、星群构成区域、关系构成结构”的实体优先原型。
> 当前样本全部为 `candidate`，不是正式知识基线，也不是产品版本。视觉本体见 D019。

## 运行

在仓库根目录执行：

```bash
python -m http.server 5181 --bind 127.0.0.1 --directory prototypes/universe-02
```

打开 `http://127.0.0.1:5181/`。无构建步骤；Three.js 已本地内置。

## 当前机制

- **实体优先**：实体坐标是主布局；匿名聚合（AI、机器学习、训练与适配、数据与信息检索、AI 工程）的位置和边界由成员实体派生。
- **递归聚合**：Neural Network、Transformer、计算机视觉、目标检测、图像分割、信息检索是“实体 + 聚合体”；展开时是星群，收起时是实体点。
- **粒度展开**：默认只显示顶层星系；滚轮/点击逐级展开；`Transformer` 收起时是一个点，展开后才出现 BERT/GPT。
- **软边界**：星系用柔光、尘埃点和密度表达，不画硬框或永久大节点。
- **关系投影**：内部关系在聚合收起时隐藏；跨层关系投影到可见聚合体，并保留底层关系、谓词和条数。
- **关系点亮**：默认不铺满关系线；点击实体/聚合或搜索透镜后，只点亮相关子图。
- **透镜**：RAG、Agent、Multimodal、NLP 不是永久星体/星系；它们点亮既有实体和关系。
- **稳定布局**：缩放、搜索、筛选只改变折叠/可见性，不重排实体坐标。

## 样本

31 个节点：26 个实体、5 个匿名聚合、6 个可实体化聚合；23 条语义关系、4 个透镜。

顶层星系：

- **AI**：机器学习（Neural Network / Transformer / CNN / RNN / BERT / GPT / LLM / Embedding / Diffusion Model、训练与适配）与计算机视觉（目标检测 / YOLO、图像分割 / SAM）。
- **数据与信息检索**：Information Retrieval、Vector Search、Reranking、Elasticsearch、Vector Database、Qdrant。
- **AI 工程**：PyTorch、TensorFlow、Hugging Face Transformers。

透镜：RAG、Agent、Multimodal、NLP。

## 尺度

| 深度 | 标签 | 可见节点 / 实体 | 说明 |
|---|---|---|---|
| 0 | 宇宙 | 3 / 0 | 只有 AI、数据与信息检索、AI 工程三个顶层星系 |
| 1 | 领域 | 9 / 5 | 出现机器学习、计算机视觉、信息检索与工程框架 |
| 2 | 子领域 | 21 / 16 | 出现 Neural Network、LLM、Embedding、Vector Search 等 |
| 3 | 技术 | 29 / 24 | 出现 CNN、RNN、Transformer、YOLO、SAM、训练方法；BERT/GPT 仍隐藏 |
| 4 | 细节 | 31 / 26 | 展开 Transformer，出现 BERT/GPT |

## 操作

- 左键拖动平移、滚轮缩放、右键旋转。
- 点击星系/实体：展开或点亮关系。
- 搜索 `BERT`、`RAG`、`YOLO`、`机器学习`。
- 底部可显示全部关系、按关系家族筛选、返回/回到宇宙。
- 搜索 RAG：打开关系透镜并点亮 Embedding → Vector Search → Reranking → Qdrant → LLM/GPT。
- 搜索 BERT：展开到 Transformer 星群并点亮 BERT → Transformer、PyTorch → BERT。

## 验证

```bash
node prototypes/universe-02/scripts/validate-data.mjs
node prototypes/universe-02/scripts/test-universe.mjs
```

数据校验检查聚合树、实体/聚合规则、关系端点、透镜引用和坐标派生。LOD 测试检查：depth 0 只有顶层星系；depth 3 无 BERT/GPT；depth 4 才出现；跨层投影保留来源；RAG 透镜可解析。

浏览器走查见 [MVP 证据](../../work/active/INIT-003-universe-concept-mvp/evidence/prototype-03-mvp.md)。

## 已知限制

- 这是第一版视觉，实体和小星系仍偏稀疏；尘埃密度、标签可读性和相机取景需继续调。
- 布局是手工种子 + 派生质心；不是经过优化的力导向或美学布局。
- 聚合体实体化、单成员聚合（如 Object Detection）的视觉表现仍待评审。
- 只完成工程走查；没有真实初访用户测试、移动端验证或 2D/3D 对照。
- 正式产品架构、技术选型、账户与发布均未开始。
