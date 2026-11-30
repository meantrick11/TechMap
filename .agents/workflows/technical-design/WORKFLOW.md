# Technical Design Workflow V0.1

> 状态：可执行，待真实技术设计验证；已做 Scenario 入口兼容修订（接受非 Requirement 的有效实施依据）。专业方法由项目 Skill、SPEC/Review 模板和经过检查的技术资料承担。

## 1. Purpose & Deliverables

把已确认的 Requirement 或其他有效实施依据转化为与现有项目相适配、可实施、可评审、可验证的技术设计。工作不只包含“写一份设计文档”，还包括现状理解、影响分析、方案探索、关键技术决策、详细设计、SPEC 编制和设计评审。

**有效实施依据**按工作类型确定：Feature 使用 Requirement + 验收标准；Engineering Initialization 使用 Architecture Baseline + 初始化要求/验收条件；Bug Fix 使用缺陷描述、预期行为、修复范围和必要设计；Refactoring 使用重构目标、行为保持约束和必要设计；Architecture Evolution 使用架构变更基线和必要迁移设计；小型修改使用明确变更范围、约束和验收标准。Technical Design 不强制所有工作都先生成 Requirement 或独立 SPEC，设计是否充分由 Scenario 判断。

### 主要交付物

优先复用已有工作项。Technical Design 通常在 Requirement 基线或有效实施依据确认后进入；若依据未确认，可以先做临时方案探索、草稿 SPEC、原型或 PoC，但必须标记为探索/草稿，不得直接建立正式 SPEC 基线。正式基线需要有效实施依据、完成必要评审并由用户确认（或按 Scenario 授权）。

| 产物 | 路径 | 说明 |
|---|---|---|
| Development SPEC | `work/active/<工作项 ID>/spec.md` | 面向开发及后续 Agent 的详细技术契约，使用[SPEC 模板](../../templates/spec.md) |
| 模块 SPEC | `work/active/<工作项 ID>/spec/<module>.md` | 复杂需求按模块拆分；主 `spec.md` 作为总体设计与导航，不重复模块细节 |
| 结构化契约（按需） | 与对应 SPEC 同目录或 `spec/<module>/` | OpenAPI、JSON Schema、DDL/SQL 草案等；只有实际生成时才创建文件/子目录，SPEC 只引用权威路径，不复制字段 |
| Design Review Document | `work/active/<工作项 ID>/design-review.md` | 按需生成，面向人类评审；基于详细 SPEC，不成为第二套技术事实来源 |
| 图表 | `work/active/<工作项 ID>/assets/diagrams/` | 架构、模块依赖、流程、时序、状态、ER 等源文件与渲染结果 |
| 交互原型 | `work/active/<工作项 ID>/assets/prototypes/` | 按需的 HTML/线框及资源；不等同于生产实现 |
| 技术实验 | `work/active/<工作项 ID>/experiments/<slug>/` | 授权后的 PoC/benchmark；与生产代码、正式 SPEC 明确区分 |
| 工作项入口 | `work/active/<工作项 ID>/index.md` | 阶段、状态、技术决策、待确认事项、关联材料及下一步 |

`assets/`、`spec/`、`experiments/` 均相对于当前工作项目录，按实际需要创建。结构化契约优先与对应 SPEC 同目录或模块 SPEC 目录，不提前扩展固定目录。所有 Skills 的产出遵循这些路径，不采用外部 Skill 默认的文档目录或 Git 操作。

SPEC 是持续演进的工作产物，随技术方案讨论、关键决策和详细设计逐步维护，不等待讨论结束一次性生成。接口、数据、状态或契约一旦稳定就回写；未确认内容标记草稿/待确认，不伪装成已确认设计。

Design Review Document 基于详细 SPEC 生成，主要用于人类评审和关键决策确认；不得先改评审文档再补 SPEC。评审导致设计变化时，先更新权威 SPEC，再同步评审文档。

SPEC 或等效设计结论是 Implementation Planning 的主要输入；简单工作允许在 plan/task 中内联必要设计。本阶段不做正式业务编码、开发任务拆解或实施排期；必要的可行性实验须经授权，并记录实验目标、条件、结果和与生产实现的边界。

## 2. Required Context

按项目 [AGENTS.md](../../../AGENTS.md) 和[上下文协议](../../context-protocol.md)读取：

- 已确认的有效实施依据（按工作类型见第 1 节）、验收标准、范围、约束和未决事项。
- 现有项目文档：产品、领域、决策、标准、已有架构、模块说明与交互/体验约定。
- 适用工程规范：`docs/standards/README.md` 及其索引的工程、Git 和项目专属规范。
- 如已有已确认 Architecture Design / Domain Design：加载 `architecture.md`、`docs/architecture/`、`docs/standards/`、`docs/modules/`、`docs/domain/` 及其约束；系统边界、关键质量属性、技术选型、工程基础和领域语义以其为准，不重新定义。
- 代码库现状：相关入口、模块、调用链、接口、数据结构、配置、测试、构建与运行方式。
- 现有 SPEC、ADR、接口文档、数据字典、迁移和运维资料。
- 当前技术约束：语言、框架、数据库、部署、依赖、性能/安全/合规要求。
- 用户对 PoC、外部调研、代码访问和后续阶段的授权范围。

