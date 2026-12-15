# Routing

> 识别用户意图、工作项和项目状态，选择 Direct / Workflow / Scenario / Resume 路径与授权范围。

## 1. Purpose & Boundaries

Routing 在用户请求、项目长期认知和当前工作状态之间做一次**路径选择**：Direct、Workflow、Scenario 或 Resume。

**负责**：

- 识别真实意图和期望交付结果。
- 判断当前任务与已有工作项的关系：继续、修改、新建，还是独立临时任务。
- 选择执行路径、Scenario 或 Workflow、工作项和起始入口。
- 判断授权范围及需要用户确认的事项。
- 在执行中发现任务性质变化时重新路由。

**不负责**：

- 不执行专业分析、设计、实施或验证。
- 不决定 Scenario 内部的阶段顺序、裁剪、循环和回退；由 Scenario 负责。
- 不复制 Workflow 的步骤、质量门禁、Skill 使用和产物规则。
- 不创建独立 routing 记录、状态台账或知识库。
- 不因项目存在 `active` 工作项就把所有新任务自动归入其中。
- 不把路由结果等同于执行授权。

需要持续维护的路由和阶段状态写入 `work/active/<工作项 ID>/index.md`，不新增 `routing-record.md`。

## 2. Required Context

Routing 采用**渐进式上下文加载**：先加载足以判断路径的“路由上下文”，确定路径后再按选定 Scenario/Workflow 的 Required Context 加载“执行上下文”。

### 路由上下文（最小）

- 用户请求、期望交付物、明确指定的 Scenario/Workflow/工作项、约束和禁止项。
- 项目状态的高层事实：相关 `docs/` 文档的存在、状态和作用范围，而不是全部正文。
- 工作项定位线索：`work/active/*/index.md`、`backlog.md`、归档线索。
- [Scenario 索引](scenarios/index.md)、[Workflow 索引](workflows/index.md)和必要入口说明。
- 任务影响范围、复杂度、风险、依赖、时间和授权边界。
- [AGENTS.md](../AGENTS.md)、[.agents/README.md](README.md)；上下文加载规则在路径确定后按 [Context Protocol](context-protocol.md) 执行。

路由前不要求读取完整需求、SPEC、代码、Skills 或 Templates；这些属于执行上下文。

### 执行上下文

路径确定后，由选定的 Scenario/Workflow 按其 Required Context 加载具体项目文档、产物、代码、Skills 和 Templates。Routing 不预加载这些内容，也不代替 Workflow 判断专业上下文。

以下事实必须区分：用户明确说的、项目文档写明的、从产物/代码推断的、Agent 假设的。不确定时标为待确认，不把推断写成事实。

## 3. Routing Process

1. **加载最小路由上下文**：先读取足以判断意图、工作项和项目状态的信息，不预加载全部专业文件。
2. **提取目标**：用户要解释/分析、产出文档、修改代码、恢复工作，还是完成一个多阶段目标？
3. **识别明确引用**：用户是否指定了 Scenario、Workflow、工作项、文件或产物？明确引用优先，但仍需核对状态和授权。
4. **定位相关工作项**：按明确 ID、主题/产物匹配、`index.md`、`backlog.md` 或归档线索查找；不默认当前 `active` 工作项就是目标。
5. **判断任务关系**：继续已有工作、修改已有工作、创建新工作、独立临时任务，还是只分析不修改。
6. **选择执行路径**：Direct / Workflow / Scenario / Resume（见第 4 节）。
7. **选择具体入口**：Workflow 路径选对应 Workflow；Scenario 路径选 Scenario，但**不在此决定内部起始阶段**，由 Scenario 判断。
8. **确定工作项**：复用、创建或不创建；Direct 通常不创建，持久产物/正式确认/跨会话/多阶段工作通常需要工作项。
9. **确定授权**：分析/单 Workflow/完整 Scenario/连续 Scenario/高风险操作分别判断。
10. **加载执行上下文并交接**：进入选中路径后，按该 Scenario/Workflow 的 Required Context 加载专业文档、产物、代码、Skills 和 Templates；执行中发现实质变化时按第 5 节处理。

