# Universe Concept MVP · 工程走查证据

| 项目 | 内容 |
|---|---|
| 日期 | 2026-12-07 |
| 工作项 | INIT-003 Universe Concept MVP |
| 目录 | `prototypes/universe-02/` |
| 依据 | D019、`docs/product/vision.md`、`docs/domain/organization-system.md`、`docs/domain/observation-system.md` |
| 环境 | Windows；Python 3.13.5；Headless Edge + SwiftShader；1440×900 |
| 状态 | 工程走查完成；候选内容与视觉仍待用户评审；无真实用户测试 |

## 1. 数据与逻辑验证

```bash
node prototypes/universe-02/scripts/validate-data.mjs
node prototypes/universe-02/scripts/test-universe.mjs
```

结果：

- 数据校验 PASS：31 节点 / 26 实体 / 5 匿名聚合 / 6 可实体化聚合 / 23 关系 / 4 透镜。
- LOD/投影测试 PASS：depth 0 为 3 个顶层星系、0 实体；depth 3 没有 BERT/GPT；depth 4 才出现；跨层投影保留底层关系；RAG 透镜可解析。
- 23 条关系在 depth 4 全部可见；无自环。

## 2. 浏览器实际走查

从 5181 本地服务打开页面，按实际鼠标点击走查：

| 步骤 | 实际结果 | 状态 |
|---|---|---|
| 初始 | 只有 AI、数据与信息检索、AI 工程三个顶层星系；0 实体；无关系线 | depth 0 |
| 点击 AI | 展开为机器学习、计算机视觉、信息检索与工程框架；出现顶层实体 | depth 1 |
| 点击机器学习 | 出现 Neural Network、训练与适配、LLM、Embedding、Diffusion Model | depth 2 |
| 点击 Neural Network | 出现 CNN、RNN、Transformer；Transformer 收起为实体点 | depth 3 |
| 点击 Transformer | 展开为 BERT/GPT；关系线投影到 Transformer/NN/工程框架 | depth 4 |
| 点击 BERT | 只点亮 BERT 的直接关系；面板显示聚合路径与关系 | 实体选择 |
| 搜索 RAG | 打开 RAG 透镜；点亮 Embedding、Vector Search、Reranking、Qdrant、LLM、GPT 及 5 条关系 | 透镜 |
| 控制台 | 无消息、无异常 | PASS |

关键状态：

```text
depth 0: 3 节点 / 0 实体 / 3 聚合边
depth 1: 9 节点 / 5 实体 / 5 聚合边
depth 2: 21 节点 / 16 实体 / 12 聚合边
depth 3: 29 节点 / 24 实体 / 20 聚合边；无 BERT/GPT
depth 4: 31 节点 / 26 实体 / 23 关系；BERT/GPT 出现
RAG 透镜: 6 个实体 / 5 条底层关系
```

## 3. 截图

- [depth 0：三个顶层星系，0 实体](mvp-depth0-universe.png)
- [depth 1：进入 AI](mvp-depth1-ai.png)
- [depth 2：进入机器学习](mvp-depth2-ml.png)
- [depth 3：Neural Network 展开，BERT/GPT 仍隐藏](mvp-depth3-nn.png)
- [depth 4：Transformer 展开，BERT/GPT 出现](mvp-depth4-transformer.png)
- [BERT 实体与关系点亮](mvp-bert.png)
- [RAG 透镜点亮既有实体与关系](mvp-rag-lens.png)

## 4. 边界

- 这是工程走查，不等于真实用户验证；用户能否理解“星系=聚合、关系=骨架”尚未测试。
- 视觉仍是第一版：星系较稀疏、标签在部分视角较小、布局是手工种子。
- 单成员聚合、聚合体实体化、RAG/Agent 等透镜的内容边界仍需评审。
- 未授权正式产品架构、发布、推送或合并。
