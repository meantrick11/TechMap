# Project Bootstrap

> 状态：V0.1 冻结版（2026-11-30），待真实工作验证。Greenfield 场景：把模糊想法/问题转化为产品、领域和架构设计基线，为后续工程初始化和 Feature 研发提供依据；不包含工程初始化或首个 Feature 实施。
>
> 组合：[Discovery](../workflows/discovery/WORKFLOW.md) → [Product Definition](../workflows/product-definition/WORKFLOW.md) → [Domain Design](../workflows/domain-design/WORKFLOW.md)（条件）→ [Architecture Design](../workflows/architecture-design/WORKFLOW.md)。各 Workflow 的专业步骤和质量门禁以其自身文档为准。
>
> 通用约定见 [Scenario 索引](index.md)；恢复字段与规则以 [work/README.md](../../work/README.md) 为准。

## 1. 适用与不适用

**适用**：

- 新项目从零开始，尚无确认的产品定义和架构基线。
- 已有零散想法、用户问题或机会，需要形成产品/领域/架构设计基线。
- 产品方向已部分确认，但缺少产品定义或架构基线。

**不适用**：

- 已有可用的产品/架构基线，只需实现 Feature → 使用 [feature-development](feature-development.md)。
- 已有架构基线，只缺工程基础 → 使用 [engineering-initialization](engineering-initialization.md)。
- 只做专题研究，不形成产品/架构设计基线 → 直接调用 Discovery。
- 已有系统架构演进 → 使用 [architecture-evolution](architecture-evolution.md)。

**推荐后续 Scenario**：`engineering-initialization`、`feature-development`。Scenario 可以声明推荐后续路径，但不自动执行。

## 2. 入口与起始判断

### 进入条件

- 用户明确要启动新项目或形成项目设计基线。
- 至少存在初始问题、想法、目标用户/场景或机会描述。
- 用户授权进行 Discovery / Product Definition / Domain Design / Architecture Design 的范围。
- 没有把未确认的假设当作项目事实。

### 工作项

- Discovery 可以在正式工作项之前进行；产生持续维护的探索材料时再创建工作项。
- 在形成持久化 `product-definition.md` 或开始 `architecture.md` 前，必须创建或复用 `work/active/<工作项 ID>/`。
- 不在本 Scenario 中创建空的工程代码目录或实现工作项。

### 起始 Workflow 判断

| 当前状态 | 起始 Workflow |
|---|---|
| 只有模糊想法/问题，无系统化探索 | Discovery |
| 已有 Discovery 认知，无产品定义基线 | Product Definition |
| 已有产品定义基线，无领域/架构基线 | Domain Design（条件）或 Architecture Design |
| 已有产品/领域基线，无架构基线 | Architecture Design |
| 已有可用产品/架构基线 | 不进入本 Scenario，转后续 Scenario |

## 3. Workflow 组合与裁剪

| 顺序 | Workflow | 必要性 | 进入条件/依据 | 主要产物 | 跳过/回退 |
|---|---|---|---|---|---|
| 1 | Discovery | 必需；已有确认探索认知可裁剪 | 初始想法、问题、机会 | `discovery.md`、已确认认知、待决事项 | 认知不足回到 Discovery；产品方向变化回到问题框定 |
| 2 | Product Definition | 必需；已有产品基线可跳过 | Discovery 认知、用户确认 | `product-definition.md`、产品定义基线 | 证据不足回到 Discovery；范围/价值变化重新定义 |
| 3 | Domain Design | 条件：领域复杂、核心语义不清或多团队需要统一语言 | 产品定义基线、核心场景 | `domain-design.md`、`docs/domain/` 更新 | 语义冲突回到领域建模；不需要时不强制 |
| 4 | Architecture Design | 目标为 Architecture-ready 时必需 | 产品/领域基线、技术约束 | `architecture.md`、`docs/architecture/`、`docs/standards/`、`docs/modules/` | 架构不可行回到产品/领域；小项目可裁剪工程基础细节，但需说明 |
| 5 | Consolidation | 仅工作项正式关闭前；无长期知识时可简化 | 设计基线、docs 更新、未决/遗留 | `index.md`、必要的 docs/决策更新 | 阶段暂停或 Scenario 完成不等于工作项关闭，不强制每次归档 |