Routing 结果应能回答：目标、路径、Scenario/Workflow、工作项、必要上下文、入口、授权和待确认事项。是否向用户展示完整分析由任务复杂度决定，不强制输出全部推理。

## 4. Routing Decision Rules

### 路径选择

| 情况 | 路径 |
|---|---|
| 简单问答、项目解释、临时分析、文档查询；无需持久产物 | **Direct** |
| 用户明确要求单项专业工作，或任务只需一个专业阶段 | **Workflow** |
| 目标需要多个 Workflow 协同，或起始阶段取决于项目状态 | **Scenario** |
| 用户要求继续、恢复或接着已有工作 | **Resume** |
| 没有适用 Scenario/Workflow，或只是一次性特殊任务 | **Direct 轻量临时执行**；由 Agent 制定必要局部步骤，遵守项目约束、授权和适用验证 |
| 只分析/评审/讨论，不修改代码或正式产物 | **Direct** 或 **Workflow 分析模式**；保持只读，除非用户明确要求产出 |
| 存在多个 `active` 工作项，任务未明确指向 | 按明确引用/产物/主题匹配；仍无法区分且影响范围显著时，询问一个关键问题 |

### Scenario 选择

| 用户目标/项目状态 | Scenario |
|---|---|
| 探索产品想法/问题是否值得做，尚无建立项目设计基线的目标 | **Workflow: Discovery**，不是 project-bootstrap |
| 已有 Discovery 认知，只需要形成/更新产品定义 | **Workflow: Product Definition** |
| 目标为建立多阶段项目设计基线（产品/领域/架构） | [project-bootstrap](scenarios/project-bootstrap.md) |
| 已有架构基线，需要仓库/工具链/测试/CI 等工程基础 | [engineering-initialization](scenarios/engineering-initialization.md) |
| 完整 Feature 或小型功能修改 | [feature-development](scenarios/feature-development.md) |
| Bug Fix 或行为保持型 Refactoring | [maintenance](scenarios/maintenance.md) |
| 既有系统的架构、质量属性、技术债或迁移演进 | [architecture-evolution](scenarios/architecture-evolution.md) |

Scenario 选择后，起始 Workflow、裁剪、跳过、循环和回退由该 Scenario 判断，Routing 不重复编排。

### Workflow 选择

- 建设、扩充或审查 TechMap 知识内容 → [Universe Knowledge](workflows/universe-knowledge/WORKFLOW.md)。目标是改变领域模型本身时走 Domain Design。简单问答仍可 Direct。

用户明确要求单个专业阶段时，从 [Workflow 索引](workflows/index.md)选择对应 Workflow：

- 问题/机会探索 → Discovery
- 产品定义 → Product Definition
- 领域建模 → Domain Design
- 项目级架构/工程基础/架构约束 → Architecture Design
- 需求定义 → Requirement
- 技术设计/SPEC → Technical Design
- 实施计划 → Implementation Planning
- 实施 → Implementation
- 验证 → Verification
- 交付 → Delivery
- 知识归并/归档 → Consolidation

如果用户要求的 Workflow 缺少必要输入（例如要求 Technical Design 但没有有效实施依据），Routing 可以先进行必要的只读分析、补充判断或向用户确认；不要自动扩大为未经授权的完整前置 Workflow/Scenario。需要正式前置产物时再请求授权。

### 未匹配任务

- 没有适用 Scenario/Workflow 时，优先 **Direct 轻量临时执行**；由 Agent 制定必要局部步骤，不强行包装成专业 Workflow。
- 可以产出对话结论、临时分析或必要的临时文件；创建/修改项目正式文件、工作项或长期产物需用户明确要求或授权。
- 遵守项目约束、授权边界和适用验证要求；不因一次特殊任务新增 Scenario 或 Workflow。
- 若该任务重复出现、跨会话、需要多阶段协作或正式产物，再重新路由到合适 Scenario/Workflow。

### 工作项判断

