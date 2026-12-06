# INIT-001 旧版设计基线归并

| 项目 | 内容 |
|---|---|
| Scenario | `project-bootstrap` |
| 当前阶段 | Product Definition（方向与首版侧重点已确认；AI 具体分区待评审） |
| 有效依据 | 旧版设计基线 V0.1（S-001，2026-11-29）+ 用户授权（2026-11-30）+ 用户确认（2026-12-01）+ 桌面竞品研究（2026-12-01，二手资料，非用户证据） |
| 最后完成门禁 | Product Definition Baseline 已建立并回流 `docs/`；Domain Design 转入 INIT-002；架构未开始 |
| 产物 | `discovery.md`；`product-definition.md`（Baseline）；`docs/product/vision.md`、`positioning.md`、`capabilities.md`；`docs/domain/` 4 篇；`docs/discovery/` 2 篇；`docs/decisions/decision-log.md` |
| 阻塞/待确认 | AI 具体分区、五类关系充分性、用户/市场证据与 3D 认知收益待验证；架构、技术选型未授权 |
| 下一步 | [INIT-002 Domain Design](../INIT-002-techmap-domain-design/index.md) 先评审宏观骨架及 AI 子领域，再检验聚合与关系规则 |
| 授权状态 | 迁移、`docs/` 归并与 Product Definition 已授权；架构、技术选型、工程初始化未授权 |

## 阶段判定

| 层 | 状态 | 依据 |
|---|---|---|
| Discovery | 实质完成（本工作项记录） | 愿景、边界、用户描述、待决问题、验证计划、12 项决定 |
| Product Definition | 方向基线已确认；首版侧重点于 2026-12-06 补充 | 用户确认 3D、主要用户、品类与宇宙规则优先；具体 AI 分区和市场/价值假设未验证 |
| Domain Design | 进行中（INIT-002，In Review） | 概念基线已归并；领域模型草稿与 AI 沙盒判例；Q03/Q05 待确认 |
| Architecture | 未开始 | 未选技术栈 |
| 工程初始化 | 未开始（模板基线就绪） | 无业务代码 |

## 记录

- 2026-11-30：接收旧基线，建立工作项；完成 `docs/` 归并与登记；进入 Product Definition。
- 2026-12-01：完成 Product Definition 草稿（桌面竞品研究、定位、用户、原则、能力地图、功能架构、IA、旅程、运行机制、MVP、指标、假设风险）；提交用户评审。
- 2026-12-01：用户确认 3D 直接进 MVP、MVP=宇宙概览+AI 细分领域、定位与主要用户；建立 Product Definition Baseline；回流 `docs/product/positioning.md`、`capabilities.md`、`vision.md`、决策 D010/D011/D013/D014 与 Q08 状态。
- 2026-12-06：用户补充首版侧重点，先检验宇宙范围、AI 聚合与关系规则；具体教程和资源后置，候选知识由用户审核后准入。具体分区和五类关系充分性仍待评审（D015）。
