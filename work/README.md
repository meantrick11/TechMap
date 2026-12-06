# Work Context：工作项入口

`work/` 保存项目运行中的动态上下文：待办、具体需求、方案、计划、任务、验证证据和历史记录。跨工作项持续有效的产品或领域结论应经核对后回流到 [`docs/`](../docs/README.md)；执行方法由 [`.agents/`](../.agents/README.md) 维护。

| 路径 | 用途 | 当前状态 |
|---|---|---|
| [backlog.md](backlog.md) | 尚未进入执行的候选工作 | 尚无记录 |
| `active/<工作项 ID>/` | 已立项工作的范围、状态与执行材料 | 当前：[INIT-001-techmap-baseline-adoption](active/INIT-001-techmap-baseline-adoption/index.md)（project-bootstrap / Product Definition Baseline）、[INIT-002-techmap-domain-design](active/INIT-002-techmap-domain-design/index.md)（Domain Design / In Review）；需求使用 `REQ-###-<slug>/`，其他类型可用 `BUG-`、`ARCH-`、`INIT-`、`REF-` 等语义化前缀，保证项目内唯一 |
| `archive/` | 已结束工作项及可追溯材料 | 空目录 |

Discovery 阶段由 [Discovery Workflow](../.agents/workflows/discovery/WORKFLOW.md) 在需要持久化探索时创建 `active/<工作项 ID>/discovery.md`，使用[Discovery 模板](../.agents/templates/discovery.md)。Discovery 可以发生在正式工作项之前；只有产生需要持续维护的材料时才创建工作项，不创建空占位。探索过程、研究来源、候选方向和未确认假设留在工作项；已确认且长期有效的项目认知回流到 `docs/product/`、`docs/discovery/` 或 `docs/decisions/`。不强制生成大量研究报告，模拟访谈/示意市场材料必须明确标注。

Product Definition 阶段由 [Product Definition Workflow](../.agents/workflows/product-definition/WORKFLOW.md) 在需要持久化时创建 `active/<工作项 ID>/product-definition.md`，使用[Product Definition 模板](../.agents/templates/product-definition.md)。产物定义目标用户/问题、价值/差异化、范围/边界、产品能力形态、成功指标和关键假设；不编写详细功能、领域模型、架构或技术选型。已确认产品认知回流到 `docs/product/` 和决策记录；未确认内容留在工作项。

Domain Design 阶段由 [Domain Design Workflow](../.agents/workflows/domain-design/WORKFLOW.md) 在需要持久化时创建 `active/<工作项 ID>/domain-design.md`，使用[Domain Design 模板](../.agents/templates/domain-design.md)。产物定义统一语言、概念/对象、关系语义、业务规则/不变量、生命周期/事件和必要领域边界；只做业务语义，不写数据库表、ORM Entity、API Schema、软件模块或技术架构。已确认领域知识回流到 `docs/domain/`；探索性模型/图表留在工作项。

Architecture Design 阶段由 [Architecture Design Workflow](../.agents/workflows/architecture-design/WORKFLOW.md) 在需要项目级技术底座时创建 `active/<工作项 ID>/architecture.md`，使用[Architecture Design 模板](../.agents/templates/architecture-design.md)。产物覆盖 System Architecture、Engineering Foundation Design 和 Architecture Constraints：架构驱动、方案/技术选型、系统边界与结构、关键机制、工程基础与部署运行、约束/演进、验证与基线；不写逐接口 SPEC、数据库表/字段、业务代码或实施计划。已确认系统架构回流到 `docs/architecture/`，工程标准回流到 `docs/standards/`，模块职责/接口/依赖规则回流到 `docs/modules/`，重大决策进入 `docs/decisions/`；探索性方案、候选技术和被否决方案留在工作项。小范围、低风险改动可跳过本阶段并说明原因；架构基线不等于工程已初始化，Greenfield 初始化通过后续 Implementation Planning / Implementation / Verification / Consolidation 组合推进。

需求定义阶段由 [Requirement Definition Workflow](../.agents/workflows/requirement/WORKFLOW.md) 创建 `active/<工作项 ID>/requirement.md`，使用[需求模板](../.agents/templates/requirement.md)。模拟、推断或评审用材料必须明确标注，不构成真实需求或基线；不要创建空的真实工作项占位。

技术设计阶段由 [Technical Design Workflow](../.agents/workflows/technical-design/WORKFLOW.md) 创建 `active/<工作项 ID>/spec.md`；复杂需求可拆分为 `spec/<module>.md`，主 SPEC 作导航。按需生成 `design-review.md`（基于 SPEC，不成为第二套事实来源）；图表放 `assets/diagrams/`，原型放 `assets/prototypes/`，授权后的 PoC/benchmark 放 `experiments/<slug>/`。OpenAPI/JSON Schema/DDL 等结构化契约按需与对应 SPEC 同目录或 `spec/<module>/`，不预设固定目录；实验产物与生产实现严格区分。

实施计划阶段由 [Implementation Planning Workflow](../.agents/workflows/implementation-plan/WORKFLOW.md) 在 `active/<工作项 ID>/` 创建 `plan.md`，使用[计划模板](../.agents/templates/plan.md)。确有独立任务文档需要时，才创建 `tasks/<task-id>.md`（使用[任务契约模板](../.agents/templates/task.md)），并在 `plan.md` 的任务清单中列出；任务数不决定是否拆文件。Plan 负责全局调度，Task 负责单任务契约、执行状态和执行记录，`index.md` 负责工作项整体状态。依赖图可内嵌 Mermaid，或按需放 `assets/diagrams/`；较大日志、截图等证据按需放 `evidence/` 并被引用。计划基线不等于编码授权，实现活动由 [Implementation Workflow](../.agents/workflows/implementation/WORKFLOW.md) 负责。

