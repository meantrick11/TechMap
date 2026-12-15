# Computing Universe 07 · 三维空间与多尺度观察

2026-12-14 · 方案 C 候选，待人工审核。[打开离线 Demo](index.html) · [对照 06](../computing-universe-06/index.html) · [建设指南](../../../../../../docs/domain/construction-strategy.md)

## 建议审核顺序

1. [全域正视](overview.png)看硬件、系统、软件与上方的应用能力。换到[俯视](world-top.png)找交互与网络，再用[侧视](world-side.png)判断纵深。试着不读卡片，指出哪些区域相邻。
2. 点击顶部的[软件开发](software.png)。正视时区分左边的软件工程和右边的工具。[俯视](software-top.png)对照界面与远端服务。[侧视](software-side.png)看语言实现与上方应用。三个方向带有轻微角度以降低遮挡。拖动自由旋转，复位返回全域。
3. 在右栏走「开发工具 → [包与依赖管理](packages.png) → 包管理工具 → pip」，用上层逐级退出。比较包注册服务和安装工具。依赖解析、锁文件先由卡片解释。单击星体可读卡片，双击聚焦。滚轮逐步靠近。
4. 从「应用框架 → [服务端 Web 框架](frameworks.png)」找到 Spring MVC。进入[Spring 家族](spring.png)，找到 Spring Data，点击回到数据访问体系。退出观察返回原位置。通过语言生态对照 [Python](python.png) 与 [Rust](rust.png)。

## 本轮取舍

- 全景 11 个名称包括 4 个导航区域，展开可见 25 个独立入口。〔 〕没有知识父类含义。全图 550 个知识实体，软件区 164 个。相对 06 移除 JVM 应用框架聚合，Spring 家族改成观察索引，增加一个按职责命名的「应用装配与启动」候选。主题索引与导航区域不计入实体数。
- 同一份坐标通过不同相机观察。坐标文件中 y 沿屏幕向下，Three.js 世界坐标 Y 向上，正 Z 面向初始相机。软件区独立安排纵深，Web 界面、全栈与接口约定分别靠近客户端、中间和服务方向。工具、编程语言各自按局部职责布置，其他较深区域仍使用原结构或通用环形布局。邻近只提供方向，具体事实以关系和来源为准。
- 软件区的三组侧栏标题只作导览。Web 开发与客户端、服务端的交叉仍需评审。技术家族跨区域高亮，不复制实体。MVC 的模块归属由关系保留，Boot、Framework 的职责有区别，二者可同时使用。参考 [Spring 项目](https://spring.io/projects/)、[Boot](https://spring.io/projects/spring-boot/)、[MVC](https://docs.spring.io/spring-framework/reference/web/webmvc.html)。
- 近看时优先标出直接成员，远处只留背景。小屏、任意旋转和独立入口模式下部分名称会因避让隐藏，仍可通过侧栏或搜索定位。进入深层局部时镜头回正。读图效果需要人工复核。

## 证据与复验

[宏观入口](macro-tree.md) · [软件实体树](software-tree.md) · [全树](tree.md) · [相对 06 的位置与资料](boundaries.md) · [语言关系来源](ecology.md) · [数据](universe.json) · [验证记录](verification.json)

在本目录运行 `node build.mjs`，读取相邻 06 的数据和仓库内 Three.js。生成的 index.html 可单独离线打开。用本机 Edge 和已有 Playwright Core 运行 `node verify.cjs <playwright-core绝对目录>`。验证记录中 views 列出各预设视角缺失的主标签，空数组表示在测试视口全部可见。