**允许的停止点**：

- **Product-ready**：产品定义基线完成，用户决定暂不进入领域/架构。
- **Architecture-ready**：架构基线完成，可交接工程初始化或 Feature 研发。

**裁剪规则**：

- Domain Design 可按领域复杂度裁剪，但不能用“没有领域模型”掩盖核心语义冲突。
- Architecture Design 可按项目规模裁剪工程基础/视图，但 Greenfield 架构基线至少应包含系统边界、技术路线和工程基础方向。
- 不在本 Scenario 中执行工程初始化、安装依赖、创建业务代码或实施首个 Feature。

## 4. 交接与上下文

### 读取

- 用户初始想法、约束和授权。
- `docs/product/`、`docs/domain/`、`docs/discovery/`、`docs/decisions/` 现有认知。
- 相关 Template：Discovery、Product Definition、Domain Design、Architecture Design。
- 当前工作项 `index.md`（如有）。

### 写入与传递

- 探索、产品定义、领域设计和架构设计分别写入对应工作项产物。
- 已确认长期认知按 Workflow 职责回流到 `docs/product/`、`docs/domain/`、`docs/architecture/`、`docs/standards/`、`docs/modules/` 和 `docs/decisions/`。
- 交接时只传：产物路径、基线状态、关键决策、未决事项、阻塞和下一步。
- 更新 `index.md`：Scenario、当前阶段、最后完成门禁、产物、阻塞、下一步。
- 不复制产物正文到 index 或 Scenario 文件。

## 5. 确认与授权

| 节点 | 需要确认/授权 |
|---|---|
| Discovery 方向 | 用户确认探索方向；不把方向确认写成市场/价值已验证 |
| Product Definition 基线 | 用户确认产品定义基线、范围和关键取舍 |
| Domain Design 基线 | 用户/领域负责人确认核心语义和领域边界 |
| Architecture Design 基线 | 用户/负责人确认架构、工程基础和架构约束 |
| 后续 Scenario | 用户授权进入工程初始化或 Feature 研发；本 Scenario 不自动执行 |

已授权完整 Scenario 时，在满足各 Workflow 门禁的前提下持续推进，不逐阶段重复询问“是否继续”；重大决策、阻塞、超出授权范围或高风险操作仍按项目规则确认。

## 6. 完成、停止与失败

**完成条件**：

- Scenario 完成：达到 Product-ready 或 Architecture-ready 停止点，对应基线已确认，相关 `docs/` 已更新或明确无需更新，`index.md` 已记录状态、产物、未决和下一步。
- 工作项正式关闭：在 Scenario 完成基础上完成必要的 Consolidation 检查；无长期知识回流时可简化，但不得把阶段暂停当作正式关闭。

**阶段暂停、Scenario 完成与正式关闭**：

- **阶段暂停**：Product-ready/Architecture-ready 后暂停，不要求 Consolidation 或归档；只更新 `index.md`。
- **Scenario 完成**：设计基线达成，不代表工作项必须关闭或归档。
- **工作项正式关闭**：按 [work/README.md](../../work/README.md) 和 [Consolidation](../workflows/consolidation/WORKFLOW.md) 检查未完成验收/阻塞、知识回流和归档条件；没有长期知识时可简化。

**允许停止**：

- 用户在产品定义后决定暂停，保留 Product-ready 状态。
- 用户只要求产品/领域设计，不进入架构。
- 架构阶段因关键约束/证据不足进入 Draft/Blocked。

**失败/回退**：

- Discovery 证据不足 → 保留待验证问题，不强行进入 Product Definition。
- 产品定义与证据冲突 → 回到 Discovery 或 Product Definition。
- 架构不可实施 → 回到 Product Definition / Domain Design 确认约束。
- 基线未确认 → 标记 Draft/Blocked，不伪装为完成。

## 7. 恢复

通用状态字段和恢复要求见 [work/README.md](../../work/README.md)。本 Scenario 的恢复起点：核对产品/领域/架构基线及 `docs/` 更新，从最后一个满足的 Workflow 门禁继续；基线或证据变化时重新验证受影响门禁，不重跑已确认阶段。
