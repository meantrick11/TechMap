# Architecture Evolution

> 状态：V0.1 冻结版（2026-11-30），待真实工作验证。处理已有系统的架构、质量属性、技术债、扩展性或迁移演进；支持“只做架构决策”和“演进交付”两种停止点，不强制推倒重来。
>
> 组合：[Architecture Design](../workflows/architecture-design/WORKFLOW.md) → [Requirement](../workflows/requirement/WORKFLOW.md)（条件）→ [Technical Design](../workflows/technical-design/WORKFLOW.md) → [Implementation Planning](../workflows/implementation-plan/WORKFLOW.md) → [Implementation](../workflows/implementation/WORKFLOW.md) → [Verification](../workflows/verification/WORKFLOW.md) → [Delivery](../workflows/delivery/WORKFLOW.md)（条件）→ [Consolidation](../workflows/consolidation/WORKFLOW.md)。
>
> 通用约定见 [Scenario 索引](index.md)；恢复字段与规则以 [work/README.md](../../work/README.md) 为准。

## 1. 适用与不适用

**适用**：

- 已有系统出现架构瓶颈、质量属性不足、技术债、扩展性/可维护性问题。
- 需要调整系统边界、模块/服务划分、技术路线、数据所有权、工程基础或部署运行方式。
- 需要进行渐进迁移、兼容改造或架构约束更新。

**不适用**：

- 新项目从零设计产品/架构 → 使用 [project-bootstrap](project-bootstrap.md)。
- 只是实现业务 Feature，不影响系统级架构 → 使用 [feature-development](feature-development.md)。
- 单点 Bug Fix/Refactoring → 使用 [maintenance](maintenance.md)。

## 2. 入口与起始判断

### 进入条件

- 已有系统/架构基线和可识别的现状（代码、部署、运行数据、技术债）。
- 明确架构问题、目标质量属性或演进方向。
- 用户授权架构分析和必要的迁移实施范围；生产发布/迁移/权限变更另行授权。
- 不把目标架构描述为已实现。

### 有效实施依据

- Architecture Change Baseline：现状、目标架构、系统边界、质量属性、技术选型、工程基础、架构约束、迁移/演进策略。
- 必要迁移设计：迁移步骤、兼容窗口、回滚、数据/接口/部署影响。
- 如包含新业务能力，Requirement 作为补充依据；不强制为纯架构演进生成业务需求。

### 纯架构演进验收依据

| 验收依据 | 要验证什么 |
|---|---|
| 架构变更目标 | 目标架构/边界/技术路线是否达到已确认目标 |
| 质量属性场景 | 性能、可用性、安全、可维护性等场景是否满足约定度量 |
| 迁移与兼容 | 迁移步骤、兼容窗口、数据/接口/部署兼容是否成立 |
| 回滚要求 | 回滚触发条件、回滚步骤、数据恢复和回滚后验证是否可用 |
| 适用 Fitness Functions | 模块依赖、循环依赖、接口兼容、数据所有权等约束是否被验证或明确留待实施阶段 |
| 业务验收 | 纯架构演进不改变业务行为时标记 Not Required；若含业务变化，按 Requirement/Feature 验收 |

纯架构演进不以业务 Feature 验收替代上述依据；Verification 和 Delivery 只实际验证适用的部分，不伪造业务验收。

### 起始 Workflow 判断

| 当前状态 | 起始 Workflow |
|---|---|
| 尚无明确架构决策 | Architecture Design |
| 已有架构基线，需要实现新业务能力 | Requirement |
| 架构决策已确认，需要落地设计 | Technical Design |
| 设计已确认，需要迁移/改造计划 | Implementation Planning |
| 已确认计划，仅需执行 | Implementation |

### 两种模式

| 模式 | 目标 | 停止点 |
|---|---|---|
| Decision-only | 形成目标架构、迁移策略和架构约束，不实施 | Architecture Baseline 确认 |
| Evolution delivery | 完成架构变更的设计、实施、验证和必要交付 | Verification 完成；Delivery 按适用性 |

## 3. Workflow 组合与裁剪