现状事实以代码、配置、测试和已确认文档为准。无代码或代码不完整时，明确说明是 greenfield、部分实现还是仅概念阶段，不把设想写成现状。区分当前实际实现与目标架构；目标架构可以归并至项目文档，但必须明确标注尚未实现。业务需求/范围歧义返回 Requirement Definition；非 Feature 依据缺失或冲突返回对应来源（Architecture/缺陷/重构目标等），不在技术设计中自行做业务决策。

## 3. Workflow

按技术成熟度循环推进，可交错、回退和裁剪。不是每个技术问题都需要多个候选方案；若现有实现成熟且合理，可直接沿用并说明依据。方案探索、详细设计、图表和实验可以在任何阶段用于验证认知，不要求一次性走完。

### 协作设计

Agent 主动识别关键技术问题、研究候选方案、提出推荐与取舍，使用架构图、时序图、数据模型和必要实验辅助讨论，而不是只等待用户给出方案。架构边界、技术选型、数据归属、跨模块契约、关键算法/模型策略等重大方向，应在深入详细设计前取得用户或相应负责人的必要共识；普通技术细节允许 Agent 自主决定并记录理由。

授权范围内的低风险技术实验（本地、可回退、不接触生产数据、外部付费服务或重大安全/合规影响）可以由 Agent 自主执行并记录；超出授权或具有重大影响的实验先请求确认。

| 环节 | 工作目标 | 必要工作 | 能力调用 | 预期结果 |
|---|---|---|---|---|
| **1. 上下文与现状理解** | 理解实施依据、项目架构、代码库现状与约束 | 读取有效实施依据；定位相关入口/模块/调用链/接口/数据/配置/测试；区分事实、假设和未知；整理可复用能力 | [codebase-onboarding](../../skills/codebase-onboarding/SKILL.md)、[domain-modeling](../../skills/domain-modeling/SKILL.md)、原生代码阅读 | 现状简报、相关模块与可复用能力、技术约束和未知项 |
| **2. 影响与可行性分析** | 明确改动范围、依赖、风险和验证边界 | 分析代码、数据、接口、配置、测试、部署、迁移和回滚影响；区分业务问题与技术问题；识别需要决策的技术问题 | [change-impact](../../skills/change-impact/SKILL.md)、[codebase-design](../../skills/codebase-design/SKILL.md)、原生分析 | 影响清单、技术问题清单、验证/回归范围和初步风险 |
| **3. 方案探索与技术决策** | 找到适合当前项目、成本可接受的方案 | 先评估现有能力；按需提出候选方案并比较；对关键不确定性做授权范围内的文档研究/PoC/benchmark；记录推荐、舍弃理由和遗留风险 | [grilling](../../skills/grilling/SKILL.md)、[architecture-patterns](../../skills/architecture-patterns/SKILL.md)、[architecture-decision-records](../../skills/architecture-decision-records/SKILL.md)，必要时 API/DB Skill | 方案比较、推荐方案、技术决策记录、验证证据和开放问题 |
| **4. 详细设计与 SPEC** | 把方案落成可实现、可测试的技术契约 | 设计模块职责/边界/依赖；定义 API 契约、数据模型、业务逻辑、状态与流程、事务/并发/幂等/超时/重试/异常、安全与 NFR；按需画图；编制 SPEC | [api-and-interface-design](../../skills/api-and-interface-design/SKILL.md)、[database-schema-designer](../../skills/database-schema-designer/SKILL.md)、[codebase-design](../../skills/codebase-design/SKILL.md)、[plantuml-skill](../../skills/plantuml-skill/SKILL.md)、[flow-diagram](../../skills/flow-diagram/SKILL.md)、[interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md) | `spec.md`（复杂时含 `spec/<module>.md`）、图表和待确认事项 |
| **5. 设计评审与基线** | 检查覆盖、合理性、一致性和可实施性，取得确认 | 从实施依据覆盖、影响完整、架构合理、契约确定、NFR/风险、可实施性角度评审；生成按需的设计评审文档；修正问题；用户确认版本 | [writing-design-docs](../../skills/writing-design-docs/SKILL.md)、[technical-writing](../../skills/technical-writing/SKILL.md)、[grilling](../../skills/grilling/SKILL.md)、[review-mermaid-relations](../../skills/review-mermaid-relations/SKILL.md)、[review-sequence-diagram](../../skills/review-sequence-diagram/SKILL.md)、原生评审 | 评审结论、按需的 `design-review.md`、确认的 SPEC 基线、可交接的实施输入 |

