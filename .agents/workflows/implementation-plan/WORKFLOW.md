# Implementation Planning Workflow V0.1

> 状态：V0.1 冻结版（2026-11-29；2026-11-30 Scenario 兼容修订），待真实实施验证。将已确认的有效实施依据和必要的 SPEC/设计结论转化为可执行、可协调、可验证的 plan 与 task contract；不在本阶段编写完整业务代码。

## 1. Purpose & Deliverables

把已确认的有效实施依据、结构化契约和真实代码库转化为实施计划：明确实施策略、任务边界、依赖、并行/串行、集成顺序、任务上下文和验证方式，使单 Agent 或多 Agent 能按计划执行。

有效实施依据按工作类型确定：Feature 使用 Requirement + SPEC；Engineering Initialization 使用 Architecture Baseline + 初始化要求/验收条件；Bug Fix 使用缺陷描述、预期行为、修复范围和必要设计；Refactoring 使用重构目标、行为保持约束和必要设计；Architecture Evolution 使用架构变更基线和必要迁移设计；小型修改使用明确变更范围、约束和验收标准。计划不强制所有工作都先生成 Requirement 和独立 SPEC。

本阶段不重新设计技术方案、不修改已确认的 API/数据/业务规则。为降低执行不确定性，可以明确文件级实施落点、必要实施步骤和关键技术提示；但不提前编写完整业务代码，具体实现由 Implementation 完成。

### 主要交付物

优先复用已有工作项。Implementation Planning 以已确认的有效实施依据为输入；SPEC 或等效设计结论按需提供。若依据未确认或存在关键冲突，先返回对应来源或 Technical Design，不在实施规划中自行修改技术契约。

| 产物 | 路径 | 说明 |
|---|---|---|
| Implementation Plan | `work/active/<工作项 ID>/plan.md` | 实施目标与依据、策略、任务与执行安排、验证、风险、进展与调整、评审与入口；负责全局调度 |
| Task Contract | `work/active/<工作项 ID>/tasks/<task-id>.md` | 复杂需求按需拆分；任务契约与执行记录，可由另一个 Agent 独立加载执行 |
| 任务清单 | `plan.md` 内 | 全局任务、依赖、就绪/阻塞、批次与就绪摘要；简单需求的任务直接组织在 plan.md |
| 依赖图/图表 | `plan.md` 内 Mermaid；必要时 `assets/diagrams/` | 由任务依赖派生的执行视图，不作为第二套依赖事实 |
| 工作项入口 | `work/active/<工作项 ID>/index.md` | 工作项整体阶段、状态、阻塞和下一步 |
| 证据 | 按需 `evidence/` 或任务记录引用 | 较大日志、截图、测试输出；不强制独立报告 |

`tasks/`、`assets/diagrams/`、`evidence/` 均相对于当前工作项目录，按实际需要创建。所有 Skills 的产出遵循这些路径，不采用外部 Skill 默认的 `tasks/plan.md`、`tasks/todo.md`、issue tracker 或 Git 操作。

职责边界：**Plan 负责全局调度**（策略、任务清单、全局依赖/就绪、批次、集成顺序、进度摘要）；**Task 负责单任务契约和实际执行状态**；**index.md 负责工作项整体状态**。除计划级摘要外，不重复维护任务验收和证据。Task Contract 在实施阶段持续维护并直接承载执行记录，不强制另建任务报告。

## 2. Required Context

按项目 [AGENTS.md](../../../AGENTS.md) 和[上下文协议](../../context-protocol.md)读取：

- 已确认的有效实施依据（Requirement/SPEC、Architecture Baseline/初始化要求、缺陷/重构/架构变更依据、小型变更范围等）及必要设计结论。
- OpenAPI / JSON Schema / DDL 等结构化契约及 SPEC 中的引用（如有）。
- 技术设计阶段的代码探索、影响分析、架构和决策记录，以及 `docs/modules/` 的模块/接口约定（如有）。
- 代码库基线：相关模块、入口、调用链、数据访问、测试、构建和运行命令。
- 工程约束与规范：`AGENTS.md`、`docs/standards/README.md` 及其索引的适用规范、目录约定、异常/日志/安全/兼容/迁移规则。
- 当前工作项、已有 plan/tasks、阻塞和待确认事项。
- 用户对实施策略、高风险迁移、资源约束、并行方式和后续阶段的授权。

