# Architecture Design Workflow V0.1

> 状态：V0.1 冻结版（2026-11-30），待真实验证。做项目级技术底座设计：系统整体架构、工程基础设计和架构约束；不面向单个 Requirement 编写 Development SPEC，不默认执行工程初始化或编写业务代码。

## 1. Purpose & Deliverables

Architecture Design 在 Product Definition、Domain Design 和必要的 Requirement 认知基础上，决定项目“由哪些部分构成、边界在哪里、如何协作、用什么工程基础承载、受哪些架构约束、如何演进”。它关注跨模块、难回退、影响多个工作项的系统级决策，是项目级技术底座设计，不是单个需求的技术方案。

### 架构设计范围

| 层次 | 要解决的问题 | 典型内容 |
|---|---|---|
| System Architecture | 系统整体如何构成、边界和运行机制是什么？ | 系统上下文、模块/容器/组件、数据架构、集成方式、安全、性能、可靠性和运行机制 |
| Engineering Foundation Design | 项目以什么技术栈和工程基础持续开发、测试、构建和交付？ | 技术栈与核心依赖、Repository Structure、应用工程结构、模块组织、开发环境、测试体系、构建/依赖/制品、配置/密钥、静态检查/质量门禁、CI/CD、日志/指标/追踪/诊断 |
| Architecture Constraints | 后续设计和实现必须遵守哪些边界和规则？ | 架构原则、模块依赖约束、技术使用边界、数据所有权、演进规则、可自动化验证的 Fitness Functions |

三个层次按项目规模和阶段裁剪。小项目可合并简化，但不能把“没有架构”当作默认；不需要独立 Architecture Design 时，应说明理由并直接进入 Requirement / Technical Design。Greenfield 重点建立初始技术路线、系统结构和工程基础；Brownfield 重点分析现状架构、技术债、兼容性、目标架构、迁移路径和渐进改造策略，不强制推倒重来。

### 主要交付物

| 产物 | 路径 | 说明 |
|---|---|---|
| Architecture Design Record | `work/active/<工作项 ID>/architecture.md`（按需） | 架构目标、驱动、方案与选型、系统结构、关键机制、工程基础、约束/演进、验证与评审 |
| 长期系统架构 | `docs/architecture/` 对应权威文档 | 已确认的系统架构、边界、质量属性约束、部署运行方式和关键视图 |
| 工程标准 | `docs/standards/` 对应权威文档 | 已确认的 Repository/工程结构、测试、构建、CI/CD、配置/密钥、质量门禁等长期标准 |
| 模块约定 | `docs/modules/` 对应权威文档 | 已确认模块职责、接口约定、依赖规则和复用边界 |
| 决策记录 | `docs/decisions/decision-log.md` 及 ADR（按需） | 重大、难回退或跨团队的架构/技术决策、替代方案和后果 |
| 图表 | `work/active/<工作项 ID>/assets/diagrams/` 或随权威文档 | C4 上下文/容器/组件、部署、关键流程、依赖和数据视图 |
| 工作项状态 | `work/active/<工作项 ID>/index.md` | 架构阶段、基线状态、工程初始化状态、待确认和下一步 |

架构设计随讨论渐进维护，不等待所有问题解决后一次性生成。已确认且长期有效的系统架构、工程标准和模块约定分别进入 `docs/architecture/`、`docs/standards/`、`docs/modules/`；探索性结构、候选方案、被否决方案和过程材料留在工作项。架构基线需要用户或相应负责人确认；未确认内容标 Draft/Blocked，不伪装为基线。

### 架构设计与技术设计的边界

| 关注点 | Architecture Design | Technical Design |
|---|---|---|
| 系统上下文 | 系统与外部参与者/系统的边界、职责和依赖 | 引用架构上下文，不重新定义 |
| 结构分解 | 系统级容器/模块/组件、职责、依赖方向和边界理由 | 模块内部接口、类/函数、详细实现结构 |
| 质量属性 | 质量属性场景、优先级、架构策略和取舍 | 实现级性能/安全/可靠性措施和验证 |
| 数据 | 数据所有权、一致性策略、存储类型约束、数据架构边界 | 表/字段/索引/迁移/事务和查询设计 |
| 接口/集成 | 关键交互、契约方向、集成方式 | API 字段、错误码、Schema、协议和兼容性细节 |
| 工程基础 | 技术栈、Repository/工程结构、测试体系、构建、CI/CD、质量门禁、可观测性基础 | 本次需求如何使用和调整工程基础；具体实现与测试 |
| 技术选型 | 系统级技术栈、平台、部署和运行约束 | 库/框架的具体使用、版本和实现细节 |
| 交付物 | `architecture.md`、工程标准、模块约定、ADR、架构视图 | `spec.md`、按需的 `design-review.md` |

