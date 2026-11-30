# Feature Development

> 状态：V0.1 冻结版（2026-11-30），待真实工作验证。实现一个完整 Feature 或小型功能修改；覆盖需求、设计、计划、实施、验证、交付和必要归并。不是所有 Feature 都需要相同深度，但必要的专业工作和质量门禁不得跳过。
>
> 组合：[Requirement](../workflows/requirement/WORKFLOW.md) → [Technical Design](../workflows/technical-design/WORKFLOW.md)（条件）→ [Implementation Planning](../workflows/implementation-plan/WORKFLOW.md) → [Implementation](../workflows/implementation/WORKFLOW.md) → [Verification](../workflows/verification/WORKFLOW.md) → [Delivery](../workflows/delivery/WORKFLOW.md)（条件）→ [Consolidation](../workflows/consolidation/WORKFLOW.md)。
>
> 通用约定见 [Scenario 索引](index.md)；恢复字段与规则以 [work/README.md](../../work/README.md) 为准。

## 1. 适用与不适用

**适用**：

- 有明确产品/架构基线，需要新增或修改用户/业务功能。
- 小型功能修改，影响范围有限、无系统级架构变化。
- 已有 Requirement 基线，需要继续技术设计、实施和验证。

**不适用**：

- 缺陷修复或行为保持型重构 → 使用 [maintenance](maintenance.md)。
- 新项目从零开始 → 使用 [project-bootstrap](project-bootstrap.md)。
- 系统架构、技术栈、工程基础或跨模块边界变化 → 使用 [architecture-evolution](architecture-evolution.md)。
- 只做专题研究 → 直接调用 Discovery。

## 2. 入口与起始判断

### 进入条件

- 产品/架构基线可用，或明确本 Feature 不影响系统级架构。
- Feature 目标、用户/业务场景和范围有足够依据。
- 已确认 Domain Design / Architecture Design 的约束（如有）已加载。
- 用户授权 Feature 研发范围；实施和发布授权按项目规则。
- 已有充分需求依据时，可以省略独立 Requirement 阶段，但范围、验收标准和关键约束必须在工作项中保留，不能省略必要的需求定义内容。

### 有效实施依据

| 工作类型 | 有效实施依据 |
|---|---|
| 完整 Feature | Requirement + 验收标准 + SPEC/必要设计结论 |
| 小型修改 | 明确变更范围、约束、验收标准 + 必要设计结论（可内联） |
| 已有需求基线 | 已确认 Requirement + 相关 SPEC/设计结论 |
| 跨领域/架构影响 | 额外加载 Domain Design / Architecture Design 约束，必要时回到对应 Workflow |

### 起始 Workflow 判断

| 当前状态 | 起始 Workflow |
|---|---|
| 无需求基线 | Requirement |
| 已有已确认 Requirement，缺少技术设计 | Technical Design |
| 已有充分需求依据，范围/验收明确 | 可跳过独立 Requirement，进入 Technical Design 或 Implementation Planning |
| 小型修改，影响/风险可控且设计充分（可包含用户行为变化） | Implementation Planning（记录范围、验收和设计充分性） |
| 需求或架构约束冲突 | 回到 Requirement / Architecture Design |
| 已确认 SPEC 和 plan，仅需实施 | Implementation |

### 小型修改轻量 profile

轻量模式判断依据是：影响范围有限、风险可控、设计充分、无重大契约变化。不要求完全没有用户行为变化；用户可见但影响可控的行为变化仍可使用轻量模式，但必须补充相应验收和回归。

- 允许把技术设计结论内联到 Requirement、工作项记录或 plan，允许 plan 内联 Task Contract。
- 允许跳过独立 Technical Design，但必须记录：变更范围、约束、验收标准、影响分析和设计充分性判断。
- Implementation 的任务级自测、Verification 的适用验收要求、正式关闭前的 Consolidation 检查不得失效。
- 重大 API/数据/权限/状态/跨模块契约变化，回到完整 Technical Design；局部、低风险契约调整可内联设计并记录理由。

## 3. Workflow 组合与裁剪

