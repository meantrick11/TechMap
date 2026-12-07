# Universe Concept MVP v0.3 · 工程走查证据

| 项目 | 内容 |
|---|---|
| 日期 | 2026-12-07 |
| 工作项 | INIT-003 Universe Concept MVP |
| 目录 | `prototypes/universe-02/` |
| 依据 | D019、`docs/product/vision.md`、`docs/domain/organization-system.md`、`docs/domain/observation-system.md` |
| 环境 | Windows；Python 3.13.5；Headless Edge 129 + SwiftShader；1440×900 |
| 状态 | 工程走查完成；候选内容、11 大域与 AI 内部树仍待用户评审；无真实用户测试 |

## 1. 数据与逻辑验证

```bash
node prototypes/universe-02/scripts/validate-data.mjs
node prototypes/universe-02/scripts/test-universe.mjs
node --check prototypes/universe-02/js/scene.js
```

结果：

- 数据校验 PASS：79 节点 / 56 实体 / 23 匿名聚合 / 5 可实体化聚合 / 35 关系 / 5 透镜。
- 局部聚焦测试 PASS：
  - 概览：11 个顶层大域 / 0 实体 / 8 聚合边；
  - 人工智能：17 / 0 / 12；
  - 机器学习：20 / 1 / 12，只有 Neural Network 直接可见；
  - 语言与生成：19 / 0 / 12；
  - 语言模型：17 / 3 / 13，BERT/GPT/LLM 出现；
  - Neural Network：18 / 4 / 14，CNN/RNN/Transformer 出现；
  - Transformer：16 / 4 / 14，作为架构叶子，不含 BERT/GPT 子节点；
  - BERT：16 / 3 / 13，同聚合 GPT/LLM 可见；
  - RAG 透镜：requiredDepth 3，5 条底层关系。

## 2. 浏览器实际走查

从 5181 本地服务打开页面，用 Headless Edge + CDP 调用与 UI 相同的选择入口（`window.__universeDemo.select` / `selectLens`），逐步截图并读取 `window.__universeState`。

| 步骤 | 实际结果 | 状态 |
|---|---|---|
| 初始概览 | 只显示 11 个顶层大域；0 实体；8 条聚合边；每个大域有淡薄光环，名称锚定光环顶部 | 宇宙 |
| 聚焦人工智能 | 展开机器学习、语言与生成、知识表示与推理、搜索与约束求解、规划与决策、机器感知；其他大域变暗 | 大域 |
| 聚焦机器学习 | 只展开神经网络架构、训练与适配、模型与表示；只有 Neural Network 实体直接可见 | 领域 |
| 聚焦 Neural Network | 出现 CNN、RNN、Transformer；BERT/GPT 不出现 | 技术 |
| 聚焦 Transformer | 作为架构叶子被点亮；`BERT → Transformer`、`GPT → Transformer` 以跨分支关系光流投影 | 细节 |
| 聚焦语言与生成 | 出现语言模型、生成模型两个子聚合 | 领域 |
| 聚焦语言模型 | 出现 BERT、GPT、LLM；Transformer 不在该分支 | 技术 |
| 聚焦 BERT | 同聚合 GPT/LLM 可见；高亮 `BERT → Transformer`、`PyTorch → BERT` | 细节 |
| RAG 透镜 | 点亮 Embedding、Vector Search、Reranking、Qdrant、LLM、GPT 及 5 条关系 | 透镜 |
| 控制台 | 无消息、无异常 | PASS |

关键行为：

- 局部聚焦：其他大域保持收起并变暗，不再随全局 depth 同时展开。
- 聚合光环：每个聚合体有一圈淡薄光环圈住成员，名称锚定在光环顶部；进入内部后父级光环保留，形成嵌套尺度。
- 聚合收束：收起聚合有核心亮点、柔光边界和成员尘埃；展开后出现子星群/实体。
- 关系光流：无箭头；低亮线 + 断续流动光脉冲；选中/透镜高亮，背景关系变暗。
- 分类与聚合分离：BERT/GPT/LLM 归入语言模型聚合；Transformer 是神经网络架构叶子，通过 Association 关系连接，不是它们的父节点。

## 3. 截图

- [宇宙概览：11 个顶层大域与聚合光环](mvp-v03-overview.png)
- [聚焦人工智能：问题域 + 语言与生成](mvp-v03-ai.png)
- [聚焦机器学习：只有 Neural Network 直接可见](mvp-v03-ml.png)
- [聚焦 Neural Network：CNN/RNN/Transformer](mvp-v03-neural-network.png)
- [聚焦 Transformer：架构叶子与跨分支关系](mvp-v03-transformer.png)
- [聚焦语言与生成：语言模型 / 生成模型](mvp-v03-language-generation.png)
- [聚焦语言模型：BERT/GPT/LLM](mvp-v03-language-models.png)
- [BERT 实体与关系光流](mvp-v03-bert.png)
- [RAG 透镜点亮既有实体与关系](mvp-v03-rag-lens.png)

## 4. 边界

- 这是工程走查，不等于真实用户验证；用户能否理解“星系=聚合、关系=光流骨架”尚未测试。
- 走查通过 Headless Edge 的 CDP 选择入口驱动，不是人工鼠标点击；交互手感与拖拽体验仍需真实浏览器人工确认。
- 视觉仍是机制验证版：深聚焦时父级光环叠加偏多，标签可读性已提升但仍需评审。
- 跨分支关系（如 BERT 聚焦时的 Transformer）只显示投影线与关系面板说明，目标节点不在当前可见集合中。
- 11 大域与 AI 内部树是暂定候选；AI 内部区域 provisional，不能当作正式知识基线。
- 未授权正式产品架构、发布、推送或合并。
