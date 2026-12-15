# Template 说明

Template 是项目级产出契约，规定最终文档的章节、模块组织和表达方式。Skill 可以有内部工作模板，但 **项目的最终交付文档以本目录的项目模板为准**，不由外部 Skill 的模板决定交付标准。

## 当前 Template

| Template | 用途 | 使用位置 |
|---|---|---|
| [Universe 知识批次](universe-knowledge.md) | 研究参照、处置和候选验证 | 当前工作项独立批次 |
| [Discovery 模板](discovery.md) | 项目级探索记录：目标/背景、问题框定、事实/观点/推断/假设、研究来源、机会/候选方向、认知缺口与交接 | `work/active/<工作项 ID>/discovery.md`（按需） |
| [Product Definition 模板](product-definition.md) | 产品顶层设计：愿景/战略/定位、用户/价值、原则/范围、能力地图/功能架构、信息架构/旅程/运行机制、MVP/演进/指标、评审与交接 | `work/active/<工作项 ID>/product-definition.md`（按需） |
| [Domain Design 模板](domain-design.md) | 领域设计：范围/现有认知、建模范式、统一语言、概念/分类/关系、规则/不变量、生命周期/事件/过程、子域/限界上下文、模型验证、评审与交接 | `work/active/<工作项 ID>/domain-design.md`（按需） |
| [Architecture Design 模板](architecture-design.md) | 项目级技术底座：目标/依据、上下文/驱动、方案/选型、系统边界/结构、关键机制、工程基础/部署、约束/演进/验证、评审/基线与工程初始化交接 | `work/active/<工作项 ID>/architecture.md`（按需） |
| [Requirement 模板](requirement.md) | 企业级产品需求文档：文档信息、背景与目标、总体方案、功能架构、业务流程、模块化功能详述、字段/规则/状态/异常/验收、NFR、附录 | `work/active/<工作项 ID>/requirement.md` |
| [Development SPEC 模板](spec.md) | 面向开发/后续 Agent 的技术契约：现状与代码库探索、影响分析、方案比较、架构设计、API/数据/逻辑/状态/异常/安全/配置/可观测性、评审与基线 | `work/active/<工作项 ID>/spec.md`；复杂时 `spec/<module>.md` |
| [设计评审模板](design-review.md) | 面向人类评审的设计说明书：现状/目标、关键取舍、系统设计、核心流程、页面/接口地图、风险与待确认 | `work/active/<工作项 ID>/design-review.md`（按需） |
| [Plan 模板](plan.md) | 工作项/变更级实施计划：实施目标与依据、策略、任务与执行安排、验证、风险、进展与调整、评审与执行入口；负责全局调度 | `work/active/<工作项 ID>/plan.md` |
| [Task 模板](task.md) | 任务级契约与执行记录：目标、必要上下文、依赖与就绪、实施范围与落点、验收、验证、执行记录 | `work/active/<工作项 ID>/tasks/<task-id>.md`（复杂任务按需） |
| [Verification 模板](verification.md) | 综合验证记录：目标/范围、进入条件、测试设计、独立审查、跨模块集成、E2E 验收、NFR/回归、证据有效性、缺陷与结论；适用于 Feature/工程初始化/修复/重构/架构变更等 | `work/active/<工作项 ID>/verification.md` |
| [Delivery 模板](delivery.md) | 交付记录：交付模式、验证基线/产物追溯、准备与执行计划、实际执行、发布后验证、回滚、业务验收与知识回流 | `work/active/<工作项 ID>/delivery.md` |

> 2026-11-30 Scenario 兼容修订：SPEC、Design Review、Plan、Task、Verification、Delivery 模板的字段从 Requirement/Feature 中心泛化为“有效实施依据/工作项/交付物”；未新增模板，未改变模板数量和整体章节结构。

## Discovery 模板原则

