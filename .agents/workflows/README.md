# Workflow 组织与编排规范

Workflow 是项目运行的阶段主线。根目录 [AGENTS.md](../../AGENTS.md) 负责入口路由，[状态索引](index.md)标明各 Workflow 的可用性与状态，本文件只说明组织约定，不重复状态清单。

Scenario 组合多个 Workflow，见 [场景索引](../scenarios/index.md)；本文件不规定固定串行顺序。

## 六节契约

每份 Workflow 使用同一结构；进入条件、阶段约束、专业步骤、Skill/Template、产物、验证和交接分别落在对应章节，不另建平行台账。

| 章节 | 回答的问题 |
|---|---|
| **1. Purpose & Deliverables** | 本阶段解决什么问题、产出什么、写到哪里、职责边界是什么？ |
| **2. Required Context** | 进入前必须具备哪些用户输入、项目认知、上游契约、工程规范和实际资产？进入条件是什么？ |
| **3. Workflow** | 按什么专业步骤推进，哪些可裁剪、循环或回退，步骤何时算完成？ |
| **4. Resources** | 按需调用哪些 Skill、Template 和项目工具；外部能力的默认路径/流程如何适配？ |
| **5. Quality Gate** | 用什么检查项和证据判断质量，什么情况下不得通过或标记基线？ |
| **6. Completion & Transition** | 更新哪些产物和工作项状态、回流哪些长期知识、下一阶段入口和失败返回点是什么？ |

Workflow 应引用 [Skill](../skills/README.md) 和 [Template](../templates/README.md)，并在引用前确认它们真实存在且适用。具体需求、执行计划与证据保存在 [`work/`](../../work/README.md)，项目长期规则保存在 [`docs/`](../../docs/README.md)。

## 阶段衔接

预设目录描述可能的阶段，并非固定串行流程；阶段内允许回退和迭代。各 Workflow 的专业步骤、质量门禁和交接以其自身文件为准，Scenario 只决定组合、起点、裁剪、循环和回退。

新增或启用 Workflow 时，先提供实际流程文件与可检查的退出条件，再更新[索引](index.md)及根目录路由引用。项目专属 Workflow 只在通用 Workflow 不足且实际工作反复需要时建立，沿用六节契约并引用现有 Skill/Template，不复制通用规则或新增治理层。