架构设计不决定所有内部函数、局部代码和实现细节；技术设计不重新打开已确认的系统边界、工程基础和关键质量属性，发现冲突时返回架构设计或领域设计确认。

### 工程初始化边界

架构基线确认不等于工程已初始化。Architecture Design 只确定工程基础设计和约束，不默认创建仓库结构、安装依赖、搭建 CI/CD 或编写业务代码。

对于 Greenfield 项目，架构基线可以作为后续 Engineering Initialization Scenario 的输入；工程初始化通过现有 Implementation Planning、Implementation、Verification 和 Consolidation 等 Workflow 组合完成。本轮不新增独立 Engineering Initialization Workflow，也不提前建设 Scenario。架构文档应列出初始化所需输入和验收条件，但不在架构阶段执行初始化。

## 2. Required Context

按项目 [AGENTS.md](../../../AGENTS.md)、[上下文协议](../../context-protocol.md)、[文档地图](../../../docs/README.md)和[工作区说明](../../../work/README.md)读取：

- Product Definition、Discovery 认知、产品能力结构和核心场景。
- `docs/discovery/` 跨工作项待决问题和验证计划（如有）。
- 已确认 Domain Design（如有）：统一语言、核心概念/规则、领域边界和下游约束；无独立领域设计时，使用 Product Definition / Requirement 中的业务语义并标注依据。
- 已确认 Requirement（如有）：功能范围、验收标准、NFR、约束和未决事项。
- `docs/architecture/` 现有系统架构、边界、质量属性约束和部署运行方式。
- `docs/standards/README.md` 及其索引的现有工程标准：Repository/工程结构、测试、构建、CI/CD、配置/密钥、质量门禁等。
- `docs/modules/` 现有模块职责、接口约定和依赖规则。
- `docs/decisions/` 现有架构/技术决策、ADR 和替代方案。
- 现有代码、仓库结构、构建/测试/CI 配置、运行数据、监控和运维资料（如有），作为现状证据。
- 技术、合规、安全、成本、团队、时间和外部系统约束。
- 当前工作项、架构草案、待确认事项和授权范围。

现状事实以代码、配置、运行数据和已确认文档为准。无代码时明确 greenfield；有代码时区分当前实际架构与目标架构，不把目标架构描述为已实现。领域语义以 Domain Design 为准，需求范围以 Requirement 为准；发现核心领域规则或需求冲突时返回对应阶段，不在架构设计中静默修改。

## 3. Workflow

按架构复杂度和风险裁剪，可循环、交错和回退。不是每个项目都需要完整 C4、所有质量属性场景、全部工程基础或正式 ADR；只做能支持关键决策和验证的部分。

### Greenfield 与 Brownfield

| 模式 | 重点 | 不强制 |
|---|---|---|
| Greenfield | 初始技术路线、系统结构、工程基础、初始架构约束和演进起点 | 不需要模拟不存在的现状；不为了“完整”提前设计所有模块 |
| Brownfield | 现状架构、技术债、兼容性、目标架构、迁移路径和渐进改造策略 | 不强制推倒重来；不把目标架构写成已实现 |
| Hybrid/Extension | 在既有系统和工程基础上扩展新能力 | 不重复设计已有基础设施；明确复用、改造和新增边界 |

模式判断记录在 `architecture.md` 第 1 节；项目状态变化（Greenfield 进入维护期、Brownfield 大规模重构）时重新评估模式。

### 架构驱动

架构设计从驱动因素出发，而不是从技术偏好出发：

