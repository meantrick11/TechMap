# Verification Workflow V0.1

> 状态：V0.1 冻结版（2026-11-29；2026-11-30 Scenario 验收依据兼容修订），待真实验证。对已完成任务进行综合验证、独立审查、跨模块集成、端到端验收和必要的系统级质量验证；不替代任务级测试，也不代表发布。

## 1. Purpose & Deliverables

在 Implementation 完成任务级开发、测试和自审后，按风险验证交付是否满足有效实施依据、SPEC/设计结论、结构化契约和质量要求。Verification 不仅执行已有测试，还负责设计综合测试场景、准备测试数据、编写必要的集成/E2E/API 契约/安全/性能/视觉验证脚本，结合 Task Execution Record 和证据形成可追溯结论。Feature 之外的 Engineering Initialization、Bug Fix、Refactoring、Architecture Evolution 使用相应验收依据；业务验收不适用时明确标注。

本阶段不重做全部任务级单元/组件测试，不修改实现来让测试通过，不把任务级测试缺口留给 Verification 补做，也不把验证通过等同于发布授权。Verification 可以新增和维护具有长期价值的综合测试代码；业务实现缺陷返回 Implementation 修复。

### 主要交付物

| 产物 | 路径 | 说明 |
|---|---|---|
| Verification Record | `work/active/<工作项 ID>/verification.md` | 范围、进入条件、测试设计、独立审查、集成/E2E/NFR 验证、缺陷、证据、结论与移交 |
| 综合测试代码 / 脚本 | 项目实际测试目录或脚本目录 | 有长期价值的 E2E、集成、API 契约、安全、性能、视觉验证；临时脚本和证据按需放工作项 |
| 证据 | 按需 `work/active/<工作项 ID>/evidence/` | 命令输出、日志、截图、报告、测试结果；被 verification.md 引用 |
| 工作项状态 | `work/active/<工作项 ID>/index.md` | 整体阶段、验证结论、阻塞和下一步 |

职责边界：**Implementation** 负责任务级测试设计、测试代码、调试修复和任务验收；**Verification** 负责 Feature 级测试设计、综合测试执行、独立审查、跨模块集成、E2E 验收和系统级质量判断；**Plan** 负责实施调度，**index.md** 负责工作项整体状态。验证发现的问题返回对应阶段处理，不在验证记录中静默修改需求或设计。

## 2. Required Context

按项目 [AGENTS.md](../../../AGENTS.md) 和[上下文协议](../../context-protocol.md)读取：

- 有效实施依据的范围、验收标准/预期行为/行为保持约束/初始化要求/迁移要求。
- 已确认的 SPEC/设计结论、结构化契约和设计决策（如有）。
- `plan.md`、全部 Task Contract、Task Execution Record 和任务级测试证据。
- 代码基线（仓库/分支/Commit 或等价标识）、构建产物和运行环境。
- 测试环境、测试数据、账号/权限、外部依赖和必要配置。
- 测试设计依据：验收标准、接口/数据契约、用户旅程、风险清单和历史缺陷。
- `docs/design/` 交互/体验约定（做 UI、可用性或视觉验收时）。
- 适用工程标准：`docs/standards/README.md` 及其索引的工程、Git 和项目专属规范。
- NFR 要求：性能、安全、可靠性、可观测性、兼容性和迁移要求。
- 如已有已确认 Domain Design / Architecture Design：其术语、规则、边界、质量属性和系统约束，以及 `docs/modules/` 的模块/接口契约；验证实际行为是否符合这些约束，发现核心语义或架构冲突时返回对应阶段，不在验证中静默修改。
- 已知风险、待决事项、已接受条件及用户验收方式。

### 进入条件

- 计划范围内应完成的任务已 DONE，或阻塞任务有明确记录且不影响本次验证范围。
- 任务级测试已完成，Task Execution Record 记录了测试命令、结果、未覆盖范围和证据；没有未解决的任务级测试缺口。
- 代码基线和验证环境可识别、可复现；测试数据和依赖可用。
- 独立审查要求已按风险确定：低风险可自审并实际验证；复杂需求优先独立审查；高风险、安全、数据迁移或重大架构变更需要必要的独立审查。缺少独立 Agent 不自动视为所有需求的阻塞条件，但不能冒充独立审查。
- 任务级测试缺失、失败未修复或验收标准未满足时，返回 Implementation，不在 Verification 补做任务测试。

## 3. Workflow

按工作范围和风险循环推进；可针对失败回到 Implementation 修复后重新验证。验证方法应技术栈无关，具体测试框架、命令、环境和工具从项目上下文加载。