技术设计已经提供的代码探索成果优先复用；只针对实施落点、任务边界、共享文件/契约和验证入口做定向增量探索。当前实际实现与目标架构分开；有效依据中的目标不等于已经实现。

发现实施依据不完整、契约冲突或范围变化时，返回 Technical Design/Requirement 或对应来源，不在实施计划中静默修改设计。

## 3. Workflow

按计划成熟度循环推进，可交错、回退和裁剪。不是每个需求都需要完整任务拆分；小需求可以直接在 plan.md 组织任务。Agent 主动分析实施范围、依赖、风险和并行机会；重大实施策略、高风险迁移、资源约束和设计冲突需要与用户讨论，普通开发任务不要求逐个确认。

| 环节 | 工作目标 | 必要工作 | 能力调用 | 预期结果 |
|---|---|---|---|---|
| **1. 就绪与现状映射** | 确认实施依据可实施，并建立依据→代码落点/工程变更映射 | 校验实施依据/SPEC 版本、评审结论和结构化契约；复用技术设计探索；定向确认代码落点、现有能力、测试入口和工程约束；可明确文件级实施落点和必要步骤，但不编写完整业务代码；识别阻塞与差异 | [codebase-onboarding](../../skills/codebase-onboarding/SKILL.md)、[change-impact](../../skills/change-impact/SKILL.md)、原生代码阅读 | 就绪检查、依据→工程变更/文件落点映射、阻塞/差异清单 |
| **2. 任务拆解与任务契约** | 将工程变更组织为边界清晰、可验证的任务 | 以可验证工程目标划分任务；优先垂直能力，尊重模块/服务边界；测试与实现协同；任务可直接引用实施依据/SPEC，复杂需求才使用可选的 EC 映射；为复杂任务写 Task Contract | [planning-and-task-breakdown](../../skills/planning-and-task-breakdown/SKILL.md)、[codebase-design](../../skills/codebase-design/SKILL.md)（按需） | 任务清单、任务边界、验收/自测、依据→Task 追踪（EC 可选） |
| **3. 依赖与执行策略** | 形成可执行、可协调的顺序，并如实标识就绪范围 | 按实际任务识别依赖，只记录真实存在的依赖，不强制套用固定分类；构建依赖图并查环；判断部分任务就绪、部分任务阻塞；确定串行/并行、共享契约/文件、集成顺序和批次；考虑单/多 Agent | 原生依赖分析 + [grilling](../../skills/grilling/SKILL.md)（复杂依赖压测）+ [plantuml-skill](../../skills/plantuml-skill/SKILL.md)/[flow-diagram](../../skills/flow-diagram/SKILL.md)/[interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md)（按需画图） | 任务依赖关系、就绪/阻塞状态、串并行安排、冲突处理、集成顺序 |
| **4. 计划编制与验证策略** | 形成可执行的 plan.md 和按需的任务契约 | 汇总策略、任务、依赖、就绪状态、批次和集成顺序；明确任务自测、批次/阶段集成、适用验收、回归/NFR；记录风险、开放问题、计划和变更规则；渐进维护 | [planning-and-task-breakdown](../../skills/planning-and-task-breakdown/SKILL.md)、[technical-writing](../../skills/technical-writing/SKILL.md)（按需）、原生分析 | `plan.md`、按需的 `tasks/*.md`、验证策略、风险与变更规则 |
| **5. 计划评审与移交** | 检查覆盖、可执行性、依赖一致性和任务上下文 | 评审实施依据覆盖、任务遗漏/额外工作、依赖/环、并行冲突、任务上下文、验收/自测、集成验证；常规计划由 Agent 自主评审并记录，重大实施策略、高风险迁移、范围或契约变化需用户确认；列出首批就绪任务与阻塞项 | 原生独立评审 + [grilling](../../skills/grilling/SKILL.md)（复杂计划压测）+ 图表评审 Skill（按需） | 评审结论、计划基线、首批可执行任务、阻塞项和移交说明 |

