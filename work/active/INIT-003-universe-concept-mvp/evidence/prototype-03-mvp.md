# Universe Concept MVP v0.4 · 工程走查证据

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
node --check prototypes/universe-02/js/universe.js
node --check prototypes/universe-02/js/scene.js
node --check prototypes/universe-02/js/main.js
```

结果：

- 数据校验 PASS：79 节点 / 56 实体 / 23 匿名聚合 / 5 可实体化聚合 / 35 关系 / 5 透镜。
- 局部聚焦 / 缩放测试 PASS：
  - 概览：11 / 0 / 8；
  - 人工智能默认：7 / 0 / 3；
  - 机器学习默认：4 / 1 / 0，不包含 AI、同级兄弟或 Transformer；
  - 机器学习拉远一级：7 / 0 / 3，AI 重新出现，机器学习子节点收起；
  - 机器学习拉远到 0：11 / 0 / 8；
  - 机器学习拉近一级：11 / 8 / 4，CNN/RNN/Transformer/Embedding/Fine-tuning/LoRA/RLHF 出现；
  - 语言与生成：3 / 0 / 0；
  - 语言模型：4 / 3 / 1；
  - Neural Network：4 / 4 / 3；
  - Transformer：6 / 6 / 5，保留 `BERT/GPT → Transformer`；
  - BERT：5 / 4 / 3，Transformer 作为暗色上下文，AI/机器学习不在可见集合；
  - RAG 透镜：requiredDepth 3，5 条底层关系。

## 2. 浏览器实际走查

从 5181 本地服务打开页面，用 Headless Edge + CDP 调用与 UI 相同的选择入口（`window.__universeDemo.select` / `selectLens`）和相机缩放入口（`scene.zoom`），逐步截图并读取 `window.__universeState`。

| 步骤 | 实际结果 | 状态 |
|---|---|---|
| 初始概览 | 11 个顶层大域；0 实体；8 聚合边；每个大域有淡薄光环 | 宇宙 |
| 聚焦人工智能 | 只显示 AI 与 6 个子聚合；其他大域隐藏；AI 光环圈住子聚合 | 大域 |
| 聚焦机器学习 | 只显示机器学习、表示学习、训练与适配、Neural Network；AI 光环和同级兄弟都不显示 | 领域 |
| 机器学习拉远一级 | AI 光环重新出现；机器学习收起为 AI 的子聚合；机器学习子节点消失 | 大域 |
| 机器学习拉远到概览 | 11 个大域全部出现；检查器自动隐藏；相机回到全宇宙取景 | 宇宙 |
| 机器学习重新聚焦并拉近一级 | CNN、RNN、Transformer、Embedding、Fine-tuning、LoRA、RLHF 等细节出现 | 技术 |
| 聚焦语言模型 | 语言模型、BERT、GPT、LLM；无上层 AI/语言与生成光环 | 技术 |
| 聚焦 Neural Network | Neural Network、CNN、RNN、Transformer；无上层机器学习光环 | 技术 |
| 聚焦 Transformer | NN 光环内出现 CNN/RNN；BERT/GPT 作为暗色上下文星体，关系线保留 | 细节 |
| 聚焦 BERT | 语言模型光环内 BERT/GPT/LLM；Transformer 作为暗色上下文星体；无 AI/机器学习光环 | 细节 |
| RAG 透镜 | 点亮 Embedding、Vector Search、Reranking、Qdrant、LLM、GPT 及 5 条关系 | 透镜 |
| 控制台 | 无消息、无异常 | PASS |

关键行为：

- 局部窗口：进入分支后只保留当前尺度窗口；上层节点、上层光环和同级兄弟不再叠加。
- 缩放驱动：相机拉远逐级显示上层聚合并收起子节点，拉近逐级展开更深节点；聚焦分支在回到概览后仍保留，可再拉近恢复。
- 概览恢复：从分支拉远到 0 时相机回到全宇宙取景，检查器自动隐藏，避免遮挡顶层大域。
- 关系上下文：叶子实体聚焦时，同大域的直接关系目标作为暗色上下文星体保留，避免跨分支关系线完全丢失。
- 关系光流：无箭头；低亮线 + 断续流动光脉冲；选中/透镜高亮，背景关系变暗。

## 3. 截图

- [宇宙概览](mvp-v04-overview.png)
- [聚焦人工智能](mvp-v04-ai.png)
- [聚焦机器学习：AI 与上层光环隐藏](mvp-v04-ml.png)
- [机器学习拉远一级：AI 重新出现](mvp-v04-ml-zoomout-ai.png)
- [机器学习拉远到概览：检查器自动隐藏](mvp-v04-ml-zoomout-universe.png)
- [机器学习拉近一级：细节节点出现](mvp-v04-ml-zoomin-tech.png)
- [聚焦语言模型](mvp-v04-language-models.png)
- [聚焦 Neural Network](mvp-v04-neural-network.png)
- [聚焦 Transformer：BERT/GPT 为暗色上下文](mvp-v04-transformer.png)
- [聚焦 BERT：Transformer 为暗色上下文](mvp-v04-bert.png)
- [RAG 透镜](mvp-v04-rag-lens.png)

## 4. 边界

- 这是工程走查，不等于真实用户验证；用户能否理解“聚合窗口随缩放变化”尚未测试。
- 走查通过 Headless Edge 的 CDP 选择入口和相机缩放驱动，不是人工滚轮/鼠标点击；交互手感仍需真实浏览器人工确认。
- 概览时 AI 与网络域距离较近，标签避让会隐藏部分大域名；深度缩放时当前聚合光环可能超出视口，环顶标签可能贴到顶栏。
- 右侧检查器在小视口会遮住部分节点；目前只在回到概览时自动隐藏。
- 11 大域与 AI 内部树是暂定候选；AI 内部区域 provisional，不能当作正式知识基线。
- 未授权正式产品架构、发布、推送或合并。
