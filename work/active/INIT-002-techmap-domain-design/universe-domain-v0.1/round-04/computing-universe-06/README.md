# Computing Universe 06 · 软件开发与语言生态

2026-12-14 · 候选 Demo，待人工审核。沿用 [05](../computing-universe-05/README.md) 的全域参照，其他区域保持原有样本。本轮未修改正式基线。

直接打开 [index.html](index.html)，无需联网。初始视野对准〔软件开发〕。复位可回到全域。切换语言生态时沿用原实体，退出观察可回到起点。

## 建议审核路径

| 从哪里看 | 观察什么 |
| --- | --- |
| [软件开发](software.png) → [全域](overview.png) | 软件区有八个独立入口。区域用于定位，不计入知识父子路径。缩放后能否辨认各入口与邻域？ |
| 应用框架 → [服务端 Web 框架](frameworks.png) → FastAPI → [Python](python.png) | 同类框架按用途聚集。反查语言后，能否分辨语言实现、框架和工程工具？ |
| 开发工具 → 包与依赖管理 | 对比 pip 和 PyPI、npm CLI 和 npm Registry，区分安装工具与注册服务。 |
| 语言生态 → [Rust](rust.png) → 包与构建 → [Cargo 与 crates.io](cargo.png) | Cargo 在构建工具中有固定位置，也参与包管理。点选具体事实才画线，退出观察检查原位置。 |
| 数据访问 → 关系数据映射 → 对象关系映射 | 比较不同语言的 ORM，检查与 MyBatis、数据库访问接口的边界。 |

## 取舍

- 05 的 JVM 应用框架、关系数据映射、构建工具分别移入应用框架、数据访问、开发工具。服务端 Web 框架按用途组织，JVM 应用框架按平台组织，两者有交集。Spring MVC 保留在 Spring 内，需审核跨入口是否容易找到。
- 15 种语言仅选代表性关系，样例深度不同。通用编辑器不逐语言连线，前端框架不绑定服务端语言。部署、更多中间件和各生态内部细节留待后续。
- [软件区实体树](software-tree.md) · [全域入口](macro-tree.md) · [完整路径](tree.md) · [聚合依据](boundaries.md) · [生态事实和来源](ecology.md) · [数据快照](universe.json)

## 复验

在本目录运行 `node build.mjs`，需要保留相邻的 05 目录。生成的 HTML 可独立打开。使用本机 Edge 和已有 Playwright Core 运行 `node verify.cjs <playwright-core绝对目录>`，更新截图和[验证记录](verification.json)。自动检查覆盖入口、实体卡、语言观察及单条关系等交互，地图是否易懂由人工评审。
