# Engineering Initialization

> 状态：V0.1 冻结版（2026-11-30），待真实工作验证。已有架构基线，建立可持续开发、测试、构建、交付和运行的工程基础；不是业务 Feature 研发。获得初始化授权后执行实际工程初始化，未授权前只做设计和约束。
>
> 组合：[Architecture Design](../workflows/architecture-design/WORKFLOW.md)（条件）→ [Technical Design](../workflows/technical-design/WORKFLOW.md)（条件）→ [Implementation Planning](../workflows/implementation-plan/WORKFLOW.md) → [Implementation](../workflows/implementation/WORKFLOW.md) → [Verification](../workflows/verification/WORKFLOW.md) → [Delivery](../workflows/delivery/WORKFLOW.md)（条件）→ [Consolidation](../workflows/consolidation/WORKFLOW.md)。
>
> 通用约定见 [Scenario 索引](index.md)；恢复字段与规则以 [work/README.md](../../work/README.md) 为准。

## 1. 适用与不适用

**适用**：

- Greenfield 项目已有架构基线，但尚无仓库结构、工具链、测试骨架、构建或 CI/CD 基础。
- Brownfield 项目需要补齐或重建工程基础。
- 架构演进后需要更新工程基础、测试体系或运行基础。
- 获得初始化授权后，可以实际创建 Repository/工程结构、安装依赖、配置工具链、测试及构建环境；外部服务、生产环境、费用及高风险操作另行授权。

**不适用**：

- 需要实现业务 Feature → 使用 [feature-development](feature-development.md)。
- 只是单点 Bug Fix/Refactoring → 使用 [maintenance](maintenance.md)。
- 架构尚未确定 → 先进入 [project-bootstrap](project-bootstrap.md) 或 [architecture-evolution](architecture-evolution.md)。

## 2. 入口与起始判断

### 进入条件

- 已有可用的架构基线，或本 Scenario 先补 Architecture Design。
- 工程初始化范围、验收条件、环境/权限边界明确。
- 用户授权进行工程初始化；授权后可以创建工程结构、安装依赖、配置工具链、测试及构建环境；外部服务、生产环境、费用及高风险操作需另行授权。
- 不把架构基线当作工程已初始化。

### 有效实施依据

Engineering Initialization 不强制生成业务 Requirement 或重复生成 Engineering SPEC。有效依据为：

- Architecture Baseline（系统边界、工程基础设计、架构约束）。
- 工程初始化要求及验收条件（Repository/工程结构、工具链、测试、构建、配置、质量门禁、CI/CD、可观测性等）。
- 架构基线未覆盖的必要设计；不足时由 Technical Design 补充。

### 起始 Workflow 判断

| 当前状态 | 起始 Workflow |
|---|---|
| 无架构基线，或工程基础设计不足 | Architecture Design |
| 架构基线已覆盖工程基础设计，初始化范围/验收明确 | Implementation Planning |
| 架构基线不足以支持实施，但无需回到架构 | Technical Design |
| 已有已确认初始化设计和计划，只差执行 | Implementation |

### 设计充分性判断

- 架构基线已明确技术栈、Repository/工程结构、测试/构建/CI/CD 基础、配置/密钥、质量门禁和初始化验收条件 → 可跳过 Technical Design，在 `index.md`/`plan.md` 记录设计充分性判断。
- 架构基线只给方向，缺少可实施契约或工程冲突风险较高 → 使用 Technical Design 补充必要设计；产物可称 Engineering SPEC，但不要求重复业务需求。

## 3. Workflow 组合与裁剪