| 顺序 | Workflow | 必要性 | 进入条件/依据 | 主要产物 | 跳过/回退 |
|---|---|---|---|---|---|
| 1 | Architecture Design | 必需（Brownfield） | 现状架构、技术债、质量属性、演进目标 | `architecture.md`、`docs/architecture/`、`docs/standards/`、`docs/modules/` | 目标不可行回到现状/约束；Decision-only 在此停止 |
| 2 | Requirement | 条件：包含新业务能力/范围 | 产品/领域基线、架构约束 | `requirement.md`、需求基线 | 纯架构演进可跳过并记录理由 |
| 3 | Technical Design | 通常必需 | 架构基线、需求（如有）、迁移约束 | `spec.md`、迁移/兼容设计 | 架构不可实施回到 Architecture Design |
| 4 | Implementation Planning | 必需（Evolution delivery） | 有效依据、设计结论、迁移策略 | `plan.md`、按需 `tasks/` | 迁移顺序/回滚不清回到设计 |
| 5 | Implementation | 必需（Evolution delivery） | 已确认 plan/Task Contract | 代码、配置、迁移、Task 执行记录 | 失败回到计划/设计；不静默扩大范围 |
| 6 | Verification | 必需（Evolution delivery） | 任务完成、迁移/兼容/质量要求、纯架构演进验收依据 | `verification.md`、迁移/回归/质量证据 | 失败回到 Implementation/Technical Design |
| 7 | Delivery | 条件：需要发布/部署/移交 | Verification 结论、发布授权 | `delivery.md` | 无发布时跳过并记录 |
| 8 | Consolidation | 正式关闭前必需；无长期知识时可简化 | 架构/实施/验证/交付材料 | `index.md`、`docs/` 更新 | 未完成验收/阻塞时不得完整归档 |

## 4. 交接与上下文

### 读取

- 现有 `docs/architecture/`、`docs/standards/`、`docs/modules/`、`docs/decisions/`。
- 代码、部署、运行数据、监控、技术债和历史故障。
- 产品/领域/需求约束（如有）。
- 当前工作项 `index.md`（Scenario、阶段、产物、阻塞、授权）。

### 写入与传递

- 架构决策/迁移策略写入 `architecture.md`，长期内容回流到 `docs/architecture/`、`docs/standards/`、`docs/modules/` 和 `docs/decisions/`。
- 需求/设计/计划/验证/交付按对应 Workflow 写入工作项产物。
- 交接只传：架构基线、有效实施依据、迁移策略、产物路径、门禁结论、未决和阻塞。
- `index.md` 记录模式（Decision-only/Evolution delivery）、当前阶段、最后完成门禁、产物和下一步。
- 不复制架构/设计/验证正文到 Scenario 或 index。

## 5. 确认与授权

| 节点 | 需要确认/授权 |
|---|---|
| 架构基线 | 用户/负责人确认目标架构、质量属性、技术选型、工程基础和迁移策略 |
| Requirement/Technical Design 基线 | 按适用性确认业务范围和技术设计 |
| Implementation Planning | 常规计划 Agent 评审；重大迁移/风险/范围变化需用户确认 |
| Implementation | 已授权 Scenario 在门禁满足时推进；超出范围或高风险操作重新授权 |
| Delivery | 生产发布、数据迁移、权限变更需明确授权 |
| 归档 | 正式关闭前完成 Consolidation 检查；无长期知识可简化 |

## 6. 完成、停止与失败

**完成条件**：

- Decision-only：架构基线、迁移策略和架构约束已确认，`docs/architecture/` 等已更新；明确未实施。
- Evolution delivery：设计、实施、验证按适用路径完成；迁移/兼容/回滚证据完整；纯架构演进按“架构变更目标/质量属性场景/迁移兼容/回滚/Fitness Functions”验收；需要交付时 Delivery 记录技术交付状态。
- Consolidation 检查完成，`index.md` 和 `docs/` 按需更新。

**允许停止**：

- 只完成架构决策，不进入实施：保留 Architecture Baseline，标记未实现。
- 迁移分批进行：记录已完成/未完成批次、兼容窗口和恢复条件。
- Delivery 不适用：明确 Not Required。

**失败/回退**：

- 架构约束不合理/不可实施 → 返回 Architecture Design。
- 新业务能力改变架构约束 → 回到 Architecture Design / Requirement。
- 迁移失败/兼容性不足 → 返回 Technical Design / Implementation Planning。
- 验证失败 → Implementation / Technical Design。
- 发布失败/回滚 → Delivery / Verification / Implementation。

## 7. 恢复

通用状态字段和恢复要求见 [work/README.md](../../work/README.md)。本 Scenario 的恢复起点：核对模式（Decision-only/Evolution delivery）、架构基线、迁移/兼容计划、代码/配置/数据版本和验证证据，从最后一个满足的门禁继续；架构/迁移/环境变化时重新验证受影响门禁。