| 情况 | 工作项 |
|---|---|
| Direct 简单问答/分析 | 通常不创建；用户要求持久化时再创建 |
| Workflow 产生持久产物、正式确认或需跨会话继续 | 创建或复用工作项 |
| Scenario | 按 Scenario 规则创建/复用；project-bootstrap 可先做 Discovery，再在持久产品/架构产物前创建 |
| Resume | 使用已有工作项，不新建平行工作项 |
| 新任务与现有工作项目标不同 | 新建工作项；不从属时不要强行归入现有项 |
| 修改已交付工作 | 按性质选择 maintenance/feature/architecture-evolution；必要时新建工作项并链接原工作项 |

### 不采用关键词匹配

- “需求”“设计”“架构”等词可能出现在简单问答中，不自动触发完整流程。
- 任务是否进入 Scenario 取决于目标、产物、项目状态和风险，不取决于单个词。
- 用户未指定 Workflow 名称时，用业务语言路由；不要求用户理解内部名称。

## 5. Recovery & Re-routing

### Resume

1. 定位工作项：明确 ID、主题/产物匹配、`index.md`、`backlog.md` 或归档线索。
2. 读取 `index.md`，按 [work/README.md](../work/README.md) 的状态契约确认恢复所需状态；不在此重复字段定义。
3. 核对基线、产物、代码、环境和证据是否一致；不仅检查最后完成阶段。
4. 从第一个未满足的必要门禁继续；已完成且未受影响的阶段不重跑。
5. index 缺失、过期或与实际产物不一致时，从产物和 `docs/` 重建状态并向用户确认，不猜测或静默覆盖。
6. 不建立独立状态文件；恢复字段和通用规则以 [work/README.md](../work/README.md) 为准。

### Scenario 内部回退 vs Re-routing

以下情况优先由当前 Scenario 管理，**不自动重新路由**：

- 阶段失败、验证不通过或需要重做局部工作。
- 设计修订、需求澄清或必要的前置专业工作。
- 临时调用其他 Workflow 补充某项专业分析。
- 在同一工作项目标和路径内调整阶段顺序、裁剪或回退。

临时调用其他 Workflow 不一定改变当前 Scenario；除非其产出实质改变了任务目标、性质、工作项归属或整体执行路径。

只有在以下实质变化时才 **Re-routing**：

- 任务目标或期望交付结果改变。
- 任务性质改变，例如 Feature 变为架构迁移、研究变为完整项目设计基线。
- 工作项归属改变，或发现应归入另一个工作项。
- 整体执行路径改变，例如单 Workflow 变为多阶段 Scenario、当前 Scenario 不再适用。

重新路由时：

- 保留已完成且仍有效的产物、门禁结论和证据，不机械重启整个流程。
- 更新 `index.md` 的 Scenario/阶段/下一步，并说明变更原因。
- 只重做受影响的阶段；必要时回到对应 Workflow/Scenario。
- 不复制已完成产物，不另建流程绕过既有门禁。

### 多个活跃工作项

- 明确指定工作项时直接使用。
- 未指定时，按主题、产物、最近状态和用户上下文匹配。
- 多个工作项都合理且差异会显著影响交付时，询问一个关键澄清问题。
- 不把多个工作项合并为一个，也不因最近打开过某个工作项就默认继续它。

## 6. Authorization & Execution Boundaries

| 授权范围 | 含义 |
|---|---|
| 只分析/讨论 | 只读分析、解释、评审建议；分析结论在对话中提供，不写项目文件；如需落盘或正式产物，先确认范围和授权 |
| 单 Workflow 授权 | 只授权该 Workflow 的执行；不自动进入后续 Workflow |
| 完整 Scenario 授权 | 授权 Scenario 声明路径内的阶段；满足门禁时持续推进，不逐阶段重复询问 |
| 连续多个 Scenario | 需要用户明确授权连续执行，或在每个 Scenario 边界确认 |
| 高风险操作授权 | 生产发布、数据迁移、权限变更、外部付费服务、破坏性操作等必须明确授权 |

规则：