实施阶段由 [Implementation Workflow](../.agents/workflows/implementation/WORKFLOW.md) 执行：在代码库中完成 `plan.md` 和 Task Contract 范围内的变更和任务级测试，维护 Task 第 7 节或内联任务的执行记录（实际改动、测试场景/用例与测试代码、验证命令与结果、调试/偏差、自审/独立审查、验收结论和交接），同步 `plan.md` 进展与 `index.md` 状态。较大日志、截图等证据按需放 `evidence/` 并由任务或计划引用，不强制另建任务测试报告。

验证阶段由 [Verification Workflow](../.agents/workflows/verification/WORKFLOW.md) 执行：消费有效实施依据、SPEC（如有）、Task 执行记录和任务级测试证据，设计适用的综合测试场景与数据，编写/维护必要的集成、E2E、API 契约、安全、性能、视觉测试，完成独立审查（按风险）、跨模块集成和 E2E 验收，写入 `active/<工作项 ID>/verification.md`，使用[验证模板](../.agents/templates/verification.md)。有长期价值的综合测试代码进入项目测试目录，临时脚本/证据放 `evidence/`；证据关联代码版本、构建产物、环境和配置。验证不补做任务级测试，技术通过不等于业务验收或发布。

交付阶段由 [Delivery Workflow](../.agents/workflows/delivery/WORKFLOW.md) 执行：基于 Verification 技术结论和验证基线，按本地交付/代码合并/开源发布/包/SDK/库/应用部署/服务发布/企业系统交付等模式裁剪发布窗口、监控、备份、回滚和业务验收要求；完成发布准备、执行、发布后验证和回滚，写入 `active/<工作项 ID>/delivery.md`，使用[交付模板](../.agents/templates/delivery.md)。发布、数据迁移和权限变更需用户授权；技术交付不等于业务验收，业务验收 Pending/Not Required 时不得视为完整业务交付。

归并阶段由 [Consolidation Workflow](../.agents/workflows/consolidation/WORKFLOW.md) 执行：核对实际产生的需求/设计/架构/计划/任务/验证/交付材料及其状态，更新 `docs/` 权威文档、决策记录和 `index.md`，处理认知冲突、遗留事项和 backlog，并按项目规范归档。不强制新增 `consolidation.md`/`retrospective.md`；未完成的必要验收或阻塞事项不得伪装为完整交付后归档。

定位当前任务时，先确认用户请求是否指向已有工作项，再读取相应目录的 `index.md` 及所需的 `discovery.md`、`product-definition.md`、`domain-design.md`、`architecture.md`、`requirement.md`、`spec.md`、`plan.md`、`tasks/`、`verification.md`、`delivery.md`、`evidence/` 和 `docs/` 相关权威文档。这些文件各自记录目标与状态、探索、产品定义、需求、约定、架构、执行计划、任务拆分、验证结论、交付结果和依据；具体内容以实际工作项为准，不因文件存在推定阶段已完成。

## 工作项状态与恢复（Scenario 兼容）

`index.md` 是工作项整体状态的唯一入口，不新建 Scenario 状态文件或上下文数据库。场景定义见 [Scenario 索引](../.agents/scenarios/index.md)。状态语义（当前事实、已确认目标/设计、已实施、已验证、已交付等）见 [分层上下文协议](../.agents/context-protocol.md)；本文件只定义状态字段和恢复规则。已有工作项至少应能识别以下信息；字段可内联在现有 index 章节中，不强制新增模板：

- Scenario：`project-bootstrap` / `engineering-initialization` / `feature-development` / `maintenance` / `architecture-evolution`，或直接调用的 Workflow。
- 当前阶段/Workflow：正在执行或等待进入的阶段。
- 有效实施依据：Requirement/SPEC、Architecture Baseline、缺陷描述、重构目标、架构变更基线或小型变更范围等。
- 最后完成门禁：最近满足的 Workflow 质量门禁或阶段边界。
- 产物：关键文件路径（需求、SPEC、plan、Task、verification、delivery、图表、证据）。
- 阻塞/待确认：阻塞原因、需要用户确认的事项、恢复条件。
- 下一步：下一个 Workflow、任务或停止点。
- 授权状态：Scenario/实施/发布/迁移/权限等已授权范围；高风险操作仍需单独授权。

恢复工作项时：

1. 读取 `index.md`，确认 Scenario、当前阶段、有效实施依据和最后完成门禁。
2. 核对基线、产物、代码、环境和证据是否与 index 一致；不仅检查最后完成阶段。
3. 如果需求/设计/架构基线、代码版本、环境或证据发生变化，重新验证受影响门禁，不沿用旧结论。
4. 从第一个未满足的必要门禁继续；已完成且未受影响的阶段不重跑。
5. index 缺失、过期或与实际产物不一致时，从产物和 `docs/` 重建状态并向用户确认，不猜测或静默覆盖。

Scenario 恢复规则与本节一致，不在各 Scenario 中重复定义字段和通用恢复流程。

工作项完成后，按 [Consolidation Workflow](../.agents/workflows/consolidation/WORKFLOW.md) 核对交付与证据，更新项目文档和决策记录，处理遗留事项，再按工作项规范归档；存在未完成的必要验收或阻塞事项时不伪装为完整交付归档。目录迁移与归档规则尚未细化，届时依据实际工作需要制定。
