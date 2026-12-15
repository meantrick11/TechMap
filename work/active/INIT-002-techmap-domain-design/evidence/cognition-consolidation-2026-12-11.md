# 项目认知盘点与文档归整审核

日期：2026-12-11。状态：本次归整交用户审核，不冻结全部模型或进入Round04。按Domain Design Workflow核对长期语义，结合technical-writing与domain-modeling执行职责归整。

## 范围与来源

读取docs中产品、领域、发现、决策及文档维护约定；核对INIT-001历史产品定义、INIT-002领域稿/Seed研究/局部结构、Round01-03数据与交付、早期原型证据及INIT-003状态。工程规范、Routing与Context Protocol用于确定维护边界，不被复制为内容建设规则。

以下数字仅描述读取的历史成果，不表示准入或完整性：

| 来源 | 实际内容及本次用途 |
|---|---|
| [Seed研究](../ai-seed-units-review.md) | 72项A/B/C初筛，区分语义范围、独立价值与过度聚合；不是永久分类 |
| [local-galaxies-01](../local-galaxies-01/README.md) | 52单元、20可展开、25关系；IR体系角色、优化信息阶次、图模型不同维度等实际反例 |
| [Round01](../universe-domain-v0.1/round-01/README.md) | 140单元、24可展开、86关系；可先建身份而归属未定，延期不是禁用 |
| [Round02](../universe-domain-v0.1/round-02/README.md) | 181活跃、58可展开、138关系、17入口及6基础入口；空间原型方向认可，具体布局和分类未冻结 |
| [Round03](../universe-domain-v0.1/round-03/README.md) | 211活跃、63可展开、237有效关系；逐条审计138条，RAG案例和6项Round04输入仍待审核 |
| [原型01证据](prototype-01-interaction.md)、[INIT-003](../../INIT-003-universe-concept-mvp/index.md) | 大域树、光环、语言与生成、固定深度等历史实验不作为现行分类或视觉规范；保留工程检查范围 |
| [历史产品定义](../../INIT-001-techmap-baseline-adoption/product-definition.md) | 定位、用户、产品能力及桌面研究；旧AI限制、三系统、原型阶段名称已标明历史边界 |

本次未重新核验外部论文或竞争产品，也未重复术语研究。来源引文沿用已有记录；初筛和数据组织的产品判断不能当作论文结论。

## 主要认知映射

本表是审核索引，定义摘要仅定位现行责任文档；不是第二套规则库。编号仅用于本次盘点。内容性质与确认状态分别列出。

