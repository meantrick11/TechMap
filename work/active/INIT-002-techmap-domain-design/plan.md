# Universe 交互验证原型 01 — Implementation Plan

> 本文仅记录 2026-12-07 原型 01 的历史实施。后续执行以[工作项](index.md)为准。

**文档信息**

| 项目 | 内容 |
|---|---|
| 工作项 / 变更 | INIT-002 TechMap 领域设计 / Universe 交互验证原型 01 |
| 有效实施依据 | [原型实现任务单](prototype-01-brief.md)、[产品定位](../../../docs/product/positioning.md)、[组织规则](../../../docs/domain/organization-system.md)、[观察规则](../../../docs/domain/observation-system.md)、[验证计划](../../../docs/discovery/validation-plan.md) |
| 结构化契约 | 原型级 `prototypes/universe-01/data/knowledge.json`、`layout.json`；不进入正式产品契约 |
| Code Baseline | 分支 `feature/INIT-002-universe-prototype-01`，基线 `develop` `ef45121` |
| Plan Version / Status | v0.2 / 交互实现与工程走查完成，等待用户体验评审 |
| Owner / Last Updated | 用户 / Agent，2026-12-07 |
| Task Contracts | 任务内联在本计划，不拆 `tasks/` 文件 |

**变更记录**

| 版本 | 日期 | 变更内容 | 变更人 |
|---|---|---|---|
| v0.1 | 2026-12-07 | 初始计划；确定先做 T1–T2 并暂停等待样本审核 | Agent |

---

## 1. 实施目标与依据

### 1.1 实施目标

交付一个可本地运行、纯前端、静态数据的交互验证原型，用三条路径观察初访者能否：

1. 从宇宙概览定位 AI，搜索 RAG，理解检索与生成如何配合，跨域后返回原位置；
2. 区分 BERT（模型）、Transformer（架构）、PyTorch（框架），并读懂一条具体关系；
3. 从目标检测、图像分割两个问题入口找到 YOLO 与 SAM，识别输出差异。

本阶段只验证交互与领域规则的可表达性，不进入正式产品研发。

### 1.2 范围

**In Scope**

- 本地静态知识样本：区域、实体、关系、搜索卡片、审核状态。
- 稳定 3D 布局与临时观察状态分离。
- 轻量 3D 概览：层级聚合、尺度变化、点选、聚焦、关系连线、筛选、显隐、跨域跳转与返回。
- 候选预览与已审核测试入口的可见边界。
- 三条路径的实际浏览器走查与证据记录。

**Out of Scope**

- 后端、账号、权限、同步、教程库、社区、推荐、生产部署。
- 正式产品架构、技术栈锁定、`v0.1.0` 发布。
- 2D/3D 认知收益对照（V07）；真实用户测试。
- 将候选样本写入 `docs/domain/` 或作为正式知识基线。

### 1.3 依据与约束

| 来源 | 引用 | 用途 |
|---|---|---|
| 有效实施依据 | `prototype-01-brief.md` | 原型范围、三条路径、交付与验证要求 |
| 产品定位/能力 | `docs/product/positioning.md`、`capabilities.md` | 目标用户、MVP 形态、观察能力边界 |
| 领域规则 | `docs/domain/organization-system.md`、`observation-system.md` | 区域准入、默认锚点、关系语义、观察状态边界 |
| 验证计划 | `docs/discovery/validation-plan.md` | V01–V07 的验证目标与证据边界 |
| 分支规范 | `docs/standards/git-branches.md` | 工作分支、提交与不推送约束 |

**关键约束**

- 样本分「候选 / 已审核」；用户测试入口只载入已审核内容，不展示悬空关系。
- RAG 只做搜索卡片，不建立独立区域或实体；不自动连接具体产品。
- 关系必须有家族、谓词、方向、范围、必要性；不画“共同出现”的线。
- 筛选、卡片、跳转只改变观察状态，不改变实体身份、默认锚点或语义关系。
- 知识身份/关系、稳定布局、临时观察状态分开维护。
- 本轮不修改 `docs/domain/`；候选内容只进入工作项与原型目录。

---

## 2. 实施策略

### 2.1 组织策略

先稳定样本与数据结构，再做渲染与交互，最后按三条路径验收。T1–T2 不依赖渲染选型，先行完成；渲染方案待用户查看参考效果后决定，再进入 T3。

