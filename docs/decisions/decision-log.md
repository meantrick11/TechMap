# Decision Log

> 状态：TechMap 项目决策索引。只记录已确认、长期有效的决定；当前工作项内的取舍留在工作项记录。
>
> 状态取值：`接受` / `提议` / `被替代`。旧版设计基线的原始状态映射：共识、初步共识、当前范围 → `接受`（原文保留在理由列）；暂定 → `提议`；无被替代项。D001–D012 的日期为旧基线整理日期（2026-11-29），不表示决定在当天首次提出。

| ID | 日期 | 状态 | 决策 | 理由/替代方案 | 影响范围 |
|---|---|---|---|---|---|
| ADR-001 | 2026-11-30 | 接受 | 采用 AI-Native Project Template v0.2.0（commit `d08a534`）作为 TechMap 项目执行基线 | 需要统一、可恢复、可验证的执行体系；替代方案：从零自建、直接复制旧文档 | `AGENTS.md`、`.agents/`、`docs/` 结构、`docs/standards/`、`work/` |
| ADR-002 | 2026-11-30 | 接受 | 重新采纳旧版 TechMap 设计基线 V0.1 内容，作为产品、领域与发现的当前基线，保留原始状态 | 旧基线已有愿景、概念、待决与验证计划；替代方案：从零重做、不采纳；采纳不替代执行体系 | `docs/product/`、`docs/domain/`、`docs/discovery/` |
| D001 | 2026-11-29 | 接受 | 全局技术认知优先，不重复完整教程 | 区分认知地图与教程平台（原文：共识） | `docs/product/vision.md` |
| D002 | 2026-11-29 | 接受 | 以实体、组织、观察三个系统作为一级设计纲领 | 职责清晰，避免概念无限扩张（原文：共识） | `docs/domain/universe-model.md` |
| D003 | 2026-11-29 | 接受 | 唯一实体身份与相对展示角色分离 | 支持多尺度、跨领域复用（原文：共识） | `docs/domain/entity-system.md`、`docs/domain/organization-system.md` |
| D004 | 2026-11-29 | 接受 | 宏观实体导航为主，具体实体承载高密度认知及资源 | 避免上层资源堆积（原文：共识） | `docs/domain/entity-system.md` |
| D005 | 2026-11-29 | 接受 | 本质优先形成稳定骨架，允许多维分类 | 保持定位且不强行排他归属（原文：初步共识） | `docs/domain/organization-system.md` |
| D006 | 2026-11-29 | 接受 | 展开自身，引用外部 | 避免重复与无限递归（原文：初步共识） | `docs/domain/organization-system.md` |
| D007 | 2026-11-29 | 提议 | 分类、组成、基础、依赖、技术联系五类关系 | 保留语义，控制关系复杂度（原文：暂定） | `docs/domain/organization-system.md` |
| D008 | 2026-11-29 | 接受 | 分类与组成优先空间表达，其他关系按需画线 | 降低视觉杂乱（原文：初步共识） | `docs/domain/organization-system.md` |
| D009 | 2026-11-29 | 接受 | 上下文筛选优先点亮原有实体与关系 | 避免主题星团重叠、空间重排（原文：初步共识） | `docs/domain/observation-system.md` |
| D010 | 2026-11-29 | 接受 | 3D 为 MVP 默认探索形态，保留 2D 对照验证 | 2026-12-01 用户确认 MVP 直接采用 3D；认知收益仍待 V07 验证（原文：暂定） | `docs/domain/observation-system.md`、`docs/discovery/validation-plan.md`、`docs/product/positioning.md` |
| D011 | 2026-11-29 | 接受 | 首个实验以 AI 为主、外围领域薄覆盖 | 2026-12-01 用户确认 MVP 为一个宇宙概览 + AI 细分领域（原文：暂定） | `docs/discovery/validation-plan.md`、`docs/product/positioning.md` |
| D012 | 2026-11-29 | 接受 | 当前不预设技术栈与软件架构 | 先澄清领域概念及验证假设（原文：当前范围） | `docs/product/vision.md`、`docs/discovery/open-questions.md` |
| D013 | 2026-12-01 | 接受 | MVP = 3D 宇宙概览 + AI 细分领域；暂不做账户体系与细分功能需求 | 先验证"全局定位 + 关系理解"闭环，避免范围膨胀；替代方案：先做 2D/全领域/账户体系 | `docs/product/positioning.md`、`docs/product/capabilities.md`、`work/active/INIT-001-techmap-baseline-adoption/product-definition.md` |
| D014 | 2026-12-01 | 接受 | 定位为"技术认知地图"，主要用户为技术入门者/转型者 | 与路线图、百科、图工具区分；用户确认其余建议 | `docs/product/vision.md`、`docs/product/positioning.md` |
| D015 | 2026-12-06 | 接受 | 首版优先检验宇宙范围、主位置与关系规则；计算机领域保留宏观骨架，只深入 AI；节点和关系由用户审核后准入；具体教程与推荐资源后置 | 补充 D013 的首版侧重点；先形成可迁移的候选规则，AI 分区与五类关系充分性仍待评审 | `docs/product/positioning.md`、`docs/product/capabilities.md`、`work/active/INIT-002-techmap-domain-design/` |
| D016 | 2026-12-07 | 接受 | 采用可递归、深度可变的区域聚合规则：区域按核心问题定义边界，同层使用同一划分维度；实体主位置按主要解决的问题确定，次要用途以关系表达；无可靠边界的内容保持候选 | 避免固定两层分类及杂货区域；这是可演化的初版约束，具体区域和判例仍待 AI 星系评审 | `docs/domain/organization-system.md`、`work/active/INIT-002-techmap-domain-design/` |
| D017 | 2026-12-07 | 接受 | 只有独立、稳定、可递归拆分的问题域才能建立区域；具体技术、组合方案和应用场景默认作为实体、关系或上下文，跨域探索通过关系视图呈现 | 避免按热门名词建星系；RAG 不因组合多个领域而拥有独立星系，具体实体与关系仍须人工审核 | `docs/domain/organization-system.md`、`docs/domain/observation-system.md`、`work/active/INIT-002-techmap-domain-design/` |
| D018 | 2026-12-07 | 接受 | 在领域设计评审中先做纯前端交互验证原型；首个产品版本 `v0.1.0` 在用户验证及首版范围确认后进入研发 | 静态样本可低成本修订，先观察用户能否定位、解释关系并返回，再决定产品架构与技术栈 | [产品定位](../product/positioning.md)、[验证计划](../discovery/validation-plan.md) |
| D019 | 2026-12-07 | 接受 | 采用递归聚合与聚合体实体化：实体与聚合体是尺度相关的展示角色；聚合成员关系与语义关系分离；聚合体可匿名或实体化，收起时内部关系隐藏、对外关系投影并保留来源；星系边界为聚合效果，不是硬框 | 用户以太阳系/地球/月球类比校正：局部实体聚合为系统，拉远后系统成为实体点并参与更高层聚合；避免把 Universe 做成大分类节点+子节点 | [产品愿景](../product/vision.md)、[宇宙模型](../domain/universe-model.md)、[组织系统](../domain/organization-system.md)、[观察系统](../domain/observation-system.md)、`prototypes/universe-02/` |
| D020 | 2026-12-07 | 接受 | 暂定采用基础单元优先、自下而上形成聚合的方法；先搜集身份稳定、边界清楚的 Seed Unit，再核对真实关系、检验局部聚合，稳定后尝试向上塌缩。保留同一知识单元跨尺度的星体/星团表现；本轮仅 A/B/C 初筛，最终准入和聚合由用户审核 | 用户明确指出按宽泛或热门名词先建星系会混合领域、方法、系统形态、场景与生态。替代方案为先定完整 AI 一级分类或复制教材分类树，当前不采用。调整 D015/D016 的建设顺序，不撤销其认知目标与审核要求；接受的是暂定方法，不是具体清单或方法有效性 | [产品定位](../product/positioning.md)、[实体系统](../domain/entity-system.md)、[组织系统](../domain/organization-system.md)、[宇宙模型](../domain/universe-model.md)、[验证计划](../discovery/validation-plan.md)、[候选审阅](../../work/active/INIT-002-techmap-domain-design/ai-seed-units-review.md) |
| D021 | 2026-12-10 | 接受 | 暂定采用局部建设、递归聚合、逐步扩张；依据不限共同问题，也包括成熟领域、技术类别、家族和内部组成。允许不同维度/粒度/深度、上级未定和非排他分类；从 Seed 材料实际建立隔离试验，复杂跨域问题不阻塞明确局部结构 | 修订 D016/D017 中仅按问题收窄和统一同层维度的约束，延续 D020 的身份与来源核对，但不以全量审核或顶层分类作为局部试验前置；试验确定不等于正式准入，正式体系仍待用户审核 | [组织系统](../domain/organization-system.md)、[实体系统](../domain/entity-system.md)、[产品定位](../product/positioning.md)、[局部试验](../../work/active/INIT-002-techmap-domain-design/local-galaxies-01/README.md) |
| D022 | 2026-12-10 | 接受 | 统一技术宇宙认知：身份、语义关系、默认空间归属及观察结构分开；成熟领域/类别/家族/组成均可聚合，允许混合角色与不同深度；建设不局限 AI，局部丰富、递归扩张和关系连接可并行；复杂概念暂缓不等于禁止，同类可由共同类别按需派生并保留追溯 | 延续 D021，修正当前正文中 AI 限定、唯一锚点前置、仅问题域准入、聚合仅为呈现和五关系已足够的旧约束；local-galaxies-01 继续为可演化试验，非最终分类或空间体验；具体组织和认知效果仍待审核验证 | [产品定位](../product/positioning.md)、[宇宙模型](../domain/universe-model.md)、[关系体系](../domain/relation-system.md)、[建设策略](../domain/construction-strategy.md) |
| D023 | 2026-12-11 | 接受 | 启动 Universe Domain v0.1 领域内容建设，五轮重心为单元、聚合、关系、隐性基础及组织修正、审核冻结；本轮授权第一轮首批建库，以AI相关及必要相邻/基础为探索范围，复用既有身份及研究并定向补缺，同步记录明确聚合和关系 | AI为本阶段研究焦点，不改变D022允许跨计算机领域局部建设的方向；总规模是v0.1参考而非本轮硬指标，允许未定归属，数据试验不冻结生产模型，不进入产品研发或架构选型 | [领域内容建设](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/index.md)、[建设策略](../domain/construction-strategy.md) |
| D024 | 2026-12-11 | 接受 | 第二轮以局部星系与递归组织为重点，身份核对、补缺、关系和组织修正循环推进；基础支撑可独立形成星系；原始架构/家族与重叠身份分别处理并保留追溯；关系可形成观察组织；使用真实领域数据做无容器主导的轻量空间审核 | 新方向不冻结层级、视觉权重或最终空间布局；具体归属、Vector Search合并提案和新结构仍须用户审核。RAG既可跨星系观察，也不预先否定其未来单元身份。第二轮交审后再进入第三轮 | [第二轮成果](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-02/README.md)、[组织体系](../domain/organization-system.md)、[观察系统](../domain/observation-system.md)、[建设策略](../domain/construction-strategy.md) |
| D025 | 2026-12-11 | 接受 | Round 02空间审核方向阶段性通过；确认五个认知模型职责及Observation Model v0.1：观察目标、尺度、范围、焦点与空间缩放分开；全局/局部与关系/主题可组合，连续多尺度、动态可见性和混合展开深度贯穿观察；真实事实、观察投影与主题路径严格区分 | 不逐项批准第二轮事实、具体归属或固定布局；视觉转化是待验证方向，不冻结算法与接口。授权Round 03逐条审核已有关系、定向补缺并建设RAG跨域案例；其后Round 04、Round 05、Concept Demo、Technical Design、MVP | [观察体系](../domain/observation-system.md)、[宇宙模型](../domain/universe-model.md)、[第三轮交付](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-03/README.md) |
| D026 | 2026-12-11 | 提议 | 按六个认知层面组织导航，分别维护五模型；拆分聚合与空间职责，将视觉转化归入体验原则 | 本次用户授权盘点和文档归整，具体映射提交审核；37项仅为参考类别，不新增等量正式规则，不改领域快照或冻结未决方案 | [认知总览](../cognition-overview.md)、[归整记录](../../work/active/INIT-002-techmap-domain-design/evidence/cognition-consolidation-2026-12-11.md) |
| D027 | 2026-12-11 | 接受 | Round03建设方向获认可但不批准全部事实/聚合/默认位置；确认递归语义缩放：同一整体在稳定状态中以星体或内部星系表达，充分展开时父级普通星体退出，递归且允许混合尺度，关系投影同步变化 | 暂称Recursive Semantic Zoom；真实整体关系保留有明确角色的上下文，不摊派给成员。阈值/滞回/动画未冻结；授权基于Round03数据的独立最小验证，保留历史快照，不启动Round04或正式产品开发 | [观察模型](../domain/observation-system.md)、[体验原则](../design/experience-principles.md)、[最小验证](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/observation-01/README.md) |
| D028 | 2026-12-11 | 接受 | 确认空间组织可表达有依据的知识组织关系但不替代语义；区分原生事实、派生、观察投影及视觉表达；允许不均衡覆盖和内部逐步建设。Round04调整为领域扩充、组织完善与综合验证，分A广度/B深建/C重点关系/D综合验收 | 十种关系观察角度为候选而非谓词枚举；分类事实可统一引用，不要求重复存边或画线。集中抽象探索基本完成，本次仅授权认知更新、任务计划及R4-A实际建设并交审；R5冻结阶段数据资产，之后Concept Demo、Product Design、Technical Design、MVP | [建设策略](../domain/construction-strategy.md)、[关系模型](../domain/relation-system.md)、[Round04计划](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/plan.md)、[R4-A](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/r4-a/README.md) |
| D029 | 2026-12-11 | 接受 | 区分Technology Universe长期范围、Computing Universe首阶段与AI当前重点；先补R4-A2宏观框架，再选择性深建 | 用户明确授权本次认知更新及宏观试验；五项准入分别判断，宏观组织与底层建设互相校准；13领域、具体归属、深度及视觉方案仍为待审候选 | Product、五模型、Experience、Construction；[R4-A2](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/r4-a2/README.md) |
| D030 | 2026-12-11 | 接受 | 认知同步沿用六层与五模型；强化克制准入、自然聚合、空间认知表达、真实关系与有界观察；宏观框架与局部知识相互校准 | 依据用户《项目认知同步与权威文档更新》。认知价值、身份、实体准入、聚合、宏观资格及解释替代分别判断；空间不代替精确事实，减少绘线不减少关系建设。修订D010/D013默认3D约束：二维/2.5维/三维均待Concept Demo验证；保留整体替换与聚合中心候选。具体宏观数量、位置、复杂对象准入及算法未冻结，本次不改领域数据或推进建设 | [产品](../product/positioning.md)、[实体](../domain/entity-system.md)、[聚合](../domain/aggregation-system.md)、[关系](../domain/relation-system.md)、[空间](../domain/organization-system.md)、[观察](../domain/observation-system.md)、[体验](../design/experience-principles.md)、[建设](../domain/construction-strategy.md) |
| D031 | 2026-12-12 | 接受 | 唯一身份、已定位单元唯一默认路径、多重语义按需展示。按身份准入、直接上级、逐层复核、比较备选、反向检验五步执行 | 用户确认流程。聚合自身也要准入，无法裁决可暂缺。具体宏观边界、成员与迁移仍待审 | [建设](../domain/construction-strategy.md)、[空间](../domain/organization-system.md)、[聚合](../domain/aggregation-system.md) |
| D032 | 2026-12-12 | 接受建设规范 | 研究充分、准入克制、聚合自然、多元表达。先研究知识全景，再递归组织和独立审核，最后结合实际数据做整体复核 | 用户确认统一方法。D031 五步继续用于对象审核，卡片可解释性不单独否决实体。保留六层与五模型，示例及分支未获逐项批准 | [总览](../cognition-overview.md)、[指南](../domain/construction-strategy.md)、[实体](../domain/entity-system.md)、[聚合](../domain/aggregation-system.md) |
| D033 | 2026-12-12 | 接受通用原则 | 技术认知优先，基础体系可独立建设。每次展开由当前整体的主要组织依据约束成员选择，逐项成立后仍须审核整组 | 用户明确收敛。沿用 D030–D032 的身份分判、多元表达和建设流程。试验方法、具体结构、成员及迁移待审 | [定位](../product/positioning.md)、[实体](../domain/entity-system.md)、[聚合](../domain/aggregation-system.md)、[指南](../domain/construction-strategy.md) |
| D034 | 2026-12-13 | 接受体验方向与优先参考 | 连续多尺度探索中，内部成员可先以微光显现，充分展开后由成员共同表现整体。优先参考 AI Universe 03 的自然三维透视、指向缩放、真实纵深与整体消隐。允许其他星域移出视野，保持返回与定位能力 | 用户体验认可 03。02 的强制边缘压缩和普通父级常驻易造成变形与层次混淆。保留特殊认知中心候选及 D030 的形态对照；未批准具体实体、关系、宏观骨架、固定坐标轴或技术选型。目标用户效果待验证 | [体验](../design/experience-principles.md)、[指南](../design/universe-experience-guide.md)、[观察](../domain/observation-system.md)、[03 实物](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/ai-universe-03/index.html)、[验证](../discovery/validation-plan.md) |
| D035 | 2026-12-13 | 接受第一版建设边界与推进顺序 | Computing Universe 先建立可信宏观骨架，以 AI 为重点深建，选择不同性质的局部样板与有明确问题的跨域场景，再综合验收。允许覆盖不全，已交付范围必须足以建立准确的基础认知 | 用户确认。04 的聚合与可选连线体验获认可，RAG 解释、端点和宽泛主题待改进。停止按历史数量或完整目录驱动建设。复用 03 交互与 04 表达能力，具体数据、视觉编码和预留位置另审。未批准资产冻结或正式研发 | [首版边界](../domain/construction-strategy.md#第一版建设边界)、[产品范围](../product/positioning.md)、[验证](../discovery/validation-plan.md)、[四轮计划](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/plan.md) |
| D036 | 2026-12-14 | 接受 | 第一版先建设边界明确的局部，研究星域与上层实体分开审核。Agent 提交可追溯候选，人工按范围采纳。以知识数据驱动通用展示为产品方向 | Computing Universe 04 交互可作参考。用户仍质疑实体准入、聚合与顶层身份，不能从体验认可推定内容通过。暂不确定加载技术、自动批准机制或具体树 | [流程](../domain/construction-strategy.md#从候选到人工审核)、[空间](../domain/organization-system.md#宏观框架与知识整体)、[能力](../product/capabilities.md)、[体验](../design/universe-experience-guide.md) |
| D037 | 2026-12-14 | 接受 | 第一版从初学者出发。聚合与默认空间组织的首要表达目标是帮助首次接触者认识整体、辨认技术角色与相邻差异。技术难度不决定准入 | 用户确认目标及按需扩展方向。优先用准确的位置和名称建立第一印象，再用卡片、必要关系和观察补足。具体归属、试评方法和学习效果仍待验证 | [首版取舍](../domain/construction-strategy.md#第一版建设边界)、[聚合](../domain/aggregation-system.md)、[空间](../domain/organization-system.md)、[验证](../discovery/validation-plan.md) |
| D038 | 2026-12-14 | 接受 | 初期优先建设知识骨架、相邻体系的位置和基础关系。场景中的星体激活与连线按观察目标逐步建设 | 用户确认建设优先级。具体数据库布局与关系实例仍待审核 | [首版取舍](../domain/construction-strategy.md#第一版建设边界) |
| D039 | 2026-12-15 | 接受 | Computing Universe 以 12 的连续三维探索和融合表达为默认体验参照。每层按用户要辨认的区别选择星域、围绕、直接并列或其他适用表达。独立知识整体可递归，概括分区与临时收缩不产生知识身份 | 用户认可全域交互、朦胧星域、星环与递归组织。统一画框容易暗示互斥，逐组建星会制造多余层级。沿用 D034 的普通父级退场，允许可辨认的整体标记。认可限于方向，未冻结资产、布局参数、具体知识、关系、卡片或 Agent 能力 | [体验](../design/universe-experience-guide.md#以连续三维空间为当前参考)、[组织](../domain/organization-system.md#局部空间的选择与连续性) |
| D040 | 2026-12-15 | 接受 | 暂冻 Universe 12 作为空间与交互回归参照，通用 Demo 在此收尾。保留连续缩放、聚焦与返回、按层选择融合表达 | 已认可体验方向，需要稳定对照。快照中的知识、坐标、关系、卡片及 Agent 能力不随之通过验收。领域设计仍待审 | [体验](../design/universe-experience-guide.md)、[空间](../domain/organization-system.md) |

## 现行认知与历史演进导航

历史行保留其当时状态与原文；“接受”不表示其中所有细节仍不受后续修订。现行定义在[认知总览](../cognition-overview.md)指向的责任文档维护。下表解释修订范围，不重新批准候选。

| 历史描述 | 后续修订范围 | 现行入口 |
|---|---|---|
| D030、D034–D036 的形态候选与体验参照 | D039 收敛当前计算机宇宙的默认方向，平面阅读仍可辅助。04、07、10、11 留作对照。12 的体验认可不等于覆盖、学习效果或正式研发验收 | [体验指南](../design/universe-experience-guide.md) |
| D002三系统纲领 | D025细化五模型职责；D030确认沿用六层认知导航，不是软件重构，也不批准原盘点中的全部细节 | [总览](../cognition-overview.md) |
| D005、D016主问题与同层维度 | D021/D022允许成熟领域、类别、家族、体系和组成等依据；保留本质、边界和可解释性 | [聚合](../domain/aggregation-system.md)、[空间](../domain/organization-system.md) |
| D017仅问题域及复杂词默认入口 | D022/D025不预先排除复杂技术独立身份；具体准入仍需审阅 | [实体](../domain/entity-system.md) |
| D008分类/组成优先空间表达 | D022/D025将语义事实、导航组织和观察投影分开，不强制所有分类/组成变父子 | [关系](../domain/relation-system.md) |
| D011/D013/D015首实验AI及外围骨架 | D020-D023允许明确局部先建，不以完整AI树或宏观归属为前提；当前研究重点仍含AI | [建设](../domain/construction-strategy.md) |
| D019聚合收起投影及展开锚点试验 | D025区分真实整体端点、底层事实和观察投影；不要求上级始终显示 | [观察](../domain/observation-system.md) |
| D010/D013的3D默认方向 | D030将二维/2.5维/三维统一保留为候选，旧默认3D约束不再排除其他形态；历史原文保留，最终形态及收益待Concept Demo验证 | [体验](../design/experience-principles.md)、[Q08](../discovery/open-questions.md) |
| D023-D027中Round04原先基础支撑与组织修正重心 | D028扩展为领域扩充/组织完善/综合验证的A/B/C/D，原基础、共享与多重归属输入仍保留 | [Round04计划](../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/plan.md) |
| D020-D028局部自底向上建设 | D029保留有效局部成果，增加有限宏观框架与空间组织，二者相互校准；不要求完整分类先行，也不继续只有孤立局部入口 | [建设策略](../domain/construction-strategy.md)、[空间模型](../domain/organization-system.md) |
| D020、D031 的候选筛选与位置审核 | D032 将两者放回体系建设流程。先研究真实全景，不能由已有清单倒推骨架。能写卡片与能独立定位可同时成立 | [统一指南](../domain/construction-strategy.md) |


## ADR-001：采用 AI-Native Project Template v0.2.0

- **状态**：接受
- **日期**：2026-11-30
- **背景**：TechMap 需要一个可恢复、可验证的项目执行体系，统一 Routing、Scenario、Workflow、Template、工程标准和工作项管理，避免将项目上下文和执行方法散落在对话或个人记忆中。
- **决策**：以 AI-Native Project Template v0.2.0（Integrated Foundation，commit `d08a534`）作为 TechMap 的初始执行基线，保留其 `AGENTS.md`、`.agents/`、`docs/` 结构、通用工程标准和 `work/` 管理规则。
- **采用范围**：通用执行体系、工程基线和目录结构；TechMap 的产品、领域、架构、技术栈和项目专属标准在 TechMap 仓库内建立，不写回模板仓库。
- **未采用**：不复制模板仓库的 Git 历史、远程地址或示例内容；不为 TechMap 预先重写 Workflow、Scenario、Skill 或 Template。
- **替代方案**：从零自建执行体系（成本高、易形成第二套规则）；直接复制旧 TechMap 文档（当时已清理，且缺少新基线所需的上下文和证据）。
- **验证状态**：v0.2.0 已通过静态结构、链接和模拟路径检查，但尚未经过真实项目端到端验证；本决策不把模板状态升级为“已验证”。
- **后续动作**：通过 `project-bootstrap` Scenario 建立 TechMap 的产品、领域和架构基线；项目专属标准在 `docs/standards/` 中按实际技术栈补充并登记索引。

## ADR-002：归并旧版 TechMap 设计基线 V0.1

- **状态**：接受
- **日期**：2026-11-30
- **背景**：TechMap 旧版设计基线 V0.1（2026-11-29，11 个文件）包含产品愿景、领域概念模型、待决问题、验证计划和 12 项设计决定。ADR-001 曾把“直接复制旧 TechMap 文档”列为未采用替代方案；本次不改变执行体系，只归并其长期认知内容。
- **决策**：将旧基线的产品、领域和发现内容归并到 `docs/` 对应权威文档，作为当前设计基线；保留原始状态（共识/初步共识/暂定/待决/未验证），不把设计判断升级为已验证或已实现。
- **采用范围**：`docs/product/vision.md`、`docs/domain/` 4 篇、`docs/discovery/` 2 篇、D001–D012。
- **未采用**：旧 `AGENTS.md` 作为执行层规则（执行体系以模板为准）；旧 `docs/README.md` 与旧根 `README.md` 的目录结构和版本声明；不复制旧文档的仓库历史。
- **替代方案**：从零重新开展 Discovery（成本高、丢失已有设计）；不采纳旧基线（当前无其他项目认知来源）。
- **验证状态**：归并内容均为设计判断，无用户访谈或市场证据；全部未验证。归并动作本身已完成，不代表设计结论已验证。
- **后续动作**：通过 Product Definition 补全至 Baseline；Domain Design 校准概念模型；架构与技术选型仍未开始。
- **影响**：`docs/product/`、`docs/domain/`、`docs/discovery/`、`docs/decisions/decision-log.md`；工作项 `INIT-001-techmap-baseline-adoption`。

## 说明

- 后续重要决定应记录日期、状态、依据、影响的文档与替代方案。状态变更保留历史；不能将暂定决定自动升级为已验证。
- 新决策继续追加到本文件或按需拆分为独立 ADR，并在本索引登记；不覆盖历史决定。