### 设计深度

设计深度由“另一个 Agent 独立实施时是否会产生不可接受的偏差”决定。若某项技术细节的不确定性可能导致集成冲突、行为不一致、数据错误、安全/权限漏洞或严重返工，应在 SPEC 中明确契约；否则保留实现自主性。不要求提前设计所有内部函数、局部代码和实现细节。

结构化契约文件（OpenAPI、JSON Schema、DDL/SQL 草案等）可以作为接口/数据契约的权威载体；SPEC 必须索引其路径、版本和适用范围，不在多处复制字段。只有实际生成时才创建文件/子目录，不提前扩展固定目录。

重大技术取舍、需求范围变化和架构约束调整需要用户或相应负责人确认；普通技术细节允许 Agent 自主设计并记录理由。关键技术假设应有验证证据，或明确标记为未验证及影响。

## 4. Resources

项目内 Skill 按需调用，不要求每次全部使用。原生分析、代码阅读和写作可以高质量完成的工作，直接做。

| 能力 | 项目资源 | 使用条件 |
|---|---|---|
| 需求/领域上下文 | [writing-prds](../../skills/writing-prds/SKILL.md)、[domain-modeling](../../skills/domain-modeling/SKILL.md) | 需求表述或领域术语不清时；业务规则仍以 Requirement/领域文档为准 |
| 代码库探索 | [codebase-onboarding](../../skills/codebase-onboarding/SKILL.md) | 需要快速理解仓库结构、技术栈、入口和关键文件；无代码时跳过并说明 greenfield/部分实现 |
| 影响分析 | [change-impact](../../skills/change-impact/SKILL.md) | 跨模块、接口、数据、迁移、认证、部署或高风险改动；只读证据优先，未知标 `unverified` |
| 软件/模块设计 | [codebase-design](../../skills/codebase-design/SKILL.md) | 需要设计模块接口、seam、深度、可测试性或判断复用/改造边界 |
| 架构分析/模式 | [architecture-patterns](../../skills/architecture-patterns/SKILL.md) | 需要 Clean/Hexagonal/DDD、模块分层、依赖方向或重构边界分析；不强行套用模式 |
| API/接口设计 | [api-and-interface-design](../../skills/api-and-interface-design/SKILL.md) | 新增/修改 REST、GraphQL、模块契约或公共接口；包含错误、分页、幂等和兼容性检查 |
| 数据库设计 | [database-schema-designer](../../skills/database-schema-designer/SKILL.md) | 需要表、字段、约束、索引、关系、迁移或数据完整性设计；数据库类型按项目实际选型 |
| 技术决策/ADR | [architecture-decision-records](../../skills/architecture-decision-records/SKILL.md) | 重大、难回退或跨团队的架构/技术选择；普通细节不强制 ADR |
| 技术文档写作 | [technical-writing](../../skills/technical-writing/SKILL.md)、[writing-design-docs](../../skills/writing-design-docs/SKILL.md) | 编写 SPEC、设计评审文档或技术说明；结构与事实规则可用，项目文档信息/版本约定优先 |
| 正式 UML/状态/时序/架构 | [plantuml-skill](../../skills/plantuml-skill/SKILL.md)、[flow-diagram](../../skills/flow-diagram/SKILL.md) | 需要正式 UML/C4、状态、时序或复杂流程图；简单图用 Mermaid |
| 可探索关系图 | [interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md) | 需要节点聚焦、上下游、路径追踪或多角色/模块关系时；输出 `assets/diagrams/*.html` |
| 图表评审 | [review-mermaid-relations](../../skills/review-mermaid-relations/SKILL.md)、[review-sequence-diagram](../../skills/review-sequence-diagram/SKILL.md) | Mermaid 模块架构、ER、状态或时序图完成后检查语义、方向、分支和可读性 |
| 交互原型 | [prototype](../../skills/prototype/SKILL.md) | 需要验证交互/状态模型；只做 throwaway 原型，不进入生产代码 |
| 最终文档结构 | [SPEC 模板](../../templates/spec.md)、[设计评审模板](../../templates/design-review.md) | 所有技术设计与按需评审文档的结构标准；Skill 内部模板不替代它 |

**能力调用约束：** 外部 Skills 提供专业方法和执行能力，但其内置工作流、默认产物路径、Git 操作和后续阶段不能覆盖当前项目规范。存在冲突时进行必要适配；无法安全适配时停止使用该 Skill。Agent 根据实际问题选择能力，不强制调用全部 Skills；图表和原型须检查实际效果及与 SPEC 的一致性。

来源、commit、许可、依赖和使用限制见 [Skills 来源索引](../../skills/SOURCES.md)。