### 2.2 关键决策

| ID | 决策 | 依据 | 影响 Task | 状态/确认人 |
|---|---|---|---|---|
| DEC-001 | 本阶段只做原型验证，不做产品开发 | 用户 2026-12-07 明确；`prototype-01-brief.md` | 全部 | 已确认 |
| DEC-002 | 所有样本先标 `candidate`，用户逐项审核后才标 `approved` | 用户选择“先审样本再继续”；D015 人工审核原则 | T2、T5 | 已确认 |
| DEC-003 | 渲染采用 Three.js 0.187.0 本地内置 + 固定 `layout.json`；不使用 3d-force-graph 的力导向布局 | 用户 2026-12-07 选择 Three.js；large-graph 为视觉参考；力导向重排与稳定布局冲突 | T3–T6 | 已确认 |
| DEC-004 | 任务内联在 `plan.md`，不拆 Task 文件 | 任务规模小，避免重复台账 | 全部 | Agent 决定 |
| DEC-005 | `knowledge.json`、`layout.json` 与内存 View State 分离 | 观察规则；任务单要求 | T1–T4 | 已确认 |
| DEC-006 | 聚合契约：实体按默认锚点折叠；宇宙层只显示顶层区域；进入区域只显示直接子区域/直接实体；跨层关系汇总到最近可见聚类并保留谓词/条数；区域包含只是导航 | 用户 2026-12-07 指出缺少层级聚合；观察规则要求语义缩放展开/折叠 | T3.1、T4–T6 | 已确认（原型级） |

### 2.3 集成与交付

- 分支：`feature/INIT-002-universe-prototype-01`，从 `develop` 创建；不推送、不合并。
- 每个任务完成后单独提交；候选样本与草稿一并提交。
- 无跨服务契约、迁移、灰度或回滚需求。
- 单 Agent 串行执行；不假设 subagent/worktree 并行能力。

---

## 3. 任务与执行安排

### 3.1 任务清单

| Task ID | 目标 | 实施落点 | 依赖 | 就绪判断 | 批次 | 并行 | Task Contract |
|---|---|---|---|---|---|---|---|
| T1 | 建分支、计划、目录骨架、数据结构 | `plan.md`、`prototypes/universe-01/` | 无 | DONE | B01 | 否 | inline |
| T2 | 候选样本、稳定布局、校验脚本、审核页 | `data/knowledge.json`、`data/layout.json`、`scripts/validate-data.mjs`、`review.html` | T1 | DONE | B01 | 否 | inline |
| T3 | 3D 场景 demo：固定布局、相机、语义尺度、连线、拾取、详情 | `js/scene.js`、`js/main.js`、`index.html`、`vendor/three/` | T1、T2、DEC-003 | DONE（仅 demo） | B02 | 否 | inline |
| T3.1 | 补层级聚合：宇宙→区域→实体、面包屑、跨层关系汇总 | `js/aggregation.js`、`js/scene.js`、`js/main.js`、`scripts/test-aggregation.mjs` | T3、DEC-006 | DONE（仅 demo） | B02 | 否 | inline |
| T4 | 交互外壳：搜索、卡片、筛选、显隐、跳转/返回、模式切换 | `js/main.js`、`js/data.js` | T3、用户授权 | DONE（候选预览） | B02 | 否 | inline |
| T5 | 三条路径内容与验收：高亮、示意图、边界 | `data/knowledge.json`、`js/main.js` 中的 Canvas 示意 | T2、T4 | DONE（工程自验） | B03 | 否 | inline |
| T6 | 浏览器实际走查、README、证据、状态更新 | `README.md`、`evidence/prototype-01-interaction.md` | T3–T5 | DONE（工程走查） | B03 | 否 | inline |

**就绪判断：** READY 表示依赖和启动条件已满足；BLOCKED 表示存在明确阻塞；待确认表示尚未核实。任务执行状态（TODO / READY / IN PROGRESS / DONE / BLOCKED）以本表为准。

### 3.2 依赖视图

```mermaid
flowchart TD
  T1["T1 计划与骨架"] --> T2["T2 样本与审核页"]
  T2 --> T3["T3 场景内核"]
  T1 --> T3
  T3 --> T4["T4 交互外壳"]
  T2 --> T5["T5 三路径验收"]
  T4 --> T5
  T5 --> T6["T6 走查与交付"]
  T3 --> T6
```