| 盘点项 | 定义摘要 | 主要归属 | 涉及模型/层面 | 性质 | 确认状态 | 来源/决策 | 重复、冲突及研究需求 |
|---|---|---|---|---|---|---|---|
| 01 系统性技术认知 | 理解身份、体系、同类、内部与外部联系 | [product/positioning.md](../../../../docs/product/positioning.md) | 全部模型 | 产品认知 | 方向共识，收益待验证 | D001/D014/D022；INIT-001 | 愿景与定位职责分开，保留价值定义；需用户任务实验 |
| 02 长期范围与局部入口 | 计算机世界长期范围；局部可不同层级 | [product/positioning.md](../../../../docs/product/positioning.md) | Evolution/Spatial | 产品边界 | 共识；当前研究焦点非永久边界 | D021-D023 | AI唯一范围已修订；不预设完整AI树 |
| 03 目标用户 | 听过少量名词但缺整体认知的自学者优先验证 | [product/positioning.md](../../../../docs/product/positioning.md) | Observation/Experience | 产品认知 | 验证对象已确认，需求未验证 | D014/D015；INIT-001 | 开发者/教育者仍属候选群体 |
| 04 认知成功而非点击量 | 用定位解释、误解和迷失等信号检验价值 | [product/positioning.md](../../../../docs/product/positioning.md) | Experience/Evolution | 产品原则 | 方向共识，指标阈值未定 | INIT-001；验证计划 | 不从节点数推导质量 |
| 05 资源后置与自主判断 | 结构关系优先，外部资源后续，不规划固定学习路线 | [product/positioning.md](../../../../docs/product/positioning.md) | Entity/Relation | 产品边界 | 共识 | D001/D015 | 产品In Scope资源与MVP后置已澄清 |
| 06 能力分组 | Universe/Observatory等是产品职责视图 | [product/capabilities.md](../../../../docs/product/capabilities.md) | 全部模型 | 概念定义 | 既有方向，技术实现未定 | INIT-001能力地图 | 五产品分组不等于五认知模型或五服务 |
| 07 独立知识身份 | 有可独立认识的明确技术含义 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Aggregation/Relation | 概念定义 | 共识，个案待审 | D003/D020；Seed | 类型、视觉角色、粒度分开 |
| 08 唯一身份与别名 | 跨尺度/视角复用，名称变体不复制身份 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Spatial/Observation | 核心原则 | 共识，ID治理未冻结 | D003/D022；多轮数据 | 试验ID沿用不等于生产ID规范 |
| 09 Seed Unit | 边界较清楚的建设起点，不是知识原子或永久类型 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Evolution | 概念定义 | 已接受的暂定方法 | D020；72项Seed | “基础”不等于初级或必学 |
| 10 A/B/C初筛 | 优先、待消歧、当轮暂缓的筛选建议 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Evolution | 领域规则 | 方法暂定；非最终准入 | Seed；Round01延期候选 | RAG C类不是永久禁止，Round03恢复SU064 |
| 11 粒度与内部内容 | 独立定位价值决定拆分，实体可有内部结构 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Aggregation/Experience | 领域规则 | 原则共识；一致阈值待研究 | D019/D022；Transformer判例 | 不按抽象层级或热度自动实体化 |
| 12 原始架构与家族消歧 | SU019原始Transformer与架构家族区分 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Aggregation/Relation | 试验发现 | 具体身份/合并仍待用户审核 | Round02 identityResolutions/unitChanges | 来源不能替代项目准入；不复制数据到docs |
| 13 角色/映射/产物消歧 | Encoder、Embedding、Tensor需明确语义范围 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Relation/Spatial | 未决问题 | 已有范围限定，完整粒度待审 | Seed B类；Round03 M01/R4-3 | 不能按同名硬合并 |
| 14 来源与准入 | 来源支持具体陈述，用户批准项目收录 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | Relation/Evolution | 领域规则 | 原则共识，治理细则未定 | D020/D022；各轮evidenceLimitations | supported与pending可同时成立 |
| 15 聚合多种依据 | 成熟领域、类别、家族、体系、组成及共同问题 | [domain/aggregation-system.md](../../../../docs/domain/aggregation-system.md) | Relation/Spatial | 领域规则 | 共识方向，具体聚合待审 | D021/D022 | D016/D017单一问题维度已被修订 |
| 16 成员角色与边界 | 解释纳入/排除及体系角色，不伪装成互斥同类 | [domain/aggregation-system.md](../../../../docs/domain/aggregation-system.md) | Relation | 领域规则 | 已有规则，个案待审 | local-galaxies-01 IR/PGM | 角色混合可有认知价值，不等于杂货集合 |
| 17 递归整体 | 整体可拥有身份并继续参与上层组织 | [domain/aggregation-system.md](../../../../docs/domain/aggregation-system.md) | Entity/Spatial/Observation | 概念定义 | 共识，有结构试验 | D019；各轮aggregation | 不同粒度/深度，不以统一层级凑结构 |
| 18 匿名与有身份整体 | 缩略点不自动赋予独立知识身份 | [domain/aggregation-system.md](../../../../docs/domain/aggregation-system.md) | Entity/Observation | 核心原则 | 原则明确，长期表达未定 | D019；universe-02匿名组 | 新增Q11，不把所有聚合成员仅视为视觉集合 |
| 19 多重语义组织 | 同一身份可以有多个成立类别或体系角色 | [domain/aggregation-system.md](../../../../docs/domain/aggregation-system.md) | Relation/Spatial | 核心原则 | 共识，复杂组织待审 | D022；Round03 C05/C12 | 不因其他分类成立否定既有聚合 |
| 20 语义成员与导航包含 | 真实类别/组成与默认父子分别判断 | [domain/aggregation-system.md](../../../../docs/domain/aggregation-system.md) | Relation/Spatial | 概念定义 | 共识 | D022/D025；placements | 旧“聚合成员只是展示关系”过窄，已分层说明 |
| 21 关系具体语义 | 分类、组成、采用、实现、依赖、演化等不混用 | [domain/relation-system.md](../../../../docs/domain/relation-system.md) | Aggregation | 领域规则 | 原则共识；谓词库未定 | D007/D022；Round03审计 | 五家族是试验承载，不代表充分性 |
| 22 整体与内部端点 | 真实关系可以连接有身份整体或具体技术 | [domain/relation-system.md](../../../../docs/domain/relation-system.md) | Observation | 领域规则 | 共识，具体边待审 | D025；Round03 | 整体事实不等于内部所有成员全有关 |
| 23 方向、范围与必要性 | 具体谓词决定方向和条件，基础不等于运行依赖 | [domain/relation-system.md](../../../../docs/domain/relation-system.md) | Evolution | 领域规则 | 原则共识；规范待审 | Round03 20修正/3撤回 | 基础方向统一属审计实践，非已冻结全套枚举 |
| 24 同类推导 | 共同类别按需形成观察表达，不存全部两两边 | [domain/relation-system.md](../../../../docs/domain/relation-system.md) | Observation | 设计原则 | 方向已确认；机制待验证 | D022；Round02 architecture-view | 不推导协作、等价或依赖 |
| 25 关系组合与主题路径 | 组合用于解释，不新增未经审核事实 | [domain/relation-system.md](../../../../docs/domain/relation-system.md) | Observation | 核心原则 | 共识 | D025；Round03 observationPaths | 导航可选路线不能当强制组成 |
| 26 默认空间位置 | 以身份/主要作用及成熟归属形成可解释导航 | [domain/organization-system.md](../../../../docs/domain/organization-system.md) | Aggregation/Observation | 设计原则 | 初步共识；个案待审 | D005/D022；各轮placements | 非排他分类，不要求全部先归属 |
| 27 未定位置与森林 | 可先建设上级未定局部结构 | [domain/organization-system.md](../../../../docs/domain/organization-system.md) | Evolution | 建设方向 | 已接受暂定方法 | D021；local-galaxies-01 | 不强接AI总根；默认父级不冻结长期模型 |
| 28 邻近与布局依据 | 综合语义和认知因素，坐标不自动表达谓词 | [domain/organization-system.md](../../../../docs/domain/organization-system.md) | Relation/Experience | 设计原则 | 原则明确，布局未定 | D025；layoutIntent | 关系数量/自动图布局不能直接当最终位置 |
| 29 基础星系 | 基础体系可独立组织，支撑不等于被支撑领域的部分 | [domain/organization-system.md](../../../../docs/domain/organization-system.md) | Relation/Experience | 产品与领域认知 | 共识；位置/层级未定 | D024/D025；6基础入口 | 基础统一在下方/绿色只是实验方案 |
| 30 展开自身引用外部 | 区分内部探索、外部联系和跨域跳转 | [domain/organization-system.md](../../../../docs/domain/organization-system.md) | Observation | 设计原则 | 初步共识 | D006；空间原型 | 不自动展开全部Python或数学 |
| 31 空间增长稳定 | 有理由调整，普通筛选不重排永久位置 | [domain/organization-system.md](../../../../docs/domain/organization-system.md) | Evolution/Observation | 设计原则 | 初步共识；机制未定 | D005/D022；Q10 | 稳定不是永不演化 |
| 32 目标/尺度/范围/焦点 | 认知维度独立，可与几何缩放联动 | [domain/observation-system.md](../../../../docs/domain/observation-system.md) | Spatial/Experience | 概念定义 | 共识；实现未完整 | D025 | 范围不等于视口，已补定义 |
| 33 观察组合 | 全局/局部与关系/主题并非互斥页面 | [domain/observation-system.md](../../../../docs/domain/observation-system.md) | Product | 设计原则 | 共识 | D025 | 产品旧“三状态”已移除 |
| 34 动态可见性 | 按目标选择实体、聚合、关系与导航上下文 | [domain/observation-system.md](../../../../docs/domain/observation-system.md) | Experience | 设计原则 | 共识目标；算法待验证 | D025；Round02限制 | 可以完全隐藏，非仅降低透明度 |
| 35 连续多尺度与混合深度 | 持续关系/主题上下文，不要求端点同步展开 | [domain/observation-system.md](../../../../docs/domain/observation-system.md) | Spatial/Experience | 设计原则 | 共识；Concept Demo待验证 | D025；V11 | 原型局部能力不等于完整模型通过 |
| 36 聚合投影 | 当前代表与实际成员分开，显隐不改身份或成员 | [domain/observation-system.md](../../../../docs/domain/observation-system.md) | Aggregation | 概念定义 | 原则明确；策略待验证 | D025；frontier试验 | 缩略显示不自动创建实体 |
| 37 关系投影 | 汇总保留原始端点、谓词、范围与数量 | [domain/observation-system.md](../../../../docs/domain/observation-system.md) | Relation/Experience | 领域边界与设计原则 | 方向共识；混合尺度体验待验证 | D019/D025；空间投影检查 | 去除多文档重复的投影细则 |
| 38 RAG身份与跨域观察 | 可以有独立身份、角色和路线，同时跨域引用 | [domain/entity-system.md](../../../../docs/domain/entity-system.md) | 全部模型 | 试验发现与候选组织 | 原则允许；SU064及成员仍待审核 | Round03 caseStudies/C07 | 不搬移DPR/BART；Agent未完整建设 |
| 39 星点与无容器聚集 | 以轻量点、密度及间隔表达结构 | [design/experience-principles.md](../../../../docs/design/experience-principles.md) | Spatial | 设计原则 | 方向阶段认可 | D019/D025；Round02截图 | 不将画圈当成领域聚合依据 |
| 40 视觉权重与颜色 | 映射尚未决定，不能把实验颜色视为类型规范 | [design/experience-principles.md](../../../../docs/design/experience-principles.md) | Observation | 候选方案 | 待验证 | Round02空间页；D025 | 未规定大小、亮度、色值或统一基础色 |
| 41 视觉转化的认知职责 | 解释整体展开及汇总连接细化，保持方向感 | [design/experience-principles.md](../../../../docs/design/experience-principles.md) | Observation | 设计原则 | 目标共识，具体转化待验证 | D025 | 从Observation迁出，保持职责边界 |
| 42 3D形态与证据 | 历史MVP默认3D，完整方案与收益未确定 | [design/experience-principles.md](../../../../docs/design/experience-principles.md) | Product | 历史选择与未决验证 | 默认方向已确认，收益未验证 | D010/D013；Q08/V07 | 不因二维审核页推翻旧决策，也不冻结渲染 |
| 43 局部建设与迭代 | 单元、聚合、关系、修正和补缺可交错 | [domain/construction-strategy.md](../../../../docs/domain/construction-strategy.md) | 全部模型 | 建设方向 | 已接受暂定方法 | D020-D025；三轮成果 | 不与通用AI-Native阶段混淆 |
| 44 身份演化与快照 | 合并/撤回保留追溯，历史数据不静默覆盖 | [domain/construction-strategy.md](../../../../docs/domain/construction-strategy.md) | Entity/Relation | 领域规则与未决治理 | 已有实践；完整机制未定 | SU059转向；Round03 relationAudit | 新增Q12，尚无完整权限/冲突规则 |
| 45 审核证据分离 | 技术支持、位置选择、方向认可、准入和认知实验分开 | [domain/construction-strategy.md](../../../../docs/domain/construction-strategy.md) | 全部模型 | 核心原则 | 共识 | D025；各轮验证记录 | Round02方向通过不等于全部事实准入 |
| 46 阶段与版本边界 | 领域批次、Concept Demo、Technical Design、MVP分开 | [domain/construction-strategy.md](../../../../docs/domain/construction-strategy.md) | Product/Experience | 建设方向 | 阶段方向共识；后续未授权执行 | D018/D023/D025 | 旧Concept MVP是实验名，不是正式产品版 |

