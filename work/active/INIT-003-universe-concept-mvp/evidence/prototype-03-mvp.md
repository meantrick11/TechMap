# Universe Concept MVP v0.2 · 工程走查证据

| 项目 | 内容 |
|---|---|
| 日期 | 2026-12-07 |
| 工作项 | INIT-003 Universe Concept MVP |
| 目录 | `prototypes/universe-02/` |
| 依据 | D019、`docs/product/vision.md`、`docs/domain/organization-system.md`、`docs/domain/observation-system.md` |
| 环境 | Windows；Python 3.13.5；Headless Edge + SwiftShader；1440×900 |
| 状态 | 工程走查完成；候选内容、11 大域与 AI 内部树仍待用户评审；无真实用户测试 |

## 1. 数据与逻辑验证

```bash
node prototypes/universe-02/scripts/validate-data.mjs
node prototypes/universe-02/scripts/test-universe.mjs
```

结果：

- 数据校验 PASS：75 节点 / 56 实体 / 19 匿名聚合 / 6 可实体化聚合 / 35 关系 / 5 透镜。
- 局部聚焦测试 PASS：
  - 概览：11 个顶层大域 / 0 实体 / 8 聚合边；
  - 人工智能：16 / 0 / 9；
  - 机器学习：21 / 4 / 11，Transformer 仍隐藏；
  - Neural Network：20 / 7 / 14，BERT/GPT 仍隐藏；
  - Transformer：18 / 6 / 16，BERT/GPT 出现；
  - RAG 透镜：5 条底层关系。

## 2. 浏览器实际走查

从 5181 本地服务打开页面，按实际鼠标点击走查：

| 步骤 | 实际结果 | 状态 |
|---|---|---|
| 初始概览 | 只显示 11 个顶层大域；0 实体；8 条聚合边；无关系线 | 宇宙 |
| 点击人工智能 | 只展开 AI 分支：机器学习、知识表示与推理、搜索与约束求解、规划与决策、机器感知；其他大域变暗 | 大域 |
| 点击机器学习 | 只展开机器学习：Neural Network、训练与适配、LLM、Embedding、Diffusion Model | 领域 |
| 点击 Neural Network | 出现 CNN、RNN、Transformer；Transformer 收起为实体点；BERT/GPT 不出现 | 技术 |
| 点击 Transformer | 展开为 BERT/GPT；关系光流点亮到 Transformer、Neural Network、AI 工程 | 细节 |
| 点击 BERT | 只点亮 BERT 的局部关系；高亮 `BERT → Transformer`、`PyTorch → BERT` | 实体选择 |
| 搜索 RAG | 打开 RAG 透镜；点亮 Embedding、Vector Search、Reranking、Qdrant、LLM、GPT 及 5 条关系 | 透镜 |
| 控制台 | 无消息、无异常 | PASS |

关键行为：

- 局部聚焦：其他大域保持收起并变暗，不再随全局 depth 同时展开。
- 聚合收束：收起聚合有核心亮点、柔光边界和成员尘埃；展开后出现子星群/实体。
- 关系光流：无箭头；低亮线 + 断续流动光脉冲；选中/透镜高亮，背景关系变暗。

## 3. 截图

- [宇宙概览：11 个顶层大域](mvp-v02-depth0.png)
- [聚焦人工智能](mvp-v02-depth1-ai.png)
- [聚焦机器学习](mvp-v02-depth2-ml.png)
- [聚焦 Neural Network：BERT/GPT 仍隐藏](mvp-v02-depth3-nn.png)
- [聚焦 Transformer：BERT/GPT 出现](mvp-v02-depth4-transformer.png)
- [BERT 实体与关系光流](mvp-v02-bert.png)
- [RAG 透镜点亮既有实体与关系](mvp-v02-rag.png)

## 4. 边界

- 这是工程走查，不等于真实用户验证；用户能否理解“星系=聚合、关系=光流骨架”尚未测试。
- 视觉仍是机制验证版：星系密度、标签可读性、光流速度和取景需继续调。
- 11 大域与 AI 内部树是暂定候选；AI 内部区域 provisional，不能当作正式知识基线。
- 未授权正式产品架构、发布、推送或合并。