- **探索记录不是市场研究报告**：模板按需裁剪，不强制每次填满用户/市场/竞品章节，不以篇幅作为质量指标。
- **事实/观点/推断/假设分开**：外部来源、用户观点、Agent 推断和待验证假设必须分类；模拟访谈/示意数据明确标注，不能写成真实证据。
- **研究可追溯**：外部研究记录来源、日期、适用范围和限制。
- **机会先于方案**：优先记录问题/用户/机会，再记录候选方向和取舍，避免直接跳到产品功能。
- **认知归并分层**：已确认且长期有效的认知进入 `docs/product/`、`docs/discovery/` 或 `docs/decisions/`；暂定/探索材料留在工作项。
- **按需创建**：Discovery 可以发生在正式工作项之前；只有产生持续维护材料时才创建工作项和 `discovery.md`。

Discovery 模板随 Discovery V0.1 冻结；修改需说明原因并重新验证与 Workflow 的一致性。

## Product Definition 模板原则

- **产品顶层设计，不是详细需求**：覆盖愿景/战略/定位、用户/价值、原则/范围、能力地图、功能架构、信息架构、旅程、运行机制、MVP/路线、指标；详细功能、领域模型、软件架构和技术选型留给后续阶段。
- **产品能力 ≠ 功能需求**：能力地图表达产品提供什么价值、由哪些能力/模块支撑；不展开字段、页面、接口和状态。
- **产品功能架构 ≠ 软件架构**：功能架构描述产品模块/能力/交互关系，不写服务、数据库、部署或技术栈。
- **可视化辅助理解**：能力图、功能架构图、IA 图、旅程图、流程图、概念原型按需生成，不要求每次填满全部章节。
- **证据与确认分离**：用户确认产品方向不等于市场/价值假设已验证；分别记录确认状态和证据支持。
- **MVP/演进有依据**：MVP 范围、最小价值闭环、能力优先级和路线图有证据/约束依据；不把路线图写成承诺。
- **产品定义基线需用户确认**：未确认或关键输入不足时保持 Draft/Blocked，不伪装为基线。
- **长期认知归并**：已确认产品认知更新到 `docs/product/` 和决策记录；过程材料、图表和原型留在工作项。

Product Definition 模板随 Product Definition V0.1 冻结；修改需说明原因并重新验证与 Workflow 的一致性。

## Domain Design 模板原则

- **领域语义，不是技术实现**：统一语言、概念/对象、关系语义、业务规则/不变量、生命周期/事件、子域/限界上下文属于领域设计；数据库表、ORM Entity、API Schema、软件模块和部署留给后续阶段。
- **建模范式按领域性质选择**：业务行为密集型可用 DDD/Event Storming，知识密集型可用 Ontology/Taxonomy/语义关系，流程密集型可用事件/过程/状态；不默认所有领域填写完整 DDD 结构。
- **知识型建模按需**：分类层级、多重归属、类型/实例、继承、关系方向/逆关系/对称/传递、定义域/值域、时间有效性和关系约束，只在影响业务语义时填写；不强制完整 Ontology。
- **统一语言单一来源**：术语定义只在统一语言部分维护；其他章节引用 Term ID，避免重复解释。
- **关系有语义**：关系类型、方向、逆关系、对称/传递、基数和适用条件明确；不用“有关联”代替语义。
- **规则可验证**：业务规则/不变量用场景、反例和边界案例验证；生命周期/事件/过程在适用时填写，不强制每个对象都有状态机。
- **边界按需**：只有在领域复杂度需要时使用子域/限界上下文/上下文映射；概念边界不等于服务或数据库边界。
- **下游约束明确**：已确认模型是 Requirement、Architecture、Technical Design、Implementation、Verification 的语义依据；核心语义变化必须回到 Domain Design，不允许下游静默修改。
- **图表归属**：已确认核心领域图表随 `docs/domain/` 权威文档维护；探索性图表、候选模型留在工作项。
- **基线有边界**：存在未解决关键语义冲突、阻塞性规则/边界问题或未确认核心模型时，不得标记 Domain Design Baseline。

Domain Design 模板随 Domain Design V0.1 冻结；修改需说明原因并重新验证与 Workflow 的一致性。

## Architecture Design 模板原则

