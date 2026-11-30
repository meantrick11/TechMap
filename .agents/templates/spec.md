# <工作项/变更名称> Development SPEC

> 本模板由 [Technical Design Workflow](../workflows/technical-design/WORKFLOW.md) 使用。实际文档写入 `work/active/<工作项 ID>/spec.md`；复杂需求可拆分为 `spec/<module>.md`，主 SPEC 作为总体设计与导航。不要直接编辑模板。不适用章节写“N/A + 原因”，不要为填充而编造。

## 0. Document Information

| 项目 | 内容 |
|---|---|
| 工作项/变更名称 |  |
| 有效实施依据 | Requirement / Architecture Baseline / 缺陷 / 重构目标 / 架构变更 / 小型变更范围等 |
| 文档名称 | Development SPEC |
| 作者 |  |
| 版本 | V0.1 |
| 状态 | Exploratory / Draft / Reviewing / Approved / Superseded |
| 创建日期 |  |
| 最后更新 |  |
| 关联工作项 |  |
| 模块 SPEC | `spec/` 下的文件（如有） |

> Exploratory/Draft 可用于未确认依据的临时方案探索或渐进草稿，不能作为正式设计基线；Approved 需要已确认有效实施依据、完成必要评审和用户确认。

### 变更记录

| 版本 | 日期 | 变更内容 | 变更人 |
|---|---|---|---|
| V0.1 |  | 初始技术设计 |  |

### 设计依据

| 资料 | 位置/链接 | 用途 |
|---|---|---|
| 有效实施依据 |  | 需求/架构/缺陷/重构/变更范围与适用验收 |
| 相关架构/领域/决策 |  | 约束与现状 |
| 现有接口/数据字典/旧 SPEC |  | 复用与兼容 |
| 结构化契约（OpenAPI/JSON Schema/DDL） |  | 权威接口/数据契约，SPEC 只引用 |
| PoC/实验/官方文档 |  | 技术验证 |

---

## 1. Overview

### 1.1 Background

<为什么需要本次技术设计；当前系统缺口；与需求的关系。不要重复整份需求。>

### 1.2 Objectives

<本次技术设计要达成的可验证目标；与有效验收标准/预期行为的对应关系。>

### 1.3 Scope

**In Scope**

- 

**Out of Scope**

- 

### 1.4 References

<需求、原型、旧设计、接口、数据、实验、外部资料；标明版本/commit。>

---

## 2. Current State & Codebase Exploration

> 只记录与本次设计有关的部分，不重新介绍整个项目。代码、配置、测试和已确认文档是现状事实来源。

### 2.1 Existing Architecture

<涉及的应用/服务/模块、职责、关键技术、通信方式、统一机制；必要时配 C4/模块图。>

### 2.2 Relevant Modules

| 模块/服务 | 代码位置 | 当前职责 | 本次相关能力 |
|---|---|---|---|
|  |  |  |  |

### 2.3 Existing Implementation

**现有流程/调用链**

<从入口到结果的现有调用链；标明关键文件/类/函数，但不必贴大段代码。>

**现有接口**

| 接口 | 代码位置 | 当前行为 | 本次复用/改造 |
|---|---|---|---|
|  |  |  |  |

**现有数据模型**

| 对象/表 | 代码位置 | 关键字段/约束 | 本次关系 |
|---|---|---|---|
|  |  |  |  |

**可复用能力**

- 

### 2.4 Technical Constraints

| 类型 | 约束 | 对设计的影响 |
|---|---|---|
| 语言/框架/运行时 |  |  |
| 数据库/存储 |  |  |
| 部署/基础设施 |  |  |
| 现有接口/协议 |  |  |
| 安全/合规/性能 |  |  |

### 2.5 Unknowns

| ID | 未知项 | 影响 | 获取方式/负责人 |
|---|---|---|---|
| U-01 |  |  |  |

---

## 3. Impact Analysis

### 3.1 Impact Scope

| 影响对象 | 模块/资源 | 变化类型 | 具体影响 |
|---|---|---|---|
|  |  | Reuse / Extend / Modify / New / Remove |  |

### 3.2 Dependency Analysis

| 依赖对象 | 关系 | 影响说明 | 证据 |
|---|---|---|---|
|  | 上游/下游/共享 |  |  |

### 3.3 Change Impact

| ID | 变更对象 | 变更内容 | 变更类型 | 证据/代码位置 |
|---|---|---|---|---|
| IMP-001 |  |  |  |  |

### 3.4 Impact Risks & Verification

| ID | 风险/影响 | 触发条件 | 验证或回归范围 | 应对 |
|---|---|---|---|---|
| R-001 |  |  |  |  |

---

## 4. Technical Solution

### 4.1 Technical Problems

| ID | 技术问题 | 来源 | 是否需要探索 | 是否业务问题 |
|---|---|---|---|---|
| TP-001 |  |  |  | 否；若是，返回 Requirement |

### 4.2 Existing Capability Assessment

| 技术问题 | 现有能力 | 是否满足 | 处理方式 |
|---|---|---|---|
|  |  |  | Reuse / Extend / Replace / New |