| 驱动 | 要回答的问题 | 典型证据 |
|---|---|---|
| 功能驱动 | 系统必须支持哪些核心场景和能力？ | Product Definition、Requirement、用户旅程 |
| 质量属性驱动 | 性能、可用性、安全、可维护性、可扩展性、成本等哪些最重要？ | 质量属性场景、SLA、合规要求、运行数据 |
| 工程基础驱动 | 团队如何开发、测试、构建、交付和运维？ | 团队能力、现有工具链、发布频率、质量要求 |
| 约束 | 技术、平台、合规、团队、时间、预算和外部系统限制是什么？ | 项目文档、合同、现有系统、组织约束 |
| 风险 | 哪些不确定性可能导致返工、集成失败或不可接受的质量损失？ | Spike、原型、历史故障、专家判断 |
| 演进 | 系统需要如何增长、替换或迁移？ | 路线图、领域边界、容量预测、技术债 |

质量属性不能只写“高性能”“高可用”。需要时使用质量属性场景表达：刺激源、刺激、制品、环境、响应、响应度量、优先级。无法量化的场景标为假设/待确认。

| 环节 | 工作目标 | 必要工作 | 预期结果 |
|---|---|---|---|
| **1. 架构上下文与驱动** | 明确架构要解决的问题、模式、驱动和约束 | 读取产品/领域/需求/现状文档；判断 Greenfield/Brownfield/Hybrid；识别功能范围、质量属性、工程基础要求、约束、风险和演进要求；形成质量属性场景和优先级 | 架构范围、模式、驱动、质量属性场景、约束、风险 |
| **2. 架构方案与技术选型** | 找到适合项目约束的架构和技术路线 | 提出候选系统架构/技术路线；比较成本、风险、团队能力、生态和演进；评估现有技术与新技术的取舍；记录推荐、舍弃理由、ADR 和遗留风险；不为了新技术而选型 | 候选方案、技术选型、取舍依据、ADR、开放问题 |
| **3. 系统边界与结构设计** | 确定系统与外部边界，以及内部结构 | 识别外部参与者/系统；划分容器/模块/组件；定义职责、依赖方向、数据所有权和边界理由；结合领域边界但不把限界上下文直接等同服务；按需画 C4 上下文/容器/组件图 | 系统上下文、结构分解、职责/依赖、数据所有权、边界决策 |
| **4. 关键机制与专项架构** | 让结构在关键场景下可协作、可运行 | 设计关键交互/集成、API/事件契约方向、数据架构与一致性、认证授权、错误/可观测性、性能/容量、可靠性/容错、安全/隐私；按需处理多租户、离线、实时等专项架构；区分架构约束与 Technical Design 细节 | 关键机制、数据/集成策略、专项架构、横切约束 |
| **5. 工程基础与部署运行** | 建立持续开发、测试、构建、交付和运行的基础 | 确定技术栈/核心依赖、Repository Structure、应用工程结构、模块组织与复用、本地开发/运行环境、单元/集成/E2E 测试体系、构建/依赖/制品管理、配置/密钥、静态检查/格式化/质量门禁、CI/CD 基础、日志/指标/追踪/诊断；确定部署/环境/运行约束；按项目规模裁剪 | 工程基础设计、部署运行视图、环境/质量门禁约束、初始化输入 |
| **6. 架构约束与演进设计** | 让架构可约束、可验证、可演进 | 定义架构原则、模块依赖规则、技术使用边界、数据所有权和演进规则；按需设计 Architecture Fitness Functions（模块依赖检查、循环依赖检测、接口兼容性检查等）；Brownfield 明确技术债、兼容性、迁移路径和渐进改造；明确约束的 owner、验证方式和变更回退 | 架构约束清单、Fitness Functions、演进/迁移策略、技术债 |
| **7. 架构验证与基线** | 用场景、风险和证据验证架构并形成基线 | 用质量属性场景、反例、walkthrough、原型/实验验证；检查领域一致性、需求覆盖、依赖/边界、工程基础可行性、约束可验证性和演进性；记录风险/技术债/未决；用户确认 | 验证记录、架构基线、ADR、风险/未决、工程初始化交接 |

### 工程基础设计清单

工程基础设计按项目规模和实际需求裁剪；不是每个项目都需要全部条目，但缺失项应说明原因。Architecture Design 只确定设计和约束，不执行初始化。

