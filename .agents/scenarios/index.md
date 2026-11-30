# Scenario 索引

> 状态：V0.1 冻结版（2026-11-30），待真实工作验证。Scenario 根据实际工作场景组合已有 Workflow，决定起始阶段、裁剪、循环、回退、交接、授权和停止条件；不重复 Workflow 的专业步骤、质量门禁和 Skill 使用细节。

Routing 见 [routing.md](../routing.md)；本索引只列可用场景和通用约定，不复制路由判断逻辑。Routing 选择 Scenario 后，具体起始阶段、裁剪、循环、回退和交接由对应 Scenario 文件决定。

## 场景

| Scenario | 适用场景 | 主要路径 | 默认停止点 |
|---|---|---|---|
| [project-bootstrap](project-bootstrap.md) | Greenfield：从模糊想法到产品/领域/架构设计基线 | Discovery → Product Definition → Domain Design（条件）→ Architecture Design | Product-ready 或 Architecture-ready；不含工程初始化和首个 Feature |
| [engineering-initialization](engineering-initialization.md) | 已有架构基线，建立可运行的工程基础 | Architecture Design（条件）→ Technical Design（条件）→ Implementation Planning → Implementation → Verification → Delivery（条件）→ Consolidation | 工程基础就绪；不是业务 Feature |
| [feature-development](feature-development.md) | 完整 Feature、小型功能修改 | Requirement → Technical Design（条件）→ Implementation Planning → Implementation → Verification → Delivery（条件）→ Consolidation | Feature 验证完成/交付完成；业务验收单独记录 |
| [maintenance](maintenance.md) | Bug Fix、行为保持型 Refactoring | 影响/复现 → Technical Design（条件）→ Implementation Planning（条件）→ Implementation → Verification → Delivery（条件）→ Consolidation | 修复/重构验证完成；需要时交付 |
| [architecture-evolution](architecture-evolution.md) | Brownfield 架构、质量属性、技术债、迁移演进 | Architecture Design → Requirement（条件）→ Technical Design → Implementation Planning → Implementation → Verification → Delivery（条件）→ Consolidation | 架构基线（Decision-only）或演进交付完成 |

## 不作为独立 Scenario

| 工作 | 处理方式 |
|---|---|
| 专题研究与探索 | 直接调用 [Discovery Workflow](../workflows/discovery/WORKFLOW.md)；若形成产品方向，交给 `project-bootstrap` 或 Product Definition |
| 单项专业工作 | 直接调用对应 Workflow；没有跨阶段组合时不包装 Scenario |
| 已有工作项恢复 | 通用恢复机制：读取工作项 `index.md`、基线和产物，从最后满足的门禁继续；详见 [work/README.md](../../work/README.md) |
| 小型功能修改 | `feature-development` 的轻量 profile，不单独建 Scenario |

## 通用约定

- **Workflow 是专业工作和质量门禁的权威**：Scenario 只决定组合、顺序、跳过、循环、回退、交接和授权，不复制 Workflow 内部步骤。
- **有效实施依据**：不同工作类型使用 Requirement、SPEC、Architecture Baseline、缺陷描述、重构目标、架构变更基线或小型变更范围等充分依据；不强制所有工作生成 Requirement 和 SPEC。
- **裁剪不等于跳过专业要求**：简单任务可以内联设计、实施规划和 Task Contract，但 Implementation 的任务级自测、Verification 的适用验收要求和正式关闭前的 Consolidation 检查不得失效。
- **状态单一入口**：`work/active/<工作项 ID>/index.md` 保存工作项整体状态；Scenario 不建立独立状态文件、上下文数据库或知识库。
- **上下文按引用传递**：Scenario 传递产物路径、有效基线、门禁结论、未决事项和阻塞，不复制产物正文。
- **授权分层**：单 Workflow 授权只覆盖该 Workflow；完整 Scenario 授权覆盖 Scenario 声明的路径和阶段，门禁满足时持续推进，不逐阶段重复询问；基线确认、重大决策、超出范围和高风险操作（生产发布、数据迁移、权限变更等）仍需单独确认。
- **文档不因 Scenario 变为只读**：`docs/` 按上下文协议和 Workflow 职责按需读取与更新，长期知识仍回流到对应权威文档。
