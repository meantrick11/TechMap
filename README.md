# TechMap

> Technology Cognitive Universe · 技术认知宇宙

**当前阶段：`project-bootstrap` / Domain Design 评审中。Product Definition Baseline 已确认，领域模型尚未形成正式基线；尚无系统架构、技术栈和业务代码。**

TechMap 旨在通过可探索、多尺度、跨领域的技术空间，帮助用户建立计算机与软件技术的全局认知，理解技术是什么、位于哪里、为何有关，并找到深入学习的入口。

我们负责组织知识，而不是重复生产详细教程。技术百科、学习路线、知识图谱和资源导航是同一认知系统的不同表现。

MVP 已确认采用三维宇宙式探索；尚未验证其相对于二维的认知优势。

## 核心系统

- [知识实体系统](docs/domain/entity-system.md)：什么知识值得存在，以及承载什么。
- [知识组织系统](docs/domain/organization-system.md)：知识如何归属、聚合、递归和连接。
- [宇宙观察系统](docs/domain/observation-system.md)：用户在不同尺度、焦点、上下文下看到什么。

阅读顺序：[文档索引](docs/README.md) → [产品愿景](docs/product/vision.md) → [宇宙模型](docs/domain/universe-model.md) → 三个核心系统 → [待决问题](docs/discovery/open-questions.md) → [验证计划](docs/discovery/validation-plan.md)。

## 当前状态

- 已确认产品定义基线；领域设计草稿正在评审，市场与价值假设仍待验证
- 尚无系统架构、技术选型、业务代码或测试
- 下一步：评审领域模型，形成 Domain Design Baseline；架构设计尚未授权

## 入口

| 入口 | 用途 |
|---|---|
| [AGENTS.md](AGENTS.md) | Agent 启动入口和核心协作原则 |
| [docs/README.md](docs/README.md) | 长期项目知识地图、权威归属和 Workflow 读写关系 |
| [work/README.md](work/README.md) | 工作项状态、恢复和归档规则 |
| [.agents/routing.md](.agents/routing.md) | Direct / Workflow / Scenario / Resume 路径选择 |
| [.agents/scenarios/index.md](.agents/scenarios/index.md) | 5 个多阶段场景 |
| [.agents/workflows/index.md](.agents/workflows/index.md) | 11 个专业阶段及状态 |
| [docs/standards/README.md](docs/standards/README.md) | 工程与 Git 标准索引 |

## 执行体系来源

项目执行体系的来源、采用范围和当时的验证状态见 [ADR-001](docs/decisions/decision-log.md)。

## 仓库边界

- 本仓库是 TechMap 项目实例，保存 TechMap 自己的产品、领域、架构、标准、决策和工作项。
- 通用模板仓库独立维护：`https://github.com/meantrick11/ai-native-project-template`；项目内容不写回模板。
- 后续同步模板的通用改进时，只吸收经过确认的 `.agents/`、`docs/standards/` 等通用变化，不合并项目文档。

## License

本仓库沿用模板的 [MIT License](LICENSE)。第三方 Skills 的来源、版本和许可见 [.agents/skills/SOURCES.md](.agents/skills/SOURCES.md)。