**循环依赖检查：** 无。

### 3.3 执行顺序与就绪范围

**首批就绪任务**

- T1（DONE）：计划、分支、目录与数据结构约定。
- T2（DONE）：候选样本、布局、校验、审核页；校验与浏览器检查已记录。
- T3（DONE，仅 demo）：Three.js 3D 场景、固定布局、语义尺度、点选与详情；已用 Headless Edge + CDP 走查。
- T3.1（DONE，仅 demo）：层级聚合、面包屑、跨层关系汇总；聚合逻辑测试与浏览器走查通过。

**当前阻塞任务与恢复条件**

- 用户 2026-12-07 已授权直接替换原 demo。T4–T6 的候选预览实现与工程走查完成；待用户评审界面与样本，真实用户测试仍未开始。

**共享基础或契约（须先确定）**

- `knowledge.json` 的 ID、审核状态、关系字段；
- `layout.json` 的稳定坐标；
- `approved` 模式的过滤与无悬空规则。

**集成顺序**

1. T1 → T2：数据与审核页可用。
2. 候选预览中完成交互；用户审核样本后才标记已审核并开放用户测试。
3. T3 → T4：场景与交互。
4. T5 → T6：三路径验收与浏览器走查。

---

## 4. 验证策略

### 4.1 任务级验证

- T1：分支存在、计划可读、目录结构完整。
- T2：`node scripts/validate-data.mjs` 通过；`review.html` 在浏览器中可加载，计数与表格正确；无控制台错误。
- T3–T5：每个任务按 Acceptance Criteria 自测；T6 汇总。

### 4.2 集成 / 阶段验证

| 层级 | 验证范围 | 验证方式 | 通过标准 |
|---|---|---|---|
| Batch B01 | 样本、布局、审核页 | 校验脚本 + 浏览器打开 `review.html` | 数据结构完整；候选/已审核计数正确；无悬空引用 |
| Batch B02 | 场景内核 + 聚合 demo（T3/T3.1） | 聚合逻辑测试 + Headless Edge + CDP 实际操作与截图 | 宇宙只显示顶层聚类；进入 AI 才出现 ML/NLP/CV 与 PyTorch；进入机器学习没有 Transformer；进入深度学习才出现 Transformer；跨层关系汇总可读；T4 交互未验证 |
| Batch B03 | 三条路径 | 浏览器实际走查 + 截图 | 三条路径及边界状态全部按任务单验收 |

### 4.3 回归与 NFR

- 回归范围：修改数据后重新运行校验脚本；修改场景后重走三条路径。
- NFR：本地回环、无账号、无持久化；样本规模约 20–40 个节点；不评估生产性能。

---

## 5. 风险与待决事项

| ID | 类型 | 内容 | 影响 Task | 触发/阻塞条件 | 应对或关闭条件 | 状态 |
|---|---|---|---|---|---|---|
| R-001 | 风险 | AI 分区未审，候选样本可能被否 | T2、T5 | 用户审核意见 | 先候选预览；审核后调整；不写入 `docs/domain/` | 开放 |
| R-002 | 风险 | 3D 标签遮挡、方向迷失 | T3.1、T6 | 浏览器走查 | 层级聚合、标签优先级、UI 遮挡避让已缓解；极端视角仍需 T4/T6 验证 | 部分缓解 |
| R-003 | 风险 | BERT→Transformer 关系语义可能暴露五类关系不足（Q05） | T2、T5 | 用户审核 | 候选标注；记录为 Q05 证据；不用泛化谓词掩盖 | 开放 |
| I-001 | 待决 | 渲染方案：Canvas 2D 透视投影 / Three.js / WebGL | T3 | 用户查看效果示例 | 用户选定 Three.js + 固定布局，见 DEC-003 | 已关闭 |
| I-002 | 待决 | 已审核样本何时足够启动用户测试 | T5、T6 | 用户审核进度 | 至少覆盖三条路径后再安排用户测试 | 待确认 |
| I-003 | 待决 | 聚合契约是否正式回流 `docs/domain/observation-system.md` / `organization-system.md` | T3.1、后续基线 | 用户确认 | 当前只落在工作项与原型；确认后写权威文档 | 待确认 |