| 项目 | 要确定什么 | 不做什么 |
|---|---|---|
| 技术栈及核心依赖 | 语言、框架、运行时、数据库/存储、消息/集成、关键库及版本策略 | 不安装依赖、不锁定所有小版本 |
| Repository Structure | 单仓/多仓、目录分层、代码与文档/配置/脚本的位置 | 不创建仓库和空目录 |
| 应用工程结构 | 应用/服务/模块/包的划分方式、入口和边界 | 不写业务代码 |
| 模块依赖与复用 | 依赖方向、公共能力边界、共享库/内部包策略 | 不实现公共库 |
| 本地开发与运行环境 | 开发环境、依赖安装方式、本地运行/调试和必要容器化 | 不实际搭建环境 |
| 测试体系 | 单元/集成/E2E 分层、测试目录、测试数据、契约测试和覆盖率/质量要求 | 不编写具体测试 |
| 构建与依赖管理 | 构建工具、依赖锁定、缓存、制品和版本策略 | 不执行构建/发布 |
| 配置与密钥 | 配置分层、环境变量、密钥管理和敏感信息边界 | 不创建真实密钥 |
| 静态检查与质量门禁 | Lint、格式化、类型检查、SAST、依赖检查、提交/合并门禁 | 不配置实际工具链 |
| CI/CD 基础 | 流水线阶段、构建/测试/部署门禁、环境晋级和回滚接口 | 不搭建实际流水线 |
| 日志/指标/追踪/诊断 | 结构化日志、指标、追踪、告警和本地诊断方式 | 不接入实际监控平台 |

### 架构约束与 Fitness Functions

架构约束应可被下游遵守和验证；适合自动化的约束按需设计 Fitness Functions，具体自动化检查由后续实施阶段完成。

| 约束类型 | 示例 | 验证方式 |
|---|---|---|
| 模块依赖 | 禁止跨层调用、禁止循环依赖、只允许通过公共接口访问 | 依赖图检查、架构测试、静态分析 |
| 技术使用边界 | 领域层不依赖框架/数据库、只允许指定网络库 | import/lint 规则、SAST、代码审查 |
| 接口兼容性 | 公共 API/事件契约向后兼容、版本策略 | 契约测试、Schema diff、兼容性检查 |
| 数据所有权 | 每个数据只有一个所有者、禁止跨模块直写 | 数据访问检查、代码审查、集成测试 |
| 质量属性 | 响应时间、可用性、资源上限 | 性能测试、SLO 监控、容量评审 |
| 演进规则 | 迁移顺序、兼容窗口、弃用策略 | 迁移检查、发布门禁、ADR 评审 |

Fitness Functions 可以在架构阶段定义名称、目的、触发时机和预期信号；具体脚本/CI 任务在 Implementation Planning / Implementation 中安排，不在架构阶段执行。无法自动化的约束应明确人工审查方式和 owner。

### 架构视图

按需要选择视图，不为每个视图都生成正式图：

- C4 Context：系统与外部参与者/系统的关系，适合所有需要架构说明的场景。
- C4 Container：应用、服务、数据存储和主要技术容器，适合技术评审。
- C4 Component：容器内部组件，只在确有助于理解职责/依赖时使用。
- 部署视图：运行节点、环境、网络和基础设施，适合部署/运维决策。
- 动态/关键流程视图：跨模块请求、事件流或关键场景，适合验证协作和失败路径。
- 依赖/边界视图：模块依赖方向、循环、跨边界调用和数据所有权，适合检查架构约束。

图表必须与架构文档一致；图中未表达的约束、假设和例外在正文说明。简单关系可用 Mermaid；正式 C4/UML 使用 `plantuml-skill`；可探索关系图使用 `interactive-graph-visualization`。

### Human-Agent 协作设计

- Agent 主动研究候选架构、识别质量属性冲突、提出结构和技术方案、绘制视图并用场景压测，不只等待用户给出架构。
- 重大系统边界、技术选型、质量属性优先级、工程基础、跨团队契约和难回退决策由用户或相应负责人确认；Agent 可提出推荐、替代方案和取舍依据。
- 架构方案允许探索、回退和重构；未确认方案标为候选/Draft，不写成既定架构。
- 架构设计不需要一次覆盖全部细节；先解决高影响、难回退的问题，再逐步补充工程基础和可实施性约束。

### 设计深度

