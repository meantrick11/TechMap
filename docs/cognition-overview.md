# TechMap认知体系总览

TechMap长期面向Technology Universe，第一阶段为Computing Universe，当前重点建设AI及必要相邻体系；帮助用户建立对技术世界的系统性认知：识别技术、理解所属体系、发现同类与内部机制，并探索外部关系及更大位置。产品定位以[产品定位](product/positioning.md)为准。本页提供认知导航，不另行定义各模型的完整规则。

六个认知层面和五个核心模型继续沿用（D030）。它们是职责划分，不是软件分层、服务数量或物理目录要求。

按任务查阅[建设边界](domain/construction-strategy.md#第一版建设边界)和[体验指南](design/universe-experience-guide.md)。[D039、D040](decisions/decision-log.md) 确认融合体验方向及阶段参照范围。

## 三种知识表达如何协作

[D032、D033](decisions/decision-log.md) 分别明确表达分工和建设重心。从[技术认知目标](product/positioning.md)出发，按[实体模型](domain/entity-system.md)核实对象，按[聚合模型](domain/aggregation-system.md)逐层选择能共同解释整体的直接成员。三种表达贯穿原有六层与五模型。

| 表达 | 用户能理解什么 | 责任边界 |
|---|---|---|
| 知识世界 Knowledge Universe | 哪些对象值得独立认识，怎样沿成熟领域、类别、家族、理论和机制递归探索 | 实体与聚合构成稳定骨架，空间提供默认导航 |
| 关系与观察 Relation & Observation | 技术如何依赖、协作，在某个主题、过程或应用路径中如何组合 | 关系记录有价值的真实联系，观察随目标和尺度组织已有事实。主题路径不制造事实或永久父级 |
| 知识详情 Entity Content | 定义、原理、内部组成、职责、过程、公式、属性、操作与实现细节 | 可配合示例、架构图、流程图或已有知识引用，具体形式归体验层。独立实体也能拥有详情 |

当前以知识世界建设为重心。即使界面暂时不能展示某条路径或详情，也应保留合适的表达去向。以 RAG 为例，可独立审核其技术身份，某种检索与生成组合仅在对应场景下组织，涉及的模型和索引仍复用原身份。

## 六个认知层面及权威入口

| 层面 | 回答的问题 | 权威文档 | 内容性质与状态 |
|---|---|---|---|
| Product | 为什么建设、服务谁、提供什么价值 | [愿景](product/vision.md)、[定位与原则](product/positioning.md)、[能力地图](product/capabilities.md) | 产品方向已确认；用户价值、指标阈值与空间形态的认知收益待验证 |
| Knowledge | 存在什么、如何形成整体、有哪些真实联系 | [实体](domain/entity-system.md)、[聚合](domain/aggregation-system.md)、[关系](domain/relation-system.md) | 定义与核心原则已有共识；准入、具体组织与谓词体系未整体冻结 |
| Universe | 如何形成稳定的多尺度认知空间 | [空间组织](domain/organization-system.md) | 空间认知表达与多尺度方向确认；具体布局、多重归属映射待验证 |
| Observation | 用户此刻应看到什么内容与组织结果 | [观察](domain/observation-system.md) | 职责及连续观察原则已确认；可见性与投影具体机制待验证 |
| Experience | 如何让观察结果易于理解和连续探索 | [视觉与交互](design/experience-principles.md)、[体验建设指南](design/universe-experience-guide.md) | D034 确认连续探索，AI Universe 03 为当前交互参考；知识样本、视觉语法与认知收益另审 |
| Construction & Evolution | 如何研究、审核、生长与修正知识 | [统一知识体系建设指南](domain/construction-strategy.md) | D032 统一建设方法已确认；完整治理与演化细则未冻结 |

“权威”表示负责维护当前描述，不表示该页所有候选方案都已通过审核。具体确认范围按条目状态和[决策记录](decisions/decision-log.md)判断。

## 五模型与当前成熟度

| 模型 | 核心职责 | 已有规则类别 | 当前证据与缺口 |
|---|---|---|---|
| Entity | 知识单元的身份与克制准入 | 准入、身份、边界、粒度、类型、消歧、证据 | 有Seed初筛与多轮身份建设；一致准入阈值、角色/产物粒度及具体身份准入仍待审 |
| Aggregation | 有依据的整体及递归组织 | 成立、依据、成员、递归、多重组织、边界、演化 | 有局部森林与递归试验；共享成员及复杂体系组织未完成 |
| Relation | 真实且有范围的语义联系 | 类型、端点、方向、范围、证据、推导、组合 | 有具体关系、审计及RAG案例；家族充分性、必要性及逐条准入仍待审 |
| Spatial Organization | 宏观空间认知、默认归属与多尺度组织 | 归属、邻近、分布、多尺度、基础体系、稳定、多维组织 | 有试验空间；宏观布局、共享位置和增长稳定机制未定 |
| Observation | 当前目标下的可见组织 | 目标、尺度、范围、深度、焦点、可见性、聚合投影、关系投影、上下文、组合 | 有显隐/高亮/投影局部试验；完整连续观察待Concept Demo验证 |

具体数据规模、审核结果与阶段状态只在[当前工作项](../work/active/INIT-002-techmap-domain-design/index.md)和[领域建设入口](../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/index.md)维护。工程检查、用户方向认可、逐条领域准入与认知收益实验是不同证据，不能互相替代。

## 跨模型边界

| 容易混淆的内容 | 首要判定位置及影响 |
|---|---|
| 认知价值与独立实体准入 | [实体](domain/entity-system.md)分别判断身份与准入；解释、搜索和观察需求不自动要求永久单元 |
| 局部聚合与宏观空间结构 | [聚合](domain/aggregation-system.md)解释整体内部；[空间](domain/organization-system.md)组织不同整体，不能只排版聚合树 |
| 实体类型、视觉星体、空间类别 | [实体](domain/entity-system.md)维护身份/性质；空间与视觉使用它，不另建身份 |
| 语义聚合、默认归属、视觉聚集 | [聚合](domain/aggregation-system.md)决定整体依据；[空间](domain/organization-system.md)决定导航；[体验](design/experience-principles.md)决定表达 |
| 聚合成员与分类/组成事实 | [关系](domain/relation-system.md)维护具体事实；组织包含不能替代谓词 |
| 多重语义归属与默认位置 | 按[五步审核](domain/construction-strategy.md#实体准入与默认位置五步审核)分开判断准入和位置，[空间](domain/organization-system.md)约束已定位单元的唯一默认路径；其他成立事实仍由关系保留 |
| 真实整体关系与底层关系汇总 | [关系](domain/relation-system.md)保留事实端点；[观察](domain/observation-system.md)负责投影及追溯 |
| 基础支撑与空间包含 | [关系](domain/relation-system.md)定义支撑语义；[空间](domain/organization-system.md)不据此强制上下级 |
| 空间缩放与认知尺度 | [观察](domain/observation-system.md)分别定义几何变化和知识细度 |
| 观察范围与空间视口 | [观察](domain/observation-system.md)确定参与内容；视口只是当前几何取景 |
| 观察结果与视觉转化 | [观察](domain/observation-system.md)决定呈现内容；[体验](design/experience-principles.md)解释如何转化 |
| 知识事实与主题路径 | [关系](domain/relation-system.md)维护事实；[观察](domain/observation-system.md)组织浏览，不创造隐含依赖 |

[递归语义缩放](domain/observation-system.md)属于Observation的通用法则：充分展开后以内部表达替换整体普通星体，混合尺度下关系同步投影；视觉转化由Experience承担。它不新增核心模型，也不改变身份、聚合或事实。

五模型相互影响：事实可揭示实体缺口和新聚合，空间与观察可暴露组织问题；修正通过建设与审核回流，不能由一次点亮或布局直接改写知识。

## 内容性质与确认状态

| 内容性质 | 维护方式 |
|---|---|
| 产品认知、核心原则 | 在产品文档及对应领域权威页维护；标明共识与待验证收益 |
| 概念定义、领域规则 | 在负责的模型文档维护；试验格式不升级为生产契约 |
| 设计原则 | 放空间、观察或体验职责内；与具体方案分开 |
| 候选方案 | 明确待验证，在负责文档说明范围，具体试验留work |
| 试验发现 | 以工作项证据为准，长期文档只引用能支持的认知 |
| 未决问题 | 跨工作项放[发现登记](discovery/open-questions.md)，批次问题保留原数据/工作项 |

性质与状态独立。复用项目现有“共识/初步共识/暂定/候选/待验证/待审核”等表述，不新增审批状态机。决策中的“接受暂定方法”不等于方法有效性被证明，更不等于具体单元和关系获得准入；被后续修订的历史描述按[决策演进导航](decisions/decision-log.md)追溯。

## 核心原则与未决事项入口

身份唯一、语义有范围、聚合可解释、默认位置不穷尽语义、观察不改写事实、人工最终审核及认知价值优先等原则，分别由上述责任文档维护。认知成功标准与边界见[产品原则及指标](product/positioning.md)。

宏观框架已有待审核初版（D029），具体边界和空间候选仍未冻结；多重归属、共享机制、匿名分组、谓词约束、视觉表达、增长稳定与认知收益尚未整体解决，见[Q01-Q12](discovery/open-questions.md)及[验证计划](discovery/validation-plan.md)。局部试验支持可操作性，不等于完整模型已完成。

空间组织本身应帮助建立宏观与局部认知，即使不绘制关系线；具体认知收益仍需验证。空间传达的概括性认知和精确关系事实分别负责，见[空间模型](domain/organization-system.md)。原生事实/派生归[关系模型](domain/relation-system.md)，投影及候选观察角度归[观察模型](domain/observation-system.md)，具体视觉形式归Experience。领域覆盖和建设成熟度不等于观察显隐，见[建设策略](domain/construction-strategy.md)。D029、D030将宏观框架与底层建设相互校准；继续以实际领域建设和产品验证修正认知，不主动增加核心模型。

## 后续维护

新增认知先判断性质、主要职责、来源及确认范围，再修改唯一责任文档；相关文档通过引用说明影响。历史决策保留原文，后续修订通过新记录说明适用范围。候选、数据快照与试验代码留在work/prototypes；它们与当前认知冲突时先登记，不能反过来以试验实现覆盖产品原则。
