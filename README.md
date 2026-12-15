# TechMap

> Technology Cognitive Universe · 技术认知宇宙

TechMap 帮助用户从一项技术出发，看清它所属的体系、可比较的对象，以及它怎样和其他技术一起工作。第一阶段聚焦计算机领域。

## 五个模型如何共同表达知识

```mermaid
flowchart TB
  G["帮助用户建立对技术世界的系统性认知"]
  G --> E["实体 · 它是谁"]
  G --> A["聚合 · 为什么放在一起"]
  G --> S["空间 · 它在哪里"]
  G --> R["关系 · 它们有什么联系"]
  G --> O["观察 · 此刻想看什么"]
  E --> U["统一知识世界"]
  A --> U
  S --> U
  R --> U
  O --> U
  B["AI Native 知识建设与演化 · Agent 提案与人工审核"] --> U
  U --> V["三维宇宙"]
  U --> C["局部展开与卡片"]
  U --> T["专题与关系观察"]
```

以 Spring MVC 为例，[实体](docs/domain/entity-system.md)确定它的身份，[聚合](docs/domain/aggregation-system.md)按用途把它放在服务端 Web 框架中，[空间](docs/domain/organization-system.md)让同类框架便于比较。[关系](docs/domain/relation-system.md)记录它与 Spring Framework 的联系。切换到 Spring 家族[观察](docs/domain/observation-system.md)时，仍使用同一个实体。

## 当前进度

2026-12-15 暂冻 **Universe 12 的空间与交互参照**。下载[独立 HTML](work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-12/index.html) 后用浏览器打开。滚轮缩放，双击靠近，单击读卡片。不同领域可选择不同的组织方式。

![Universe 12 全域视图](work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-12/overview-1440.png)

产品定义基线已确认，领域设计仍待审。关系呈现、卡片内容和 Agent 独立建设能力仍需验证。系统架构、技术栈和正式业务实现尚未确定。

[认知与规则](docs/cognition-overview.md) · [阶段归档](work/archive/INIT-002-universe-12/README.md) · [后续计划与转段条件](work/backlog.md)

## 入口

| 入口 | 用途 |
|---|---|
| [AGENTS.md](AGENTS.md) | Agent 启动入口和核心协作原则 |
| [docs/README.md](docs/README.md) | 长期项目知识地图、权威归属和 Workflow 读写关系 |
| [work/README.md](work/README.md) | 工作项状态、恢复和归档规则 |
| [.agents/routing.md](.agents/routing.md) | Direct / Workflow / Scenario / Resume 路径选择 |
| [.agents/scenarios/index.md](.agents/scenarios/index.md) | 5 个多阶段场景 |
| [.agents/workflows/index.md](.agents/workflows/index.md) | 专业阶段及状态 |
| [docs/standards/README.md](docs/standards/README.md) | 工程与 Git 标准索引 |

## 执行体系来源

项目执行体系的来源、采用范围和当时的验证状态见 [ADR-001](docs/decisions/decision-log.md)。

## 仓库边界

- 本仓库是 TechMap 项目实例，保存 TechMap 自己的产品、领域、架构、标准、决策和工作项。
- 通用模板仓库独立维护：`https://github.com/meantrick11/ai-native-project-template`；项目内容不写回模板。
- 后续同步模板的通用改进时，只吸收经过确认的 `.agents/`、`docs/standards/` 等通用变化，不合并项目文档。

## License

本仓库沿用模板的 [MIT License](LICENSE)。第三方 Skills 的来源、版本和许可见 [.agents/skills/SOURCES.md](.agents/skills/SOURCES.md)。