## 37个参考类别的覆盖检查

每组类别用于检查是否有清晰的当前描述；“有描述”不等于详细规则已成熟。没有为匹配数量补充规则。

| 模型 | 参考类别 | 已有基础 | 尚未完成 |
|---|---|---|---|
| Entity | 准入、身份、边界、粒度、类型、消歧、证据 | 独立价值、身份复用、范围消歧、初筛及来源要求 | 一致准入阈值、粒度判例库、完整ID/退役治理 |
| Aggregation | 成立、依据、成员、递归、多重归属、边界、演化 | 成立依据、成员角色、非统一深度、边界与递归 | 多重组织的完整表示、共享成员/匿名分组规则及变更审核细则 |
| Relation | 类型、端点、方向、范围、证据、推导、组合 | 具体谓词/范围、整体端点、逆查询、同类派生、路径边界 | 家族充分性、定义域/值域、必要性及完整组合约束 |
| Spatial | 归属、邻近、分布、多尺度、基础体系、稳定、多维组织 | 默认位置可未定、邻近无自动语义、多尺度及独立基础体系 | 宏观布局、多维映射、空间稳定量化及共享位置 |
| Observation | 目标、尺度、范围、焦点、可见性、聚合投影、关系投影、上下文、组合 | 维度定义、动态隐藏、可追溯投影及持续上下文目标 | 完整选择策略、混合深度体验与连续观察，需Concept Demo |

