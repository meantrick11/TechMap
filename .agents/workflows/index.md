# Workflow 状态索引

本索引用于路由及核对可执行状态；组织规范见 [README.md](README.md)。目录存在不等于 Workflow 可执行。

| 目录 | 适用任务 | 状态 |
|---|---|---|
| [`universe-knowledge/`](universe-knowledge/WORKFLOW.md) | TechMap 专用，独立研究、知识增量、覆盖复核和地图候选 | v0.1 试行 |
| [`discovery/`](discovery/WORKFLOW.md) | 模糊想法/问题/机会的协作探索、问题框定、用户/市场/竞品研究与机会验证 | V0.1 冻结；待真实探索验证 |
| [`product-definition/`](product-definition/WORKFLOW.md) | 从 Discovery 认知形成产品目标用户、价值、范围、能力形态和成功指标 | V0.1 冻结；待真实产品定义验证 |
| [`domain-design/`](domain-design/WORKFLOW.md) | 领域概念、统一语言、对象/关系、规则、生命周期、边界与上下文映射；按领域性质选择 DDD、Ontology/Taxonomy 或事件/过程/状态建模 | V0.1 冻结；待真实验证 |
| [`architecture-design/`](architecture-design/WORKFLOW.md) | 项目级技术底座：系统架构、工程基础设计、架构约束与演进；含 Greenfield/Brownfield、Fitness Functions 与工程初始化交接 | V0.1 冻结；待真实验证 |
| [`requirement/`](requirement/WORKFLOW.md) | 与用户讨论、业务分析、功能架构、详细需求设计、评审与确认 | V0.4 可执行；待真实需求验证 |
| [`technical-design/`](technical-design/WORKFLOW.md) | 技术方案探索、影响分析、架构与详细设计、SPEC、设计评审；接受非 Requirement 的有效实施依据 | V0.1 可执行；已做 Scenario 入口兼容修订；待真实技术设计验证 |
| [`implementation-plan/`](implementation-plan/WORKFLOW.md) | 将有效实施依据转为可执行计划、任务契约、依赖/并行与验证编排 | V0.1 冻结；已做 Scenario 兼容修订；待真实实施计划验证 |
| [`implementation/`](implementation/WORKFLOW.md) | 按 plan/task 实施代码与测试、任务验证、集成和执行记录 | V0.1 可执行；已补充任务级测试闭环与 Scenario 兼容修订；待真实验证 |
| [`verification/`](verification/WORKFLOW.md) | 综合验证、测试设计、独立审查、跨模块集成、E2E 验收与质量结论 | V0.1 冻结；已做 Scenario 验收依据兼容修订；待真实验证 |
| [`delivery/`](delivery/WORKFLOW.md) | 按本地/合并/开源/包/应用/服务/企业系统模式完成发布、回滚与业务验收交接 | V0.1 可执行；已做非 Feature 交付兼容修订；待真实验证 |
| [`consolidation/`](consolidation/WORKFLOW.md) | 长期知识校准、文档归并、遗留处理与工作项归档 | V0.1 冻结；待真实验证 |

## Scenario 与路由

Routing 见 [routing.md](../routing.md)，负责在 Direct/Workflow/Scenario/Resume 之间选择路径；当前先由 Routing 判断，再进入 Scenario 或单个 Workflow。Scenario 负责组合 Workflow、判断起始阶段、裁剪/循环/回退、交接和授权；Workflow 负责专业步骤和质量门禁。本索引只描述能力与状态，不规定固定串行顺序。

典型路径：

- 项目启动：`project-bootstrap` → 工程初始化/Feature 研发。
- 工程初始化：`engineering-initialization`。
- 完整/小型 Feature：`feature-development`。
- Bug Fix/Refactoring：`maintenance`。
- 系统架构演进：`architecture-evolution`。
- 专题研究或单项专业工作：直接调用 Discovery 或对应 Workflow。
- 恢复已有工作项：读取 `work/active/<工作项 ID>/index.md` 和现有产物，从最后满足的门禁继续。

各 Workflow 的进入条件、有效实施依据、产物、质量门禁和交接以自身 WORKFLOW.md 为准；非 Feature 工作不强制生成 Requirement/SPEC。用户给出的工作项事实、长期认知和授权范围仍需在每次执行前核对。
