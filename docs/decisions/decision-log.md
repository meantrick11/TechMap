# Decision Log

> 状态：TechMap 项目决策索引。只记录已确认、长期有效的决定；当前工作项内的取舍留在工作项记录。
>
> 状态取值：`接受` / `提议` / `被替代`。旧版设计基线的原始状态映射：共识、初步共识、当前范围 → `接受`（原文保留在理由列）；暂定 → `提议`；无被替代项。D001–D012 的日期为旧基线整理日期（2026-11-29），不表示决定在当天首次提出。

| ID | 日期 | 状态 | 决策 | 理由/替代方案 | 影响范围 |
|---|---|---|---|---|---|
| ADR-001 | 2026-11-30 | 接受 | 采用 AI-Native Project Template v0.2.0（commit `d08a534`）作为 TechMap 项目执行基线 | 需要统一、可恢复、可验证的执行体系；替代方案：从零自建、直接复制旧文档 | `AGENTS.md`、`.agents/`、`docs/` 结构、`docs/standards/`、`work/` |
| ADR-002 | 2026-11-30 | 接受 | 重新采纳旧版 TechMap 设计基线 V0.1 内容，作为产品、领域与发现的当前基线，保留原始状态 | 旧基线已有愿景、概念、待决与验证计划；替代方案：从零重做、不采纳；采纳不替代执行体系 | `docs/product/`、`docs/domain/`、`docs/discovery/` |
| D001 | 2026-11-29 | 接受 | 全局技术认知优先，不重复完整教程 | 区分认知地图与教程平台（原文：共识） | `docs/product/vision.md` |
| D002 | 2026-11-29 | 接受 | 以实体、组织、观察三个系统作为一级设计纲领 | 职责清晰，避免概念无限扩张（原文：共识） | `docs/domain/universe-model.md` |
| D003 | 2026-11-29 | 接受 | 唯一实体身份与相对展示角色分离 | 支持多尺度、跨领域复用（原文：共识） | `docs/domain/entity-system.md`、`docs/domain/organization-system.md` |
| D004 | 2026-11-29 | 接受 | 宏观实体导航为主，具体实体承载高密度认知及资源 | 避免上层资源堆积（原文：共识） | `docs/domain/entity-system.md` |
| D005 | 2026-11-29 | 接受 | 本质优先形成稳定骨架，允许多维分类 | 保持定位且不强行排他归属（原文：初步共识） | `docs/domain/organization-system.md` |
| D006 | 2026-11-29 | 接受 | 展开自身，引用外部 | 避免重复与无限递归（原文：初步共识） | `docs/domain/organization-system.md` |
| D007 | 2026-11-29 | 提议 | 分类、组成、基础、依赖、技术联系五类关系 | 保留语义，控制关系复杂度（原文：暂定） | `docs/domain/organization-system.md` |
| D008 | 2026-11-29 | 接受 | 分类与组成优先空间表达，其他关系按需画线 | 降低视觉杂乱（原文：初步共识） | `docs/domain/organization-system.md` |
| D009 | 2026-11-29 | 接受 | 上下文筛选优先点亮原有实体与关系 | 避免主题星团重叠、空间重排（原文：初步共识） | `docs/domain/observation-system.md` |
| D010 | 2026-11-29 | 接受 | 3D 为 MVP 默认探索形态，保留 2D 对照验证 | 2026-12-01 用户确认 MVP 直接采用 3D；认知收益仍待 V07 验证（原文：暂定） | `docs/domain/observation-system.md`、`docs/discovery/validation-plan.md`、`docs/product/positioning.md` |
| D011 | 2026-11-29 | 接受 | 首个实验以 AI 为主、外围领域薄覆盖 | 2026-12-01 用户确认 MVP 为一个宇宙概览 + AI 细分领域（原文：暂定） | `docs/discovery/validation-plan.md`、`docs/product/positioning.md` |
| D012 | 2026-11-29 | 接受 | 当前不预设技术栈与软件架构 | 先澄清领域概念及验证假设（原文：当前范围） | `docs/product/vision.md`、`docs/discovery/open-questions.md` |
| D013 | 2026-12-01 | 接受 | MVP = 3D 宇宙概览 + AI 细分领域；暂不做账户体系与细分功能需求 | 先验证"全局定位 + 关系理解"闭环，避免范围膨胀；替代方案：先做 2D/全领域/账户体系 | `docs/product/positioning.md`、`docs/product/capabilities.md`、`work/active/INIT-001-techmap-baseline-adoption/product-definition.md` |
| D014 | 2026-12-01 | 接受 | 定位为"技术认知地图"，主要用户为技术入门者/转型者 | 与路线图、百科、图工具区分；用户确认其余建议 | `docs/product/vision.md`、`docs/product/positioning.md` |
| D015 | 2026-12-06 | 接受 | 首版优先检验宇宙范围、主位置与关系规则；计算机领域保留宏观骨架，只深入 AI；节点和关系由用户审核后准入；具体教程与推荐资源后置 | 补充 D013 的首版侧重点；先形成可迁移的候选规则，AI 分区与五类关系充分性仍待评审 | `docs/product/positioning.md`、`docs/product/capabilities.md`、`work/active/INIT-002-techmap-domain-design/` |
| D016 | 2026-12-07 | 接受 | 采用可递归、深度可变的区域聚合规则：区域按核心问题定义边界，同层使用同一划分维度；实体主位置按主要解决的问题确定，次要用途以关系表达；无可靠边界的内容保持候选 | 避免固定两层分类及杂货区域；这是可演化的初版约束，具体区域和判例仍待 AI 星系评审 | `docs/domain/organization-system.md`、`work/active/INIT-002-techmap-domain-design/` |
| D017 | 2026-12-07 | 接受 | 只有独立、稳定、可递归拆分的问题域才能建立区域；具体技术、组合方案和应用场景默认作为实体、关系或上下文，跨域探索通过关系视图呈现 | 避免按热门名词建星系；RAG 不因组合多个领域而拥有独立星系，具体实体与关系仍须人工审核 | `docs/domain/organization-system.md`、`docs/domain/observation-system.md`、`work/active/INIT-002-techmap-domain-design/` |
| D018 | 2026-12-07 | 接受 | 在领域设计评审中先做纯前端交互验证原型；首个产品版本 `v0.1.0` 在用户验证及首版范围确认后进入研发 | 静态样本可低成本修订，先观察用户能否定位、解释关系并返回，再决定产品架构与技术栈 | [产品定位](../product/positioning.md)、[验证计划](../discovery/validation-plan.md) |
| D019 | 2026-12-07 | 接受 | 采用递归聚合与聚合体实体化：实体与聚合体是尺度相关的展示角色；聚合成员关系与语义关系分离；聚合体可匿名或实体化，收起时内部关系隐藏、对外关系投影并保留来源；星系边界为聚合效果，不是硬框 | 用户以太阳系/地球/月球类比校正：局部实体聚合为系统，拉远后系统成为实体点并参与更高层聚合；避免把 Universe 做成大分类节点+子节点 | [产品愿景](../product/vision.md)、[宇宙模型](../domain/universe-model.md)、[组织系统](../domain/organization-system.md)、[观察系统](../domain/observation-system.md)、`prototypes/universe-02/` |

