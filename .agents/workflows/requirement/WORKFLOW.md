# Requirement Definition Workflow V0.4

> 状态：可执行，待真实需求验证。本版精简为交付物、上下文、工作环节、资源、质量门禁和交接；专业方法由项目 Skill、Template 和参考资源承担。

## 1. Purpose & Deliverables

与用户共同把原始想法、业务问题或功能方向，转化为一份可被产品、设计、研发、测试和后续 Agent 使用的需求文档。

### 主要交付物

遵循项目工作项管理规范，优先识别和复用已有工作项；普通探索性讨论不强制创建工作项。当需求需要持续维护、正式确认或跨会话恢复时，创建对应工作项。

| 产物 | 路径 | 说明 |
|---|---|---|
| 需求文档 | `work/active/<工作项 ID>/requirement.md` | 使用项目需求模板，随讨论渐进式创建和更新 |
| 工作项入口 | `work/active/<工作项 ID>/index.md` | 维护当前阶段、状态、待决事项、关联材料及下一步 |
| 图表 | `assets/diagrams/` | 按需保存图表源文件及渲染结果；简单 Mermaid 可直接内嵌正文 |
| 交互原型 | `assets/prototypes/` | 按需保存 HTML、原型及相关资源 |

`assets/` 路径均相对于当前工作项目录，按实际需要创建。

所有 Skills 产生的工作成果应遵循项目产物路径，不使用外部 Skill 默认的文档存放路径。

需求文档应说明：为什么做、为谁做、范围与非范围、业务与功能架构、关键流程、功能行为、规则、字段、状态、异常、验收、约束与未决项。技术实现方案、数据库/接口设计和任务拆解不在本阶段。

## 2. Required Context

按项目 [AGENTS.md](../../../AGENTS.md) 和[上下文协议](../../context-protocol.md)读取，不要求通读整个仓库：

- 用户原话、已确认决定、否定项和历史讨论。
- 相关产品、领域、发现、决策文档；注意“共识 / 暂定 / 待决 / 已验证”的状态。
- `docs/design/` 现有交互/体验约定（如有），用于页面、状态和交互要求保持一致。
- 已有系统、页面、数据、接口、旧需求、原型或参考资料。
- 已有工作项及 `index.md`；恢复已确认内容，避免重复提问。
- 相关角色、上下游系统、权限和外部约束。

先区分：哪些是用户说的、哪些是项目文档写的、哪些是 Agent 推断、哪些待确认。暂定领域规则可以约束设计，但不能自动升级为需求事实。

如已有已确认 Domain Design 或 Architecture Design，加载其术语、规则、边界和系统约束；需求不得静默改变核心领域语义、已确认的系统边界、工程基础或架构约束。发现核心规则、关系、生命周期、边界或架构约束需要变化时，记录变更请求并返回 Domain Design / Architecture Design 确认，不在需求中另建一套语义。

## 3. Workflow

按需求成熟度循环推进，可交错、回退和裁剪，不要求每次走满全部环节。

需求文档是持续演进的工作产物，而不是讨论结束后一次性生成的报告。在协作探索、业务分析和功能定义过程中，及时沉淀已经形成的认知、确认事项和待决问题。

图表、领域建模和交互原型等能力可以贯穿整个需求定义过程，用于辅助讨论、验证认知和表达需求，不局限于文档编制环节。例如 [interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md) 和 [prototype](../../skills/prototype/SKILL.md) 不只是文档编制工具，也能帮助用户与 Agent 在讨论过程中形成认知。

Agent 应主动分析、提出建议并选择合适的专业方法，不机械执行 Skill 或模板中的全部步骤。

