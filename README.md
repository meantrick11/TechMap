# TechMap

> TechMap 项目实例，基于 AI-Native Project Template v0.2.0 建立。

**当前阶段：项目初始化。** 产品、领域、架构和技术栈尚未建立；当前仓库只保留通用 Agent 执行体系、工程基线和项目工作区结构，没有业务代码。

## 当前状态

- 已记录模板采用决策：[docs/decisions/decision-log.md](docs/decisions/decision-log.md)
- 尚未建立产品定义、领域模型、系统架构或模块约定
- 尚无真实工作项、业务代码或测试
- 下一步：按 `project-bootstrap` Scenario 从 Discovery 开始建立 TechMap 项目设计基线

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

## 模板基线

- 模板：AI-Native Project Template v0.2.0 — Integrated Foundation
- 模板提交：`d08a534d70bd9c9a94cf3fef3473d185274fe177`
- 采用范围：`AGENTS.md`、`.agents/`、`docs/` 结构、`docs/standards/` 通用基线、`work/` 管理规则
- 模板状态：已通过静态结构、链接和模拟路径检查，尚未经过真实项目端到端验证；TechMap 不以模板状态代替本项目的实际验证

## 仓库边界

- 本仓库是 TechMap 项目实例，保存 TechMap 自己的产品、领域、架构、标准、决策和工作项。
- 通用模板仓库独立维护：`https://github.com/meantrick11/ai-native-project-template`；项目内容不写回模板。
- 后续同步模板的通用改进时，只吸收经过确认的 `.agents/`、`docs/standards/` 等通用变化，不合并项目文档。

## License

本仓库沿用模板的 [MIT License](LICENSE)。第三方 Skills 的来源、版本和许可见 [.agents/skills/SOURCES.md](.agents/skills/SOURCES.md)。