| 环节 | 工作目标 | 必要工作 | 预期结果 |
|---|---|---|---|
| **1. 验证接收、范围与测试设计** | 确认进入条件，并设计综合验证 | 核对有效实施依据/SPEC/结构化契约；检查 Task 状态、Task Execution Record 和任务级测试证据；确认代码基线、环境、数据和审查要求；建立验收项→测试场景矩阵；设计集成/API 契约/E2E/安全/性能/视觉/回归测试及测试数据；确定需重跑的任务级测试；识别缺口 | 验证范围、进入检查、测试设计/数据/脚本计划；不满足条件时返回 Implementation |
| **2. 独立审查（按风险）** | 按风险级别检查设计/代码/契约/安全/性能 | 低风险完成自审并实际验证；复杂需求优先独立审查；高风险、安全、数据迁移或重大架构变更执行必要的独立审查；审查变更范围、接口/数据契约、架构一致性、错误处理、权限、安全、性能和依赖 | 审查结论、问题清单、需返回修复的项 |
| **3. 综合测试执行与集成** | 设计/维护并执行必要的综合测试 | 编写或更新项目测试目录中的集成/E2E/API 契约/安全/性能/视觉脚本；按风险重跑相关单元、组件、集成和全量回归；验证 API/数据契约、跨模块调用链、迁移/兼容、权限、并发/幂等、失败/重试、配置和可观测性；记录代码版本、环境和配置 | 综合测试代码、集成验证结果、契约一致性证据、集成缺陷 |
| **4. E2E 与验收** | 从用户/系统视角验证交付可接受 | 执行关键用户旅程、正常/边界/异常路径和验收标准；使用真实浏览器/Playwright 做 UI/视觉/控制台/网络检查；按需执行视觉回归；在目标环境验证；对照有效实施依据记录实际结果和未覆盖项 | E2E/视觉结果、验收矩阵完成情况、验收缺陷 |
| **5. 证据、缺陷与结论** | 形成可信结论并交接 | 核对证据与代码版本/构建/环境/配置的关联；代码或环境变化后重跑受影响验证；分类阻塞/非阻塞缺陷；阻塞项返回 Implementation/Technical Design 修复并复验；区分技术验收和业务验收；给出 Pass / Pass with Conditions / Fail / Blocked；更新 verification.md 和 index | 有效证据、缺陷状态、技术结论、业务验收状态和移交说明 |

### 测试设计与执行

- **综合测试设计**：从验收标准、用户旅程、集成边界、风险和历史缺陷设计测试场景；按适用性覆盖正常、边界、异常、权限、并发、兼容、回归。
- **测试类型**：集成测试、API 契约测试、E2E/浏览器测试、安全测试、性能测试、视觉回归和必要 NFR；不强求每种工作全部执行，但选择必须有风险依据。
- **测试数据与环境**：明确测试数据来源、隔离/清理方式、账号权限、外部依赖和环境配置；数据不可用时说明替代方案和风险。
- **测试代码**：有长期价值的自动化测试进入项目实际测试目录；临时验证脚本、截图和日志按需放工作项 `evidence/`；不在 `work/` 中维护第二套测试框架。
- **重跑任务测试**：Verification 不替代任务级测试，但可根据风险、集成影响和证据有效性重跑相关单元、组件、集成和全量回归，并记录结果。
- **缺陷归属**：Verification 可以新增/维护综合测试代码；业务实现缺陷返回 Implementation 修复，需求/设计缺陷返回 Requirement/Technical Design。
- **Skill、工具与环境分离**：Skill 只提供测试方法和模式（如 Playwright 测试模式、SAST 配置、性能测量）；Playwright/Cypress、Semgrep/CodeQL、Lighthouse、k6/JMeter、浏览器和 CI 属于项目实际工具/环境，不因安装 Skill 就声称已具备或已执行。
- **技术栈无关**：测试框架、命令、目录、环境准备从项目上下文加载；Skill 中的 JS/TS 示例不代表项目技术栈。

### 独立审查按风险

| 风险级别 | 审查要求 |
|---|---|
| 低风险、局部变更 | 自审 + 实际验证；记录自审结论和证据 |
| 复杂、跨模块或证据不足 | 优先独立审查；说明审查范围和限制 |
| 高风险、安全、数据迁移、重大架构变更 | 必要的独立审查；不得以自审替代；无法满足时不得无条件 Pass |
| 无独立 Agent | 不自动阻塞所有需求；明确记录限制和风险；高风险场景不得冒充独立审查 |

### 证据有效性

- 每条影响结论的证据关联代码版本（Commit/等价标识）、构建产物、环境、配置和测试数据。
- 影响验证结论的代码或环境变化后，重新执行受影响验证；旧证据不能沿用。
- 关键验收项失败或未验证、阻塞缺陷未解决时，不得通过 Pass with Conditions 绕过门禁。
- 区分 **Agent 技术验收** 与 **需要用户参与的业务验收**；技术 Pass 不等于业务验收通过。

