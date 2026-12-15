# Project Context：项目文档地图

`docs/` 保存跨工作项仍需持续使用的项目认知、约束与设计依据，按知识职责组织。TechMap 已登记模板采用决策（ADR-001）并归并旧版设计基线 V0.1（ADR-002）：已有产品定义基线（定位、用户、范围、能力地图）、产品愿景、领域概念基线、待决问题和验证计划；尚无架构、技术选型和业务代码。目录存在不代表阶段已完成。

项目认知从[TechMap认知体系总览](cognition-overview.md)进入，按六个认知层面及五模型查找权威定义。该总览是导航，不是软件架构。

建设先读[范围与暂缓依据](domain/construction-strategy.md#第一版建设边界)。长期认知保留已确认的基线、适用规则和边界。试放、复盘与阶段计划留在工作记录中。

创建权威文档后，把入口链接补入下表对应行。本表是 `docs/` 的发现入口和导航视图，不在各目录另建第二份索引，也不另立执行规则；具体读写边界、质量门禁和产物路径以对应 Workflow、Context Protocol 和 `docs/standards/README.md` 为准。

## 1. 知识地图

| 目录 | 维护什么 | 入口与创建时机 |
|---|---|---|
| `product/` | 产品愿景、定位、价值、目标用户、范围、原则，以及已确认的能力地图、功能架构和信息架构 | 首个已确认产品基线出现时按主题创建，如 `vision.md`、`positioning.md`、`capabilities.md`；在本行登记入口。当前：[vision.md](product/vision.md)（价值及认知目标）、[positioning.md](product/positioning.md)（定位/用户/原则/范围，2026-12-01 已确认）、[capabilities.md](product/capabilities.md)（能力地图/产品职责分组，方向已确认） |
| `domain/` | 知识身份、聚合、语义关系、空间组织、观察及建设认知 | [universe-model.md](domain/universe-model.md)（概念协作）、[entity-system.md](domain/entity-system.md)（实体）、[aggregation-system.md](domain/aggregation-system.md)（知识聚合）、[relation-system.md](domain/relation-system.md)（真实语义）、[organization-system.md](domain/organization-system.md)（空间组织）、[observation-system.md](domain/observation-system.md)（当前可见组织）、[统一知识体系建设指南](domain/construction-strategy.md)（领域建设、实体补充及聚合调整必读）；定义和共识不等于完整领域基线冻结 |
| `architecture/` | 系统上下文、边界、结构、关键机制、质量属性约束、部署运行方式和关键架构视图 | 首个已确认架构基线出现时创建，如 `overview.md`、`system-context.md`、`deployment.md`；在本行登记入口 |
| `modules/` | 已确认的模块职责、接口约定、依赖规则和复用边界 | 首个已确认模块约定出现时创建，可按模块分文件或使用 `module-map.md`；在本行登记入口 |
| `standards/` | 项目适用的工程、测试、构建、安全、依赖、配置、Git、发布等长期标准 | 已有[规范索引](standards/README.md)；项目专属标准确认后新增文件并在索引登记，通用基线不重复复制 |
| `design/` | 视觉、交互及认知连续性 | [体验原则](design/experience-principles.md)维护目标和决策边界；[技术宇宙体验建设指南](design/universe-experience-guide.md)提供连续探索、聚合转化、关系与详情的参考做法和复验路径 |
| `discovery/` | 跨工作项长期未决问题和需要持续跟踪的验证计划 | 首个跨工作项问题出现时创建 `open-questions.md`；首个跨工作项验证计划出现时创建 `validation-plan.md`；文件缺失表示没有已登记项。当前：[open-questions.md](discovery/open-questions.md)（Q01-Q12，待决）、[validation-plan.md](discovery/validation-plan.md)（V01–V11，Round 02方向阶段通过，真实用户认知实验未执行） |
| `decisions/` | 重要决定、替代方案、依据和状态演变 | 已建立[决策索引](decisions/decision-log.md)（ADR-001：采用模板基线；ADR-002：归并旧版设计基线；D001-D033：初始设计、递归聚合、宏观与局部建设及认知同步）；新决策写入该索引，需要完整理由时按需创建 `ADR-<id>-<slug>.md` 并由索引链接 |

`product/`、`domain/`、`architecture/`、`modules/`、`design/` 的具体文件名由项目按知识边界决定；同一知识只在最小有效作用域维护一份。`discovery/` 与 `decisions/` 的固定文件名是跨 Workflow 的约定入口，缺失时按“尚未登记”处理，不创建空占位。

`decision-log.md` 每条至少包含 ID、日期、状态（提议/接受/被替代）、决策、理由与替代方案、受影响的权威文档；ADR 使用同一 ID 并由 decision-log 链接。`open-questions.md` 每条至少包含 ID、问题、影响、owner、状态和关闭/复查条件；`validation-plan.md` 至少包含假设/问题、验证方式、证据状态和触发条件。

## 2. Workflow 读取与产生

下表是导航视图，用于发现知识入口和主要读写关系；具体执行规则以对应 Workflow 为准，本表不建立第二套权威。

| 目录 | 读取这些知识的 Workflow | 产生或更新这些知识的 Workflow |
|---|---|---|
| `product/` | Discovery、Product Definition、Domain Design、Architecture Design、Requirement、Technical Design、Consolidation | Product Definition（主要）、Discovery、Requirement、Consolidation |
| `domain/` | Domain Design、Requirement、Architecture Design、Technical Design、Implementation、Verification、Consolidation | Domain Design（主要）、Consolidation；Requirement 等下游只在 Domain Design 确认后同步，不静默改写核心语义 |
| `architecture/` | Architecture Design、Requirement、Technical Design、Implementation Planning、Implementation、Verification、Delivery、Consolidation | Architecture Design（主要）、Technical Design、Consolidation |
| `modules/` | Architecture Design、Technical Design、Implementation Planning、Implementation、Verification、Consolidation | Architecture Design（主要）、Technical Design、Consolidation |
| `standards/` | Architecture Design、Technical Design、Implementation Planning、Implementation、Verification、Delivery、Consolidation | Architecture Design（建立）；Technical Design、Implementation Planning、Implementation、Verification、Delivery 回填经确认的长期规则；Consolidation 校准 |
| `design/` | Product Definition、Requirement、Technical Design、Verification、Consolidation | Product Definition、Requirement、Technical Design、Consolidation；只在形成长期交互约定时写入 |
| `discovery/` | Discovery、Product Definition、Domain Design、Architecture Design、Requirement、Consolidation | Discovery、Product Definition、Domain Design、Consolidation |
| `decisions/` | 各设计、实施、验证、交付与归并 Workflow | 各 Workflow 在形成长期决策时写入；Consolidation 做最终校准 |

阶段产物先进入 `work/active/<工作项 ID>/`；只有已确认、跨工作项有效且具有长期价值的内容才进入 `docs/`。`index.md` 只保存摘要和链接，不复制长期知识。

## 3. 状态、真实性与示例

- **共识**：当前明确认可的方向，是现阶段工作基线；**暂定**：可用于实验的设计假设；**待决**：依据不足；**已验证**：有明确方法与证据支持的结论。
- 已确认但尚未实施的目标设计可以进入 `docs/`，但必须标注“已确认/未实现/部分实现”等状态；实现状态可进一步标注“已实施/已验证/已交付/已业务验收”。上下文状态语义和加载规则见[分层上下文协议](../.agents/context-protocol.md)。
- 未确认假设、候选方案和探索材料留在工作项；跨工作项长期未决问题进入 `discovery/open-questions.md`，不因写入 `docs/` 就自动升级为事实。
- 可执行的正式规则应写明适用范围与当前状态；设计假设保留“暂定”标记，待决事项保留在发现目录。
- **示例、模拟访谈、示意数据和概念原型不是项目事实**：需要说明时明确标注“示例/模拟/示意”，不得作为 `docs/` 的权威内容或验收依据。本仓库已有领域数据和审核原型，它们保留试验状态，不代表正式产品实现或领域基线。
- 当前事实与目标分离：已实现行为以代码、配置和运行环境为准；目标设计标注未实现，不描述为当前能力。

## 4. 单一事实来源与更新

- 产品目的与边界以 `product/` 为准；领域语义以 `domain/` 为准；系统架构以 `architecture/`、`standards/`、`modules/` 为准；交互约定以 `design/` 为准；未决问题以 `discovery/` 为准；决定及其状态以 `decisions/` 为准。
- 每项长期规则只在最小有效作用域维护一份。其他文档用链接指向它，并说明适用条件，避免复制同一段约束。决定记录保留为何改变，具体生效规则仍写入所属文档。
- `docs/` 表达已确认目标、规则和设计；代码、配置和运行环境表达实际实现。两者不一致时，按 Context Protocol 判断是目标未实现、实现偏离还是文档过期，不预设绝对优先级。
- 产品定位、领域规则、架构约束、工程标准、设计依据或已验证结果发生变化，且会影响后续多个工作项时，更新对应权威文档。执行中的需求、计划、任务、讨论过程与原始证据放在 [`work/`](../work/README.md)；执行方法与阶段编排放在 [`.agents/`](../.agents/README.md)。
- 项目知识回流不等于执行体系变更：前者把已确认的长期认知写入 `docs/`；后者修改 Workflow、Scenario、Skill、Template 或标准，按对应变更规则和实际证据处理。一次性经验、临时方案或单个工作项的做法不自动升级为长期工程规范。
- 发现文档过时或互相冲突时，先核对适用范围、状态和证据；在工作项中记录影响，修订权威文档，并更新受影响的引用。被替代的决定在决策记录中保留历史与新决定的关联，不同时维护两套现行规则。

## 5. 按任务阅读

产品定位读 `product/`；领域语义读 `domain/`；系统架构、工程标准和模块约定读 `architecture/`、`standards/`、`modules/`；交互设计读 `design/`；验证或未知问题读 `discovery/`；取舍与状态读 `decisions/`。涉及多个范围时再沿文档链接扩展，不要求每次读完整个目录。具体工作项先从 [`work/`](../work/README.md) 定位。

外部标准的版本、来源和许可记录在 [standards/git.md](standards/git.md) 的“参考标准”部分；正文为项目自有表述，不复制外部标准全文。