- **项目级技术底座，不是详细设计**：覆盖 System Architecture、Engineering Foundation Design 和 Architecture Constraints；逐接口字段、表/字段、业务代码和实施计划留给 Technical Design / Implementation。
- **从驱动出发**：先记录功能范围、质量属性场景、工程基础要求、约束、风险和演进要求，再决定结构和技术；不因技术偏好倒推架构。
- **质量属性可验证**：质量属性场景写明刺激、响应和度量；无法量化的标为假设/待确认，不只写“高性能/高可用”。
- **工程基础可落地**：技术栈、Repository Structure、应用工程结构、模块依赖/复用、本地环境、测试体系、构建/依赖/制品、配置/密钥、静态检查/质量门禁、CI/CD、日志/指标/追踪/诊断按项目规模设计或裁剪；只定设计和约束，不执行初始化。
- **架构与领域一致**：引用 Domain Design 的术语、规则和边界；领域边界不等于服务/数据库边界，映射需要理由。
- **约束可验证**：架构原则、模块依赖、技术使用边界、数据所有权和演进规则明确；适合自动化的约束定义 Fitness Functions 的目的、信号和触发时机，具体自动化检查留给实施阶段。
- **Greenfield/Brownfield 分开**：Greenfield 建立初始路线、结构和工程基础；Brownfield 记录现状、技术债、兼容性、迁移路径和渐进改造，不强制推倒重来。
- **视图按需**：C4 上下文/容器、组件、部署、动态流程和依赖视图按需生成；不要求每个系统都画全部视图。
- **技术选型有取舍**：重大、难回退的决策记录候选、理由、约束和风险，并按需生成 ADR；现有技术可满足时不盲目引入新技术。
- **当前 vs 目标分离**：当前实际架构与目标架构分开；目标架构标注尚未实现，不描述为当前能力。
- **基线有边界**：关键质量属性冲突、系统边界未确认、阻塞性工程基础风险、核心架构决策或关键约束未确认时，不得标记 Architecture Baseline。
- **工程初始化交接**：架构基线不等于工程已初始化；Greenfield 基线作为 Engineering Initialization Scenario 输入，通过现有 Implementation Planning / Implementation / Verification / Consolidation 组合推进，不新增独立 Workflow。
- **知识归并单一来源**：系统架构更新 `docs/architecture/`，工程标准更新 `docs/standards/`，模块约定更新 `docs/modules/`，重大决策更新 `docs/decisions/`；不创建第二套架构知识库。
- **下游约束明确**：已确认架构约束 Requirement、Technical Design、Implementation 和 Verification；架构约束不合理或无法实施时返回 Architecture Design 修订，核心领域语义变化返回 Domain Design。

Architecture Design 模板随 Architecture Design V0.1 冻结；修改需说明原因并重新验证与 Workflow 的一致性。

## Technical Design 模板原则

- **SPEC 是技术事实来源**：接口字段、数据约束、状态和实现边界以 SPEC 为准；设计评审文档只做评审视图，不复制第二套事实。
- **合同确定性**：API 路径/方法/请求/响应/字段/类型/校验/错误码/权限，数据表/字段/约束/索引/迁移，状态/事务/并发/幂等/超时/重试/异常，达到另一 Agent 可独立实施的程度。
- **结构化契约按需**：OpenAPI、JSON Schema、DDL/SQL 草案等与对应 SPEC 同目录或 `spec/<module>/`；SPEC 作为权威导航入口，只引用路径，不复制字段。只有实际生成时才创建文件/子目录。
- **保留实现自主性**：不提前规定所有内部函数、局部代码和实现细节。
- **按需拆分**：简单需求单份 `spec.md`；复杂需求主 SPEC 做导航，模块 SPEC 放 `spec/<module>.md`。
- **实验隔离**：PoC/benchmark 放 `experiments/<slug>/`，不得与生产代码或正式设计混淆。

## Implementation Planning 模板原则