## 4. Resources

| 能力 | 项目资源 | 使用条件 |
|---|---|---|
| 独立代码审查 | [code-review-and-quality](../../skills/code-review-and-quality/SKILL.md) | 按风险决定审查深度；高风险/复杂变更需独立审查，低风险可自审并实际验证 |
| 完成前验证 | [verification-before-completion](../../skills/verification-before-completion/SKILL.md) | 声明验证通过、缺陷修复或 Feature 完成前；必须运行新鲜验证命令并核对输出 |
| 测试设计/覆盖评估 | [test-driven-development](../../skills/test-driven-development/SKILL.md) | 设计 Feature 测试场景、评估任务测试覆盖、测试金字塔和回归缺口时；不替代任务级测试编写 |
| 浏览器/Playwright | [webapp-testing](../../skills/webapp-testing/SKILL.md) | 需要真实浏览器验证 UI/交互/控制台/网络并截图时；依赖 Python Playwright + Chromium |
| E2E/集成/视觉 | [e2e-testing-patterns](../../skills/e2e-testing-patterns/SKILL.md) | 设计 E2E/集成测试、视觉回归、可访问性、fixtures 或排查 flaky 测试时；Playwright/Cypress 项目 |
| 安全测试 | [sast-configuration](../../skills/sast-configuration/SKILL.md)、[stride-analysis-patterns](../../skills/stride-analysis-patterns/SKILL.md)、[threat-mitigation-mapping](../../skills/threat-mitigation-mapping/SKILL.md) | 需要威胁建模、SAST、规则配置或 CI 安全扫描时；Semgrep/SonarQube/CodeQL 等工具由项目环境提供 |
| 性能测试 | [performance-optimization](../../skills/performance-optimization/SKILL.md) | 有性能要求、怀疑回归或需要测量/定位/验证时；Lighthouse/DevTools/APM 从项目加载 |
| 失败诊断 | [systematic-debugging](../../skills/systematic-debugging/SKILL.md) | 验证失败需要定位根因或判断是否实现缺陷时；修复仍由 Implementation 执行 |
| 影响与集成分析 | [change-impact](../../skills/change-impact/SKILL.md) | 跨模块、接口、数据、迁移、权限或高风险变更的集成验证 |
| 接口/数据契约 | [api-and-interface-design](../../skills/api-and-interface-design/SKILL.md)、[database-schema-designer](../../skills/database-schema-designer/SKILL.md) | 需要核对 API/数据契约、迁移或兼容性时；契约测试工具由项目提供 |
| 代码库定位 | [codebase-onboarding](../../skills/codebase-onboarding/SKILL.md) | 需要定向确认入口、调用链或测试入口时 |
| 记录与图表 | [technical-writing](../../skills/technical-writing/SKILL.md)、[review-mermaid-relations](../../skills/review-mermaid-relations/SKILL.md)、[review-sequence-diagram](../../skills/review-sequence-diagram/SKILL.md) | 编写验证记录、缺陷说明或复杂集成关系图时 |
| 结构契约 | [Verification 模板](../../templates/verification.md) | 验证记录的结构标准；Skill 内部模板不替代 |

测试框架、命令、环境、数据准备和发布工具从项目实际工程加载；Workflow 不绑定语言、框架或平台。`webapp-testing` 需要 Playwright Python 与 Chromium；SAST 需要 Semgrep/SonarQube/CodeQL；性能测试需要项目实际 Lighthouse/APM/负载工具；安装 Skill 不等于这些工具已安装或已执行。API Contract Testing 没有专用 Skill，使用现有 `api-and-interface-design` 加项目 OpenAPI/JSON Schema/Pact 等工具。独立审查按风险决定，可由其他 Agent、人类评审或结对审查完成；当前项目不假设 subagent 一定存在。外部 Skill 的默认路径、任务台账、提交/推送和发布流程不得覆盖本项目规范。

来源、commit、许可、依赖和使用限制见 [Skills 来源索引](../../skills/SOURCES.md)。

## 5. Quality Gate