---

## 6. 执行进展与计划调整

### 6.1 进展记录

| 日期 | 进展 | 证据/链接 |
|---|---|---|
| 2026-12-07 | 创建分支 `feature/INIT-002-universe-prototype-01`；完成 T1 计划与目录骨架 | 本文件、分支 |
| 2026-12-07 | T2 产出候选样本、布局、校验脚本与审核页；校验 PASS，审核页在浏览器中加载 12 区域 / 8 实体 / 3 关系 / 1 卡片，控制台无消息 | `prototypes/universe-01/`、[T2 证据](evidence/prototype-01-t2-review.md) |
| 2026-12-07 | T3 完成 Three.js 3D 场景 demo；固定布局、轨道相机、语义尺度、区域层级、关系箭头、点选与详情；Headless Edge + CDP 实际点击 BERT 成功，控制台无消息 | `prototypes/universe-01/`、[T3 证据](evidence/prototype-01-t3-scene.md) |
| 2026-12-07 | T3.1 补层级聚合：宇宙 6 聚类 / 0 实体；进入 AI 才出现 ML/NLP/CV 与 PyTorch；进入机器学习没有 Transformer；进入深度学习才出现 Transformer；面包屑与跨层关系汇总可用；聚合测试 PASS、浏览器走查无控制台消息 | `js/aggregation.js`、`scripts/test-aggregation.mjs`、[T3.1 证据](evidence/prototype-01-t31-aggregation.md) |

### 6.2 发现与决策

| 日期 | 类型 | 内容 | 影响 | 处理 |
|---|---|---|---|---|
| 2026-12-07 | 决策 | 先做 T1–T2 后暂停，等用户审核样本 | T3 暂不启动 | 已记录 |
| 2026-12-07 | 决策 | 用户选择 Three.js + 固定布局；large-graph 为视觉参考，tree 为层级参考 | T3 | 更新 DEC-003，关闭 I-001 |
| 2026-12-07 | 发现 | Qoder in-app 浏览器处于 hidden，截图/动画循环不可用 | T3 证据 | 改用 Headless Edge + CDP 实际走查；不把“加载成功”写成“已看到” |
| 2026-12-07 | 校正 | T3 只做了标签显隐，没有层级聚合；用户指出机器学习等聚类未真正包含实体 | T3.1 | 新增 DEC-006；实现 `aggregation.js`、面包屑和跨层汇总；T4 仍未授权 |
| 2026-12-07 | 发现 | 长期文档有“默认锚点/递归区域/语义缩放”原则，但未写成实体折叠与展开的可执行聚合契约 | I-003 | 先落在工作项与原型；是否回流 `docs/domain/` 待用户确认 |

### 6.3 变更级别

- L1：任务内部顺序/落点变化，更新本计划进展。
- L2：任务拆分/依赖变化，更新本计划任务表。
- L3：样本语义、关系规则、范围变化，返回 `prototype-01-brief.md` 或 Domain Design 确认。

---

## 7. 计划评审与执行入口

### 7.1 评审结论

- 评审方式：沿用既有原则和原型计划；用户进一步授权直接修改 Qoder 实现，交互版提交体验评审。
- 当前状态：T1–T6 的原型实现与工程走查完成；待用户体验评审，不宣称内容审核或用户认知验证通过。
- 评审人 / 日期：用户，2026-12-07。
- 保留事项：样本审核（DEC-002）、聚合契约回流（I-003）、真实用户验证。

### 7.2 执行入口

**入口与引用**

- Plan：`plan.md`
- 任务：本文件第 3 节（inline）
- 有效依据：`prototype-01-brief.md`
- 工作项状态：`index.md`
- 原型目录：`prototypes/universe-01/`

**下一阶段：** 用户查看交互版并评审聚合、关系、卡片体验；样本获批后再安排目标用户验证。

## 本轮授权与实现说明

2026-12-07，用户明确要求直接替换 Qoder 对应实现，纳入宏观视图、聚合和关系。该指令解除此前 T4–T6 的实施暂停，但不等于批准候选知识。当前样本、交互与已知边界以 [原型 README](../../../prototypes/universe-01/README.md) 为准，工程证据见 [交互走查](evidence/prototype-01-interaction.md)。历史 T3/T3.1 记录保留为当时状态。