| 环节 | 工作目标 | 必要工作 | 能力调用 | 预期结果 |
|---|---|---|---|---|
| **1. 上下文理解** | 确认问题在项目中的位置、约束和未知项 | 读取相关文档/系统/旧需求；建立事实与来源；识别角色、边界、风险和缺失信息 | 原生分析；术语或领域对象不清时用 [domain-modeling](../../skills/domain-modeling/SKILL.md) | 能复述问题、目标用户、当前替代方案和关键约束 |
| **2. 协作探索与需求定义** | 形成用户认可的问题、目标、范围和方向 | 区分问题/方案/目标；讨论场景与替代方案；提出取舍和推荐；记录假设与未决；确定本次不做什么 | [brainstorming](../../skills/brainstorming/SKILL.md) 做发散；[writing-prds](../../skills/writing-prds/SKILL.md) 收敛问题/成功/范围；需要压力测试时用 [grilling](../../skills/grilling/SKILL.md) | 用户认可的问题、目标、范围、关键方案和未决项 |
| **3. 业务分析与详细功能定义** | 把方向变成可实现、可测试的业务与功能设计 | 划分能力/模块；定义角色权限、端到端流程、数据对象、状态；逐功能明确行为、页面/字段、规则、异常、验收；按需画图 | 原生分析 + [domain-modeling](../../skills/domain-modeling/SKILL.md)；正式 UML/C4/状态/时序用 [plantuml-skill](../../skills/plantuml-skill/SKILL.md)；复杂流程/架构表达与视觉检查用 [flow-diagram](../../skills/flow-diagram/SKILL.md) | 模块边界、业务流程和功能详述足以支撑文档编制 |
| **4. 需求表达与文档编制** | 让五类读者都能独立阅读和使用 | 按项目模板组织章节与模块；统一术语；补必要图表/原型；区分已确认、假设和待确认；删除重复与无依据内容 | [项目需求模板](../../templates/requirement.md)；[plantuml-skill](../../skills/plantuml-skill/SKILL.md)/[flow-diagram](../../skills/flow-diagram/SKILL.md)；交互问题用 [prototype](../../skills/prototype/SKILL.md)；[writing-prds](../../skills/writing-prds/SKILL.md) 做清晰性检查 | `work/active/<工作项 ID>/requirement.md` 可供评审 |
| **5. 需求评审与确认** | 判断是否成立、完整、一致、可验收，并取得确认 | 从产品/设计/研发/测试/后续 Agent 视角评审；修正阻塞问题；向用户呈现关键取舍和未决项；记录确认版本与范围 | 原生多视角评审 + [writing-prds](../../skills/writing-prds/SKILL.md) 的 Review Checklist；图表用 [flow-diagram](../../skills/flow-diagram/SKILL.md) 的视觉检查或 [plantuml-skill](../../skills/plantuml-skill/SKILL.md) 的校验 | 无影响基线的阻塞；用户明确确认；可交接 |

裁剪原则：按模块数量、角色、跨系统程度和风险决定深度。小需求可以只写单模块、关键流程、主要规则和验收；复杂需求再补功能架构、状态、时序、ER、原型和非功能要求。Agent 说明裁剪理由，用户可覆盖。

## 4. Resources

项目内 Skill 均可按需调用，不要求每次全部使用。原生能力可以高质量完成的工作，直接用原生能力。

| 能力 | 项目资源 | 使用条件 |
|---|---|---|
| 产品需求定义 | [writing-prds](../../skills/writing-prds/SKILL.md) | 澄清问题、成功标准、范围/非范围、PRD 清晰性；其 1-Pager 是工作稿，不替代项目模板 |
| 协作探索 | [brainstorming](../../skills/brainstorming/SKILL.md) | 需要发散、候选方向和设计对话时。**只使用其探索/提问/复述方法；不要执行其设计文档和 writing-plans 硬门禁** |
| 需求澄清/压力测试 | [grilling](../../skills/grilling/SKILL.md) | 用户要求压测、决策树或高不确定性澄清时；默认仍按 Workflow 一次一个高影响问题，不机械整轮盘问 |
| 领域建模/术语 | [domain-modeling](../../skills/domain-modeling/SKILL.md) | 术语冲突、领域对象/边界不清时；识别并澄清领域概念、术语及规则，已确认的长期认知按照项目上下文更新规则归并 |
| UML/C4/状态/时序 | [plantuml-skill](../../skills/plantuml-skill/SKILL.md) | 需要正式 UML 时序、状态、类、活动图或 C4 架构图时；依赖 Java、Graphviz、Python；首次使用可能下载 PlantUML jar |
| 业务流程/架构表达与图表审查 | [flow-diagram](../../skills/flow-diagram/SKILL.md) | 复杂业务流程、架构图或需要实际视觉检查时；依赖 Node/npm，首次需准备其隔离 runtime；简单图用 Mermaid 即可 |
| 可探索关系图 | [interactive-graph-visualization](../../skills/interactive-graph-visualization/SKILL.md) | 静态 Mermaid/PlantUML 难以表达节点聚焦、上下游/下游、路径追踪或多角色交互时；输出 HTML/SVG 并链接回需求文档 |
| Mermaid 关系/架构/状态图评审 | [review-mermaid-relations](../../skills/review-mermaid-relations/SKILL.md) | 用 Mermaid 画模块架构、业务关联、ER、状态或现状/目标图后，检查关系语义、图例和可读性 |
| Mermaid 时序图评审 | [review-sequence-diagram](../../skills/review-sequence-diagram/SKILL.md) | 用 Mermaid 画时序后，检查参与者、主路径、分支、异步、失败回写和可读性 |
| 交互原型 | [prototype](../../skills/prototype/SKILL.md) | 需要验证逻辑/状态模型或 UI 方向时；只做 throwaway 原型，不进入生产代码 |
| 最终文档结构 | [项目需求模板](../../templates/requirement.md) | 所有正式需求文档的结构标准；Skill 内部模板不替代它 |
| 项目事实 | [docs/](../../../docs/README.md) | 产品、领域、发现、决策的权威来源 |

