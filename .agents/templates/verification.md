# <工作项/变更> — Verification Record

> 由 [Verification Workflow](../workflows/verification/WORKFLOW.md) 使用。实际文档写入 `work/active/<工作项 ID>/verification.md`；不要直接编辑模板。
>
> 职责：Verification 负责综合测试设计、综合测试执行、独立审查、跨模块集成、E2E 验收和系统级质量判断；任务级测试由 Implementation/Task Execution Record 负责，不在此补做或复制。

**文档信息**

| 项目 | 内容 |
|---|---|
| 工作项 / 有效实施依据 |  |
| 有效实施依据 / SPEC | 依据与 `spec.md` / 模块 SPEC 路径、版本（如有） |
| Implementation Baseline | 仓库 / 分支 / Commit 或等价标识 |
| Build Artifact | 构建产物、镜像/包版本（如有） |
| Environment / Data | 环境、配置、测试数据、账号/权限 |
| Verification Version / Status | v0.1 / Draft / In Review / Pass / Pass with Conditions / Fail / Blocked |
| Owner / Reviewer |  |
| Plan / Tasks | `plan.md`、`tasks/` |

---

## 1. 验证目标与范围

### 1.1 验证目标

<本次要独立确认的交付能力/变更、技术验收结果和风险；不重复需求背景。>

### 1.2 验证范围

**In Scope**

- 

**Out of Scope**

- 

### 1.3 测试代码与产物

| 类型 | 路径 | 说明 |
|---|---|---|
| 综合测试代码 |  | E2E/集成/API 契约/安全/性能/视觉测试 |
| 临时脚本/证据 | `evidence/` | 一次性验证脚本、日志、截图 |
| 不纳入 |  | 明确不在本次验证范围的内容 |

---

## 2. 验证依据、进入条件与测试设计

| 来源 | 引用 | 用途 |
|---|---|---|
| 有效实施依据 |  | 范围与适用验收标准 |
| SPEC / 设计结论 |  | 技术设计与契约（如有） |
| 结构化契约 |  | API/数据契约 |
| Plan / Task Records | `plan.md`、`tasks/` | 实施范围、任务级测试与证据 |
| 工程规范 / NFR |  | 测试、构建、安全、性能、兼容要求 |

**进入检查**

| 检查项 | 结果 | 说明/证据 |
|---|---|---|
| 任务状态 | Pass / Fail | DONE 或明确阻塞，阻塞不影响本次范围 |
| 任务级测试 | Pass / Fail | 命令、结果、未覆盖范围已记录；无未解决缺口 |
| 代码基线 / 构建 | Pass / Fail | 可识别、可复现 |
| 环境与数据 | Pass / Fail | 环境、配置、数据、权限可用 |
| 审查要求 | Pass / Fail | 风险级别和独立审查要求已确定 |
| 用户授权 / 范围 | Pass / Fail | 验证范围明确 |

**测试设计**

> 按风险选择测试类型；不要求每种工作执行全部类型。测试数据、环境和自动化路径必须可复现。

| 测试类型 | 场景 / 范围 | 测试数据与环境 | 方法 / 工具 | 自动化路径 | 状态 |
|---|---|---|---|---|---|
| 适用验收 |  |  |  |  | Planned / Done / N/A |
| 集成测试 |  |  |  |  | Planned / Done / N/A |
| API 契约测试 |  |  |  |  | Planned / Done / N/A |
| E2E / 浏览器 |  |  |  |  | Planned / Done / N/A |
| 安全测试 |  |  |  |  | Planned / Done / N/A |
| 性能测试 |  |  |  |  | Planned / Done / N/A |
| 视觉回归 |  |  |  |  | Planned / Done / N/A |
| 回归测试 |  |  |  |  | Planned / Done / N/A |

任务级测试缺口、失败未修复或验收标准未满足时，返回 Implementation，不进入综合验证。

---

## 3. 独立审查与静态质量

**风险与审查要求**

- 风险级别：Low / Medium / High
- 审查要求：自审 + 实际验证 / 优先独立审查 / 必要独立审查
- 审查者 / 独立性：
- 限制与风险：