| 检查项 | 通过条件 |
|---|---|
| 进入条件 | 任务 DONE/阻塞状态明确；任务级测试和证据完整；无未解决的任务级测试缺口；代码基线、环境和审查要求明确 |
| 测试设计 | 实施依据中的验收项和关键用户旅程全部映射到测试场景；集成/API 契约/E2E/安全/性能/视觉/回归按风险选择；测试数据和环境明确 |
| 测试代码 | 有长期价值的综合测试进入项目测试目录；临时脚本/证据按需放工作项；未在 `work/` 维护第二套测试框架 |
| 独立审查 | 审查深度符合风险级别：低风险可自审+实际验证，复杂优先独立，高风险/安全/数据迁移/重大架构必须必要独立审查；不冒充独立审查 |
| 综合测试执行 | 实际执行设计选择的测试；按风险重跑任务级单元/组件/集成/回归；记录命令、结果、未覆盖范围 |
| 跨模块/集成 | 接口/数据契约、调用链、迁移、权限、并发/幂等、失败路径和兼容性按适用范围验证 |
| E2E/验收 | 在目标环境执行关键旅程和正常/边界/异常路径；UI/浏览器/视觉检查按需执行；实际结果对照有效实施依据 |
| NFR | 性能、安全、可靠性、可观测性等适用 NFR 已验证，或有明确豁免/风险接受 |
| 工程标准符合性 | 适用工程、测试、安全、依赖、兼容和文档标准已验证，或有明确豁免/风险接受 |
| 证据有效性 | 证据关联代码版本、构建产物、环境、配置和测试数据；影响结论的代码/环境变化后已重跑受影响验证 |
| 缺陷状态 | 阻塞缺陷已修复并复验；非阻塞缺陷有 owner、关闭条件和风险接受；关键验收失败/未验证不得条件通过 |
| 结论诚实 | Pass / Pass with Conditions / Fail / Blocked 与实际证据一致；技术验收与业务验收分开；验证通过不等于发布 |
| 边界遵守 | 任务级测试未推迟到 Verification；业务实现缺陷返回 Implementation，设计/需求缺陷返回对应阶段 |

验证不满足进入条件、关键验收项失败/未验证或存在阻塞缺陷时，不得给出 Pass。无法独立审查、无法执行关键 E2E 或环境不可用时，结论必须反映限制和残余风险；高风险场景不得以自审冒充独立审查。

## 6. Completion & Transition

### 6.1 产物与状态更新

- 完成 `verification.md`：范围、进入检查、测试设计与数据、独立审查、综合测试执行、集成/E2E/NFR 结果、证据有效性、缺陷、技术结论、业务验收状态和移交。
- 记录综合测试代码路径和运行命令；有长期价值的测试留在项目测试目录，临时脚本/证据按需放 `evidence/`。
- 更新 `index.md`：整体阶段、验证结论、阻塞、业务验收状态和下一步。
- 大日志、截图、报告放 `evidence/` 并在 verification.md 中引用，不复制到记录正文。
- 不在 verification.md 中重写任务级测试细节；需要时引用 Task Execution Record。
- 检查验证结论与有效实施依据、SPEC（如有）、Task 记录、代码基线、构建产物、环境和证据一致。

### 6.2 Project Context Updates

阶段结束前，检查是否产生需要长期维护的项目认知；按[上下文协议](../../context-protocol.md)的写入与回流规则处理。

- 本次 Feature 特有的验证结果保留在 verification.md 和 evidence/。
- 已确认的长期质量规范、测试策略或重要验证决策，按上下文协议更新 `docs/` 对应权威文档，并同步决策记录（如适用）。
- 未经独立验证或仅条件通过的能力，不得描述为已完全验收。
- 没有需要回流的长期认知时，不强制更新项目文档。

### 6.3 Completion & Transition

验证完成，意味着 Feature 级验证结论、缺陷状态、证据有效性和技术验收状态已记录，且与代码版本/环境一致；不代表发布、业务验收或交付已经完成。

- **Pass（技术验收）**：所有关键验收项通过，阻塞缺陷关闭，证据与代码/环境一致；可移交 [Delivery Workflow V0.1](../delivery/WORKFLOW.md)。技术 Pass 不等于业务验收或发布。
- **Pass with Conditions**：仅非阻塞遗留项，条件、owner、关闭期限和风险接受明确；关键验收项失败或未验证、阻塞缺陷未解决时不得条件通过。
- **Fail**：返回 Implementation 修复，或返回 Technical Design/Requirement 处理设计/需求问题；修复后重新验证受影响范围。
- **Blocked**：环境、数据、权限、依赖或必要独立审查条件不满足；记录阻塞和恢复条件，不给出虚假 Pass。
- 低风险需求允许自审 + 实际验证；高风险、安全、数据迁移或重大架构变更缺少必要独立审查时，不得给出无条件 Pass。
- 默认在验证完成后停止，汇报技术结论、业务验收状态、缺陷、证据、未覆盖范围和下一步；用户未授权时不进入交付。
- 后续阶段未建设时，不自动创建临时流程绕过项目规范。

Feature 技术验证通过不等于业务验收或发布就绪；发布还可能需要部署验证、用户验收、回滚演练和运营准备。所有结论以实际验证证据为准。