### 任务粒度与计划层次

任务边界优先按“可独立验证的工程目标”划分，而不是按接口、文件、类或表机械拆分。一个任务应让另一个 Agent 在加载任务契约及引用上下文后可执行、可自测、可验收；不要求所有任务完全独立，但依赖必须显式。

需求级 plan 负责全局调度：策略、任务清单、全局依赖与就绪状态、批次和验证安排。Task 可写明文件级实施落点、必要步骤和关键技术提示，但不提前编写完整业务代码；具体实现由 Implementation 完成。复杂任务可写 `tasks/<task-id>.md`，简单任务直接写在 plan.md。不机械规定文件数、任务数或执行时长。

允许计划中部分任务就绪、部分任务阻塞；阻塞原因和恢复条件必须记录，不能把阻塞任务伪装成可执行。EC 映射仅作为复杂需求的可选追踪方式，不是所有 SPEC 的必经步骤。

## 4. Resources

项目内 Skill 按需调用，不要求每次全部使用。原生分析、代码阅读和项目命令可以高质量完成的工作，直接做。

| 能力 | 项目资源 | 使用条件 |
|---|---|---|
| 任务拆解/排序/并行 | [planning-and-task-breakdown](../../skills/planning-and-task-breakdown/SKILL.md) | 需要把 SPEC/工程变更拆成任务、依赖图、检查点和并行机会时；其默认 `tasks/plan.md` 路径由本项目 `plan.md` 覆盖 |
| 代码库现状 | [codebase-onboarding](../../skills/codebase-onboarding/SKILL.md) | 需要定向确认仓库结构、入口、关键文件和测试入口；不重复完整代码探索 |
| 影响与变更落点 | [change-impact](../../skills/change-impact/SKILL.md) | 跨模块、接口、数据、迁移、认证或高风险变更；只读证据优先，未知标 `unverified` |
| 模块/接口边界 | [codebase-design](../../skills/codebase-design/SKILL.md) | 任务边界或共享接口需要判断深度、seam 或可测试性时 |
| 依赖/计划压测 | [grilling](../../skills/grilling/SKILL.md) | 复杂依赖、并行冲突或高风险实施策略需要压力测试时 |
| 依赖图/流程表达 | [plantuml-skill](../../skills/plantuml-skill/SKILL.md)、[flow-diagram](../../skills/flow-diagram/SKILL.md)、[interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md) | 依赖关系复杂、需要正式图或可探索关系图时；简单依赖可用 Mermaid |
| 图表评审 | [review-mermaid-relations](../../skills/review-mermaid-relations/SKILL.md)、[review-sequence-diagram](../../skills/review-sequence-diagram/SKILL.md) | Mermaid 依赖图/流程图完成后检查方向、语义和可读性 |
| 技术写作 | [technical-writing](../../skills/technical-writing/SKILL.md) | 需要写清计划、任务契约或评审说明时；项目模板和路径优先 |
| 最终结构 | [Plan 模板](../../templates/plan.md)、[Task 模板](../../templates/task.md) | 计划与任务契约的结构标准；Skill 内部模板不替代它 |

**能力调用约束：** 外部 Skills 提供方法和执行能力，但其内置工作流、默认产物路径、任务台账、Git 操作和后续阶段不能覆盖当前项目规范。存在冲突时做必要适配；无法安全适配时停止使用。Agent 根据实际缺口选择能力，不强制调用全部 Skills。

方法参考（未作为项目 Skill 安装）：Superpowers `writing-plans`、GitHub Spec Kit `tasks`、OpenAI Codex ExecPlans、Compound Engineering `ce-plan`。其任务尺寸、依赖排序、[P] 并行标记、living plan/decision log、按 user story 分组等方法已按需吸收；默认路径、强制 TDD 文件级步骤、issue tracker、执行 handoff 等与当前阶段冲突，不直接采用。

来源、commit、许可、依赖和使用限制见 [Skills 来源索引](../../skills/SOURCES.md)。

## 5. Quality Gate