## 重复与冲突处理

| 问题 | 处理 | 仍保留的边界 |
|---|---|---|
| organization-system同时维护聚合准入、空间与观察投影 | 提取aggregation-system；原路径收敛为空间组织，投影引用Observation | 没有改数据成员或已有默认位置 |
| universe-model、vision、positioning重复维护领域规则 | universe-model保留协作与术语路由；vision维护认知价值，positioning维护产品原则和边界 | 保留原路径，已有链接仍可进入；不把总览变成规则大文档 |
| 观察页混入颜色、动画和视觉转化 | 体验认知归design/experience-principles，观察页保留内容选择 | 连续性目标已认可，具体视觉方案待验证 |
| 旧三系统与五模型、新六层同时出现 | 决策演进导航说明D002至D025的职责细化；六层是本次导航提案 | 不改历史行，不将六层转成软件分层 |
| 旧产品三种观察状态与D025冲突 | 产品范围引用可组合观察，不再另列互斥状态 | 实体详情是焦点承载，不是第五个独立宇宙 |
| 聚合成员被一概称为展示关系 | 区分有知识意义的成员组织、真实语义、默认导航与观察代表 | 导航包含仍不自动推出IS_A/PART_OF |
| Seed暂缓复杂词与Round03 RAG身份并存 | 标明当轮筛选和后续身份恢复的适用边界 | 具体SU064准入仍待审核，不篡改Seed或Round01 |
| 3D默认方向与“本次不冻结2D/3D方案”易混 | 保留D010/D013选择，区分默认方向、方案冻结与收益证据 | 若要改变历史方向需另行明确决定；本次未作新形态选择 |
| 决策D021-D025落在表格外，历史修订不醒目 | 原行移回索引表，并添加演进导航；D026仅提议本次映射 | 历史决策内容逐行保留 |
| docs地图仍声称仓库没有产品示例/实现 | 说明已有领域数据和实验原型，与正式产品实现分开 | 不宣称已进入产品研发 |

