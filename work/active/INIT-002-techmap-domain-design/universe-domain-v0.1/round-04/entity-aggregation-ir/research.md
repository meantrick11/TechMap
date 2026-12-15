# 信息检索研究范围与实际承载

从“用户要找到证据，但未必知道材料如何措辞”出发。以临时文本检索为主，追到候选生成、排名学习、反馈与评价可以相互辨认的深度。网页检索仅取链接分析作为专门问题样本。下列是研究视角，实际父子结构见[实树](tree.md)。[逐项表](identities.md)给出来源与 ID，[原始输入](ir.txt)保留定义、内部内容与反例。

## 专业依据与取舍

|研究问题及可回查依据|实际承载|保留边界与不足|
|---|---|---|
|怎样判断命中？[Manning、Raghavan、Schütze，IIR](https://nlp.stanford.edu/IR-book/) 第 1–3、6 章区分逻辑匹配、词项表示、词典与容错检索。[CS276](https://web.stanford.edu/class/cs276/)同时讨论检索系统和机器学习排序。|布尔检索直接归领域。词袋与 TF-IDF 分别回答保留什么和怎样赋权。查询纠错处理意图恢复。|词干化、停用词和词形归一的影响留文本表示。编辑距离、通配符词典与多语言切词未作独立准入研究。|
|词表不重叠怎么办？[IIR §9.1–9.2](https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf#page=218)区分使用相关判断和其他词汇扩展方式。|词库扩展、显式反馈、伪反馈各有位置。Rocchio 对照文档质心，伪反馈说明判断的来源。|不把每次重查建成节点。RM3 的估计及插值与 Rocchio 有实质差别，尚缺原文和参数假设核对，不以伪反馈卡片代替已建。|
|什么分值可以排序？[IIR 第 6、11、12 章](https://nlp.stanford.edu/IR-book/)、[Robertson 与 Zaragoza §3.6](https://www.ccs.neu.edu/home/vip/teach/IRcourse/IR_surveys/robertson_foundations.pdf)分别支持向量比较、相关证据、查询生成及字段融合。|概率相关性框架展开二元独立模型和 BM25 家族。查询似然从文档模型估计查询，放在框架外。|余弦是通用函数，沿用 SU049。查询似然中的平滑目的已说明，Dirichlet 与 Jelinek–Mercer 的跨语言模型归属未裁决。|
|怎样预先组织材料？[位置索引](https://nlp.stanford.edu/IR-book/html/htmledition/positional-indexes-1.html)、[BSBI](https://nlp.stanford.edu/IR-book/html/htmledition/blocked-sort-based-indexing-1.html)、[SPIMI](https://nlp.stanford.edu/IR-book/html/htmledition/single-pass-in-memory-indexing-1.html)、IIR 第 5 章。|倒排结构、构建、压缩并列。位置记录改变可检验条件。两种构建方案对照块内排序成本。|文档号差分、可变字节与 γ 编码在压缩卡片。Elias–Fano 已在旧样本。动态索引、段合并策略与分布式构建尚缺细查。|
|如何减少求值？IIR §1.3、第 7 章及 [Ding 等工作基础上的 BlockMax WAND 研究，§2](https://pages.di.unipi.it/rossano/assets/pdf/papers/SIGIR17A.pdf)。|有序求交与阈值剪枝分开，沿 WAND 进入块上界。即使使用相同 BM25，执行成本也能不同。|游标移动、当前门槛和块长留卡片。MaxScore、按词或按文档执行的完整对照未建。|
|如何搜索向量？[Faiss 索引表](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)、[HNSW 原文](https://arxiv.org/abs/1603.09320)、[Indyk 与 Motwani](https://graphics.stanford.edu/courses/cs468-06-fall/Papers/06%20indyk%20motwani%20-%20stoc98.pdf)。|Flat 原向量、IVF、LSH、HNSW 比较遍历、分区、碰撞和图导航。|IVFPQ 作为组合说明。向量近邻召回对照精确近邻，检索查全率对照相关集合，不能相互替代。磁盘近邻方案和量化理论未深研。|
|如何学习匹配？[语义检索综述](https://arxiv.org/abs/2508.17694)、[DPR](https://aclanthology.org/2020.emnlp-main.550/)、[ANCE](https://arxiv.org/abs/2007.00808)、[SPLADE](https://arxiv.org/abs/2107.05720)、[DeepImpact](https://arxiv.org/abs/2104.12016)、[ColBERT](https://arxiv.org/abs/2004.12832) 和 [v2](https://arxiv.org/abs/2112.01488)。|三个局部比较分别看整体向量与负例挖掘、词项扩展和影响分、词元交互与压缩。|ANCE 是训练方法，DPR 是检索方案。ColBERTv2 的压缩与监督共同支持比较，是否需要独立入口待审。MaxSim 目前留原型卡片。|
|学习什么、对什么重排？[Burges 综述](https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/)、[BERT 段落重排](https://arxiv.org/abs/1901.04085)、[monoT5](https://arxiv.org/abs/2003.06713)。|RankNet 与 LambdaRank 对照梯度构造，LambdaMART 再落实到提升树。重排对照联合分类与生成标签。|逐项、成对、列表是训练视角，未按三类补齐。列表损失、点击偏差校正、蒸馏重排仍缺论文级审核。|
|候选来自多路怎么办？[融合函数比较](https://arxiv.org/abs/2210.11934)与 [Elastic RRF 定义](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)。|按名次或按分数分别建 RRF 和凸组合。|混合检索是词项与语义路线协作的一例，卡片可查。并未覆盖联合训练或单索引混合模型，不能与结果融合画等号。|
|怎样评价？[IIR 第 8 章](https://nlp.stanford.edu/IR-book/)、[NIST 判断集](https://trec.nist.gov/data/reljudge_eng.html)、[trec_eval 首命中实现](https://github.com/usnistgov/trec_eval/blob/master/m_recip_rank.c)、[BEIR](https://arxiv.org/abs/2104.08663)。|汇集评判解释判断集偏差。查准查全、MAP、MRR、nDCG 对照集合、多个命中、首命中与分级增益。|BEIR 用作跨集合泛化的研究参照，未建立基准数据集目录。在线实验、统计显著性、成本与公平性评测未展开。|
|网页集合有何特殊性？[IIR 第 19–21 章](https://nlp.stanford.edu/IR-book/)、[PageRank](https://nlp.stanford.edu/IR-book/html/htmledition/pagerank-1.html)、[HITS §21.3](https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf#page=514)。|链接分析下比较单一访问概率与相互强化的两种角色。|爬取、重复检测、反作弊只有背景认知，未完成独立建设。不能据链接分数直接判断页面对特定查询的相关性。|

## 未覆盖范围

- **已识别且值得继续研究**。 [DSI 原文](https://arxiv.org/abs/2202.06991)让模型直接生成文档标识，可反驳“所有神经检索都在前三种路线内”。它与 monoT5 生成相关标签的目标不同。暂缓整条生成式检索分支，尚未比较标识设计、集合更新及其他方法。增加此候选不要求拆分现有三个分支。
- **只有任务级证据**。[TREC 赛道记录](https://trec.nist.gov/pubs/trec7/papers/index.track.html)显示交互检索、信息过滤、跨语言检索等有独立研究历史。赛道名称不足以确定技术成员。本轮没有将这些范围塞进查询反馈、文本表示或语言模型。
- **未作体系研究**。多媒体及多模态、联邦检索、会话搜索、个性化、结构化与半结构化检索、搜索行为与界面、检索系统工程均未系统覆盖。通用 NLP、数据库、生成模型与知识图谱只检查相邻边界。上述缺口不代表不宜准入。

论文和工具资料支持机制与范围，未证明默认位置最易理解。IIR 后缀为章节号。旧资料键取自 [A2](../r4-a2/structure.json)，本轮补充见[来源映射](sources.json)，合并后的实际链接在 [JSON](branch.json) 的 sources。