| 检查项 | 通过条件 |
|---|---|
| 实施依据覆盖 | 有效实施依据的范围全部覆盖；无遗漏任务、无未经授权的额外工作；延后/不做有明确确认 |
| 工程依据 | 任务基于真实代码/配置/测试与已确认工程变更；未知代码落点没有被写成确定事实；文件级落点和步骤有依据但不越界写完整实现 |
| 标准映射 | 任务、验证和提交策略覆盖 `docs/standards/README.md` 中适用规范；不适用或例外有说明 |
| 任务边界与契约 | 每个任务目标、范围、引用、前置、产出、验收、自测清楚；复杂任务可独立加载执行；不机械按文件/接口拆；EC 映射按需使用 |
| 依赖与就绪 | 实际依赖和阻塞条件明确；依赖图无循环；部分任务就绪、部分阻塞的状态如实反映；实施顺序和批次满足依赖 |
| 并行安全 | 并行任务之间无未解决的契约/共享文件/数据/配置冲突；共享基础能力先确定 |
| 验证规划 | 任务级自测、批次/阶段集成验证、回归及必要 NFR 验证有安排；验证方式可执行 |
| 独立可执行性 | 另一个 Agent 只加载 Task Contract 及其引用上下文即可开始实施，不需要猜任务边界、上下文或验收 |
| 计划评审 | 常规计划由 Agent 自主评审并记录；重大实施策略、高风险迁移、范围或契约变化有用户确认；不以任务数量或文档篇幅作为质量指标 |

发现实施依据不完整、契约冲突或范围变化时，返回 Technical Design/Requirement 或对应来源，不在实施规划中修改技术契约。阻塞首批任务的问题未解决时，可保留计划基线，但必须明确哪些任务未就绪，不得声称全部可执行。

## 6. Completion & Transition

### 6.1 产物与状态更新

规划完成后：

- 完善 `plan.md`：实施目标与依据、策略、任务与执行安排、验证策略、风险、进展与调整、评审与执行入口。
- 按需完善 `tasks/<task-id>.md`：任务契约、必要上下文、依赖与就绪、实施范围与落点、验收、验证要求；执行记录由 Implementation 阶段维护。
- 更新 `index.md`：工作项整体阶段、状态、阻塞和下一步；不在 index 复制任务验收和证据。
- 检查 plan、tasks、SPEC、结构化契约和图表引用一致；不复制 SPEC 字段；依赖图只作为任务依赖的派生视图。
- 大日志、截图和测试输出按需放 `evidence/`，由任务记录或 plan 引用，不强制独立报告。

### 6.2 Project Context Updates

阶段结束前，检查是否产生需要长期维护的项目认知；按[上下文协议](../../context-protocol.md)的写入与回流规则处理。

- 本次需求特有的实施安排保留在 plan/tasks 中。
- 已确认的长期工程约束、测试/构建规范或重要实施决策，按上下文协议更新 `docs/` 对应权威文档，并同步决策记录（如适用）。
- 未验证的假设、临时并行策略和待确认事项保留在工作项。
- 尚未实现的功能不得描述为系统当前已经具备的能力。
- 没有需要回流的长期认知时，不强制更新项目文档。

涉及架构/业务规则/技术契约变化时，返回 Technical Design；不在实施规划中直接修改正式设计。

### 6.3 Completion & Transition

实施规划完成，意味着 plan 已评审（常规由 Agent 自评审，重大事项经用户确认）、任务契约足以执行、依赖/并行/验证安排明确，并具备进入 Implementation 的条件，不代表编码已经开始。

- 常规计划由 Agent 自主评审并记录结论即可作为计划基线，不强制用户逐项确认；重大实施策略、高风险迁移、范围变化或技术契约变化需用户确认。
- 默认在规划完成后停止，汇报 plan/tasks 路径、任务/批次摘要、首批可执行任务、阻塞项、风险和未决事项。
- 用户未明确授权后续阶段时，询问下一步安排；说明 [Implementation Workflow V0.1](../implementation/WORKFLOW.md) 的执行入口和当前状态，不能假装已进入实施。
- 用户要求进入 Implementation 时，按 [Implementation Workflow V0.1](../implementation/WORKFLOW.md) 的进入条件执行；不自动创建临时流程绕过项目规范。

计划基线确认不等于编码授权或实施排期授权。