| 顺序 | Workflow | 必要性 | 进入条件/依据 | 主要产物 | 跳过/回退 |
|---|---|---|---|---|---|
| 1 | Architecture Design | 条件：无基线或工程基础设计不足 | 产品/领域基线、技术约束 | `architecture.md`、`docs/architecture/`、`docs/standards/`、`docs/modules/` | 架构不可行回到架构/产品；本阶段不执行初始化 |
| 2 | Technical Design | 条件：架构不足以支持实施 | Architecture Baseline、初始化要求/验收 | `spec.md`（Engineering SPEC）或等效设计结论 | 设计充分时可跳过并记录理由；不强制重复业务需求 |
| 3 | Implementation Planning | 必需 | 有效实施依据、必要设计结论 | `plan.md`、按需 `tasks/` | 初始化范围不清回到设计/架构 |
| 4 | Implementation | 必需 | 已确认 plan/Task Contract | Repository/工程结构、依赖安装、工具链、测试/构建/CI 基础、配置基线 | 失败回到计划/设计；不写业务 Feature |
| 5 | Verification | 必需 | 任务完成、工程就绪验收条件 | `verification.md`（工程就绪） | 失败回到 Implementation；不冒充 Feature 验收 |
| 6 | Delivery | 条件：初始化包含环境/部署交付 | 工程验证结论、环境/权限授权 | `delivery.md` | 无发布/部署时跳过并记录理由 |
| 7 | Consolidation | 正式关闭前必需；无长期知识时可简化 | 初始化产物、验证/交付结论 | `index.md`、`docs/standards/`、`docs/modules/` 更新 | 未完成验收/阻塞时不得完整归档 |

## 4. 交接与上下文

### 读取

- Architecture Baseline、`docs/architecture/`、`docs/standards/`、`docs/modules/`。
- 工程初始化要求、验收条件、环境/权限/工具约束。
- 现有代码/仓库/构建/CI 状态（Brownfield）。
- 当前工作项 `index.md`（Scenario、阶段、产物、阻塞）。

### 写入与传递

- 计划写入 `plan.md`；复杂初始化任务按需使用 `tasks/<task-id>.md`。
- 实施记录写入 Task Execution Record；工程就绪证据放 `evidence/` 并按引用传递。
- 已确认长期工程标准更新到 `docs/standards/`，模块/接口约定更新到 `docs/modules/`，系统架构约束更新到 `docs/architecture/`。
- `index.md` 记录有效实施依据、工程初始化状态、最后完成门禁、证据和下一步。
- 不复制架构/计划/验证正文到 Scenario 或 index。

## 5. 确认与授权

| 节点 | 需要确认/授权 |
|---|---|
| 工程初始化范围 | 用户确认范围、验收条件和环境边界，并授权实际创建工程结构、安装依赖、配置工具链/测试/构建环境 |
| 设计充分性 | Agent/用户判断是否需要 Technical Design；跳过时记录理由和风险 |
| 计划基线 | 常规计划由 Agent 评审；重大工具链/工程策略/风险需用户确认 |
| 实施 | 已授权 Scenario 在门禁满足时推进；涉及仓库创建、CI/CD、外部服务、费用或权限时按项目规则授权 |
| 外部服务/生产/费用/高风险 | 另行授权；不得因初始化授权而自动执行生产部署、外部付费服务或权限变更 |
| 交付 | 涉及生产环境、部署或权限变更时取得明确授权 |
| 归档 | 正式关闭前完成 Consolidation 检查；无长期知识可简化 |

## 6. 完成、停止与失败

**完成条件**：

- 工程基础达到初始化验收条件：可构建、可测试、可运行、静态检查/质量门禁可用、CI/CD 基础可用（按范围）。
- Verification 给出工程就绪结论，证据关联代码/环境/配置。
- `docs/standards/`、`docs/modules/` 和 `index.md` 已更新。
- 明确“工程已初始化”，不把架构基线描述为已初始化。

**允许停止**：

- 只完成工程基础设计，不执行初始化：保留 Architecture/Technical Design 基线，标记初始化未开始。
- 初始化部分完成：记录已完成/未完成项、阻塞和恢复条件，不标记完整完成。
- Delivery 不适用时，在 Verification 后结束本 Scenario 的执行并说明原因；如果随后要正式关闭工作项，仍按 [work/README.md](../../work/README.md) 和 [Consolidation](../workflows/consolidation/WORKFLOW.md) 做必要检查（无长期知识时可简化）。阶段停止不等于工作项正式关闭。

**失败/回退**：

- 架构不足以支持工程基础 → 返回 Architecture Design。
- 工程冲突/契约不清楚 → 返回 Technical Design。
- 实施失败 → 返回 Implementation Planning/Implementation。
- 环境/权限/外部依赖阻塞 → 记录阻塞，不伪造初始化成功。

## 7. 恢复

通用状态字段和恢复要求见 [work/README.md](../../work/README.md)。本 Scenario 的恢复起点：核对 Architecture Baseline、初始化范围、工程基础设计和验证证据，从最后一个满足的 Architecture/Technical Design/Planning/Implementation/Verification 门禁继续；工程基础或架构约束变化时重新验证受影响门禁。
