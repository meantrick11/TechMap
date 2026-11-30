# Maintenance

> 状态：V0.1 冻结版（2026-11-30），待真实工作验证。处理已有系统上的 Bug Fix 和行为保持型 Refactoring；不是业务 Feature 研发。两种模式共享编排，验证标准不同。允许从未知根因、不完整复现信息或用户报告的异常现象开始。
>
> 组合：影响/复现 → [Technical Design](../workflows/technical-design/WORKFLOW.md)（条件）→ [Implementation Planning](../workflows/implementation-plan/WORKFLOW.md)（条件）→ [Implementation](../workflows/implementation/WORKFLOW.md) → [Verification](../workflows/verification/WORKFLOW.md) → [Delivery](../workflows/delivery/WORKFLOW.md)（条件）→ [Consolidation](../workflows/consolidation/WORKFLOW.md)。
>
> 通用约定见 [Scenario 索引](index.md)；恢复字段与规则以 [work/README.md](../../work/README.md) 为准。

## 1. 适用与不适用

**适用**：

- Bug Fix：已有系统出现可描述、可复现或可观察的缺陷，需要根因修复和回归。
- Refactoring：需要改善结构、可维护性、性能或技术债，同时保持外部行为不变。
- 小型单点修复，或跨模块但不需要新增业务能力的维护改造。

**不适用**：

- 新增/修改业务行为 → 使用 [feature-development](feature-development.md)。
- 系统边界、技术路线、工程基础或跨模块架构变化 → 使用 [architecture-evolution](architecture-evolution.md)。
- 只是研究问题，不修改代码 → 直接调用 Discovery。

## 2. 入口与起始判断

### 进入条件

- 已有系统、代码库和可识别的行为基线。
- Bug Fix：缺陷描述、用户报告异常、复现步骤/证据（可完整或不完整）、预期行为、影响范围；未知根因也可以进入。
- Refactoring：重构目标、行为保持约束、影响范围、必要基线测试/指标。
- 用户授权维护范围；涉及发布、数据迁移、权限或高风险操作时另行授权。

### 诊断能力

- 允许从未知根因、不完整复现信息或用户报告的异常现象开始；先建立问题假设、影响范围和证据需求。
- 主动复用 [systematic-debugging](../skills/systematic-debugging/SKILL.md)、[change-impact](../skills/change-impact/SKILL.md) 等已有能力完成诊断、根因分析和影响分析。
- 无法稳定复现时，可以基于可靠日志、代码分析、历史故障和定向测试继续调查；必须记录假设、证据和不确定性，不进行无依据修复。
- 无法确认根因但需要缓解时，必须明确这是缓解措施而非根因修复，并保留后续调查项。

### 有效实施依据

| 模式 | 有效实施依据 |
|---|---|
| Bug Fix | 缺陷描述、复现/证据、预期行为、修复范围、必要设计结论 |
| Refactoring | 重构目标、行为保持约束、影响范围、基线测试/指标、必要设计结论 |

### 起始 Workflow 判断

| 当前状态 | 起始 Workflow |
|---|---|
| 单点缺陷，根因/修复范围清楚 | Implementation Planning（内联 Task）→ Implementation |
| 未知根因、复现不完整或只有用户报告异常 | 诊断/影响分析 → Technical Design 或 Implementation Planning（按风险） |
| 缺陷涉及接口/数据/状态/跨模块契约 | Technical Design → Implementation Planning → Implementation |
| 重构涉及结构、模块边界、公共接口或迁移 | Technical Design → Implementation Planning → Implementation |
| 多任务/并行/迁移 | Implementation Planning（可拆分任务）→ Implementation |
| 修复实际需要新增业务行为 | 转 feature-development |
| 需要改变系统架构/工程基础 | 转 architecture-evolution |

### 模式差异

| 模式 | 核心问题 | 验证重点 |
|---|---|---|
| Bug Fix | 根因是什么？修复是否覆盖复现和回归？ | 复现用例、回归、兼容性、失败路径 |
| Refactoring | 行为是否保持？结构/性能/质量是否改善？ | 基线行为测试、性能/质量指标、迁移兼容性 |

## 3. Workflow 组合与裁剪

