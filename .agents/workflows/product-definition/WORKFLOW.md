# Product Definition Workflow V0.1

> 状态：V0.1 冻结版（2026-11-30），待真实验证。把 Discovery 已确认的问题、用户/机会、价值和证据转化为具有完整结构的产品构想，明确产品是什么、如何组织、如何运行、如何提供价值以及如何演进；不提前编写详细功能需求、领域模型、软件架构或技术选型。

## 1. Purpose & Deliverables

Discovery 解决问题、机会和证据；Product Definition 将这些认知转化为产品顶层设计；Requirement Definition 再负责具体功能的详细需求。

Product Definition 应形成可评审、可确认的产品定义：产品愿景、战略、定位、目标用户、产品原则、产品能力地图、产品功能架构与模块划分、信息架构、核心用户旅程、产品运行机制、概念原型、MVP/演进路线、成功指标、关键假设和风险。

本阶段不编写详细功能规格、字段/规则/状态、接口或数据模型，不建立正式领域模型、软件架构或技术选型。产品功能架构不等于软件技术架构，产品能力不等于具体功能需求。

### 主要交付物

| 产物 | 路径 | 说明 |
|---|---|---|
| Product Definition | `work/active/<工作项 ID>/product-definition.md`（按需） | 愿景/战略/定位、用户/价值、原则/范围、能力地图/功能架构、IA/旅程/运行机制、MVP/路线、指标/假设、评审与交接 |
| 产品长期文档 | `docs/product/` 对应权威文档 | 已确认的产品定位、价值、边界、原则和顶层结构 |
| 决策记录 | `docs/decisions/decision-log.md` 及 ADR（按需） | 已确认的产品方向/结构取舍 |
| 待决/验证事项 | `docs/discovery/open-questions.md`、`docs/discovery/validation-plan.md` | 仅跨工作项长期未决的产品定义问题和验证计划；当前工作项问题留在工作项 |
| 图表/原型 | `assets/diagrams/`、`assets/prototypes/`（按需） | 能力地图、功能架构、IA、旅程、流程图、概念原型 |
| 工作项状态 | `work/active/<工作项 ID>/index.md`（如有工作项） | 阶段、产品定义状态、待确认和下一步 |

Product Definition 优先复用 Discovery 产物和现有 `docs/product/` 文档；不为每次定义新建第二套产品知识库。没有正式工作项时，不强制创建空工作项或更新 `index.md`。

## 2. Required Context

按项目 [AGENTS.md](../../../AGENTS.md)、[上下文协议](../../context-protocol.md)、[文档地图](../../../docs/README.md)和[工作区说明](../../../work/README.md)读取：

- Discovery Record、已确认项目认知、用户确认、方向决策、证据状态和未解决问题。
- `docs/product/` 当前产品定位、价值、边界和产品原则。
- `docs/design/` 现有交互/体验约定（如有），用于保持产品体验原则一致。
- `docs/discovery/open-questions.md`、`validation-plan.md` 的待决/验证事项。
- `docs/decisions/decision-log.md` 中与产品方向相关的决策。
- 用户对目标用户、价值、范围、产品形态和演进策略的确认和约束。
- 现有市场/竞品研究、用户证据、能力假设和技术可行性信息。
- 已有的产品能力地图、信息架构草图、用户旅程、概念原型或初步技术可行性分析（如有）。

只加载当前产品定义所需的材料；不要求完整 Requirement、SPEC、Plan、Task、Verification、Delivery 链。Discovery 未确认的内容不能因进入本阶段自动成为事实。

## 3. Workflow

按产品定义成熟度循环推进，可回退到 Discovery 补充证据或重新框定问题。六个环节可交错、循环和裁剪。