架构深度由“技术设计或实施阶段是否会在关键边界、质量属性、工程基础或集成方式上产生不可接受偏差”决定。可能导致跨模块冲突、数据不一致、安全/合规问题、不可接受的性能/可用性、工程基础返工或严重返工的问题，应在架构中明确约束；否则保留技术设计自主性。

## 4. Resources

项目内 Skill 按需调用，不要求每次全部使用。原生研究、分析和写作可以高质量完成的工作，直接做。

| 能力 | 项目资源 | 使用条件 |
|---|---|---|
| 架构模式/模块化 | [architecture-patterns](../../skills/architecture-patterns/SKILL.md)、[codebase-design](../../skills/codebase-design/SKILL.md) | 需要 Clean/Hexagonal/DDD、分层、模块职责、seam、依赖方向或复用边界参考时；不强行套用模式 |
| 领域边界/上下文映射 | [ddd-bounded-context](../../skills/ddd-bounded-context/SKILL.md)、[ddd-context-mapping](../../skills/ddd-context-mapping/SKILL.md) | 需要把领域边界映射为系统边界或集成关系时；概念边界不等于服务拆分 |
| 架构决策/权衡 | [architecture-decision-records](../../skills/architecture-decision-records/SKILL.md)、[grilling](../../skills/grilling/SKILL.md)、[brainstorming](../../skills/brainstorming/SKILL.md) | 需要候选方案比较、ADR、质量属性/失败场景压测时 |
| 数据架构 | [database-schema-designer](../../skills/database-schema-designer/SKILL.md) | 需要数据建模原则、约束、索引和迁移基础参考时；具体表/字段留给 Technical Design |
| 接口/集成 | [api-and-interface-design](../../skills/api-and-interface-design/SKILL.md) | 需要关键接口方向、契约兼容性和错误/版本策略约束时；详细 API 字段留给 Technical Design |
| 现状/影响分析 | [codebase-onboarding](../../skills/codebase-onboarding/SKILL.md)、[change-impact](../../skills/change-impact/SKILL.md) | 有现有代码/系统时；跨模块、数据、接口、部署或迁移影响 |
| 工程基础/CI/CD | [ci-cd-and-automation](../../skills/ci-cd-and-automation/SKILL.md)、[shipping-and-launch](../../skills/shipping-and-launch/SKILL.md) | 需要构建、质量门禁、CI/CD、环境晋级和回滚基础时；不替代 Delivery |
| 测试架构 | [test-driven-development](../../skills/test-driven-development/SKILL.md)、[e2e-testing-patterns](../../skills/e2e-testing-patterns/SKILL.md)、[webapp-testing](../../skills/webapp-testing/SKILL.md) | 需要测试分层、测试目录、契约/E2E 策略和测试数据基础时；具体测试留给后续阶段 |
| 可观测性/性能 | [observability-and-instrumentation](../../skills/observability-and-instrumentation/SKILL.md)、[performance-optimization](../../skills/performance-optimization/SKILL.md) | 需要日志/指标/追踪/诊断、性能/容量架构约束时；实现细节留给后续阶段 |
| 安全/隐私 | [stride-analysis-patterns](../../skills/stride-analysis-patterns/SKILL.md)、[threat-mitigation-mapping](../../skills/threat-mitigation-mapping/SKILL.md) | 需要系统级威胁建模或安全控制映射时；不替代渗透测试 |
| 图表 | [plantuml-skill](../../skills/plantuml-skill/SKILL.md)、[flow-diagram](../../skills/flow-diagram/SKILL.md)、[interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md) | C4/UML、关键流程、依赖/可探索关系图；按需选择 |
| 图表评审 | [review-mermaid-relations](../../skills/review-mermaid-relations/SKILL.md)、[review-sequence-diagram](../../skills/review-sequence-diagram/SKILL.md) | 检查模块架构、依赖、时序、方向和可读性 |
| 文档写作 | [technical-writing](../../skills/technical-writing/SKILL.md)、[writing-design-docs](../../skills/writing-design-docs/SKILL.md) | 编写架构文档、工程标准、评审说明或 ADR；项目模板优先 |
| 结构契约 | [Architecture Design 模板](../../templates/architecture-design.md) | 架构文档的结构标准；Skill 内部模板不替代 |

### 专业能力覆盖检查（2026-11-30）