| 顺序 | 工作/Workflow | 必要性 | 进入条件/依据 | 主要产物 | 跳过/回退 |
|---|---|---|---|---|---|
| 1 | 影响与复现分析 | 必需 | 缺陷/重构目标、代码库、日志/历史故障 | 复现记录或证据假设、影响清单、基线测试/指标 | 无法稳定复现时建立可验证假设，不猜修复 |
| 2 | Technical Design | 条件 | 契约/结构变化、复杂根因、跨模块 | `spec.md` 或内联设计结论 | 单点修复可跳过并记录理由；架构冲突回到 Architecture |
| 3 | Implementation Planning | 条件：多任务、并行、迁移或需要 Task Contract；单点修复也必须形成内联 Task/最小计划 | 有效依据、Task 边界、迁移/并行要求 | `plan.md`、按需 `tasks/` | 单点修复使用内联 Task；不强制独立任务文档 |
| 4 | Implementation | 必需 | 已确认修复/重构依据、计划/Task | 代码、测试、Task 执行记录 | 失败回到计划/设计 |
| 5 | Verification | 必需 | 任务完成、任务级测试证据 | `verification.md`（维护验收） | 失败回到 Implementation/Technical Design |
| 6 | Delivery | 条件：需要发布/部署/移交 | Verification 技术结论、发布授权 | `delivery.md` | 无发布时跳过并记录 |
| 7 | Consolidation | 正式关闭前必需；无长期知识时可简化 | 修复/重构/验证/交付材料 | `index.md`、`docs/` 更新 | 未完成验收/阻塞时不得完整归档 |

## 4. 交接与上下文

### 读取

- 缺陷报告/Issue、日志、复现步骤、预期行为；或重构目标、技术债、基线测试/指标。
- 相关代码、调用链、接口/数据契约、测试和环境。
- `docs/architecture/`、`docs/modules/`、`docs/standards/` 中已确认约束。
- 当前工作项 `index.md`（Scenario、阶段、产物、阻塞、授权）。

### 写入与传递

- 复现/影响记录写入工作项（可内联在 `plan.md` 或 Task Contract），必要时放 `evidence/`。
- 设计结论写入 `spec.md` 或内联到 plan/Task；不复制到 Scenario。
- 实施记录写入 Task Execution Record；验证写入 `verification.md`。
- 交接只传路径、基线、门禁结论、未决和阻塞。
- `index.md` 记录模式（Bug Fix/Refactoring）、有效依据、当前阶段、最后完成门禁、产物和下一步。

## 5. 确认与授权

| 节点 | 需要确认/授权 |
|---|---|
| 维护范围 | 用户确认缺陷/重构范围和不做什么 |
| 设计 | 触及公共契约、数据、权限或高风险结构时确认设计结论 |
| 实施 | 已授权 Scenario 在门禁满足时推进；超出范围或高风险操作重新授权 |
| 发布/迁移 | 生产发布、数据迁移、权限变更需明确授权 |
| 归档 | 正式关闭前完成 Consolidation 检查；无长期知识可简化 |

## 6. 完成、停止与失败

**完成条件**：

- Bug Fix：复现用例通过、根因修复、回归完成，Verification 结论有证据。
- Refactoring：行为保持约束满足，基线测试/指标通过，必要性能/质量目标达到或明确风险接受。
- 需要交付时 Delivery 记录技术交付状态；业务验收按适用性记录 Passed/Pending/Not Required。
- Consolidation 检查完成，`index.md` 和 `docs/` 按需更新。

**允许停止**：

- 修复/重构完成但未发布：保留技术验证状态。
- 只完成根因分析或重构方案，不实施：保留设计/分析基线。
- 业务验收不适用：明确 Not Required。

**失败/回退**：

- 无法复现 → 补证据/日志，不猜修复。
- 修复引入新行为 → 转 feature-development 或重新确认范围。
- 重构改变外部行为 → 回到需求/设计确认，不冒充行为保持。
- 架构/工程基础约束冲突 → architecture-evolution。
- 发布失败/回滚 → Delivery / Verification / Implementation。

## 7. 恢复

通用状态字段和恢复要求见 [work/README.md](../../work/README.md)。本 Scenario 的恢复起点：核对模式（Bug Fix/Refactoring）、复现/行为基线、设计/计划、代码版本和验证证据，从最后一个满足的门禁继续；复现/基线/代码/环境变化时重新验证受影响门禁。