| 顺序 | Workflow | 必要性 | 进入条件/依据 | 主要产物 | 跳过/回退 |
|---|---|---|---|---|---|
| 1 | Requirement | 必需；已有充分需求依据可跳过，但范围/验收仍需记录 | Feature 目标、用户/业务场景、约束 | `requirement.md`、需求基线/工作项记录 | 目标/范围不清回到用户/产品；领域冲突回到 Domain Design |
| 2 | Technical Design | 通常必需；小型修改可裁剪 | Requirement/有效依据、架构约束 | `spec.md`、按需 `design-review.md` | 设计充分且无重大契约变化可内联；架构冲突回到 Architecture Design |
| 3 | Implementation Planning | 必需 | 有效实施依据、必要设计结论 | `plan.md`、按需 `tasks/` | 计划不可执行回到设计/需求 |
| 4 | Implementation | 必需 | 已确认 plan/Task Contract | 代码、测试、配置变更、Task 执行记录 | 失败回到计划/设计；不静默扩大范围 |
| 5 | Verification | 必需 | 任务完成、任务级测试证据 | `verification.md`、综合测试/证据 | 失败回到 Implementation/Technical Design |
| 6 | Delivery | 条件：需要发布/部署/移交 | Verification 技术结论、发布授权 | `delivery.md`、发布/移交证据 | 无发布时跳过并记录；业务验收单独记录 |
| 7 | Consolidation | 正式关闭前必需；无长期知识时可简化 | 需求/设计/实施/验证/交付材料 | `index.md`、`docs/` 更新 | 未完成验收/阻塞时不得完整归档 |

## 4. 交接与上下文

### 读取

- Product Definition、Domain Design、Architecture Design 的已确认约束。
- Requirement/SPEC/设计评审、plan/Task Contract、代码库现状。
- `docs/standards/`、`docs/modules/` 中的工程和模块约定。
- 当前工作项 `index.md`（Scenario、阶段、产物、阻塞、授权）。

### 写入与传递

- 各阶段产物写入对应工作项路径；交接只传路径、基线、门禁结论、未决和阻塞。
- 实施证据写入 Task Execution Record 和 `evidence/`；Verification 引用任务级证据，不复制。
- Delivery 只记录交付/发布/业务验收状态，不复制验证细节。
- Consolidation 更新 `docs/`、决策记录和 `index.md`；无长期知识时可简化，但仍检查未完成验收/阻塞。
- 不复制产物正文到 Scenario 或 index。

## 5. 确认与授权

| 节点 | 需要确认/授权 |
|---|---|
| Requirement 基线 | 用户确认需求范围、验收标准和关键取舍 |
| Technical Design 基线 | 用户确认版本和范围；设计评审结论明确 |
| Implementation Planning | 常规计划 Agent 评审；重大策略/风险/范围/契约变化需用户确认 |
| Implementation | 已授权 Scenario 在门禁满足时推进；超出范围或高风险操作重新授权 |
| Delivery | 生产发布、数据迁移、权限变更需明确授权 |
| Consolidation/归档 | 正式关闭前检查；归档授权按项目规则 |

已授权完整 Scenario 时，满足阶段门禁后持续推进，不逐阶段重复询问“是否继续”；重大决策、阻塞、超出授权和高风险操作仍需确认。

## 6. 完成、停止与失败

**完成条件**：

- 需求/设计/实施/验证按适用路径完成，Verification 结论与证据一致。
- 需要交付时 Delivery 记录技术交付状态；业务验收 Passed/Pending/Not Required 分开记录。
- Consolidation 检查完成，`index.md` 和 `docs/` 按需更新。
- 工作项可正式关闭或进入后续工作。

**允许停止**：

- 需求或设计完成后用户暂停，保留中间基线。
- 实施完成但 Verification 未开始，保留待验证状态。
- Verification 完成但 Delivery 不适用，记录 Not Required。
- 业务验收 Pending：技术交付完成，但工作项不得标记完整业务交付。

**失败/回退**：

- 需求冲突 → Requirement / Product Definition。
- 领域语义冲突 → Domain Design。
- 架构/工程基础冲突 → Architecture Design。
- 技术契约不可实施 → Technical Design。
- 实施缺陷 → Implementation。
- 验证失败 → Implementation / Technical Design。
- 发布失败/回滚 → Delivery / Verification / Implementation。

## 7. 恢复

通用状态字段和恢复要求见 [work/README.md](../../work/README.md)。本 Scenario 的恢复起点：核对需求/设计基线、plan/Task、代码版本、验证证据和交付状态，从最后一个满足的 Workflow 门禁继续；需求、设计、代码或环境变化时重新验证受影响门禁。
