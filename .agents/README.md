# Procedural Context：Agent 工作入口

`.agents/` 保存项目执行方法和上下文导航，不存放产品事实、具体工作项结论或原始验证证据。Agent 从根目录 [AGENTS.md](../AGENTS.md) 启动，按 [Routing](routing.md) 选择执行路径，再由 [Context Protocol](context-protocol.md) 控制按需加载。

当前 `.agents/` 文档为 V0.1 设计基线，尚未经过真实项目端到端验证；各 Workflow 的可用状态见 [Workflow 状态索引](workflows/index.md)。

## 组成与关系

| 组成 | 职责 | 入口 |
|---|---|---|
| Routing | 识别用户意图、工作项和项目状态，选择 Direct/Workflow/Scenario/Resume | [routing.md](routing.md)（V0.1 冻结） |
| Scenario | 根据实际工作场景组合 Workflow，决定起点、裁剪、循环、交接和授权 | [场景索引](scenarios/index.md)（V0.1 冻结） |
| Workflow | 编排一个阶段的触发、步骤、验证、产出及阶段衔接，是项目运行主线 | [工作流规范](workflows/README.md)与[状态索引](workflows/index.md) |
| Context Protocol | 定义上下文发现、按需加载、传递、恢复、冲突失效和知识回流 | [context-protocol.md](context-protocol.md)（V0.1 冻结） |
| Skill | 可被多个 Workflow 调用的可复用执行能力 | [Skill 说明](skills/README.md) |
| Template | 定义产物应满足的结构契约，由 Workflow 或 Skill 引用 | [Template 说明](templates/README.md) |
| Tool | 完成读取、编辑、分析或验证等具体动作的工具 | 由执行环境提供；使用前核对实际可用性 |

Workflow 描述**何时、按什么顺序、以什么条件完成**；Scenario 描述**针对什么工作场景、组合哪些 Workflow、从哪里开始/跳过/回退**；Skill 描述可复用的**具体做法**；Template 约束**产物结构**；Tool 执行具体操作。项目阶段规则归 Workflow，跨项目可复用的方法优先使用现有通用 Skill。只有实际任务反复需要且通用能力不足时，才建立项目专属 Workflow、Template 或 Skill。Workflow 引用所需 Skill、Template 和 Tool，不复制其完整内容。

Scenario 不重复 Workflow 的专业步骤、质量门禁和 Skill 细节；其索引与文件见 [scenarios/index.md](scenarios/index.md)。

## 放置边界

- 项目长期认知、产品和领域规则、正式决定进入 [`docs/`](../docs/README.md)。
- 具体需求、计划、任务状态、执行过程与验证证据进入 [`work/`](../work/README.md)。
- Agent 的阶段编排、可复用能力、产物模板与上下文加载方法进入 `.agents/`；[上下文协议](context-protocol.md)规定跨层读取与回流。

## 启动与导航

1. [AGENTS.md](../AGENTS.md)：启动入口和核心行为原则。
2. `.agents/README.md`：执行体系地图。
3. [Routing](routing.md)：选择 Direct/Workflow/Scenario/Resume。
4. [Context Protocol](context-protocol.md)：按需加载、传递、恢复、失效和回流。
5. [Scenario 索引](scenarios/index.md)或[Workflow 索引](workflows/index.md)：进入具体执行。
6. 按需加载 [Skills](skills/README.md)、[Templates](templates/README.md) 和工具。

状态与入口：

- Workflow 可用性与状态：[workflows/index.md](workflows/index.md)
- 场景：[scenarios/index.md](scenarios/index.md)
- 专业能力与来源：[skills/README.md](skills/README.md)、[skills/SOURCES.md](skills/SOURCES.md)
- 产物结构：[templates/README.md](templates/README.md)
- 长期知识归属：[docs/README.md](../docs/README.md)
- 工作项状态与恢复：[work/README.md](../work/README.md)