- **Plan 不是第二份 SPEC**：引用 SPEC/结构化契约，不复制接口、字段、数据约束和业务规则。
- **职责单一**：Plan 负责全局调度（任务清单、全局依赖、就绪/阻塞、批次、集成顺序、进度摘要）；Task 负责单任务契约、执行状态和实际执行记录；`index.md` 只维护工作项整体状态，避免多处重复维护验收和证据。
- **任务是可执行契约**：复杂任务应能让另一个 Agent 只加载 Task Contract 及其引用上下文就开始实施；简单任务可内联在 plan.md。
- **依赖一个权威来源**：任务依赖只维护在 plan 的任务清单中；依赖图作为派生视图，不另建第二套依赖表。只记录实际存在的依赖，不强制套用固定分类。
- **部分就绪是正常状态**：允许部分任务 READY、部分 BLOCKED；阻塞原因和恢复条件必须明确，不能把阻塞任务伪造成可执行。
- **任务粒度按可验证工程目标**：不机械按接口、文件、类、表或固定任务数拆分；文件数、任务数和篇幅不是质量指标。Task 可写明文件级落点和必要步骤，但不在规划阶段写完整业务代码。
- **EC 映射可选**：复杂需求可用 Engineering Change 追踪，普通需求允许 Task 直接引用 SPEC。
- **评审分级**：常规计划由 Agent 自主评审并记录；重大实施策略、高风险迁移、范围或技术契约变化需用户确认。
- **验证分层**：任务自测、批次/Feature 集成、回归及必要 NFR 验证都要有安排。
- **持续演进**：计划支持进度、发现、偏差和变更；L3 技术设计变化先返回 Technical Design 更新 SPEC，再同步 plan/tasks。Task Contract 在实施阶段直接承载执行记录，不强制另建任务报告；较大证据放 `evidence/` 并引用。

Plan 与 Task 模板随 Implementation Planning V0.1 冻结；Task 模板在 Implementation 测试闭环补充了测试基线、测试场景/用例、审查结论和测试缺口字段，属向后兼容调整并已与 Workflow 重新对齐。2026-11-30 对 Plan/Task 字段做 Scenario 兼容泛化；修改模板需说明原因并重新验证。

## Implementation 与 Verification 模板原则

- **任务级测试闭环写入 Task**：Task Execution Record 记录测试场景/用例、测试代码、验证命令与结果、调试/根因、自审/独立审查、测试缺口和残余风险；不另建任务测试报告，较大证据放 `evidence/`。
- **测试职责不后移**：Implementation 负责单元、组件、局部集成、功能自测、调试和回归；Verification 负责综合测试设计、综合测试执行、独立审查、跨模块集成、E2E 和系统级质量。任务级测试缺口未解决不得进入 Verification。
- **Verification 不重复任务测试**：Verification Record 引用 Task Execution Record 和任务级证据，只补充综合测试设计、测试代码、集成/E2E/NFR 结果和适用验收结论。
- **按风险独立审查**：低风险允许自审 + 实际验证；复杂需求优先独立审查；高风险、安全、数据迁移和重大架构变更需要必要独立审查；不得冒充独立审查。
- **证据关联版本**：验证证据记录代码版本、构建产物、环境、配置和测试数据；影响结论的变化后重跑受影响验证。
- **技术验收与业务验收分开**：Agent 给出技术结论；需要用户/业务方确认的验收单独记录；不适用时标记 Not Required；技术 Pass 不代表业务验收或发布。
- **验证结论有边界**：Pass / Pass with Conditions / Fail / Blocked 必须有证据；关键验收失败/未验证或阻塞缺陷未解决时不得条件通过。
- **验证通过不等于发布**：Verification 只判断交付质量，不替代发布、部署、用户验收或运营准备。

Verification 模板随 Verification V0.1 冻结；2026-11-30 已做 Scenario 验收依据兼容泛化，修改需说明原因并重新验证与 Workflow 的一致性。

## Delivery 模板原则

- **交付模式决定裁剪**：本地交付、代码合并、开源/包发布、应用/服务部署、企业系统交付按风险选择发布窗口、监控、备份、回滚和业务验收要求，不强制所有项目采用企业生产发布流程。
- **交付基于技术验收和验证基线**：引用 `verification.md` 的代码版本、构建产物、Artifact ID/Digest；发布产物必须与验证基线一致，影响结论的变化需重新验证。
- **业务验收按适用性**：Feature/业务变更记录 Passed/Pending；工程初始化、纯架构演进等非业务变更可标记 Not Required；技术交付不代替业务验收。
- **计划与执行同档**：第 3 节记录步骤、命令、预期结果、通过条件和失败处理；第 4 节记录实际执行、操作者、环境、结果和证据。
- **发布可回滚**：记录触发条件、实际恢复步骤、数据恢复和回滚后验证；简单交付可裁剪，高风险生产/数据迁移不可省略。
- **状态分离**：技术交付状态、业务验收状态和 `index.md` 工作项整体状态分开；技术成功但业务 Pending 不误判为失败或完整业务交付。
- **知识回流有边界**：只提取发布/运维规则候选；完整知识校准和归档由 Consolidation 负责。

