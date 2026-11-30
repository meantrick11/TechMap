# <工作项/交付物> — Delivery Record

> 由 [Delivery Workflow](../workflows/delivery/WORKFLOW.md) 使用。实际文档写入 `work/active/<工作项 ID>/delivery.md`；不要直接编辑模板。
>
> 职责：Verification 负责技术验收和验证基线；Delivery 负责交付模式、准备与执行、发布后技术验证和业务验收交接；业务验收由用户/业务方确认（适用时）；完整知识校准/归档由 Consolidation 负责。

**文档信息**

| 项目 | 内容 |
|---|---|
| 工作项 / 有效实施依据 |  |
| Delivery Mode | 本地交付 / 代码合并 / 开源发布 / 软件包/SDK/Library / 应用部署 / 服务发布 / 企业系统交付 |
| Verification Baseline | `verification.md` 路径、技术结论、条件/缺陷状态 |
| Verified Code Version | Commit SHA / Tag / 等价标识 |
| Release Artifact | 版本号、构建产物、Artifact ID、Digest |
| Target Environment | 环境、区域、集群/主机、配置 |
| Delivery Window | 计划时间 / 实际时间（按模式可裁剪） |
| Technical Delivery Status | Draft / Ready / Deploying / Delivered / Delivered with Conditions / Rolled Back / Failed / Blocked |
| Business Acceptance Status | Pending / Passed / Rejected / Not Required |
| Owner / Approver |  |
| Business Acceptance Owner |  |

---

## 1. 交付目标、模式与范围

### 1.1 交付目标

<本次要发布/移交的交付物、目标环境和业务结果（适用时）；不重复需求/设计背景。>

### 1.2 交付模式与裁剪

- 交付模式：
- 选择依据：
- 按模式裁剪的发布窗口/监控/备份/回滚/业务验收：
- 未裁剪的高风险控制：

### 1.3 交付范围

**In Scope**

- 

**Out of Scope**

- 

### 1.4 关键约束

- 发布窗口：
- 变更冻结/依赖系统：
- 合规/安全限制：
- 用户授权记录：

---

## 2. 交付依据、进入条件与基线一致性

| 依据 | 引用 | 用途 |
|---|---|---|
| Verification | `verification.md` | 技术验收、验证基线、条件、缺陷、证据 |
| 有效实施依据 |  | 适用验收标准/业务验收（如适用） |
| SPEC / 契约 |  | 交付范围和兼容要求 |
| 发布规范 |  | 版本、审批、回滚、监控要求 |

**进入检查**

| 检查项 | 结果 | 说明/证据 |
|---|---|---|
| Verification 技术结论 | Pass / Fail | Pass 或仅非阻塞条件 |
| 阻塞缺陷 | Pass / Fail | 已关闭 |
| 关键验收项 | Pass / Fail | 无失败/未验证 |
| 交付模式与裁剪 | Pass / Fail | 模式明确，要求已裁剪 |
| 验证基线一致性 | Pass / Fail | 代码/产物/Digest 与验证基线一致 |
| 环境 / 权限 / 配置 | Pass / Fail | 目标环境可用 |
| 数据迁移 / 备份 | Pass / Fail / N/A | 方案和回滚可用 |
| 业务验收人 / 发布授权 | Pass / Fail | 明确 |

**基线差异**

| 项目 | Verification 基线 | 发布产物 | 是否一致 | 影响处理 |
|---|---|---|---|---|
| Commit / Tag |  |  | Yes / No |  |
| Artifact ID |  |  | Yes / No |  |
| Digest |  |  | Yes / No |  |
| 配置 / 依赖 |  |  | Yes / No |  |

> 影响验证结论的变化必须重新验证受影响范围；不能沿用旧验证结论。

---

## 3. 交付准备与执行计划

| 步骤 | 操作/命令/流水线 | 预期结果 | 通过条件 | 失败处理 |
|---|---|---|---|---|
| 1 |  |  |  |  |

**准备清单**

| 项目 | 内容 | 证据/引用 |
|---|---|---|
| 版本号 / 标签 |  |  |
| 构建产物 / 镜像 / Artifact ID / Digest |  |  |
| 配置变更 |  |  |
| 密钥/权限引用 | <只记录引用，不记录密钥> |  |
| 数据迁移/回填 |  |  |
| 备份 |  |  |
| Changelog / 发布说明 |  |  |
| 监控/告警 |  |  |
| 通知对象 |  |  |
| 回滚方案 |  |  |

---

## 4. 发布 / 部署执行记录

| 步骤 | 计划/实际时间 | 操作者 | 命令/流水线 | 版本/环境 | 实际结果 | 证据 |
|---|---|---|---|---|---|---|
| 1 |  |  |  |  | Success / Fail / Rolled Back |  |

**执行说明**

- 实际步骤与计划的差异：
- 异常/告警：
- 回滚触发/执行：
- 数据状态：

---

## 5. 发布后验证与监控

| 检查项 | 方式 | 结果 | 证据 |
|---|---|---|---|
| 冒烟测试 |  | Pass / Fail / N/A |  |
| 关键用户旅程 |  | Pass / Fail / N/A |  |
| 健康检查 |  | Pass / Fail / N/A |  |
| 日志/错误率 |  | Pass / Fail / N/A |  |
| 指标/告警 |  | Pass / Fail / N/A |  |
| 与发布前基线对比 |  | Pass / Fail / N/A |  |

**未覆盖范围与原因：**

---

## 6. 回滚与应急

> 按交付模式和风险裁剪；简单交付可写 N/A，但高风险生产/数据迁移必须明确。

- 回滚触发条件：
- 回滚方式（版本/配置/数据）：
- 实际恢复步骤：
- 数据恢复方式：
- 回滚后验证要求与结果：
- 回滚决策人/时间：
- 未回滚的残余风险：

---

## 7. 业务验收、交付结论与知识回流

### 7.1 业务验收

| 验收项 | 验收人/角色 | 方式 | 结果 | 证据/备注 |
|---|---|---|---|---|
|  |  |  | Pending / Passed / Rejected / Not Required |  |

### 7.2 交付结论

**技术交付状态：** Delivered / Delivered with Conditions / Rolled Back / Failed / Blocked
**业务验收状态：** Pending / Passed / Rejected / Not Required
**工作项整体状态：** 以 `index.md` 为准
**结论依据：**
**条件（仅非阻塞）：**

| 条件 | Owner | 关闭期限 | 风险接受 |
|---|---|---|---|
|  |  |  |  |

**残余风险 / 未覆盖范围：**

### 7.3 知识回流与移交

- 长期有效的发布/运维规则候选：
- 需要更新的文档/决策记录候选：
- 未完成/后续工作项：
- [Consolidation Workflow](../workflows/consolidation/WORKFLOW.md) 入口：`docs/` 权威文档、决策记录、`index.md`
