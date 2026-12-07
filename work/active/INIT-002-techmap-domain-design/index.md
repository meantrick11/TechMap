# INIT-002 TechMap 领域设计（AI 细分领域 + 宇宙概览）

| 项目 | 内容 |
|---|---|
| Scenario | `project-bootstrap` |
| 当前阶段 | Domain Design（Draft / In Review）；Prototype 01 T3.1 聚合 demo 完成，等待样本审核与 T4 授权 |
| 有效依据 | Product Definition Baseline（`INIT-001/product-definition.md`，2026-12-01）+ `docs/domain/` 概念基线 + 用户授权（2026-12-01、2026-12-07 T1–T3.1） |
| 最后完成门禁 | T2 数据校验 PASS；T3 3D demo 走查通过；T3.1 聚合逻辑测试 PASS，Headless Edge + CDP 实际下钻验证“宇宙 6 聚类 / 0 实体、进入机器学习无 Transformer、进入深度学习才出现 Transformer”，控制台无消息 |
| 产物 | `domain-design.md`（Draft/In Review）、[原型 01 实现任务单](prototype-01-brief.md)、[实施计划](plan.md)、`prototypes/universe-01/`（3D 聚合 demo + 审核页 + `vendor/three/`）、[T2 证据](evidence/prototype-01-t2-review.md)、[T3 证据](evidence/prototype-01-t3-scene.md)、[T3.1 证据](evidence/prototype-01-t31-aggregation.md) |
| 阻塞/待确认 | 候选样本逐项审核（DEC-002）、T4 交互外壳授权、聚合契约是否回流 `docs/domain/`（I-003）、计算机领域宏观区域与 AI 星系划分（Q04）、区域/实体/分类/组成边界（Q03）、五类关系是否足够（Q05） |
| 下一步 | 等待用户审核 T2 候选样本并决定是否授权 T4 搜索/卡片/筛选/跨域返回；确认是否将聚合契约回流领域文档；T4–T6 未授权前不继续 |
| 授权状态 | T1–T3.1 已授权并完成；T4–T6、正式产品架构、技术选型与工程初始化未授权；不推送、不合并 |

## 阶段判定

| 层 | 状态 | 依据 |
|---|---|---|
| Product Definition | 基线已确认（2026-12-01），首版侧重点已补充（2026-12-06） | `INIT-001/product-definition.md`；D015 确认先检验范围、聚合和关系规则 |
| Domain Design | 草稿完成（In Review） | `domain-design.md`：统一语言、概念模型、关系语义、规则、生命周期、AI 沙盒 |
| Prototype 01 | T3.1 聚合 demo 完成；T4–T6 未开始 | `plan.md`、`prototypes/universe-01/`（3D 聚合 demo + 审核页）、[T2 证据](evidence/prototype-01-t2-review.md)、[T3 证据](evidence/prototype-01-t3-scene.md)、[T3.1 证据](evidence/prototype-01-t31-aggregation.md) |
| Architecture | 未开始 | 未选技术栈 |
| 工程初始化 | 未开始 | 无业务代码 |

## 记录

- 2026-12-01：建立工作项；完成轻量 Domain Design 草稿，聚焦 AI 细分领域与 3D 承载所需的实体/区域/关系边界；提交用户评审。
- 2026-12-06：用户确认首版以计算机领域宏观骨架为外围，只深入 AI 星系；先检验区域划分、实体主位置和关系语义。候选节点及关系由 Agent 推荐、用户审核后准入。具体 AI 分区与五类关系是否足够尚未确认，现有 AI 沙盒判例仍属草稿。
- 2026-12-07：用户接受可演化的递归聚合初版规则，已回流 `docs/domain/organization-system.md` 并登记 D016；具体区域清单和 AI 判例继续评审。
- 2026-12-07：用户明确区域、实体与关系视图的职责，并确认区域只围绕独立、稳定、可递归的问题建立（D017）。原 AI 沙盒以 RAG、Agent 和工具并列建区的结构不再作为候选分类；AI 分区仍待重审。
- 2026-12-07：用户授权先做原型 T1–T2 后暂停。分支 `feature/INIT-002-universe-prototype-01`；完成 `plan.md`、12 区域 / 8 实体 / 3 关系 / 1 卡片的候选样本、稳定布局、校验脚本与审核页。`validate-data.mjs` PASS；审核页浏览器加载 24 个候选对象、0 个已审核对象，控制台无消息。[证据](evidence/prototype-01-t2-review.md)
- 2026-12-07：用户选择 Three.js + 固定布局，授权 T3 demo。本地内置 Three.js `0.187.0`（MIT），完成 3D 场景、轨道相机、语义尺度、区域层级、关系箭头、点选聚焦与详情面板；Headless Edge + CDP 实际点击 BERT 成功，控制台无消息。T4–T6 仍未授权。[证据](evidence/prototype-01-t3-scene.md)
- 2026-12-07：用户指出 T3 只有标签显隐、没有层级聚合。补 T3.1：宇宙只显示 6 个顶层聚类、0 实体；进入 AI 才出现 ML/NLP/CV 与 PyTorch；进入机器学习只有深度学习聚类、无 Transformer；进入深度学习才出现 Transformer；NLP 展开后才有 BERT/LLM；跨聚类关系汇总并保留谓词/条数。聚合测试 PASS，浏览器走查无控制台消息。[证据](evidence/prototype-01-t31-aggregation.md)