| 环节 | 工作目标 | 必要工作 | 预期结果 |
|---|---|---|---|
| **1. 上下文与认知接收** | 判断 Discovery 是否足以支持产品顶层设计 | 核对已确认问题/用户/机会、用户确认、方向决策和证据状态；确认产品定义范围、约束和缺口；区分用户确认与证据验证 | 产品定义输入清单、证据强度、缺口/阻塞 |
| **2. 产品愿景与战略定位** | 定义产品长期方向、战略选择和定位 | 形成产品愿景/未来状态；诊断关键挑战、战略取舍和行动；明确目标细分、竞争替代、价值驱动和品类定位；提出产品原则；研究成熟产品模式/替代方向 | 愿景、战略、定位、价值主张、产品原则 |
| **3. 产品能力与结构设计** | 定义产品由哪些能力和模块组成 | 建立产品能力地图；划分产品功能架构和产品模块；定义模块职责/边界/交互；形成信息架构（内容/功能组织、导航、层级）；只到产品结构层，不进入软件架构 | 能力地图、功能架构、产品模块、信息架构 |
| **4. 产品体验与运行机制** | 定义用户如何体验产品、产品如何运行 | 设计核心用户旅程/关键场景；描述产品整体运行机制和核心业务流程；用旅程图、流程图、信息架构图、概念原型表达；验证用户理解与关键交互假设 | 用户旅程、运行机制/核心流程、概念原型与体验原则 |
| **5. 产品范围与演进策略** | 定义 MVP、优先级和演进路线 | 确定 MVP 范围和最小产品价值闭环；评估能力优先级；形成产品演进路线；定义产品级成功指标；列出关键假设、风险、依赖和验证方式 | MVP、最小价值闭环、优先级、路线图、指标、假设/风险 |
| **6. 产品评审与基线** | 通过可视化/原型与用户评审并形成基线 | 与用户评审愿景、定位、能力结构、IA、旅程、运行机制、MVP 和指标；记录确认/修改/暂缓；更新 docs 和决策记录；形成产品定义基线；准备后续阶段上下文 | 产品定义基线、评审/确认记录、文档更新、后续阶段交接 |

### Human-Agent 协作设计

- 产品定义、能力结构、信息架构和关键取舍随 Human-Agent 讨论渐进式维护，不在所有问题解决后一次性生成文档。
- Agent 主动研究成熟产品模式、竞品结构、行业实践和替代方案，不只做用户想法的整理者。
- Agent 主动提出产品结构、能力划分、信息架构、旅程和候选方向，通过图表/原型与用户共同探索、讨论和修正。
- 用户确认产品方向和结构；Agent 负责把确认转化为结构化产品定义，并明确证据、假设和未决项。
- 允许循环、回退和裁剪；不要求每次填满全部图表或章节。每轮讨论后更新已确认部分，未确认部分保持草稿/待定。

### 产品结构 vs 技术架构

| 属于 Product Definition | 不属于 Product Definition |
|---|---|
| 产品能力地图、产品模块、功能架构、信息架构、用户旅程、运行机制、MVP、演进路线 | 软件分层、服务/API、数据库 Schema、部署拓扑、技术栈、详细功能字段/规则/状态 |

产品功能架构描述“产品由哪些能力/模块组成、如何协同提供价值”，不是软件技术架构；产品能力不是具体功能需求。

## 4. Resources

