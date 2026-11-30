# Skills 来源索引

记录 `.agents/skills/` 中上游 Skill 的来源、版本、许可、依赖和使用限制。引入日期：2026-11-29；测试、交付、Discovery、产品定义、领域与架构能力补充/评估：2026-11-30。上游 Skill 按原样复制；仓库级 LICENSE 已复制到对应 Skill 目录；PlantUML 的 `.git`/`.github` 已移除，其余内容保留。`interactive-graph-visualization` 做了最小项目适配（SKILL 的“在项目需求文档中使用”与 scenarios 两行），`review-mermaid-relations`/`review-sequence-diagram` 未修改；这三个本地 Visualization 资产为用户自建，已随目录补充 MIT LICENSE。

| Skill | 上游仓库 | Commit | 许可 | 依赖 | 用途 | 兼容性/限制 |
|---|---|---|---|---|---|---|
| `writing-prds` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | 无 | 问题陈述、成功标准、范围/非范围、PRD 清晰性与 Review Checklist | 1-Pager 是工作稿，不替代项目需求模板 |
| `brainstorming` | [obra/superpowers](https://github.com/obra/superpowers) | `22f0b463e7a5` | MIT | 可选脚本/visual companion；无需运行即可用核心方法 | 协作探索、一次一个开放问题、复述、候选方向 | 含 HARD-GATE，会要求设计文档并进入 `writing-plans`；**本阶段只使用探索/提问/复述步骤，不执行其设计文档与实施交接** |
| `grilling` | [mattpocock/skills](https://github.com/mattpocock/skills) | `bbadaa631c37` | MIT | 无 | 决策树、frontier、压力测试；每问带推荐答案 | 默认整轮盘问，与 Workflow 的“一次一个高影响问题”不同；仅在高不确定性/用户要求压测时使用 |
| `domain-modeling` | [mattpocock/skills](https://github.com/mattpocock/skills) | `bbadaa631c37` | MIT | 无 | 术语挑战、规范词、领域场景压力测试、ADR 判断 | 假设 `GLOSSARY.md`/`docs/adr/`/代码；项目使用现有上下文识别/澄清概念；已确认长期认知按上下文协议归并，不额外维护平行 glossary |
| `prototype` | [mattpocock/skills](https://github.com/mattpocock/skills) | `bbadaa631c37` | MIT | 无 | UI 或逻辑 throwaway 原型，验证状态模型/交互方向 | 假设项目代码、routing、任务运行器；项目尚无代码时，仅在需要时生成独立 HTML/线框，放工作项 `assets/` 或临时目录，不进入生产 |
| `plantuml-skill` | [jovd83/plantuml-skill](https://github.com/jovd83/plantuml-skill) | `a143378b189f` | MIT | Java（本机 25 已装）、Python 3、Graphviz（本机未装）；首次 setup 下载 PlantUML jar | 正式 UML 时序、状态、类、活动图、C4 架构图 | Graphviz 缺失时部分结构图可能失败；使用项目内相对 `!include`，避免外部绝对路径 |
| `flow-diagram` | [yokingma/flow-diagram-skill](https://github.com/yokingma/flow-diagram-skill) | `55e44fd0327e` | MIT | Node 20+（本机 24）、npm；隔离 runtime `flowsvg@0.4.2` + `playwright-core@1.58.2`，首次 `prepare` 安装 | 业务流程、架构、时序说明；语义模式、布局、实际视觉检查；导出 JSON/HTML/SVG/PNG/GIF | 较重且有独立 workspace `.diagrams/`；只在复杂流程图/需要视觉审查时用，简单图用 Mermaid |
| `interactive-graph-visualization` | 用户自建（本地 Visualization 资产） | 无上游 commit | MIT（项目自有） | 无额外依赖；原生 HTML/SVG/CSS/JS，含 `graph-focus.js/css` | 需求能力地图/模块关系、角色交互、流程、状态、数据流等可探索关系图；输出离线 HTML/SVG | 已做最小项目适配：需求文档输入/输出、图型映射、质量要求；随目录保留 MIT LICENSE |
| `review-mermaid-relations` | 用户自建（本地 Visualization 资产） | 无上游 commit | MIT（项目自有） | 无 | Mermaid 模块架构、业务关联、ER/数据关系、现状/目标、状态图评审 | 未修改；随目录保留 MIT LICENSE |
| `review-sequence-diagram` | 用户自建（本地 Visualization 资产） | 无上游 commit | MIT（项目自有） | 无 | Mermaid 时序图评审：参与者、主路径、分支、异步、失败回写、可读性 | 未修改；随目录保留 MIT LICENSE |
| `codebase-onboarding` | [alirezarezvani/claude-skills](https://github.com/alirezarezvani/claude-skills) | `d3cc4c620288` | MIT | Python 3 运行 `scripts/codebase_analyzer.py` | 代码库结构、技术栈、入口和关键文件探索 | 面向 onboarding；无代码时说明 greenfield/部分实现 |
| `change-impact` | [affaan-m/everything-claude-code](https://github.com/affaan-m/everything-claude-code) | `4adeee6732a1` | MIT | 核心无硬依赖；Related Skills 中 `contract-first`、`test-collaboration`、`module-regression` 未引入，按需用原生能力 | 代码/数据/接口/配置/测试/部署/迁移/回滚影响分析 | 默认只读；未知项必须标 `unverified`，不强制创建 `docs/impacts/` |
| `codebase-design` | [mattpocock/skills](https://github.com/mattpocock/skills) | `255351f0a1d3` | MIT | 无 | 深模块、接口、seam、可测试性设计 | 词汇和原则；不替代具体架构/API/DB 设计 |
| `architecture-patterns` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | 无 | Clean/Hexagonal/DDD、模块分层、依赖方向 | 模式参考；不强行套用，需结合现有项目 |
| `api-and-interface-design` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | 无 | REST/GraphQL/模块接口契约、错误、分页、幂等、兼容性 | 原则与检查；具体框架/协议以项目为准 |
| `database-schema-designer` | [softaworks/agent-toolkit](https://github.com/softaworks/agent-toolkit) | `3027f20f3181` | MIT | 无 | 表、字段、约束、索引、关系、迁移设计 | SQL/NoSQL 通用；数据库类型按项目实际选型 |
| `architecture-decision-records` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | 无 | ADR、取舍、替代方案、后果记录 | 重大/难回退决策使用；普通细节不强制 |
| `technical-writing` | [riekelt/technical-writer](https://github.com/riekelt/technical-writer) | `85e53729dd95` | MIT | 无；写作规则，`writing-design-docs` 依赖它 | 技术文档结构、事实/来源规则、写作检查 | 其“不在文档内维护 changelog/last updated”与项目约定冲突时，以项目模板为准 |
| `writing-design-docs` | [riekelt/technical-writer](https://github.com/riekelt/technical-writer) | `85e53729dd95` | MIT | 依赖 `technical-writing` | 设计文档/评审文档骨架、Why & What、完整性检查 | 用于设计评审文档；不替代 SPEC 的事实来源 |
| `planning-and-task-breakdown` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | 无；`references/shared/definition-of-done.md` 已随 Skill 引入 | 任务拆解、依赖图、垂直切片、并行机会、检查点 | 默认 `tasks/plan.md`/`tasks/todo.md` 和文件数 sizing 是上游约定；本项目以 `plan.md`/`tasks/<task-id>.md` 和可验证工程目标为准 |
| `test-driven-development` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | `references/shared/testing-patterns.md` 已随 Skill 引入；可选 `browser-testing-with-devtools` 未安装，浏览器验证使用已引入的 `webapp-testing` | TDD 红绿重构、测试金字塔、测试设计、单元/组件/API 测试模式 | 示例偏 JS/TS，方法适用于其他栈；具体框架/命令从项目读取；不强制所有任务采用 TDD；浏览器 DevTools 部分为可选 |
| `incremental-implementation` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | `references/shared/definition-of-done.md`；可选 `git-workflow-and-versioning` 未安装 | 薄垂直切片、逐步实现/验证、范围控制、回滚友好 | 默认包含 commit 步骤；按项目版本控制规则执行，不强制提交；不替代 Task 执行记录 |
| `code-review-and-quality` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | `references/shared/security-checklist.md`、`performance-checklist.md`；可选 `security-and-hardening`、`constraint-driven-development` 未安装；`performance-optimization` 已单独安装 | 五轴代码审查、自审/独立审查、变更大小、依赖审查 | 默认假设 git/PR；无 git 时按工作区/变更范围审查；审查不替代测试 |
| `systematic-debugging` | [obra/superpowers](https://github.com/obra/superpowers) | `22f0b463e7a5` | MIT | `root-cause-tracing.md`、`defense-in-depth.md`、`condition-based-waiting.md` 及示例/脚本已随 Skill 引入；推荐配合 `verification-before-completion` | 测试/构建/运行时失败的系统化调试与根因分析 | 修复前必须完成根因调查；不替代测试设计 |
| `verification-before-completion` | [obra/superpowers](https://github.com/obra/superpowers) | `22f0b463e7a5` | MIT | 无 | 完成前运行新鲜验证命令并核对输出，避免无证据的完成声明 | 适用于任务/Feature 完成声明；不提供测试框架，不替代独立验证 |
| `webapp-testing` | [anthropics/skills](https://github.com/anthropics/skills) | `e4bb5d960d87` | Apache-2.0 | Python 3、Playwright Python 包及 Chromium；`examples/`、`scripts/with_server.py` 已随 Skill 引入 | Playwright 本地 Web 应用测试、DOM/控制台/网络检查、截图 | 面向本地 Web 应用；示例使用 `/tmp` 路径，Windows 需改为项目/临时目录；不覆盖 API 契约/安全/性能/加载测试；Playwright 的 `networkidle` 应优先用 Web 断言替代，不能机械等待 |
| `e2e-testing-patterns` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | `references/details.md` 已随 Skill 引入；假设 Playwright/Cypress 项目 | E2E/集成测试设计、视觉回归截图、可访问性、fixtures、flaky 测试调试 | 示例偏 JS/TS；不覆盖 API 契约/安全/性能；测试框架从项目读取 |
| `sast-configuration` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | 需要 Semgrep/SonarQube/CodeQL 及 CI；无捆绑工具 | SAST 安全测试、规则配置、CI/预提交集成 | 只覆盖静态分析，不替代 DAST/渗透测试；工具安装和 CI 配置属于项目环境 |
| `stride-analysis-patterns` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | `references/details.md` 已随 Skill 引入 | STRIDE 威胁建模、安全测试场景设计 | 方法与模式；具体威胁库和业务资产由项目提供 |
| `threat-mitigation-mapping` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | `references/details.md` 已随 Skill 引入 | 威胁到缓解措施映射、安全验证覆盖 | 方法与模板；不替代实际渗透/DAST 工具 |
| `performance-optimization` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | `references/optimization-patterns.md`、`references/shared/performance-checklist.md` 已随 Skill 引入；Lighthouse/DevTools/APM 等工具从项目加载 | 性能测量、瓶颈定位、修复验证、回归防护 | 不包含 k6/JMeter 等负载/浸泡测试工具；不测量不优化；具体指标和工具由项目决定 |
| `shipping-and-launch` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | 4 个 shared checklists 已随 Skill 引入；部署、监控、特性开关工具从项目加载 | 发布准备、预发布检查、分阶段发布、监控、回滚策略 | 不绑定具体云平台；企业审批/发布窗口按项目风险裁剪 |
| `ci-cd-and-automation` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | 无额外文件；CI 平台/runner 由项目提供 | CI/CD、质量门禁、部署策略、环境管理、自动化检查 | 示例以 GitHub Actions 为主，其他平台需适配；不强制特定 CI |
| `observability-and-instrumentation` | [addyosmani/agent-skills](https://github.com/addyosmani/agent-skills) | `e997ac5b9a74` | MIT | `references/shared/observability-checklist.md` 已随 Skill 引入；日志/指标/追踪/告警平台由项目提供 | 日志、指标、追踪、告警、发布后可观测性 | 不绑定 APM/监控厂商；工具未配置时不得声称已验证生产可观测性 |
| `changelog-automation` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | `references/details.md` 已随 Skill 引入；假设 commit/PR/release 流程 | Keep a Changelog、发布说明、版本记录 | commit/PR 约定和工具由项目提供；简单交付可裁剪 |
| `database-migration` | [wshobson/agents](https://github.com/wshobson/agents) | `c96b5f6552db` | MIT | `references/details.md` 已随 Skill 引入；ORM/数据库工具由项目提供 | 数据库 schema/数据迁移、零停机、回滚 | 示例覆盖 Sequelize/TypeORM/Prisma，方法可迁移；具体 DB/ORM 按项目 |
| `continuous-discovery` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 持续发现、需求与解决方案区分、用户接触、真实痛点 | 播客嘉宾洞察是方法参考，不是本项目研究证据；不替代真实访谈 |
| `customer-interviews` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 用户访谈设计、因果触发器、反证、直接观察 | 真实访谈需用户授权/参与；不得伪造访谈记录 |
| `idea-validation` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 核心假设、低 fidelity 原型、证据化验证 | 不替代正式实验设计；模拟/示意验证需标注 |
| `define-problem-statement` | [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | `3456e5e309f3` | Apache-2.0 | `references/EXAMPLE.md`、`TEMPLATE.md` 已随 Skill 引入 | 问题框定、用户影响、业务背景、成功标准 | 输出结构需适配项目 Discovery 记录，不直接替代项目模板 |
| `define-jtbd-canvas` | [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | `3456e5e309f3` | Apache-2.0 | `references/EXAMPLE.md`、`TEMPLATE.md` 已随 Skill 引入 | Jobs to Be Done 功能/情感/社会维度 | 是理解工具，不直接产出产品功能清单 |
| `define-opportunity-tree` | [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | `3456e5e309f3` | Apache-2.0 | `references/EXAMPLE.md`、`TEMPLATE.md` 已随 Skill 引入 | 结果→机会→候选方案树 | 只发现机会/候选，不做优先级评分 |
| `discover-competitive-analysis` | [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | `3456e5e309f3` | Apache-2.0 | `references/EXAMPLE.md`、`TEMPLATE.md` 已随 Skill 引入；示例输出在 `evals/` | 3-5 个竞品能力/定价/定位、2x2 图和差异化建议 | 竞品数据必须有来源；示例市场和竞品材料不是本项目证据 |
| `product-vision` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 产品愿景、未来状态、战略叙事 | 播客洞察只作方法参考；愿景需与证据/用户确认分开 |
| `defining-product-strategy` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 产品战略诊断、取舍、行动 | 不把战略假设写成已验证事实 |
| `positioning` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 竞争替代、价值驱动、目标细分、品类定位 | 定位需与真实竞品/用户证据关联 |
| `roadmap-prioritization` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 路线图、优先级、MVP/资源分配 | 评分输入需可追溯；不伪造确定性 |
| `north-star-metrics` | [RefoundAI/lenny-skills](https://github.com/RefoundAI/lenny-skills) | `13598cc54e09` | MIT | `references/artifacts.md`、`guest-insights.md` 已随 Skill 引入 | 北极星指标、输入指标、质量护栏 | 指标需与用户价值/业务目标关联；不能替代产品定义 |
| `discover-journey-map` | [product-on-purpose/pm-skills](https://github.com/product-on-purpose/pm-skills) | `3456e5e309f3` | Apache-2.0 | `references/EXAMPLE.md`、`TEMPLATE.md` 已随 Skill 引入 | 用户旅程阶段、触点、情绪、痛点和关键时刻 | 无研究信号时不得编造情绪/行为数据；输出需标注证据缺口 |
| `ddd-ubiquitous-language` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | 统一语言、术语一致性、同义词/多义词检查 | 面向业务语言，不用于代码生成；输出遵循项目 domain 文档 |
| `ddd-event-storming` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | Event Storming、事件流程、热点和领域发现 | 是协作方法，不强制每次使用；不替代真实领域专家 |
| `ddd-bounded-context` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | 限界上下文、模型/语言边界 | 概念边界不等同服务/数据库拆分 |
| `ddd-context-mapping` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | 上下文依赖/协作/概念映射 | 不直接决定集成架构 |
| `ddd-subdomain-classification` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | 核心/支撑/通用子域分类 | 用于判断建模投入；不直接决定组织/服务 |
| `ddd-entity` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | 实体身份、生命周期与属性区分 | 概念身份，不直接映射数据库主键/ORM |
| `ddd-domain-event` | [yonatankarp/software-design-skills](https://github.com/yonatankarp/software-design-skills) | `e312055086e1` | MIT | 无额外文件 | 业务重要事件、状态变化、跨对象协作 | 概念事件，不直接决定消息/事件架构 |
| `ontology` | [01clauding/claude-ontology-skill](https://github.com/01clauding/claude-ontology-skill) | `83580144b482` | MIT | 无额外文件 | Stanford 7-step ontology、概念层级、属性、约束 | 方法可复用；TypeScript 映射不用于 Domain Design 技术实现；多重归属、对称关系、时间有效性等由 Workflow 检查表补充 |
| 项目模板 | 本项目 | — | 项目自有 | 无 | 最终需求文档/SPEC/设计评审/Plan/Task/Verification/Delivery/Discovery/Product Definition/Domain Design/Architecture Design 结构标准 | Skill 内部模板不替代本模板 |

## 未引入与原因

- **Superpowers `writing-plans`**（MIT）：方法已借鉴（任务右尺寸、接口块、自检、计划移交），但默认 `docs/superpowers/plans/` 路径、文件级 TDD/commit 步骤和强制 subagent/executing-plans 移交与当前阶段冲突，未直接安装。
- **GitHub Spec Kit `tasks`**（MIT）：采用 user-story 分组、[P] 并行标记、依赖顺序和 contract/data 引用方法；它依赖 Spec Kit 的 `specs/`、脚本和 hooks，未作为 Skill 安装。
- **OpenAI Codex ExecPlans**（文章/模板）：采用 living plan、Progress/Surprises/Decision Log/Outcomes、可观察结果和自包含思路；它是仓库级 PLANS.md 约定，不是 Skill，未复制。
- **Compound Engineering `ce-plan`**（MIT）：采用任务分层和计划 handoff 思路；其完整 workflow 依赖大量 references 和多阶段执行，未作为项目 Skill 安装。
- **drawio-skill**（MIT）：与 PlantUML/flow-diagram 功能重叠；当前缺口是可编辑 `.drawio` 输出，需要时再引入。
- **archify**（MIT）：本机 9.5MB，功能与 flow-diagram 重叠；未复制，避免重复能力。
- **BMAD / OpenSpec / Spec Kit**：需要各自 runtime/CLI/目录模型，不是可独立复制的 Skill；未作为项目 Skill 引入。
- **addyosmani `browser-testing-with-devtools`**：TDD Skill 的浏览器运行时验证部分引用它；依赖 Chrome DevTools MCP，当前未安装。已引入 `webapp-testing`（Playwright）覆盖浏览器测试，需要 DevTools MCP 能力时再评估。
- **addyosmani `git-workflow-and-versioning`**：增量实施 Skill 的 commit 建议引用它；本项目当前不是 Git 仓库，按实际版本控制规则执行，未安装。
- **addyosmani `security-and-hardening`、`constraint-driven-development`**：代码审查 Skill 的深入检查引用；security checklist 已覆盖主要检查，未额外安装；`performance-optimization` 已单独安装。
- **softaworks `qa-test-planner`**（MIT）：测试计划/手工用例/回归清单/Figma 验证很强，但偏手工 QA 管理和独立文档；当前 Test Design 由 TDD 测试模式 + E2E patterns 覆盖，未引入以避免增加测试管理文档。
- **wshobson `javascript-testing-patterns` / `python-testing-patterns`**（MIT）：内容较完整，但绑定 Jest/Vitest/pytest 等技术栈；项目技术栈未定，暂不引入，确定栈后按需选择。
- **专用 API Contract Testing / Load Testing / Visual Regression Skill**：未找到同时满足成熟度、许可和维护状态的独立 Skill；API 契约使用现有 `api-and-interface-design` + 项目契约工具，视觉回归使用 E2E patterns 的 Playwright 截图，负载/浸泡测试使用项目实际工具。
- **Compound Engineering `ce-compound`**（MIT）：已研究其“把已解决问题的最便宜耐久形式沉淀为测试/lint/标准/repo learning”和 refresh 方法；但其默认 `<root>/solutions/` 学习库、自动写入边界和多文件 artifact 与当前“更新已有权威文档、不新建知识库”的约束冲突，未安装。Consolidation 借鉴其耐久性判断和清理过时 learning 的思路，不复制其产物体系。
- **wshobson `deployment-pipeline-design`**（MIT）：与已引入的 `ci-cd-and-automation`/`shipping-and-launch` 功能重叠，未重复引入。
- **特定云平台/厂商部署 Skills**：本轮不引入，Delivery 只保留通用模式和项目工具接口。
- **Living Documentation / Documentation Maintenance / Retrospective 专用 Skill**：未找到同时满足成熟度、许可和当前上下文协议兼容性的独立 Skill；Consolidation 复用 `technical-writing`、ADR、`change-impact`、`domain-modeling` 和项目文档地图，不新建知识库/经验库。
- **Dean Peters `Product-Manager-Skills`**：问题框定、发现流程、JTBD、竞品/市场研究内容质量高，但仓库为 **CC BY-NC-SA 4.0**，与项目无限制复用/再分发要求冲突，未复制；仅作为方法参考。
- **BMAD Method `bmad-agent-analyst` / `bmad-brainstorming` / `bmad-deep-recon`**（MIT）：提供业务分析、头脑风暴和决策级研究流程，但依赖 BMAD runtime、`_bmad` 目录和 `uv` 脚本，不是可独立复制的 Skill；作为方法参考，不安装。
- **product-on-purpose `discover-market-sizing`**（Apache-2.0）：定量 TAM/SAM/SOM 能力已评估；当前 Discovery 不默认安装，需要投资级市场估算时再引入。
- **独立 Market Research Skill**：未找到同时满足成熟度、许可和项目适用性的独立 Skill；市场/行业研究使用 `discover-competitive-analysis`、外部来源和项目研究规则，定量市场估算按需再引入。
- **Product Capability Mapping / Functional Architecture / Information Architecture 专用 Skill**：未找到同时满足许可、维护质量和项目兼容性的成熟独立 Skill；使用原生产品设计 + `interactive-graph-visualization`/`flow-diagram` 表达，不自行批量编写低质量 Skill。`bbulman/information-architecture-skill`（MIT）因采用度和成熟度不足未引入。
- **product-on-purpose `define-prioritization-framework`**（Apache-2.0）：RICE/ICE/MoSCoW/Kano 能力完整；当前 `roadmap-prioritization` 已覆盖路线图/优先级，未重复引入，需要多框架对比时再评估。
- **deeparchi-ai `ddd-skill`**（MIT）：单文件 DDD 战略+战术+架构指导，覆盖面广但把架构/战术模式混在一起；当前选择更聚焦的 `ddd-*` 过程技能，未重复引入。
- **yonatankarp 战术 DDD 技能**（MIT）：`ddd-aggregate`、`ddd-value-object`、`ddd-domain-service`、`ddd-repository`、`ddd-factory`、`ddd-review` 等未安装；Domain Design 只做概念/规则/边界，战术模式若需要再按技术设计阶段评估，避免提前固化代码结构。
- **`ontology-of-everything/concept-skills`**（Apache-2.0）：concept-design/concept-model 已研究；当前 `ontology` + DDD 统一语言覆盖概念/分类建模，未重复引入。
- **低采用度 domain-modeling 仓库**：未引入，避免用低质量/未验证 Skill 替代已有 DDD/领域建模能力。
- **softaworks `c4-architecture`**（MIT，2.7k stars）：C4 上下文/容器/组件/部署的 Mermaid 语法和文档示例质量可用；现有 `plantuml-skill` 已覆盖 C4 渲染，且本 Skill 主要是图表语法而非架构设计过程，未重复引入。
- **mulosbron `software-architecture-skills`**：无 LICENSE、0 stars，未引入。
- **archyl-com `agent-skills`**（MIT，4 stars）：包含架构/规则包，但采用度低，未引入。
- **gauravs19 `enterprise-architecture-skill`**（MIT，25 stars）：企业架构偏组织/治理视角，与本项目系统级架构设计和技术栈未定阶段不匹配，未引入。
- **architecture trade-off / fitness function 专用 Skill 搜索**（2026-11-30）：`eligapris/software-architect` 4 stars、无 LICENSE；`satishTheLegend/principal-architect-review` 2 stars、MIT；`dewyll/monolith-decomposition-skill` 1 star、MIT；`Integral-Productivity/software-architecture-claude-plugin` 0 stars、MIT。均因采用度低、内容偏向评审/单一场景或与本项目架构设计范围不匹配，未引入。
- **独立 Architecture Design 过程 Skill**：未找到同时满足成熟度、许可和项目兼容性的 Skill；质量属性场景、ATAM 风格走查、架构权衡、技术选型、工程基础设计和视图选择由 [Architecture Design Workflow](../workflows/architecture-design/WORKFLOW.md) 原生执行，C4 复用 `plantuml-skill`。

## 能力缺口

- 没有独立的“专业业务流程建模方法”Skill：flow-diagram 提供语义模式和视觉检查，但业务建模本身仍依赖原生分析与领域知识。
- 没有独立的状态机建模方法 Skill：PlantUML/interactive-graph 负责表达与渲染，状态设计仍依赖原生分析。
- 没有专业交互设计 Skill：prototype 是验证工具，interactive-graph 是关系表达工具，都不是完整的交互设计方法；复杂交互仍需设计师/Figma。
- 本地 Visualization 的三个 Skill 为用户自建，已补 MIT LICENSE；可随模板再分发。
- 可编辑 `.drawio` 输出未覆盖；PlantUML/flow-diagram/interactive-graph 主要输出 SVG/PNG/HTML。
- TDD/测试设计/调试/代码审查已有成熟方法 Skill；仍没有固定的测试框架或 runner Skill，测试命令必须从项目实际工程加载。
- 独立代码审查可由人类或其他 Agent 执行；当前项目不假设一定存在 subagent，无法独立审查时需明确说明。
- API Contract Testing 没有专用 Skill；需要项目实际的 OpenAPI/JSON Schema 校验、Pact 或等价工具。
- 负载/浸泡/压力测试没有专用 Skill；`performance-optimization` 负责测量/分析/回归防护，k6、JMeter、Locust 等工具属于项目环境。
- 视觉回归由 Playwright 截图/`toHaveScreenshot` 支撑，没有独立视觉差异平台 Skill；基线管理和 CI 集成由项目环境决定。
- 没有独立的系统级架构设计过程 Skill：质量属性场景/ATAM 风格走查/架构权衡/技术选型/工程基础设计由 Architecture Design Workflow 原生执行；C4 由 `plantuml-skill` 覆盖，架构模式/ADR/API/数据/安全/性能/可观测性使用现有 Skills。
- 没有 Architecture Fitness Functions 专用 Skill：架构阶段定义约束和验证信号，具体依赖/循环/接口兼容性检查由后续 CI、静态分析和架构测试实现。

## 当前环境检查（2026-11-29）

- Java 25 已安装；Python 3.13 已安装；**Graphviz `dot` 未安装**。PlantUML 的序列图可尝试渲染，类图/组件/C4 等结构图可能失败；首次 setup 会下载 PlantUML jar，本次未执行下载/渲染。
- Node 24.22、npm 11.19 已安装。flow-diagram 的 `doctor` 显示环境 ready，但隔离 runtime 为 `missing`；首次 `prepare` 需要网络安装 `flowsvg@0.4.2` 和 `playwright-core@1.58.2`，本次未执行。
- PlantUML `quick_validate.py` 在 Skill 根目录运行通过：0 failures / 0 warnings。
- 新增 `test-driven-development`、`incremental-implementation`、`code-review-and-quality`、`systematic-debugging`、`verification-before-completion` 均为 Markdown/reference 为主；`systematic-debugging/find-polluter.sh` 需要 POSIX shell（Git Bash 可用），无 npm/pip 运行时依赖。
- `webapp-testing` 的 Playwright 运行时未安装（Python `playwright` 与 Node `playwright` 均未检测到）；`e2e-testing-patterns` 需要项目实际 Playwright/Cypress；`sast-configuration` 所需 Semgrep/CodeQL 未安装；`performance-optimization` 所需 Lighthouse/APM/负载工具未配置。Skill 已复制，工具/环境尚未就绪，不能声称已执行真实浏览器/SAST/性能测试。
- 新增 `shipping-and-launch`、`ci-cd-and-automation`、`observability-and-instrumentation`、`changelog-automation`、`database-migration` 以 Markdown/reference 为主；CI/CD、监控、数据库和发布工具由项目实际环境提供，未配置时不能声称已完成发布或迁移。
- 未发现项目外部绝对路径依赖；仅有 flow-diagram 的平台缓存路径说明、domain-modeling 示例代码块中的示例链接，以及 PlantUML 文档建议的相对/绝对 include 说明。

