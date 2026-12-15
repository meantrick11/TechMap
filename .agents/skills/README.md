# Skill 说明

Skill 是项目内的专业能力资源，提供方法、判断依据或专业产出；它不承载具体项目的产品事实，也不决定最终交付文档结构。最终交付标准由项目模板和 Workflow 决定。

## 当前项目 Skill

[techmap-knowledge](techmap-knowledge/SKILL.md) 用于 TechMap 内容的领域研究、遗漏发现和增量复核，由 [Universe Knowledge](../workflows/universe-knowledge/WORKFLOW.md) 编排。

| Skill | 能力 | 使用条件 |
|---|---|---|
| [writing-prds](writing-prds/SKILL.md) | 问题陈述、成功标准、范围/非范围、PRD 清晰性 | 早期问题/范围收敛、PRD 表达检查；1-Pager 只作工作稿 |
| [brainstorming](brainstorming/SKILL.md) | 协作探索、开放问题、复述、候选方向 | 需要发散/设计对话时；只借探索方法，不执行其设计文档/实施硬门禁 |
| [grilling](grilling/SKILL.md) | 决策树、frontier、压力测试 | 高不确定性或用户要求压测时；不替代默认的一次一个高影响问题 |
| [domain-modeling](domain-modeling/SKILL.md) | 术语挑战、规范词、领域场景、ADR 判断 | 术语/领域对象/边界不清时；识别并澄清领域概念、术语及规则，已确认的长期认知按照项目上下文更新规则归并 |
| [plantuml-skill](plantuml-skill/SKILL.md) | 正式 UML 时序/状态/类/活动图、C4 架构图 | 需要正式 UML/C4 表达时；依赖 Java/Python/Graphviz，首次可能下载 jar |
| [flow-diagram](flow-diagram/SKILL.md) | 业务流程/架构/时序图、语义模式、视觉检查、导出 | 复杂流程图/需要实际视觉审查时；依赖 Node/npm 和隔离 runtime，较重 |
| [interactive-graph-visualization](interactive-graph-visualization/SKILL.md) | 可探索 HTML/SVG 关系图；节点聚焦、上下游/下游、路径流动 | 静态 Mermaid/PlantUML 不足以表达复杂关系/多角色交互时；输出 `assets/diagrams/*.html` |
| [review-mermaid-relations](review-mermaid-relations/SKILL.md) | Mermaid 模块架构、业务关联、ER/数据关系、状态图评审 | 用 Mermaid 画此类图后，检查关系语义、图例、现状/目标和可读性 |
| [review-sequence-diagram](review-sequence-diagram/SKILL.md) | Mermaid 时序图评审 | 用 Mermaid 画时序后，检查参与者、主路径、分支、异步和失败回写 |
| [prototype](prototype/SKILL.md) | UI/逻辑 throwaway 原型 | 需要验证状态模型/交互方向时；不进入生产代码 |

## Discovery 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [continuous-discovery](continuous-discovery/SKILL.md) | 持续发现、需求与解决方案区分、用户接触、真实痛点 | 建立持续探索习惯、判断问题是否真实时；播客洞察只作方法参考 |
| [customer-interviews](customer-interviews/SKILL.md) | 访谈设计、因果触发器、反证、直接观察 | 需要真实用户研究时；访谈需用户授权/参与，不伪造 |
| [idea-validation](idea-validation/SKILL.md) | 核心假设、低 fidelity 原型、证据化验证 | 需要低成本验证方向时；模拟/示意验证需标注 |
| [define-problem-statement](define-problem-statement/SKILL.md) | 问题框定、用户影响、业务背景、成功标准 | 初始想法需要明确问题时 |
| [define-jtbd-canvas](define-jtbd-canvas/SKILL.md) | Jobs to Be Done 功能/情感/社会维度 | 需要理解用户动机和任务时 |
| [define-opportunity-tree](define-opportunity-tree/SKILL.md) | 结果→机会→候选方案树 | 需要从目标结果发现机会、避免 solution-first 时 |
| [discover-competitive-analysis](discover-competitive-analysis/SKILL.md) | 3-5 个竞品能力/定价/定位、2x2 图和差异化建议 | 需要竞品/市场定位研究时；来源必须可追溯 |

Discovery 还复用已有 `brainstorming`、`writing-prds`、`grilling`、`prototype`、图表和 `technical-writing`。Dean Peters Product-Manager-Skills 因 CC BY-NC-SA 4.0 未复制；BMAD 的分析/头脑风暴/深度研究依赖 runtime，未安装，仅作方法参考。