## ADR-001：采用 AI-Native Project Template v0.2.0

- **状态**：接受
- **日期**：2026-11-30
- **背景**：TechMap 需要一个可恢复、可验证的项目执行体系，统一 Routing、Scenario、Workflow、Template、工程标准和工作项管理，避免将项目上下文和执行方法散落在对话或个人记忆中。
- **决策**：以 AI-Native Project Template v0.2.0（Integrated Foundation，commit `d08a534`）作为 TechMap 的初始执行基线，保留其 `AGENTS.md`、`.agents/`、`docs/` 结构、通用工程标准和 `work/` 管理规则。
- **采用范围**：通用执行体系、工程基线和目录结构；TechMap 的产品、领域、架构、技术栈和项目专属标准在 TechMap 仓库内建立，不写回模板仓库。
- **未采用**：不复制模板仓库的 Git 历史、远程地址或示例内容；不为 TechMap 预先重写 Workflow、Scenario、Skill 或 Template。
- **替代方案**：从零自建执行体系（成本高、易形成第二套规则）；直接复制旧 TechMap 文档（当时已清理，且缺少新基线所需的上下文和证据）。
- **验证状态**：v0.2.0 已通过静态结构、链接和模拟路径检查，但尚未经过真实项目端到端验证；本决策不把模板状态升级为“已验证”。
- **后续动作**：通过 `project-bootstrap` Scenario 建立 TechMap 的产品、领域和架构基线；项目专属标准在 `docs/standards/` 中按实际技术栈补充并登记索引。

## ADR-002：归并旧版 TechMap 设计基线 V0.1

- **状态**：接受
- **日期**：2026-11-30
- **背景**：TechMap 旧版设计基线 V0.1（2026-11-29，11 个文件）包含产品愿景、领域概念模型、待决问题、验证计划和 12 项设计决定。ADR-001 曾把“直接复制旧 TechMap 文档”列为未采用替代方案；本次不改变执行体系，只归并其长期认知内容。
- **决策**：将旧基线的产品、领域和发现内容归并到 `docs/` 对应权威文档，作为当前设计基线；保留原始状态（共识/初步共识/暂定/待决/未验证），不把设计判断升级为已验证或已实现。
- **采用范围**：`docs/product/vision.md`、`docs/domain/` 4 篇、`docs/discovery/` 2 篇、D001–D012。
- **未采用**：旧 `AGENTS.md` 作为执行层规则（执行体系以模板为准）；旧 `docs/README.md` 与旧根 `README.md` 的目录结构和版本声明；不复制旧文档的仓库历史。
- **替代方案**：从零重新开展 Discovery（成本高、丢失已有设计）；不采纳旧基线（当前无其他项目认知来源）。
- **验证状态**：归并内容均为设计判断，无用户访谈或市场证据；全部未验证。归并动作本身已完成，不代表设计结论已验证。
- **后续动作**：通过 Product Definition 补全至 Baseline；Domain Design 校准概念模型；架构与技术选型仍未开始。
- **影响**：`docs/product/`、`docs/domain/`、`docs/discovery/`、`docs/decisions/decision-log.md`；工作项 `INIT-001-techmap-baseline-adoption`。

## 说明

- 后续重要决定应记录日期、状态、依据、影响的文档与替代方案。状态变更保留历史；不能将暂定决定自动升级为已验证。
- 新决策继续追加到本文件或按需拆分为独立 ADR，并在本索引登记；不覆盖历史决定。