| 审查维度 | 检查内容 | 结果 | 证据/问题 |
|---|---|---|---|
| 正确性 | 验收标准、边界、异常路径、契约一致 | Pass / Fail |  |
| 架构与可读性 | 模块边界、依赖方向、复杂度、命名 | Pass / Fail |  |
| 安全 | 权限、输入、密钥、敏感信息、依赖风险 | Pass / Fail |  |
| 性能 | 明显性能风险、资源使用、阻塞调用 | Pass / Fail |  |
| 测试质量 | 测试覆盖行为/边界、回归用例、测试缺口 | Pass / Fail |  |
| 变更范围 | 无未说明的额外改动；偏差已记录 | Pass / Fail |  |

**独立审查结论：** Pass / Changes Required / Blocked / Not Required（低风险自审）
**审查者 / 日期：**
**主要发现：**

---

## 4. 跨模块与集成验证

| 场景 | 涉及模块/契约 | 验证方式 | 结果 | 证据 |
|---|---|---|---|---|
| API / 数据契约 |  |  | Pass / Fail / Not Run |  |
| 跨模块调用链 |  |  | Pass / Fail / Not Run |  |
| 迁移/兼容 |  |  | Pass / Fail / N/A |  |
| 权限/安全边界 |  |  | Pass / Fail / N/A |  |
| 并发/幂等/重试 |  |  | Pass / Fail / N/A |  |
| 失败/异常路径 |  |  | Pass / Fail / Not Run |  |
| 配置/可观测性 |  |  | Pass / Fail / N/A |  |

**集成结论：** Pass / Fail / Blocked
**未覆盖范围与原因：**

---

## 5. E2E 与验收

| 验收项 ID | 有效实施依据验收标准 | 用户旅程/场景 | 环境 | 实际结果 | 证据 |
|---|---|---|---|---|---|
| AC-001 |  |  |  | Pass / Fail / Not Run |  |

**浏览器/视觉检查**

| 检查项 | 方式（Playwright/浏览器/视觉回归） | 结果 | 证据 |
|---|---|---|---|
| UI 功能与交互 |  | Pass / Fail / N/A |  |
| 控制台/网络错误 |  | Pass / Fail / N/A |  |
| 视觉回归 |  | Pass / Fail / N/A |  |
| 可访问性 |  | Pass / Fail / N/A |  |

**E2E 说明**

- 关键旅程：
- 正常/边界/异常路径：
- 未执行场景及原因：
- 与有效实施依据的差异：

**技术验收结论：** Pass / Fail / Blocked

---

## 6. 质量 / NFR / 回归 / 证据有效性

| 检查项 | 验证方式 | 结果 | 证据/说明 |
|---|---|---|---|
| 性能 |  | Pass / Fail / N/A |  |
| 安全 |  | Pass / Fail / N/A |  |
| 可靠性/容错 |  | Pass / Fail / N/A |  |
| 可观测性 |  | Pass / Fail / N/A |  |
| 兼容性 |  | Pass / Fail / N/A |  |
| 回归范围 |  | Pass / Fail / N/A |  |

**证据有效性**

| 证据 ID | 类型 | 代码版本/构建 | 环境/配置 | 结果 | 路径 | 失效/重跑 |
|---|---|---|---|---|---|---|
| EV-001 | 命令/日志/截图/报告 |  |  | Pass / Fail / Not Run | `evidence/` |  |

> 影响结论的代码或环境变化后，必须重跑受影响验证；旧证据不能沿用。关键验收项失败/未验证时不得条件通过。

**NFR 豁免/风险接受：**

---

## 7. 缺陷、结论与移交

### 7.1 缺陷

| ID | 严重级别 | 描述 | 影响范围 | Owner | 状态 | 证据 |
|---|---|---|---|---|---|---|
| DEF-001 | Blocking / Major / Minor |  |  |  | Open / Fixed / Verified / Accepted |  |

### 7.2 结论

**技术验收结论：** Pass / Pass with Conditions / Fail / Blocked
**业务验收状态：** Pending / Passed / Rejected / Not Required
**结论依据：**
**条件（仅非阻塞）：**

| 条件 | Owner | 关闭期限 | 风险接受 |
|---|---|---|---|
|  |  |  |  |

**残余风险 / 未覆盖范围：**

### 7.3 移交

- 技术 Pass：可移交 [Delivery Workflow](../workflows/delivery/WORKFLOW.md)；技术 Pass 不等于业务验收或发布
- 失败：返回 Implementation / Technical Design，列出需修复项
- 阻塞：记录阻塞原因、恢复条件和所需支持
- 证据索引：`evidence/` 或具体路径
- 下一阶段入口：