## Product Definition 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [product-vision](product-vision/SKILL.md) | 产品愿景、未来状态、战略叙事 | 需要定义产品长期方向和愿景时 |
| [defining-product-strategy](defining-product-strategy/SKILL.md) | 战略诊断、取舍和行动 | 需要把愿景转化为产品战略时 |
| [positioning](positioning/SKILL.md) | 竞争替代、价值驱动、目标细分、品类定位 | 需要明确产品定位和差异化时 |
| [roadmap-prioritization](roadmap-prioritization/SKILL.md) | 路线图、优先级、MVP/资源分配 | 需要产品能力优先级和演进路线时 |
| [north-star-metrics](north-star-metrics/SKILL.md) | 北极星指标、输入指标、质量护栏 | 需要产品级成功指标时 |
| [discover-journey-map](discover-journey-map/SKILL.md) | 用户旅程阶段、触点、情绪、痛点和关键时刻 | 需要核心用户旅程/体验地图时；无研究信号不得编造 |

Product Definition 还复用 `writing-prds`、`define-problem-statement`、`define-jtbd-canvas`、`define-opportunity-tree`、`discover-competitive-analysis`、`brainstorming`、`grilling`、`prototype`、`interactive-graph-visualization`、`flow-diagram` 和 `technical-writing`。产品能力地图、功能架构和信息架构没有找到足够成熟的独立 Skill，使用原生产品设计加图表表达，不批量编写低质量 Skill。

## Domain Design 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [domain-modeling](domain-modeling/SKILL.md) | 术语挑战、边界案例、术语/决策维护 | 需要挑战领域语言或记录重要决策时；输出遵循 `docs/domain/` |
| [ddd-ubiquitous-language](ddd-ubiquitous-language/SKILL.md) | 统一语言、同义词/多义词、术语一致性 | 建立/审计领域共享语言时 |
| [ddd-event-storming](ddd-event-storming/SKILL.md) | Event Storming、事件流程、热点和领域发现 | 需要协作式领域发现时；按复杂度裁剪 |
| [ddd-bounded-context](ddd-bounded-context/SKILL.md) | 限界上下文、模型/语言边界 | 需要判断概念/模型边界时 |
| [ddd-context-mapping](ddd-context-mapping/SKILL.md) | 上下文依赖/协作/概念映射 | 需要表达上下文关系和转换时 |
| [ddd-subdomain-classification](ddd-subdomain-classification/SKILL.md) | 核心/支撑/通用子域分类 | 需要判断建模投入和领域重点时 |
| [ddd-entity](ddd-entity/SKILL.md) | 实体身份、生命周期、属性区分 | 需要区分实体与值/概念时 |
| [ddd-domain-event](ddd-domain-event/SKILL.md) | 业务事件、状态变化、跨对象协作 | 需要建模领域事件时 |
| [ontology](ontology/SKILL.md) | Stanford 7-step ontology、概念层级、属性、约束 | 需要系统化概念/分类建模时；TypeScript 映射不用于技术设计 |
| [architecture-patterns](architecture-patterns/SKILL.md) | DDD/分层/边界模式参考 | 需要模式参考时；不把模式当作既定技术架构 |

Domain Design 还复用 `brainstorming`、`grilling`、`interactive-graph-visualization`、`flow-diagram`、`plantuml-skill`、`technical-writing` 和 ADR。战术 DDD 的 aggregate/value object/repository/domain service 等未默认安装；如业务语义需要再按后续技术设计评估，避免提前固化代码结构。

知识型建模覆盖检查：`ontology` 提供 competency questions、类/层级、类型/实例、属性、约束、逆/传递关系等主方法；`domain-modeling` 提供术语挑战和决策纪律；DDD Skills 覆盖行为/边界。多重归属、对称关系、定义域/值域、时间有效性和关系约束由 [Domain Design Workflow](../workflows/domain-design/WORKFLOW.md) 的检查表补充，未发现需要新增的成熟独立 Skill；不安装低采用率或重复能力的 Skill。完整 Ontology/OWL/推理引擎不是项目默认要求。

