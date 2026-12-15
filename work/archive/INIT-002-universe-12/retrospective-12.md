# 从首批知识单元到 Computing Universe 12

2026-12-15 · INIT-002 阶段复盘 · [打开 12](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-12/index.html) · [决策日志](../../../docs/decisions/decision-log.md) · [历次产物](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/index.md)

我们最初想让用户从一个熟悉的技术出发，既能找到它所处的体系，又能看懂它与其他技术如何协作。做到 12，最重要的经验是分开回答五个问题。**它是谁？为什么放在一起？在哪里能找到它？两者有什么确切联系？此刻用户想看什么？**

用户认可了 12 的融合交互与空间组织方向，见 D039。内容 v0.1 仍是以 07 为基础的比较输入。12 是后续的体验参照。两者承担不同职责，不据此冻结数据或宣布全域验收。

## 我们怎样走到这里

早期的内容轮次、AI 原型和 Computing Universe 编号各自独立。下面按所解决的问题串联，不能按数字把三条线当成一次连续的数据升级。

| 阶段与证据 | 哪个问题推动了下一步 | 留下的能力或判断 |
|---|---|---|
| [首批单元](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-01/README.md) → [局部星系](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-02/README.md) | 名称、定义和来源能辨认对象，单看清单难以看懂它与周围技术的区别 | 保留稳定身份，递归组织整体与直接成员，开始用位置、间隔和密度表达局部背景 |
| [关系与 RAG](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-03/README.md) → [递归缩放](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/observation-01/README.md) | 不同层次同时出现时，一条线究竟指整体还是内部某个成员？ | 保留事实端点。远处能提示有联系，展开后要能追回具体对象 |
| AI [01](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/ai-universe-01/README.md) → [02](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/ai-universe-02/README.md) → [03](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/ai-universe-03/README.md) → [04](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/ai-universe-04/README.md) | 逐层打开容易失去位置。强行把远处对象留在边缘又扭曲了布局 | 试出自然透视、微光预告、指向缩放和按需关系观察。D034 保留连续性与普通父级退场 |
| Computing [01](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-01/README.md)–[04](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-04/README.md) → [05](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-05/README.md) | AI 周边知识不足以说明计算机全景。一个技术大域也未必是其下所有对象的知识父级 | 从宏观入口往下看，再用真实成员反查上层边界。软件开发可以是汇集多个体系的空间背景 |
| [06](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-06/README.md) → [07](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-07/README.md) → [内容 v0.1](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/universe-v0.1/README.md) | 按单一语言生态建树，会把做同一工作的技术拆开 | 默认按用途找技术，再从语言或家族看联系。用 Spring 和 pip 等路径检查多个尺度，保留可回退的比较输入 |
| [08 工作流试跑](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/08-visualization/README.md) 与 [09 全域复核](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-09/README.md) | Agent 能扩充已知名词，却可能看不到整组缺口。一个局部试验能跑通也无法证明值得优先纳入 | 先研究领域与要回答的问题，再对库存。08 属非盲候选，09 回到宏观与次级入口，未把 08 自动并入 |
| [10 逐组复核](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-10/review.html) | 父子关系可以逐条成立，用户同屏看到的内容仍然混乱 | 复读整排标题与实际成员。09 的 157 个有成员整体中，88 组建议保留、15 组试调、54 组待研。初筛不等于验收 |
| [11 四种局部对照](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-11/README.md) → [12 全域融合](../../active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/computing-universe-12/README.md) | 方框能区分职责却过于刚性。局部试验又丢失了全景和原有缩放 | 12 回到 10 的完整地图，按局部需要叠加星域、星环与围绕，平面用来展开阅读。保留 565 个实体、253 条关系、25 个独立入口 |

## 最难的取舍与复发信号

| 难题 | 我们怎样处理 | 什么现象说明问题又出现了 |
|---|---|---|
| 概括名称是否都要变成星体 | 区分实体、阅读分区、临时视觉收缩。树即使没有成员清单也能独立定义。“执行与协调”目前只解释为什么把几个职责放近 | 搜索或知识路径多出只有导航用途的父级，或为了看一个成员必须先打开同名分区 |
| 一个技术同时属于多个背景 | Spring MVC 默认与服务端 Web 技术比较，Spring 家族、语言生态从原位置观察。路由器优先放在解释转发职责的网络背景 | 同一技术在多个区域重复建档，或者某个语言生态垄断通用分类 |
| 同一层的标题都正确，合起来却令人困惑 | “基础”说教学范围，“非线性”说逻辑性质，树两者皆可。数据结构改为操作约定与常见结构分读，家族仍递归。信息检索改用候选、评分与评价区分职责 | 开发者只能解释每个词，解释不了一排标题的共同依据；把可同时发生的操作读成固定步骤 |
| 进入整体后该不该留中心 | 早期要消除与孩子同级的普通父星。12 允许另用暖色标示当前整体，既不计作直接成员也不继承孩子的关系 | 用户把树看成与二叉树并列的第四种结构，或把星域标题理解为能连线的技术 |
| 关系越全，画面越难读 | 默认先让位置和名称回答定位问题。选择 RAG 等主题后才聚焦涉及的知识。可选实现要保留条件 | 把向量数据库读成 RAG 的必要条件，或把两个区域相邻当成依赖。连线细节仍待解决 |
| 如何区分“没建”与“不必建” | 从问题查遗漏。检索结果怎样衡量值得单独建设，网络如何送达数据不要求一路建到电磁学。可视化案例能运行也不决定顶层优先级 | 建设范围跟着资料无限扩张，或只从现有对象统计覆盖度，仍要靠用户逐项指出遗漏 |
| 样板效果能否推广 | 11 用相同内容比较表达，12 放回全域复验。重点区域仍含指定 ID 的布局，尚无独立迁移结果 | 用一次本人配置成功证明新 Agent 能自主选型，或用标签无遮挡证明用户已理解 |

## 使用这些规则时查哪里

| 决策与现行入口 | 留给后续建设者的判断 |
|---|---|
| D025、D031 · [实体](../../../docs/domain/entity-system.md) | 同一所指复用身份。能独立定义的抽象概念也可成为实体。一个已定位对象有一条默认路径，允许多种观察 |
| D032、D033、D037 · [聚合](../../../docs/domain/aggregation-system.md) | 对照父层问题、同层依据和下层样本。分别去掉标题与点击层，只有标题有帮助就让用户直达成员 |
| D029、D034、D039 · [空间](../../../docs/domain/organization-system.md)与[体验](../../../docs/design/universe-experience-guide.md) | 全域与局部双向校准。共同背景可用朦胧星域，有成员可提示星环，有真实整体才考虑围绕。每层重选，允许直接并列 |
| D025、D038 · [关系](../../../docs/domain/relation-system.md)与[观察](../../../docs/domain/observation-system.md) | 关系回答真实端点之间在什么条件下发生什么。观察决定显示哪些内容。缩放、专题与平面不能改写事实 |
| D032、D035–D037 · [建设指南](../../../docs/domain/construction-strategy.md)与[工作流](../../../.agents/workflows/universe-knowledge/WORKFLOW.md) | 先独立取证，再对库存。给出本层要辨认的差异、一个容易误读的反例和实际路径。候选、体验认可、知识采纳分别记录 |

## 这次停在哪里

已验证的是已有内容在若干路径上的可操作性，及用户对 12 交互方向的明确认可。尚未解决的是连线与关系表达、卡片深度、各领域剩余布局、独立 Agent 迁移与真实学习效果。保留问题，不启动专项。继续维护时将已确认的长效取舍写入决策日志，判断方法写入责任模型，试放与失败证据留在工作项。