### 4.3 Candidate Solutions

<只列真正有比较价值的方案；无多个合理方案时说明沿用现有实现的依据。每个方案写实现方式、优点、缺点、适用条件。>

**方案 A：**

**方案 B：**

### 4.4 Solution Comparison

| 维度 | 方案 A | 方案 B | 依据 |
|---|---|---|---|
| 功能满足 |  |  |  |
| 项目兼容性 |  |  |  |
| 开发成本 |  |  |  |
| 运行/维护成本 |  |  |  |
| 性能/可靠性 |  |  |  |
| 安全/合规 |  |  |  |
| 主要风险 |  |  |  |

### 4.5 Recommended Solution

**推荐方案**

**选择原因**

**不选择其他方案的原因**

**代价与不解决的问题**

**Fallback/回退方案**

### 4.6 Technical Validation

| 验证项 | 目标 | 方式（文档/源码/实验/PoC/Benchmark） | 结果 | 证据位置 |
|---|---|---|---|---|
|  |  |  |  |  |

**结论：** 已验证 / 未验证 / 不成立；对方案的影响：

> PoC 源码、样本和完整报告放在 `experiments/<slug>/`，此处只引用；实验产物不等于生产实现。

### 4.7 Decisions

<重大技术取舍使用 ADR 或决策记录；链接到 `docs/decisions/` 或工作项。普通细节可在此简述。>

| ID | 决策 | 理由 | 替代方案 | 状态/确认人 |
|---|---|---|---|---|
| TD-001 |  |  |  |  |

---

## 5. Architecture Design

> 本节描述**目标架构**，不代表当前已经实现；当前实际实现见第 2 节。目标架构可以归并至项目文档，但必须明确标注尚未实现。
>
> 如已有已确认 Architecture Design / Domain Design，引用其系统边界、质量属性、技术选型、工程基础和领域语义，不在此重新定义；本节只描述本次需求在既有架构下的落地和变化。

### 5.1 Architecture Overview

<整体实现思路；如何融入现有架构；是否新增模块/服务；关键约束。配目标架构图/模块图（按需）。>

### 5.2 Module Responsibility

| 模块 | 类型（现有/改造/新增） | 职责 | 不负责什么 | 本次变化 |
|---|---|---|---|---|
|  |  |  |  |  |

### 5.3 Module Dependency

| 调用方 | 被调用方 | 依赖类型 | 同步/异步 | 失败影响 |
|---|---|---|---|---|
|  |  |  |  |  |

<必要时配模块依赖图；标明方向，避免循环依赖。>

### 5.4 Interaction Design

| 调用方 | 被调用方 | 通信方式（HTTP/RPC/消息/事件） | 目的 | 超时/重试/幂等 |
|---|---|---|---|---|
|  |  |  |  |  |

### 5.5 Core Business Flow

<从用户操作/事件触发到结果的端到端流程；标出关键判断、状态写入、失败和回退。配流程图/时序图（按需）。>

### 5.6 Data Flow & State Management

| 数据/状态 | 产生方 | 消费方 | 存储/事实源 | 生命周期 |
|---|---|---|---|---|
|  |  |  |  |  |

<说明状态归属和一致性边界；区分不同对象的生命周期。>

### 5.7 Architecture Constraints & Risks

- 

---

## 6. Detailed Design

> 本章是直接指导编码的契约层。只规定会导致集成冲突、行为不一致、数据错误或严重返工的细节；内部函数/局部实现保留自主性。

### 6.1 Design Scope

| ID | 模块 | 代码对象/边界 | 变化类型 | 设计内容 |
|---|---|---|---|---|
| DS-001 |  |  |  |  |

### 6.2 API & Interface Design

> 如使用 OpenAPI/JSON Schema 等结构化契约，优先放在对应 SPEC 同目录或 `spec/<module>/`，写清路径；下表只保留评审/导航摘要，完整字段/类型/校验以权威契约文件为准，不在多处复制。

<新增/修改的外部 API、内部接口、RPC、消息/事件。每个接口写清 method/path、认证、请求、响应、字段类型、校验、错误码、权限、分页/幂等/兼容性。不要只写“返回成功/失败”。>

#### API-001：<接口名称>

| 项目 | 定义 |
|---|---|
| Method / Path |  |
| 认证/权限 |  |
| 幂等/重试 |  |
| 兼容性 |  |

**Request**

| 字段 | 类型 | 必填 | 校验/枚举 | 说明 |
|---|---|---|---|---|
|  |  |  |  |  |

**Response**

| 字段 | 类型 | 可空 | 说明 |
|---|---|---|---|
|  |  |  |  |

**错误码**

| HTTP/业务码 | 触发条件 | 用户/调用方可见信息 |
|---|---|---|
|  |  |  |

**业务约束/边界**

- 

### 6.3 Data Model Design

> 如使用 DDL/SQL 草案或 JSON Schema，写清权威文件路径（与对应 SPEC 同目录或 `spec/<module>/`）；本表只保留评审/导航摘要，完整字段/约束/索引以权威文件为准。