- 路由结果不是执行授权；选择路径只说明“应该怎么走”，不说明“已获准做什么”。
- **Direct 写入范围**：默认只做对话结论或临时分析；创建/修改项目文件、正式产物或长期资产需用户明确要求。只分析时不写入项目文件。
- **单 Workflow 缺少前置依据**：可以进行必要的只读分析和补充判断，不自动扩大为未经授权的完整前置 Workflow/Scenario；需要正式前置产物时再请求授权。
- 用户明确要求执行某个 Workflow/Scenario，视为该路径的执行授权，但不自动扩展到其他路径或高风险操作。
- 已明确授权且门禁满足的工作不重复询问“是否继续”；重大决策、超出范围和风险变化仍需确认。
- 分析模式默认保持只读；用户说“只分析，不要修改”时，不写代码、不写项目文件、不更新正式产物，分析结论在对话中提供。
- 高风险操作不因 Scenario 授权自动放行；必须单独确认。
- Scenario 内部阶段回退不改变已授权范围；扩大范围、改变路径或高风险操作仍需确认。

## 7. Routing Examples

以下为典型指令的期望路由，用于检查路径选择，不代表真实任务结果。

| 用户指令 | 路由结果 | 说明 |
|---|---|---|
| “解释一下 RAG 和向量数据库的关系” | Direct | 简单解释/查询，不创建工作项，不启动 Workflow |
| “我有个模糊的产品想法，想看看值不值得做” | Workflow: Discovery | 目标是探索/判断，不是建立多阶段项目设计基线；默认 Discovery，不直接进入 project-bootstrap |
| “帮我把这个产品方向整理成产品定义” | Workflow: Product Definition | 已有足够 Discovery 认知，只需单项产品定义 |
| “从零设计这个项目的产品和技术架构” | Scenario: project-bootstrap | 目标是建立多阶段项目设计基线（产品/领域/架构）；不含工程初始化 |
| “架构基线有了，帮我把工程基础初始化起来” | Scenario: engineering-initialization | 需要初始化授权；外部服务/生产/费用另行授权 |
| “只帮我写这个功能的需求文档” | Workflow: requirement | 单专业阶段；创建/复用工作项；需求基线需确认 |
| “给这个需求做技术设计” | Workflow: technical-design | 有有效实施依据时直接进入；缺失时先做必要只读分析和补充判断，不自动扩大为完整前置流程 |
| “实现这个完整 Feature” | Scenario: feature-development | 多阶段路径；按 Scenario 判断起始阶段和裁剪 |
| “改一个小交互，风险不大” | Scenario: feature-development（轻量 profile） | 影响/风险/设计充分性判断；不要求无用户行为变化 |
| “线上报错，但不知道根因” | Scenario: maintenance（Bug Fix） | 从未知根因/不完整复现开始；复用 systematic-debugging/change-impact |
| “重构这个模块，但外部行为不能变” | Scenario: maintenance（Refactoring） | 行为保持约束和基线测试/指标是核心依据 |
| “把系统架构迁移到新方案” | Scenario: architecture-evolution | 支持 Decision-only 或演进交付；纯架构验收不伪造业务验收 |
| “继续上次那个 Feature” | Resume | 读取工作项 index 和产物，从最后满足门禁继续 |
| “继续那个需求”但存在多个 active 工作项 | Resume + 澄清 | 先按明确引用/产物/主题匹配；无法区分且影响显著时问一个关键问题 |
| “只分析这个方案，不要改代码” | Direct/Workflow 分析模式 | 只读；分析结论在对话中提供，不写项目文件、不改代码 |
| “帮我做一次性的临时数据分析，没有匹配的流程” | Direct 轻量临时执行 | 由 Agent 制定局部步骤；不新增 Scenario/Workflow；不写正式产物 |
| 技术设计中需要补充架构分析 | 当前 Scenario 内临时调用 Architecture Design | 属于必要前置专业工作，不自动重新路由；保留当前 Scenario |
| 技术设计中发现目标实质变为架构迁移 | Re-routing → architecture-evolution | 任务性质/整体路径实质变化；保留有效设计/证据，更新 index，不重启全部工作 |

---

**相关权威文档**：[Scenario 索引](scenarios/index.md)、[Workflow 索引](workflows/index.md)、[上下文协议](context-protocol.md)、[工作区说明](../work/README.md)、[文档地图](../docs/README.md)。Routing 不复制这些文档的规则；冲突时以对应权威文档为准。
