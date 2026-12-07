# INIT-002 TechMap 领域设计（AI 细分领域 + 宇宙概览）

| 项目 | 内容 |
|---|---|
| Scenario | `project-bootstrap` |
| 当前阶段 | Domain Design（Draft / In Review）；Prototype 01 T2 样本审核待反馈 |
| 有效依据 | Product Definition Baseline（`INIT-001/product-definition.md`，2026-12-01）+ `docs/domain/` 概念基线 + 用户授权（2026-12-01、2026-12-07 T1–T2） |
| 最后完成门禁 | T2 数据校验 PASS，审核页在浏览器中加载通过；Domain Design 门禁未满足；样本尚未获用户审核 |
| 产物 | `domain-design.md`（Draft/In Review）、[原型 01 实现任务单](prototype-01-brief.md)、[实施计划](plan.md)、`prototypes/universe-01/`、[T2 证据](evidence/prototype-01-t2-review.md) |
| 阻塞/待确认 | 候选样本逐项审核（DEC-002）、渲染选型（I-001）、计算机领域宏观区域与 AI 星系划分（Q04）、区域/实体/分类/组成边界（Q03）、五类关系是否足够（Q05） |
| 下一步 | 等待用户审核 T2 候选样本并选择渲染方案；通过后进入 T3 场景内核，再完成三条路径与浏览器走查 |
| 授权状态 | T1–T2 已授权并完成；T3–T6、正式产品架构、技术选型与工程初始化未授权；不推送、不合并 |

## 阶段判定

| 层 | 状态 | 依据 |
|---|---|---|
| Product Definition | 基线已确认（2026-12-01），首版侧重点已补充（2026-12-06） | `INIT-001/product-definition.md`；D015 确认先检验范围、聚合和关系规则 |
| Domain Design | 草稿完成（In Review） | `domain-design.md`：统一语言、概念模型、关系语义、规则、生命周期、AI 沙盒 |
| Prototype 01 | T2 样本审核待反馈 | `plan.md`、`prototypes/universe-01/`、[T2 证据](evidence/prototype-01-t2-review.md)；场景与交互未实现 |
| Architecture | 未开始 | 未选技术栈 |
| 工程初始化 | 未开始 | 无业务代码 |

## 记录

- 2026-12-01：建立工作项；完成轻量 Domain Design 草稿，聚焦 AI 细分领域与 3D 承载所需的实体/区域/关系边界；提交用户评审。
- 2026-12-06：用户确认首版以计算机领域宏观骨架为外围，只深入 AI 星系；先检验区域划分、实体主位置和关系语义。候选节点及关系由 Agent 推荐、用户审核后准入。具体 AI 分区与五类关系是否足够尚未确认，现有 AI 沙盒判例仍属草稿。
- 2026-12-07：用户接受可演化的递归聚合初版规则，已回流 `docs/domain/organization-system.md` 并登记 D016；具体区域清单和 AI 判例继续评审。
- 2026-12-07：用户明确区域、实体与关系视图的职责，并确认区域只围绕独立、稳定、可递归的问题建立（D017）。原 AI 沙盒以 RAG、Agent 和工具并列建区的结构不再作为候选分类；AI 分区仍待重审。
- 2026-12-07：用户授权先做原型 T1–T2 后暂停。分支 `feature/INIT-002-universe-prototype-01`；完成 `plan.md`、12 区域 / 8 实体 / 3 关系 / 1 卡片的候选样本、稳定布局、校验脚本与审核页。`validate-data.mjs` PASS；审核页浏览器加载 24 个候选对象、0 个已审核对象，控制台无消息。[证据](evidence/prototype-01-t2-review.md)