| 能力 | 现有覆盖 | 处理 |
|---|---|---|
| Architecture Trade-off Analysis | ADR、grilling、brainstorming + 原生质量属性场景/ATAM 风格走查 | 由 Workflow 原生执行；不新增专门 Skill |
| Technology Selection | 原生候选比较 + ADR + architecture-patterns | 由 Workflow 原生执行；不绑定技术栈 |
| Data Architecture | database-schema-designer 覆盖 schema/约束/索引；数据所有权/一致性由原生分析 | 系统级数据边界在架构阶段，物理 schema 留给 Technical Design |
| Modular Architecture | architecture-patterns、codebase-design、ddd-bounded-context | 直接复用；无需新 Skill |
| Engineering Foundation Design | ci-cd-and-automation、测试 Skills、observability、原生仓库/工程结构设计 | 分散覆盖 + Workflow 清单；不新增低质量 Skill |
| Repository Structure | codebase-onboarding 分析现状；原生设计 | 由 Workflow 原生执行；不绑定具体目录模板 |
| Testing Architecture | test-driven-development 测试金字塔、e2e-testing-patterns、webapp-testing | 覆盖测试分层/策略；具体测试留给后续阶段 |
| Architecture Fitness Functions | 原生约束设计；实施阶段用 CI/静态分析/架构测试实现 | 架构阶段定义约束和验证信号，不执行自动化 |

未发现需要新增的成熟独立 Skill：现有架构、ADR、数据、模块、CI/CD、测试、可观测性和安全 Skills 已覆盖主要方法，缺口由 Workflow 清单/原生分析补足。外部候选（如 architecture trade-off/fitness function 专用 Skill）采用度、许可或适用性不足，未引入；不提前安装特定技术栈 Skills。详细来源与限制见 [Skills 来源索引](../../skills/SOURCES.md)。

**能力调用约束：** 外部 Skills 提供专业方法和执行能力，但其内置工作流、默认产物路径、Git 操作和后续阶段不能覆盖当前项目规范。存在冲突时进行必要适配；无法安全适配时停止使用该 Skill。

## 5. Quality Gate

| 检查项 | 通过条件 |
|---|---|
| 架构范围/层次 | System Architecture、Engineering Foundation Design、Architecture Constraints 已按项目规模覆盖或裁剪并说明原因；没有把架构设计写成单个需求的 Development SPEC |
| 架构驱动 | 功能范围、质量属性、工程基础要求、约束、风险和演进要求明确；质量属性场景有刺激/响应/度量（可量化的尽量量化），未量化项标为假设 |
| 方案/技术选型 | 候选方案和技术路线有比较、取舍和约束依据；现有技术与新技术分开；难回退决策有 ADR；没有为了新技术而选型 |
| 系统边界/结构 | 系统与外部边界清楚；容器/模块/组件职责、依赖方向、数据所有权和边界理由合理；没有循环依赖或未解释的跨边界访问；结构与领域模型一致 |
| 关键机制/专项 | 适用时明确集成/接口方向、数据架构与一致性、认证授权、错误/可观测性、性能/容量、可靠性/容错和安全/隐私策略；架构约束与 Technical Design 细节分开 |
| 工程基础 | 技术栈/核心依赖、Repository Structure、应用工程结构、模块依赖/复用、本地环境、测试体系、构建/依赖/制品、配置/密钥、静态检查/质量门禁、CI/CD、日志/指标/追踪/诊断已按规模设计或裁剪；未执行初始化或编写业务代码 |
| 架构约束/演进 | 架构原则、模块依赖、技术使用边界、数据所有权和演进规则明确；适合自动化的约束定义了 Fitness Functions 的目的/信号/触发时机；Brownfield 有技术债、兼容性、迁移路径和渐进改造策略 |
| 架构验证 | 质量属性场景、反例、walkthrough、原型/实验已按风险用于验证；工程基础可行性已检查；关键风险有证据或明确验证计划；未验证假设不伪装为已验证 |
| 领域/需求一致性 | 已确认领域语义和需求范围未被静默修改；冲突已返回 Domain Design / Requirement Definition 确认 |
| 可实施性/工程初始化 | Technical Design 和工程初始化能在架构约束下继续；架构基线不等于工程已初始化；Greenfield 已列初始化输入/验收条件；没有提前规定所有内部函数和实现细节 |
| 评审与基线 | 评审发现已解决或明确接受；阻塞性风险未关闭不得进入基线；非阻塞假设/风险有 owner、影响和接受条件；用户确认版本和范围 |
| 完成标准 | 不以架构图数量、模式使用数量、工程基础条目数量或文档篇幅作为质量指标 |