## 5. Quality Gate

| 检查项 | 通过条件 |
|---|---|
| 实施依据覆盖 | 已确认的有效实施依据不得擅自延后或删除；每条验收标准/预期行为/初始化要求/迁移要求都有实现方案，或由用户明确同意变更/延后；依据变化已回写 |
| 影响完整 | 代码、数据、接口、配置、测试、部署、迁移和回滚影响已分析；未知项有证据计划或明确风险 |
| 架构与复用 | 模块职责、边界、依赖、复用/改造/新增判断合理；目标架构与当前实际实现分开，未实现部分明确标注 |
| 工程标准 | 设计遵守 `docs/standards/README.md` 中适用的工程、测试、安全、依赖、兼容和文档要求，或记录明确例外 |
| 契约确定性 | API 路径/方法/请求/响应/字段/类型/校验/错误码/权限明确；数据表/字段/约束/索引/迁移明确；状态、事务、并发、幂等、超时、重试和异常明确到可实施程度；结构化契约文件与 SPEC 引用一致 |
| 独立可实施性审查 | 复杂需求优先由独立 Agent 只读 SPEC 做可实施性审查；另一个 Agent 能实施关键部分，不猜业务规则、接口字段、数据约束或状态转换；不要求规定内部函数细节 |
| 评审与基线 | 评审发现已解决或明确接受；阻塞实施的关键技术假设必须解决并有证据，不能仅标记未验证后进入基线；非阻塞假设带 owner/影响进入条件；用户确认版本和范围；Design Review Document 从属于 SPEC |

设计评审至少从实施依据覆盖、影响完整性、架构合理性、详细设计完整性、工程质量、可实施性六个方面检查。评审结论区分 Pass、Pass with Conditions、Needs Revision；**Pass with Conditions 仅允许非阻塞问题延期**，阻塞实施的关键假设、契约或依据覆盖不得通过；Critical 问题未关闭不得进入设计基线。

## 6. Completion & Transition

### 6.1 产物与状态更新

用户确认设计后：

- 完善 `spec.md`（及模块 SPEC），记录确认版本、范围、关键决策、接受的约束/风险和保留事项。
- 检查结构化契约（OpenAPI/JSON Schema/DDL 等）是否与 SPEC 引用一致；SPEC 只导航，不在多处复制字段。
- 检查 `design-review.md`（如生成）、图表、原型和实验记录是否与 SPEC 一致；设计评审导致变化时，**先更新权威 SPEC，再同步设计评审文档、图表和契约文件**。
- 更新 `index.md`：阶段完成状态、关联产物、剩余事项和建议下一步。

实施依据或关键技术约束变化时，同步更新受影响的架构、接口、数据、状态、异常、图表和评审结论；重大变化重新评审。探索/草稿阶段的未确认设计不得直接转为正式基线。

### 6.2 Project Context Updates

阶段结束前，检查本次工作是否产生需要长期维护的项目认知；按[上下文协议](../../context-protocol.md)的写入与回流规则处理。

- 本次需求特有的设计保留在 SPEC 和工作项中。
- 已确认的长期架构决策、技术约束和重要取舍，按项目上下文协议更新 `docs/` 对应权威文档，并同步 `docs/decisions/`（如适用；见[项目文档地图](../../../docs/README.md)）。
- 目标架构可以归并至项目文档，但必须明确标注尚未实现；不得把目标架构描述为当前已经具备的能力。
- 未验证的方案、PoC 结论和待确认事项保留在 SPEC/实验记录中，不写成已实现事实。
- 没有需要回流的长期认知时，不强制更新项目文档。

涉及产品定位、核心领域规则、重大架构约束或跨阶段技术路线变化，必须经过相应确认。

### 6.3 Completion & Transition

技术设计完成，意味着 SPEC 已确认、相关图表/评审/上下文已更新，并具备进入 Implementation Planning 的条件，不代表实施已经开始。

- 默认在当前阶段完成后停止，汇报设计成果、产物路径、项目文档更新情况、剩余风险和未决事项。
- 用户未明确授权后续阶段时，询问是否进入 Implementation Planning。
- 用户已明确要求进入下一阶段或执行完整研发 Scenario 时，在授权范围内继续推进，无须重复询问，但仍须满足后续阶段的进入条件和质量门禁。

设计基线确认不等于编码授权或实施排期授权。

进入 Implementation Planning 时，加载当前 SPEC、相关图表、约束、验收标准、技术决策和未决事项，不重复生成已有内容。按 [Implementation Planning V0.1](../implementation-plan/WORKFLOW.md) 执行；计划基线经评审和必要授权后，进入 [Implementation V0.1](../implementation/WORKFLOW.md)。未建设的验证/交付阶段不得声称已经执行；不自动创建临时流程绕过项目规范。