## 领域数据与当前认知的具体不一致

按用户边界仅登记，不修改历史快照。

| 数据位置 | 具体问题 | 后续处理输入 |
|---|---|---|
| Round03 structure.json conflicts.C01 | 沿用“17个入口”的描述，而同快照roots实际为18个 | 下轮核对冲突文本与实际结构，不据入口数推导宏观分类 |
| Round03 layoutIntent.expandedSemanticAnchors | 继承“有直接关系的整体展开后保留中心锚点”的试验做法 | D025不要求上级始终可见；Concept Demo比较导航/边界连接/锚点方案，不能把字段当正式规则 |
| Round03 conflicts.C11 / identityResolutions | SU059向ir-vector合并为待审提案，但当前空间只显示规范身份 | 用户审核范围及旧引用转向，再决定下批；本次不追认合并 |
| Round03 conflicts.C13 | MLP处于深度学习导航下不证明所有MLP都是深层网络 | Round04复查默认归属与语义分类，避免从层级推断全称事实 |
| Round03 caseStudies.genericRoles | Context Assembly字段放在通用角色列表，但其范围限定显式上下文拼接并非普遍机制 | 下轮检查角色层级与字段表意，不把列表/required文本误解为所有实现强制部件 |
| 早期universe-02树与光环 | “语言与生成”、固定深度与容器光环仍存在于历史原型实现 | 实验留存；后续Concept Demo使用经审核领域数据，不直接视旧树为基线 |

