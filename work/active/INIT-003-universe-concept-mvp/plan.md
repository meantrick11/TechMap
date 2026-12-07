# Universe Concept MVP — Implementation Plan

| 项目 | 内容 |
|---|---|
| 工作项 | INIT-003 Universe Concept MVP |
| 有效依据 | D019、`docs/product/vision.md`、`docs/domain/organization-system.md`、`docs/domain/observation-system.md` |
| Code Baseline | 分支 `feature/INIT-002-universe-prototype-01`，新目录 `prototypes/universe-02/` |
| Plan Version / Status | v0.2 / 11-domain local focus + flow walkthrough complete; awaiting visual/content review |
| Owner / Last Updated | 用户 / Agent，2026-12-07 |

## 1. 目标

用 56 个实体 + 5 个透镜验证：实体能否自然聚成星系、星系收起能否成为实体点、关系能否按局部聚焦隐藏/投影/点亮。

## 2. 范围

**In Scope**

- AI + 数据检索 + AI 工程三个相邻域。
- 26 个实体、5 个匿名聚合、6 个可实体化聚合、4 个透镜。
- 实体优先布局；星系边界由聚合派生；软边界，不画大区域节点。
- 缩放 LOD：远景星系 → 近景实体；聚合体收起为实体点。
- 聚合图与语义关系图分离；内部线隐藏、跨层线投影并保留来源。
- 搜索/点击实体与透镜后点亮相关子图。

**Out of Scope**

- 全 AI 领域、操作系统/网络/前端/数据库全家桶。
- 正式产品架构、账户、发布、推送。
- 真实用户认知验证。

## 3. 任务

| Task | 目标 | 状态 |
|---|---|---|
| T1 | 长期文档同步（D019） | DONE |
| T2 | 26 实体 / 聚合树 / 关系 / 透镜数据与布局 | DONE |
| T3 | 聚合 LOD、关系投影、透镜高亮逻辑与测试 | DONE |
| T4 | Three.js 实体优先场景与 UI | DONE |
| T5 | 浏览器走查、截图、README 与证据 | DONE（工程走查） |
| T6 | 11 大域 + AI provisional 树 + 局部聚焦 + 断续光流 | DONE（工程走查） |

## 4. 验证

- 数据校验：树无环、聚合/实体规则、关系端点、透镜引用、布局完整。
- 局部聚焦测试：概览只有 11 大域 / 0 实体；机器学习聚焦不出现 Transformer；Neural Network 聚焦不出现 BERT/GPT；Transformer 聚焦才出现；RAG 透镜可解析。
- 浏览器走查：局部聚焦时其他大域变暗；聚合收起有核心/柔光/尘埃；关系线为断续光流、无箭头；RAG 不拥有永久星体。

## 5. 风险

| 风险 | 应对 |
|---|---|
| 实体/聚合边界争议 | 保持 candidate；记录依据；不自动批准 |
| 软边界/布局视觉不稳定 | 离线固定实体坐标；聚合质心派生；运行时只改可见性 |
| 关系投影过度概括 | 每条投影线可追溯底层关系与条数；控制默认线密度 |
| 视觉仍稀疏、标签偏小 | 已加入成员尘埃、聚合核心和柔光边界；下一轮按用户评审调整密度/标签/取景 |
| 光流在静态截图中不够明显 | 光流是动画；已提高脉冲尺寸/亮度，仍需在浏览器中观察并调整速度 |
| 11 大域与 AI 内部树仍是候选 | 全部标 candidate/provisional；不写入正式知识基线 |
| 把工程走查当成用户验证 | 证据明确区分；真实用户测试尚未执行 |