## Architecture Design 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [architecture-patterns](architecture-patterns/SKILL.md) | Clean/Hexagonal/DDD、分层、依赖方向和重构边界 | 需要系统结构/边界模式参考时；不强行套用 |
| [ddd-bounded-context](ddd-bounded-context/SKILL.md)、[ddd-context-mapping](ddd-context-mapping/SKILL.md) | 领域边界、上下文依赖/协作/概念映射 | 需要把领域边界映射为系统边界或集成关系时；概念边界不等于服务拆分 |
| [codebase-design](codebase-design/SKILL.md)、[api-and-interface-design](api-and-interface-design/SKILL.md) | 模块职责、seam、接口方向和关键契约约束 | 需要模块/接口架构约束时；详细 API 字段留给 Technical Design |
| [codebase-onboarding](codebase-onboarding/SKILL.md)、[change-impact](change-impact/SKILL.md) | 现有代码/系统结构和影响分析 | 有现状系统、跨模块/数据/部署影响时 |
| [architecture-decision-records](architecture-decision-records/SKILL.md) | ADR、候选方案、取舍和后果 | 重大/难回退架构决策；普通细节不强制 ADR |
| [grilling](grilling/SKILL.md)、[brainstorming](brainstorming/SKILL.md) | 质量属性/候选架构/失败场景压测 | 需要压力测试架构取舍时 |
| [stride-analysis-patterns](stride-analysis-patterns/SKILL.md)、[threat-mitigation-mapping](threat-mitigation-mapping/SKILL.md) | 系统级威胁建模、安全控制映射 | 需要安全/隐私架构分析时；不替代渗透测试 |
| [performance-optimization](performance-optimization/SKILL.md)、[observability-and-instrumentation](observability-and-instrumentation/SKILL.md) | 性能架构、容量、日志/指标/追踪策略 | 需要性能/可观测性架构约束时；实现细节留给后续阶段 |
| [ci-cd-and-automation](ci-cd-and-automation/SKILL.md)、[shipping-and-launch](shipping-and-launch/SKILL.md) | 部署拓扑、环境、发布/回滚约束 | 需要部署/运行约束时；不替代 Delivery |
| [plantuml-skill](plantuml-skill/SKILL.md)、[flow-diagram](flow-diagram/SKILL.md)、[interactive-graph-visualization](interactive-graph-visualization/SKILL.md) | C4/UML、关键流程、依赖/可探索关系图 | 需要架构视图时；按需选择 |
| [review-mermaid-relations](review-mermaid-relations/SKILL.md)、[review-sequence-diagram](review-sequence-diagram/SKILL.md) | 模块/依赖/时序图评审 | 检查方向、分支、失败路径和可读性 |
| [technical-writing](technical-writing/SKILL.md)、[writing-design-docs](writing-design-docs/SKILL.md) | 架构文档、评审说明、ADR 写作 | 编写架构文档/评审时；项目模板优先 |

**专业能力覆盖检查（Architecture Design）**

| 能力 | 现有覆盖 | 处理 |
|---|---|---|
| Architecture Trade-off Analysis | ADR、grilling、brainstorming + 原生质量属性场景/ATAM 风格走查 | Workflow 原生执行；不新增专门 Skill |
| Technology Selection | 原生候选比较 + ADR + architecture-patterns | Workflow 原生执行；不绑定技术栈 |
| Data Architecture | database-schema-designer 覆盖 schema/约束/索引；数据所有权/一致性由原生分析 | 系统级数据边界在架构阶段，物理 schema 留给 Technical Design |
| Modular Architecture | architecture-patterns、codebase-design、ddd-bounded-context | 直接复用；无需新 Skill |
| Engineering Foundation Design | ci-cd-and-automation、测试 Skills、observability、原生仓库/工程结构设计 | 分散覆盖 + Workflow 清单；不新增低质量 Skill |
| Repository Structure | codebase-onboarding 分析现状；原生设计 | Workflow 原生执行；不绑定具体目录模板 |
| Testing Architecture | test-driven-development 测试金字塔、e2e-testing-patterns、webapp-testing | 覆盖测试分层/策略；具体测试留给后续阶段 |
| Architecture Fitness Functions | 原生约束设计；实施阶段用 CI/静态分析/架构测试实现 | 架构阶段定义约束和验证信号，不执行自动化 |

质量属性场景、ATAM 风格走查、架构权衡和视图选择由 [Architecture Design Workflow](../workflows/architecture-design/WORKFLOW.md) 原生执行；当前未发现需要安装的成熟独立架构设计过程 Skill。C4 由 `plantuml-skill` 覆盖；`softaworks/agent-toolkit` 的 `c4-architecture`（MIT，2.7k stars）经评估主要提供 Mermaid C4 语法，与现有图表能力重复，未安装。外部架构 Trade-off/Fitness Function/工程基础专用 Skill 候选采用度、许可或适用性不足，未引入；不提前安装特定技术栈 Skills。