| 能力 | 项目资源 | 使用条件 |
|---|---|---|
| 产品愿景 | [product-vision](../../skills/product-vision/SKILL.md) | 需要定义长期愿景、未来状态和战略叙事时 |
| 产品战略 | [defining-product-strategy](../../skills/defining-product-strategy/SKILL.md) | 需要战略诊断、取舍和行动计划时 |
| 产品定位 | [positioning](../../skills/positioning/SKILL.md) | 需要目标细分、竞争替代、价值驱动和品类定位时 |
| 路线图/优先级 | [roadmap-prioritization](../../skills/roadmap-prioritization/SKILL.md) | 需要能力优先级、MVP 和演进路线时 |
| 产品指标 | [north-star-metrics](../../skills/north-star-metrics/SKILL.md) | 需要北极星指标、输入指标和质量护栏时 |
| 用户旅程 | [discover-journey-map](../../skills/discover-journey-map/SKILL.md) | 需要核心旅程、触点、情绪、痛点和关键时刻时；无研究信号不得编造 |
| 问题/价值 | [writing-prds](../../skills/writing-prds/SKILL.md)、[define-problem-statement](../../skills/define-problem-statement/SKILL.md) | 需要澄清问题、成功标准、范围/非范围时 |
| JTBD/机会 | [define-jtbd-canvas](../../skills/define-jtbd-canvas/SKILL.md)、[define-opportunity-tree](../../skills/define-opportunity-tree/SKILL.md) | 需要用户任务、机会和候选方向时 |
| 竞品/差异化 | [discover-competitive-analysis](../../skills/discover-competitive-analysis/SKILL.md) | 需要竞争替代和定位证据时 |
| 方向探索/压测 | [brainstorming](../../skills/brainstorming/SKILL.md)、[grilling](../../skills/grilling/SKILL.md) | 需要发散产品结构、替代方向或压测假设时 |
| 能力/功能/IA/旅程图 | [interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md)、[flow-diagram](../../skills/flow-diagram/SKILL.md)、原生产品设计 | 能力地图、功能架构、信息架构、旅程和运行机制可视化；产品结构层，不做软件架构 |
| 概念原型 | [prototype](../../skills/prototype/SKILL.md) | 需要验证产品形态、关键旅程或交互概念时；不进入生产代码 |
| 记录/决策 | [technical-writing](../../skills/technical-writing/SKILL.md)、[architecture-decision-records](../../skills/architecture-decision-records/SKILL.md) | 编写产品定义、评审记录或产品结构决策时 |
| 结构契约 | [Product Definition 模板](../../templates/product-definition.md) | 产品定义文档的结构标准；Skill 内部模板不替代 |

产品能力地图、功能架构和信息架构没有找到足够成熟的独立 Skill，使用原生产品设计加图表表达；不自行批量编写低质量 Skill。Dean Peters Product-Manager-Skills 因 CC BY-NC-SA 4.0 未复制；BMAD 方法依赖 runtime，仅作参考。

## 5. Quality Gate

| 检查项 | 通过条件 |
|---|---|
| Discovery 依据 | 已确认问题/用户/机会、方向决策、证据状态和未决问题已核对；未把假设直接升级为事实 |
| 愿景/战略/定位 | 愿景、战略诊断、取舍、目标细分、竞争替代、价值驱动和定位明确；无证据部分标为假设 |
| 目标用户/价值 | 目标用户/场景、核心问题/Job、价值主张和差异化明确；非目标用户/场景已说明 |
| 产品原则/范围 | 产品原则、In/Out Scope、非目标、约束和依赖明确 |
| 能力地图 | 产品能力地图覆盖核心价值闭环；能力有目标用户/Job、价值和优先级；未退化为功能清单 |
| 功能架构/模块 | 产品功能架构和模块划分清楚，模块职责/边界/交互合理；未写成软件技术架构 |
| 信息架构 | 内容/功能组织、导航、层级和关键入口清楚；与用户任务/旅程一致 |
| 用户旅程/运行机制 | 核心用户旅程、产品整体运行机制和核心业务流程可理解；图表/原型与文字一致 |
| MVP/演进 | MVP 范围、最小产品价值闭环、能力优先级和演进路线明确；优先级有依据 |
| 指标/假设/风险 | 产品级成功指标、关键假设、证据状态、风险、依赖和验证方式明确；用户确认与证据验证分开 |
| 评审/基线 | 用户已评审愿景、定位、结构、IA、旅程、运行机制、MVP 和指标；基线条件、已接受的非阻塞假设/风险明确 |
| 证据与确认分离 | 产品定义基线可以与市场/价值假设验证状态不同步；用户确认方向不等于证据验证，未验证内容标为假设/风险 |
| 交付物归属 | 已确认长期能力地图/功能架构/IA 随权威产品文档维护；探索性图表/原型留在工作项，不混为正式基线 |
| 交接准备 | Domain/Architecture/Requirement 所需的用户、价值、能力结构、IA、旅程、MVP、指标和未决假设已明确 |
| 边界与轻量 | 不进入详细功能/领域模型/软件架构/技术选型；不新增治理层级或第二套产品知识库 |