来源、commit、许可、依赖和使用限制见 [Skills 来源索引](../../skills/SOURCES.md)。图表只在帮助理解时使用；不要求每种图都生成。

**能力调用约束：** 外部 Skills 提供专业方法和执行能力，但其内置的工作流、默认产物路径、Git 操作和后续阶段不能覆盖当前项目规范。存在冲突时进行必要适配；无法安全适配时停止使用该 Skill。

Agent 根据实际问题选择能力，不强制调用全部 Skills。涉及图表和原型时，应检查其实际渲染效果、可用性及与需求正文的一致性。

## 5. Quality Gate

按最终读者判断文档是否可用：

| 读者 | 必须能回答 |
|---|---|
| 产品经理 | 问题、目标、范围、价值、优先级和未决取舍是否清楚？ |
| 设计师 | 用户流程、页面状态、字段、交互反馈和异常表现是否足够设计？ |
| 研发 | 行为、规则、数据、状态、集成边界和约束是否足够设计和估算？ |
| 测试 | 主路径、边界、异常、权限、并发和重试是否足够设计用例？ |
| 后续 Agent | 不看对话能否理解背景、术语、模块、规则和未决项？ |

建立基线前：

- 不存在影响需求成立或验收的未解决阻塞；可延期事项及影响已明确。
- 用户明确确认当前版本和范围；沉默、对旧消息的赞同不构成确认。
- 文档、图表、未决项和工作项入口已更新，能直接交接给 Technical Design。

未满足时保持草案，不标记为已基线，不进入正式实施。

## 6. Completion & Transition

### 6.1 产物与状态更新

用户确认需求后：

- 完善需求文档，记录确认版本、时间、范围及保留事项。
- 检查相关图表、原型和资源是否与需求正文一致。
- 更新当前工作项 `index.md`，记录阶段完成状态、关联产物、剩余事项及建议下一步。

需求发生变化时，应同步更新受影响的功能、流程、规则、状态、字段、验收标准及图表。

### 6.2 Project Context Updates

阶段结束前，检查本次工作是否产生需要长期维护的项目认知；按[上下文协议](../../context-protocol.md)的写入与回流规则处理。

- 当前需求特有的信息保留在需求文档中。
- 已确认的长期产品认知、领域规则及重要决策，按项目上下文协议更新 `docs/` 中对应的权威文档；重要取舍同步 `docs/decisions/`（见[项目文档地图](../../../docs/README.md)）。
- 未确认的建议、假设和待决问题保留在当前工作上下文。
- 尚未实现的功能不得描述为系统当前已经具备的能力。
- 没有需要回流的长期认知时，不强制更新项目文档。

涉及产品定位、核心领域规则或重大项目约束的变化，必须经过相应确认。

### 6.3 Completion & Transition

需求定义完成，意味着需求文档已确认、相关产物与上下文已更新，并具备进入 Technical Design 的条件，不代表下一阶段已经启动。

- 默认在当前阶段完成后停止，汇报阶段成果、产物路径、项目文档更新情况及剩余事项。
- 用户未明确授权后续阶段时，询问是否进入 Technical Design。
- 用户已明确要求进入下一阶段或执行完整研发 Scenario 时，在授权范围内继续推进，无须重复询问，但仍须满足后续阶段的进入条件和必要质量门禁。

需求基线确认不等于技术设计或编码授权。

进入 Technical Design 时，加载当前需求文档、相关图表、约束、验收标准及未决事项，不重复生成已有内容。按 [Technical Design V0.1](../technical-design/WORKFLOW.md) 执行；其设计基线确认后，可继续进入 [Implementation Planning V0.1](../implementation-plan/WORKFLOW.md)。未建设的后续阶段不得声称已经执行。