## Technical Design 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [codebase-onboarding](codebase-onboarding/SKILL.md) | 代码库结构、技术栈、入口与关键文件探索 | 有现有代码时；依赖 Python 3 运行分析脚本；无代码时说明 greenfield/部分实现 |
| [change-impact](change-impact/SKILL.md) | 代码/数据/接口/配置/测试/部署/迁移/回滚影响分析 | 跨模块、公共接口、数据迁移、认证或高风险改动；只读证据优先，未知标 `unverified` |
| [codebase-design](codebase-design/SKILL.md) | 深模块、接口、seam、可测试性设计 | 模块边界、复用/改造判断、接口设计时 |
| [architecture-patterns](architecture-patterns/SKILL.md) | Clean/Hexagonal/DDD、模块分层与依赖方向 | 需要架构模式/边界分析时；不强行套用 |
| [api-and-interface-design](api-and-interface-design/SKILL.md) | REST/GraphQL/模块接口契约、错误、分页、幂等、兼容性 | 新增/修改公共或跨模块接口时 |
| [database-schema-designer](database-schema-designer/SKILL.md) | 表、字段、约束、索引、关系、迁移设计 | 需要数据库/数据模型设计时；数据库类型按项目实际 |
| [architecture-decision-records](architecture-decision-records/SKILL.md) | ADR、技术取舍、替代方案与后果记录 | 重大/难回退技术选择；普通细节不强制 ADR |
| [technical-writing](technical-writing/SKILL.md) | 技术文档结构、事实与来源规则、写作检查 | 编写 SPEC/设计评审/技术说明；项目版本与文档约定优先 |
| [writing-design-docs](writing-design-docs/SKILL.md) | 设计文档/评审文档骨架、Why & What、完整性检查 | 需要写设计评审文档或方案说明时；依赖 technical-writing |

`technical-writing` 的“不在文档内维护 changelog/last updated”等规则与项目文档版本约定冲突时，以项目模板和交付约定为准；只采用其结构、事实与完整性规则。

## Implementation Planning 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [planning-and-task-breakdown](planning-and-task-breakdown/SKILL.md) | 任务拆解、依赖图、垂直切片、并行机会、检查点、任务结构 | 从 SPEC/工程变更拆任务时；默认 `tasks/plan.md`/`tasks/todo.md` 路径由项目 `plan.md`/`tasks/<task-id>.md` 覆盖；文件数/任务数只作参考，不作为硬指标 |

计划编写还参考 Superpowers `writing-plans`、Spec Kit `tasks`、Codex ExecPlans、Compound Engineering `ce-plan` 的方法；这些未作为项目 Skill 安装，原因见 [来源索引](SOURCES.md)。

## Implementation 执行与测试能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [test-driven-development](test-driven-development/SKILL.md) | TDD 红绿重构、测试金字塔、测试场景/用例设计、单元/组件/API 测试模式 | 实现可测试业务逻辑、修复缺陷或需要回归用例时；不强制所有任务采用 TDD；测试框架和命令从项目实际工程读取 |
| [incremental-implementation](incremental-implementation/SKILL.md) | 薄垂直切片、逐步实现与验证、范围控制、回滚友好 | 多文件/较大任务、从计划取任务、需要小步验证时；commit 步骤按项目版本控制规则执行 |
| [systematic-debugging](systematic-debugging/SKILL.md) | 根因调查、假设/验证、根因修复、防御纵深、条件等待 | 测试失败、构建失败、运行时异常或行为不符预期时；修复前必须完成根因调查 |
| [verification-before-completion](verification-before-completion/SKILL.md) | 完成前新鲜验证、命令输出核对、证据优先 | 声明任务/Feature 完成、修复或通过前；不能以旧结果或推测代替验证 |
| [code-review-and-quality](code-review-and-quality/SKILL.md) | 正确性/可读性/架构/安全/性能五轴审查、自审与独立审查、变更与依赖审查 | 任务完成、合并前、复杂或高风险变更；独立审查可由其他 Agent/人类执行，无法独立审查时说明 |

测试和审查 Skill 只提供方法，不规定技术栈；具体测试框架、命令、目录和工程规范从项目上下文加载。TDD Skill 的浏览器 DevTools 部分依赖 `browser-testing-with-devtools`（未安装），浏览器验证使用已引入的 `webapp-testing`。