<新增/修改的表、字段、类型、约束、关系、索引、迁移、回填、兼容策略。完全复用现有模型时明确说明。>

| 表/对象 | 字段 | 类型 | 约束/默认 | 索引/关系 | 说明 |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

**迁移与兼容**

- 迁移顺序：
- 向后兼容/双写/回填：
- 回滚：
- 对历史数据影响：

<必要时配 ER 图。>

### 6.4 Business Logic Design

#### Module：<模块>

**职责**

**输入**

**处理逻辑**

1. 
2. 

**输出**

**关键规则/不变量**

- 

**不负责什么**

- 

### 6.5 State & Flow Design

<仅涉及生命周期时填写。状态必须结合现有实现，不凭直觉发明。>

| 状态 | 含义 | 进入条件 | 可执行操作 | 退出条件 |
|---|---|---|---|---|
|  |  |  |  |  |

**关键问题**

- 哪些状态可重试/取消/回滚？
- 超时如何判定？
- 并发/重复执行如何处理？
- 状态与实际结果如何保持一致？

### 6.6 Exception & Edge Case Handling

| 场景 | 触发条件 | 处理方式 | 最终状态 | 可观测信号 |
|---|---|---|---|---|
|  |  |  |  |  |

<重点检查：部分成功、重复数据、并发、超时、重试、补偿、事务、依赖不可用、取消/中断。>

### 6.7 Security & Permission

<认证、授权、数据可见性、越权、敏感信息、日志脱敏、第三方调用、密钥管理；复用现有机制时说明。>

### 6.8 Configuration & Dependencies

| 类型 | 名称 | 用途 | 版本/默认值 | 是否新增 | 环境差异 |
|---|---|---|---|---|---|
|  |  |  |  |  |  |

### 6.9 Observability

<日志、指标、追踪、审计、告警；关键关联 ID；失败定位方式。优先复用现有能力。>

---

## 7. Constraints, Risks & Open Questions

### 7.1 Technical Constraints

| ID | 约束 | 说明 | 来源 |
|---|---|---|---|
| C-001 |  |  |  |

### 7.2 Technical Risks

| ID | 风险 | 影响 | 概率/触发 | 应对/验证 |
|---|---|---|---|---|
| R-001 |  |  |  |  |

### 7.3 Open Questions

| ID | 问题 | 类型（Product/Technical/Decision） | 影响 | Owner | 何时需要 |
|---|---|---|---|---|---|
| Q-001 |  |  |  |  |  |

---

## 8. Technical Review

> 评审后填写；复杂/高风险设计优先由独立 Agent 做可实施性审查。设计评审文档是本节的扩展，不是第二套事实来源。

### 8.1 Review Scope

- 实施依据覆盖
- Impact Analysis
- Technical Solution
- Architecture Design
- Detailed Design & Contracts
- NFR/Risks/Implementability

### 8.2 Findings

| ID | 位置 | 问题 | 严重程度 | 建议 | 状态 |
|---|---|---|---|---|---|
| REV-001 |  |  | Critical/High/Medium/Low |  | Open/Resolved/Accepted |

### 8.3 Conclusion

| 项目 | 结果 |
|---|---|
| 实施依据覆盖 | Pass / Fail |
| Architecture Design | Pass / Fail |
| Detailed Design | Pass / Fail |
| Technical Risks | Acceptable / Unacceptable |
| Overall | Pass / Pass with Conditions / Needs Revision |

> Pass with Conditions 仅允许非阻塞问题延期；阻塞实施的关键假设、实施依据覆盖或契约未解决时不得通过。复杂需求优先由独立 Agent 做可实施性审查。

---

## 9. Design Baseline

| 项目 | 内容 |
|---|---|
| 有效实施依据 |  |
| SPEC Version |  |
| Review Status |  |
| Baseline Status | Approved / Conditional / Not approved |
| Baseline Date |  |
| Confirmer |  |

### 9.1 Confirmed Decisions

| ID | 决策 | 最终方案 |
|---|---|---|
| TD-001 |  |  |

### 9.2 Accepted Risks

| ID | 风险 | 接受原因 | 后续处理 |
|---|---|---|---|
|  |  |  |  |

### 9.3 Baseline Confirmation

- [ ] 技术评审已通过，Critical 问题已关闭
- [ ] 已确认有效实施依据未被擅自延后或删除；依据变化已获确认
- [ ] 实施依据覆盖和影响范围完整
- [ ] API/数据/状态/异常契约达到可实施程度；结构化契约与 SPEC 引用一致
- [ ] 阻塞实施的关键技术假设已解决并有证据；非阻塞假设有 owner/影响
- [ ] 遗留风险已记录并有人负责
- [ ] 用户确认当前版本和范围

---

## Appendix

按需附加：架构图、模块依赖图、时序图、状态图、ER 图、PoC/benchmark、API 文档、外部资料。图表源文件放 `assets/diagrams/`，实验放 `experiments/<slug>/`，此处只链接。
