# INIT-002 TechMap 领域设计（AI 细分领域 + 宇宙概览）

| 项目 | 内容 |
|---|---|
| Scenario | `project-bootstrap` |
| 当前阶段 | Domain Design（Draft / In Review） |
| 有效依据 | Product Definition Baseline（`INIT-001/product-definition.md`，2026-12-01）+ `docs/domain/` 概念基线 + 用户授权（2026-12-01） |
| 最后完成门禁 | Product Definition Baseline 已确认；Domain Design 门禁未满足 |
| 产物 | `domain-design.md`（Draft/In Review）、[原型 01 实现任务单](prototype-01-brief.md) |
| 阻塞/待确认 | 计算机领域宏观区域与 AI 星系划分（Q04）、区域/实体/分类/组成边界（Q03）、五类关系是否足够（Q05）、AI 沙盒判例待用户确认 |
| 下一步 | 评审首批内容，开发本地交互原型，以已审核样本观察用户独立操作；根据结果修订领域草稿并评审基线 |
| 授权状态 | Domain Design 与本地验证原型在本轮范围内。正式产品架构、技术选型与工程初始化留待验证后决定 |

## 阶段判定

| 层 | 状态 | 依据 |
|---|---|---|
| Product Definition | 基线已确认（2026-12-01），首版侧重点已补充（2026-12-06） | `INIT-001/product-definition.md`；D015 确认先检验范围、聚合和关系规则 |
| Domain Design | 草稿完成（In Review） | `domain-design.md`：统一语言、概念模型、关系语义、规则、生命周期、AI 沙盒 |
| Architecture | 未开始 | 未选技术栈 |
| 工程初始化 | 未开始 | 无业务代码 |

## 记录

- 2026-12-01：建立工作项；完成轻量 Domain Design 草稿，聚焦 AI 细分领域与 3D 承载所需的实体/区域/关系边界；提交用户评审。
- 2026-12-06：用户确认首版以计算机领域宏观骨架为外围，只深入 AI 星系；先检验区域划分、实体主位置和关系语义。候选节点及关系由 Agent 推荐、用户审核后准入。具体 AI 分区与五类关系是否足够尚未确认，现有 AI 沙盒判例仍属草稿。
- 2026-12-07：用户接受可演化的递归聚合初版规则，已回流 `docs/domain/organization-system.md` 并登记 D016；具体区域清单和 AI 判例继续评审。
- 2026-12-07：用户明确区域、实体与关系视图的职责，并确认区域只围绕独立、稳定、可递归的问题建立（D017）。原 AI 沙盒以 RAG、Agent 和工具并列建区的结构不再作为候选分类；AI 分区仍待重审。