## 框架判断与审核边界

建议保留六层与五模型框架：它覆盖已有认知，又能区分知识事实、空间组织、当前观察和视觉表达。调整只涉及职责归属，不增加第六个认知模型。Construction & Evolution承担内容研究与维护，不承担通用软件交付流程。

Physical目录继续沿用product/domain/design/discovery/decisions。仅新增聚合权威页、体验权威页及轻量总览，避免为每条认知建文件。37项可合并在文档章节表达；数量不用于评价成熟度。

本次归整提案待用户审核；既有共识保持原确认范围。Round03未获得本次自动验收，Round04不启动。目标用户认知实验、完整技术分类、生产模型及架构均未因此完成。

## 文档变更及原因

| 文件 | 动作及原因 |
|---|---|
| docs/cognition-overview.md | 新增导航，六层、五模型、状态和成熟度；不复制所有细则 |
| docs/domain/aggregation-system.md | 从organization-system分离语义聚合职责，澄清知识成员与导航 |
| docs/domain/organization-system.md | 保留路径，收敛为空间归属/邻近/基础/稳定与多维边界 |
| docs/design/experience-principles.md | 新增已有视觉与交互认知的权威位置，候选转化明确标识 |
| docs/domain/entity-system.md | 明确身份、消歧、证据和粒度，移除重复空间展开定义 |
| docs/domain/relation-system.md | 维护事实、方向、范围、组合；投影细则改为引用Observation |
| docs/domain/observation-system.md | 补聚合投影和范围/视口边界，视觉转化交由Experience |
| docs/domain/universe-model.md | 维持旧入口，保留术语与协作，不再重复全部模型规则 |
| docs/product/vision.md | 回归价值与认知目标，模型细则以引用替代 |
| docs/product/positioning.md | 清理旧三状态、MVP与领域批次混淆及未限定的竞品断言 |
| docs/product/capabilities.md | 区分产品职责分组与五模型；动态可见性含隐藏 |
| docs/domain/construction-strategy.md | 收束证据/审核/演化，当前阶段只引用工作项 |
| docs/README.md | 新入口、权威分工和实际原型状态，保留通用维护约定 |
| docs/decisions/decision-log.md | 整理原表及演进索引，新增D026提议，不修改历史决定 |
| docs/discovery/open-questions.md | 增Q11匿名整体边界、Q12身份/证据演化治理 |
| docs/discovery/validation-plan.md | 更新现行模型及批次入口引用，保留历史实验记录 |
| INIT-002 index.md / domain-design.md | 同步当前交审状态与权威入口 |
| INIT-003 index.md | 标明历史实验与当前Concept Demo阶段边界，不改原型证据/实现 |

## 验证证据

输入工作区已存在未提交改动，本次未提交或合并。以[修改前输入哈希](cognition-consolidation-2026-12-11-inputs.json)核对本次实际改动范围，避免将整段历史Git差异当本次成果。自动核对相对链接、文档编码、决策行完整性、目录职责、旧约束不复活及快照文件未改；结果见[核验记录](cognition-consolidation-2026-12-11-validation.json)。这些是文档门禁，不证明领域内容或用户价值通过审核。
