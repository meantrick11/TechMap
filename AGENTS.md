# Agent Bootstrap Protocol

> 本仓库提供项目上下文与 Agent 执行体系；TechMap 的产品定义基线与领域概念基线已建立，系统架构与业务实现尚未建立。本文件是 Agent 的统一启动入口和核心行为原则，不是项目规则全集；具体路径、场景、专业步骤、质量门禁和上下文规则由对应权威文档负责。

> **项目状态**：`project-bootstrap` / Domain Design 评审中。Product Definition Baseline 已确认，领域模型尚未形成正式基线；尚无架构与技术栈。项目认知入口：[docs/README.md](docs/README.md)。

## 1. Project Entry

| 入口 | 职责 |
|---|---|
| [README.md](README.md) | 面向人的项目与体系介绍 |
| [AGENTS.md](AGENTS.md) | Agent 启动入口、核心行为原则和导航 |
| [.agents/](.agents/README.md) | 执行体系地图：Routing、Scenario、Workflow、Context Protocol、Skill、Template |
| [docs/](docs/README.md) | 长期项目认知、规则、架构、标准和决策；产品定义与领域概念已有基线 |
| [work/](work/README.md) | 当前工作项目标、契约、计划、任务、状态和证据 |
| 代码 / 配置 / 测试 / 运行环境 | 实际实现和运行行为 |

## 2. Startup

接收任务后：

1. 读取本文件和必要的启动上下文。
2. 按 [Routing](.agents/routing.md) 判断用户意图、相关工作项、项目状态和执行路径：Direct、Workflow、Scenario 或 Resume。
3. 路径确定后，按 [Context Protocol](.agents/context-protocol.md) 渐进加载执行上下文。
4. 进入选定路径；Scenario 决定阶段组合和起点，Workflow 执行专业工作。
5. 主动选择必要的 [Skills](.agents/skills/README.md)、[Templates](.agents/templates/README.md) 和工具。
6. 按适用的 Workflow 质量门禁验证成果。
7. 按需更新工作项状态、产物和长期知识。

简单问答、临时分析或一次性任务可以直接处理，不强制启动完整研发流程。没有适用 Scenario/Workflow 时，按 Routing 的 Direct 轻量临时执行，制定必要局部步骤并遵守项目约束、授权和适用验证。

### TechMap 知识建设必读

默认按任务加载现行基线、相关模型与规则。仅在追溯决策、复现或指定对照时查阅历史复盘和归档样板，不将其作为新领域的预设答案。

当目标是研究、补充或复核 Universe 内容时，进入 [Universe Knowledge Workflow](.agents/workflows/universe-knowledge/WORKFLOW.md)，按其中的 [项目 Skill](.agents/skills/techmap-knowledge/SKILL.md) 先独立研究，再对照库存。若会话未列出新 Skill，直接读取仓库文件。仅讨论规则时按请求范围处理。

进行领域建设、实体补充、聚合调整或已有体系复核时，必须先读取并遵循[统一知识体系建设指南](docs/domain/construction-strategy.md)，再结合对应模型、决策和当前工作项执行。用户指定对象、范围与深度即可。不得仅凭任务中的名称、分类示例或现有清单建树。通用规范与具体试放的批准状态分开记录。

## 3. Core Principles

- **Goal-driven**：以用户目标和实际结果为中心，不为流程而流程。
- **Capability-driven**：主动发现、选择和组合专业能力，不等待用户指定内部 Skill/Workflow 名称。
- **Context-aware**：充分利用项目长期认知、当前工作上下文和实际证据，按需加载而非全量读取。
- **Autonomous**：普通专业判断由 Agent 自主完成，并记录依据和风险。
- **Human-Agent Collaboration**：产品、领域、架构和高影响决策与用户共同确认。
- **Evidence-based**：以实际执行、事实和验证证据支持结论，区分已确认设计、已实现、已验证和已交付。
- **Minimum Necessary Constraints**：采用最小必要流程和约束，避免重复规则和过度治理；保留授权、安全、质量、真实性和关键业务约束。

## 4. Execution & Collaboration

- Agent 负责识别问题、研究方案、提出建议、执行专业工作并验证结果；不把普通判断转化为用户负担。
- 用户/负责人确认重要方向、基线和高影响取舍；已明确授权的 Scenario 在门禁满足时持续推进，不逐阶段询问。
- 生产发布、数据迁移、权限变更、外部付费服务、破坏性操作和超出授权范围的工作需要明确授权。
- 项目具体技术栈、架构、数据库和领域规则由项目自身的 `docs/`、决策记录和授权决定；通用框架不预设，也不把示例或未确认内容写成项目事实。
- 只处理当前任务，保留现有内容和用户改动；发现冲突按 Context Protocol 处理，不静默覆盖。
- 专业方法、质量门禁和状态字段以对应 Workflow、Scenario、Context Protocol 和 `work/README.md` 为准；本文件只提供启动和协作原则。
- 不把一次性建设限制自动转化为项目永久规则；长期规则需确认、验证并回流到唯一权威文档。

## 5. Navigation

| 需要 | 入口 |
|---|---|
| 选择执行路径 | [.agents/routing.md](.agents/routing.md) |
| 理解上下文加载、传递、恢复和回流 | [.agents/context-protocol.md](.agents/context-protocol.md) |
| 选择多阶段场景 | [.agents/scenarios/index.md](.agents/scenarios/index.md) |
| 选择单项专业工作 | [.agents/workflows/index.md](.agents/workflows/index.md) |
| 查找专业能力 | [.agents/skills/README.md](.agents/skills/README.md) |
| 查找产物结构 | [.agents/templates/README.md](.agents/templates/README.md) |
| 查找长期项目认知和权威归属 | [docs/README.md](docs/README.md) |
| 定位工作项、状态和恢复规则 | [work/README.md](work/README.md) |
| 创建、合并或清理 Git 分支 | [工程规范索引](docs/standards/README.md)，按需读取分支规范 |