## Consolidation 说明

Consolidation 不新增模板。长期知识优先更新 `docs/` 已有权威文档、决策记录和 `index.md`；不强制创建 `consolidation.md`/`retrospective.md`，不为每次研发建立新的知识库或经验库。Consolidation 说明随 Consolidation V0.1 冻结。

## 结构原则

- **章节化 + 模块化**：先总体方案，再按模块展开功能；模块内按功能组织，而不是堆砌宽表和状态矩阵。
- **按需裁剪**：功能架构、整体/模块流程、时序、状态、ER、原型按需求复杂度使用；不适用章节写原因。
- **可读性优先**：正文用标题、段落、列表和必要表格；表格只用于字段、规则、异常、权限、验收等结构化信息。
- **多角色可用**：产品经理能确认范围与价值，设计师能理解页面/状态/交互，研发能理解行为/规则/数据，测试能设计用例，后续 Agent 能继续技术设计。
- **单一生效来源**：项目模板是最终文档结构的唯一权威来源；`writing-prds` 等 Skill 的内部 1-Pager 只作为过程工作稿，不复制到本目录。

## 使用规则

- [Discovery Workflow](../workflows/discovery/WORKFLOW.md) 按需产出 `discovery.md`，使用 [Discovery 模板](discovery.md)；探索材料与长期认知分开。
- [Product Definition Workflow](../workflows/product-definition/WORKFLOW.md) 按需产出 `product-definition.md`，使用 [Product Definition 模板](product-definition.md)；不进入详细功能/领域/架构。
- [Domain Design Workflow](../workflows/domain-design/WORKFLOW.md) 按需产出 `domain-design.md`，使用 [Domain Design 模板](domain-design.md)；只做业务语义，不做数据库/API/软件架构。
- [Architecture Design Workflow](../workflows/architecture-design/WORKFLOW.md) 按需产出 `architecture.md`，使用 [Architecture Design 模板](architecture-design.md)；覆盖系统架构、工程基础设计和架构约束，不写逐接口 SPEC/数据库表/业务代码，不执行工程初始化。
- [Requirement Definition Workflow](../workflows/requirement/WORKFLOW.md) 在需要持久化时从模板复制到工作项目录；**不要直接编辑模板文件**。
- [Technical Design Workflow](../workflows/technical-design/WORKFLOW.md) 产出 `spec.md` 与按需的 `design-review.md`；[Implementation Planning Workflow](../workflows/implementation-plan/WORKFLOW.md) 产出 `plan.md` 与按需的 `tasks/<task-id>.md`，均从对应模板复制。
- [Implementation Workflow](../workflows/implementation/WORKFLOW.md) 不新增模板；执行阶段直接维护 Task 第 7 节执行记录，较大证据按需放 `evidence/` 并引用。
- [Verification Workflow](../workflows/verification/WORKFLOW.md) 产出 `verification.md`，使用 [Verification 模板](verification.md)；综合验证不复制任务级测试细节。
- [Delivery Workflow](../workflows/delivery/WORKFLOW.md) 产出 `delivery.md`，使用 [Delivery 模板](delivery.md)；技术交付与业务验收分开记录。
- [Consolidation Workflow](../workflows/consolidation/WORKFLOW.md) 不新增模板；直接更新 `docs/` 权威文档、决策记录和 `index.md`，并处理归档。
- 未确认内容标“建议/假设/待确认”；不把推测写成已确认事实。
- 图表优先 Mermaid 内嵌；外部图片放工作项 `assets/`，不另建全局图表库。
- 变更时更新受影响的章节、流程、字段、规则、验收和变更日志；不静默覆盖历史。

长期项目规则进入 [`docs/`](../../docs/README.md)；执行方法由 [`.agents/`](../README.md) 维护。

项目专属模板只在通用模板不足且实际工作反复需要时新增；新增后同步更新本索引和对应 Workflow 的产物路径，并保持章节契约与 Workflow 质量门禁一致。外部 Skill 的内部模板不直接作为项目模板。