产品定义未获用户确认、能力结构/IA/旅程/MVP 存在关键缺口，或存在阻塞性假设/风险时，不得标记 Product Definition Baseline；可以标记 Draft/Blocked 并列出下一步。

允许在以下条件建立 **Product Definition Baseline**：产品结构、范围和关键取舍已获用户确认；剩余市场/价值假设被明确标为非阻塞、有 owner、验证方式和接受风险；后续阶段知道哪些是已确认定义、哪些仍是待验证假设。基线不等于市场/价值假设已验证。

## 6. Completion & Transition

### 6.1 产物与状态更新

- 按需完成 `product-definition.md`：愿景/战略/定位、用户/价值、原则/范围、能力地图/功能架构、IA/旅程/运行机制、MVP/路线、指标/假设、评审/交接。
- 产品定义、能力结构、IA 和关键取舍随讨论渐进维护；每轮只更新已确认或明确标记的部分，不等待一次性完整定稿。
- 已确认且长期有效的产品能力地图、功能架构和 IA 随 `docs/product/` 对应权威文档维护；探索性图表、候选结构和原型保留在工作项 `assets/`，不混为正式基线。
- 如已创建工作项，更新 `index.md`：产品定义状态、待确认事项和下一步；未创建工作项时不强制更新。
- 已确认产品认知更新到 `docs/product/` 对应权威文档；产品方向/结构取舍更新决策记录（如适用）。
- 仅跨工作项长期未决问题进入 `docs/discovery/open-questions.md`，跨工作项验证计划进入 `validation-plan.md`；当前产品定义特有的问题和假设留在工作项。
- 不强制创建产品定义总结之外的大量文档；详细需求和设计留给后续阶段。

### 6.2 Project Context Updates

- 产品愿景、定位、价值、边界、原则、能力结构、功能架构和 IA 的已确认部分更新到 `docs/product/` 的最小有效作用域；探索性图表/原型留在工作项。
- 产品方向/结构决策进入决策记录；未确认建议/假设留在工作项或待决问题。
- 不把用户确认方向写成已验证市场/价值；不把目标产品形态写成已实现能力。
- 产品定义基线可以与市场/价值假设验证状态不同步；已接受的非阻塞假设/风险需在基线中明确。
- 过程材料、图表、原型和未确认假设保留在工作项。

### 6.3 Completion & Transition

Product Definition 完成，意味着产品愿景/定位、用户/价值、原则/范围、能力结构、IA、旅程、运行机制、MVP/路线和指标已形成可评审定义，并获得用户确认；不代表详细需求、领域模型或软件架构已经确定。

- 默认在产品定义完成后停止，汇报基线状态、已确认内容、证据/假设、未决事项和建议下一步。
- 用户未明确授权时，询问下一步；不自动创建需求、领域模型或架构设计。
- 允许在产品结构/范围/关键取舍已获用户确认，剩余市场/价值假设被明确标为非阻塞、有 owner/验证方式/接受风险的情况下建立 Product Definition Baseline；基线不等于市场/价值已验证。
- 产品定义未获确认、存在阻塞性假设/风险或关键输入不足时，标记 Draft/Blocked，列出补充研究/决策，不伪装为基线。
- 后续阶段不硬编码为单一 Workflow：根据项目成熟度和 Scenario，将产品定义作为长期上下文交给 [Domain Design](../domain-design/WORKFLOW.md)、[Architecture Design](../architecture-design/WORKFLOW.md) 或 [Requirement Definition](../requirement/WORKFLOW.md)；具体阶段由用户和项目状态决定。
- 后续阶段未建设或未授权时，不自动创建临时流程绕过项目规范。

Product Definition 不等于详细需求、领域模型或软件架构；所有结论以用户确认和证据状态为准。