存在未解决的关键质量属性冲突、未确认的系统边界、阻塞性工程基础风险、未确认的核心架构决策或无法验证的关键架构约束时，不得标记 Architecture Baseline；可标记 Draft/Blocked 并列出待确认项。

## 6. Completion & Transition

### 6.1 产物与状态更新

- 按需完成 `architecture.md`：架构目标/依据、上下文/驱动、方案/选型、系统边界/结构、关键机制、工程基础/部署、约束/演进、验证/风险/决策、评审/基线。
- 已确认长期系统架构、边界、质量属性约束和部署运行方式更新到 `docs/architecture/`。
- 已确认长期工程标准（Repository/工程结构、测试、构建、CI/CD、配置/密钥、质量门禁、可观测性等）更新到 `docs/standards/`。
- 已确认模块职责、接口约定和依赖规则更新到 `docs/modules/`。
- 重要架构/技术决策进入 `docs/decisions/` / ADR；普通细节不强制 ADR。
- 探索性结构、候选方案、被否决方案和过程材料留在工作项，不复制到长期文档。
- 图表放 `assets/diagrams/` 或随权威文档；检查图表与架构文档一致。
- 如已创建工作项，更新 `index.md`：架构状态、基线、工程初始化状态、待确认和下一步。

### 6.2 Project Context Updates

- 系统架构、边界、质量属性约束、技术选型和部署运行约束更新到 `docs/architecture/` 的最小有效作用域。
- 工程基础标准更新到 `docs/standards/`；模块职责/接口/依赖规则更新到 `docs/modules/`；不创建第二套架构知识库。
- 当前实际架构与目标架构分开记录；目标架构明确标注尚未实现，不描述为当前能力。
- 未确认方案、候选技术、风险和技术债保留在工作项/待决问题，不写成既定事实。
- 重要且长期有效的架构决策进入决策记录；过程材料不复制到长期文档。
- 同一规则只在一个权威文档维护；`docs/architecture/`、`docs/standards/`、`docs/modules/` 之间用链接引用，不重复整段内容。

### 6.3 Completion & Transition

Architecture Design 完成，意味着系统架构、工程基础设计、架构约束和演进策略已形成可评审基线，并获得用户/负责人确认；不代表需求、详细技术设计、工程初始化、实施或发布已经完成。

- 默认在架构设计完成后停止，汇报基线状态、已确认架构/工程基础/约束、证据/验证、风险/未决事项和建议下一步。
- 用户未明确授权时，询问下一步；不自动进入需求、技术设计、工程初始化或实施。
- 后续阶段根据 Scenario 选择：需要明确功能范围时进入 [Requirement Definition](../requirement/WORKFLOW.md)；已有明确需求/SPEC 时进入 [Technical Design](../technical-design/WORKFLOW.md)；小范围改动可跳过 Architecture Design 并说明原因。
- 已确认架构作为 Requirement、Technical Design、Implementation 和 Verification 的系统级约束；系统边界、关键质量属性、技术选型、工程基础或数据所有权变化时，返回 Architecture Design 确认并更新基线。
- 架构约束不合理或无法实施时，下游记录变更请求、影响和证据，返回 Architecture Design 修订；不允许下游静默改变。
- Greenfield 的架构基线是后续 [Engineering Initialization Scenario](../../scenarios/engineering-initialization.md) 的输入；工程初始化通过现有 Implementation Planning、Implementation、Verification 和 Consolidation 组合完成，不新增独立 Workflow。Brownfield 的迁移/改造通过 Requirement、Technical Design 和 Implementation Planning 按渐进策略推进，不强制推倒重来。
- 核心领域语义变化返回 Domain Design；需求范围/验收变化返回 Requirement Definition；下游不得静默修改。
- 架构基线确认不等于工程初始化授权、实施授权或发布授权；实施、发布和权限变更按项目规则取得明确授权。