## Verification 专业测试能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [webapp-testing](webapp-testing/SKILL.md) | Playwright 本地 Web 应用测试、DOM/控制台/网络检查、截图、服务器生命周期 | 需要真实浏览器验证 UI/交互/前端行为时；依赖 Python Playwright + Chromium；不覆盖 API/安全/性能 |
| [e2e-testing-patterns](e2e-testing-patterns/SKILL.md) | E2E/集成测试设计、视觉回归截图、可访问性、fixtures、flaky 测试调试 | Feature 级 E2E、跨页面流程、视觉回归、测试数据准备；示例偏 Playwright/Cypress |
| [sast-configuration](sast-configuration/SKILL.md) | Semgrep/SonarQube/CodeQL 等 SAST 配置、规则和 CI 集成 | 需要安全测试/静态扫描时；工具安装和 CI 属于项目环境，不替代 DAST/渗透测试 |
| [stride-analysis-patterns](stride-analysis-patterns/SKILL.md) | STRIDE 威胁建模、安全测试场景设计 | 高风险/安全相关 Feature 需要系统化威胁分析时 |
| [threat-mitigation-mapping](threat-mitigation-mapping/SKILL.md) | 威胁到缓解措施映射、安全验证覆盖 | 需要把威胁转化为控制项和测试覆盖时 |
| [performance-optimization](performance-optimization/SKILL.md) | 性能测量、瓶颈定位、修复验证、回归防护；Core Web Vitals/后端/查询 | 有性能要求或怀疑回归时；Lighthouse/DevTools/APM 从项目加载，负载测试工具由项目决定 |

Test Design 由 `test-driven-development` 的测试金字塔/测试模式和 `e2e-testing-patterns` 的场景设计共同覆盖；API Contract Testing 使用现有 `api-and-interface-design` 加项目契约工具；没有为每种测试类型强行增加一个 Skill。

## Delivery 与 Consolidation 能力

| Skill | 能力 | 使用条件 |
|---|---|---|
| [shipping-and-launch](shipping-and-launch/SKILL.md) | 发布准备、预发布检查、分阶段发布、监控、回滚策略 | 应用/服务/企业系统发布；按交付模式和风险裁剪 |
| [ci-cd-and-automation](ci-cd-and-automation/SKILL.md) | CI/CD 质量门禁、测试/构建流水线、部署策略、环境管理 | 代码合并、包/服务发布；CI 平台由项目提供 |
| [observability-and-instrumentation](observability-and-instrumentation/SKILL.md) | 日志、指标、追踪、告警、发布后可观测性 | 生产/服务发布后验证；监控平台和 APM 由项目提供 |
| [changelog-automation](changelog-automation/SKILL.md) | Keep a Changelog、发布说明、版本记录 | 开源发布、包/SDK/库发布、服务版本说明 |
| [database-migration](database-migration/SKILL.md) | Schema/数据迁移、零停机、回滚 | 发布涉及数据库变更时；ORM/数据库工具由项目提供 |

Consolidation 优先复用 `technical-writing`、`architecture-decision-records`、`change-impact`、`domain-modeling`、`codebase-onboarding` 和项目上下文协议；研究过 Compound Engineering `ce-compound`，但其 `solutions/` 学习库和自动写入边界与本项目“更新已有权威文档、不新建知识库”冲突，未安装。

## 使用原则

- **原生优先**：能高质量完成的分析、写作、Mermaid 图，不强行调用 Skill。
- **不要求全用**：按当前缺口选择能力；不要求每种图都生成。
- **项目模板优先**：Skill 内部模板是工作资源，最终文档遵循对应阶段的[项目模板](../templates/README.md)。
- **限制已知冲突**：`brainstorming`、`grilling`、`domain-modeling`、`prototype` 的默认流程不完全适配本阶段，使用条件和限制见 [来源索引](SOURCES.md)。
- **本地 Visualization 资产**：`interactive-graph-visualization`、`review-mermaid-relations`、`review-sequence-diagram` 来自用户本地 Engineering-playbook，目录内没有 LICENSE；按用户授权在项目内使用，不应当作可再分发的第三方 Skill。
- **保留来源**：上游仓库、commit、许可、依赖、未引入原因和未解决能力缺口统一记录在 [SOURCES.md](SOURCES.md)。

## 维护

- 优先复用/升级上游 Skill，不自行改写；需要适配时在 Workflow 或 SOURCES 中记录限制，不复制成一套新 Skill。
- 新增 Skill 仅在反复出现、原生能力确实不足时进行；不批量生成低质量 Skill。
- 新增或删除 Skill 时同步更新本文件、[SOURCES.md](SOURCES.md)、相关 Workflow 引用和 [AGENTS.md](../../AGENTS.md)。
