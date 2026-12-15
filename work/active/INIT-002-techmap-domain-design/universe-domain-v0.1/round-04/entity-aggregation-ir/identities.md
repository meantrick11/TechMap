# 信息检索 · 实际身份与证据

A3 为较宽的导航提案，A8 为选择性试放。— 表示未见该路径。第三轮仅新增到统一样本，不修改前两份提案。各行待审。IIR 数字指教材章号。

|身份|来源状态|A3|A8|本轮|技术证据|取舍或反例|
|---|---|---|---|---|---|---|
|ir|A2|macro-data → ir|ir|ir|[IIR](https://nlp.stanford.edu/IR-book/) [Course](https://web.stanford.edu/class/cs276/)|以需求、材料和相关性划界，排除状态空间寻路。|
|query-processing|A2|macro-data → ir → query-processing|—|ir → query-processing|[IIR3](https://nlp.stanford.edu/IR-book/) [IIR9](https://nlp.stanford.edu/IR-book/)|对照改变表达的依据，排除执行时跳过文档。|
|query-correction|第三轮新增|—|—|ir → query-processing → query-correction|[IIR3](https://nlp.stanford.edu/IR-book/)|恢复意图与增加同义词有不同的错误代价。|
|query-expansion|A2|macro-data → ir → query-processing → query-expansion|—|ir → query-processing → query-expansion|[IIR9](https://nlp.stanford.edu/IR-book/)|扩展无需已有结果，不能全部放进反馈。|
|relevance-feedback|A2|macro-data → ir → query-processing → relevance-feedback|—|ir → query-processing → relevance-feedback|[IIR9](https://nlp.stanford.edu/IR-book/)|保留判断信号的来源和使用方式，排除纯词典扩展。|
|rocchio|A2|macro-data → ir → query-processing → rocchio|—|ir → query-processing → relevance-feedback → rocchio|[IIR9](https://nlp.stanford.edu/IR-book/)|独立更新机制，不等同任何增加查询词的操作。|
|pseudo-feedback|第三轮新增|—|—|ir → query-processing → relevance-feedback → pseudo-feedback|[IIR9](https://nlp.stanford.edu/IR-book/)|无人工标注的假设改变失败模式，区别于真实标注。|
|ir-representation|A2|macro-data → ir → ir-representation|—|ir → ir-representation|[IIR6](https://nlp.stanford.edu/IR-book/)|区分表达和评分，未承接整个表示学习领域。|
|bag-of-words|A2|macro-data → ir → ir-representation → bag-of-words|—|ir → ir-representation → bag-of-words|[IIR6](https://nlp.stanford.edu/IR-book/)|决定保留什么信息，独立于如何加权。|
|SU047|A2|macro-data → ir → ir-representation → SU047|—|ir → ir-representation → SU047|[TFIDF](https://nlp.stanford.edu/IR-book/html/htmledition/tf-idf-weighting-1.html) [IIR6](https://nlp.stanford.edu/IR-book/)|可换用不同相似度，不能直接等同余弦评分。|
|boolean-retrieval|第三轮新增|—|—|ir → boolean-retrieval|[IIR1](https://nlp.stanford.edu/IR-book/)|有独立匹配语义，不以分值作为准入条件。|
|ir-score|A2|macro-data → ir → ir-score|ir → ir-score|ir → ir-score|[IIR6](https://nlp.stanford.edu/IR-book/) [IIR11](https://nlp.stanford.edu/IR-book/) [IIR12](https://nlp.stanford.edu/IR-book/)|保留几何、相关证据和生成解释，排除评价整张榜单的指标。|
|vector-space-model|第三轮新增|—|—|ir → ir-score → vector-space-model|[IIR6](https://nlp.stanford.edu/IR-book/) [COS](https://nlp.stanford.edu/IR-book/html/htmledition/queries-as-vectors-1.html)|模型规定比较对象，区别于只执行近邻查找。|
|probabilistic-relevance|第三轮新增|—|—|ir → ir-score → probabilistic-relevance|[IIR11](https://nlp.stanford.edu/IR-book/) [PRFramework](https://www.ccs.neu.edu/home/vip/teach/IRcourse/IR_surveys/robertson_foundations.pdf)|能比较证据假设，查询似然建模的事件不同。|
|binary-independence|第三轮新增|—|—|ir → ir-score → probabilistic-relevance → binary-independence|[IIR11](https://nlp.stanford.edu/IR-book/)|保留二元证据基线，布尔逻辑不估计相关优势。|
|SU048|A2|macro-data → ir → ir-score → SU048|ir → ir-score → SU048|ir → ir-score → probabilistic-relevance → SU048|[BM25](https://nlp.stanford.edu/IR-book/html/htmledition/okapi-bm25-a-non-binary-model-1.html) [PRFramework](https://www.ccs.neu.edu/home/vip/teach/IRcourse/IR_surveys/robertson_foundations.pdf)|保留整族及其典型公式，不为每种参数组合造身份。|
|bm25f|第三轮新增|—|—|ir → ir-score → probabilistic-relevance → SU048 → bm25f|[PRFramework](https://www.ccs.neu.edu/home/vip/teach/IRcourse/IR_surveys/robertson_foundations.pdf)|改变证据合并与饱和的次序，超出调节 b 的差别。|
|query-likelihood|A2|macro-data → ir → ir-score → query-likelihood|ir → ir-score → query-likelihood|ir → ir-score → query-likelihood|[QL](https://nlp.stanford.edu/IR-book/html/htmledition/the-query-likelihood-model-1.html) [IIR12](https://nlp.stanford.edu/IR-book/)|预测的是查询，区别于直接估计文档相关性。|
|ir-index|A2|macro-data → ir → ir-index|ir → ir-index|ir → ir-index|[IIR1](https://nlp.stanford.edu/IR-book/) [IIR4](https://nlp.stanford.edu/IR-book/) [IIR5](https://nlp.stanford.edu/IR-book/)|结构、构造和编码各有独立设计，排除对结果重评分。|
|SU046|A2|macro-data → ir → ir-index → ir-term → SU046|ir → ir-index → SU046|ir → ir-index → SU046|[INDEX](https://nlp.stanford.edu/IR-book/html/htmledition/an-example-information-retrieval-problem-1.html) [POSITION](https://nlp.stanford.edu/IR-book/html/htmledition/positional-indexes-1.html)|按词项反查是定义特征，向量 IVF 的分区键不同。|
|positional-index|A2|macro-data → ir → ir-index → ir-term → SU046 → positional-index|—|ir → ir-index → SU046 → positional-index|[POSITION](https://nlp.stanford.edu/IR-book/html/htmledition/positional-indexes-1.html)|支持短语和邻近约束，单纯频率无法恢复相对位置。|
|index-construction|第三轮新增|—|—|ir → ir-index → index-construction|[IIR4](https://nlp.stanford.edu/IR-book/)|比较中间表示及资源约束，不吸收通用外部排序。|
|bsbi|第三轮新增|—|—|ir → ir-index → index-construction → bsbi|[IIR4](https://nlp.stanford.edu/IR-book/)|排序对象是成对记录，区别于直接追加倒排表。|
|spimi|第三轮新增|—|—|ir → ir-index → index-construction → spimi|[IIR4](https://nlp.stanford.edu/IR-book/)|改变块内组织方式，不是把 BSBI 块变大。|
|index-compression|第三轮新增|—|—|ir → ir-index → index-compression|[IIR5](https://nlp.stanford.edu/IR-book/)|有空间与解码成本的独立取舍，通用整数编码暂留说明。|
|query-evaluation|第三轮新增|—|—|ir → query-evaluation|[IIR1](https://nlp.stanford.edu/IR-book/) [IIR7](https://nlp.stanford.edu/IR-book/) [BMW](https://pages.di.unipi.it/rossano/assets/pdf/papers/SIGIR17A.pdf)|执行策略可以换，评分定义保持不变；排除查询改写。|
|postings-intersection|第三轮新增|—|—|ir → query-evaluation → postings-intersection|[IIR1](https://nlp.stanford.edu/IR-book/)|有序同步扫描可独立比较，区别于逻辑 AND 本身。|
|wand|第三轮新增|—|—|ir → query-evaluation → wand|[BMW](https://pages.di.unipi.it/rossano/assets/pdf/papers/SIGIR17A.pdf)|阈值随候选变化，区别于无条件截短倒排表。|
|block-max-wand|第三轮新增|—|—|ir → query-evaluation → wand → block-max-wand|[BMW](https://pages.di.unipi.it/rossano/assets/pdf/papers/SIGIR17A.pdf)|改变界的作用范围，块长本身仅是配置。|
|ir-vector|A2|macro-data → ir → ir-index → ir-vector|ir → ir-index → ir-vector|ir → ir-vector|[FAISS](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) [HNSW](https://arxiv.org/abs/1603.09320) [LSH](https://graphics.stanford.edu/courses/cs468-06-fall/Papers/06%20indyk%20motwani%20-%20stoc98.pdf)|精确和近似共用问题定义，不要求语义编码；跨算法体系暂放。|
|flat|A2|macro-data → ir → ir-index → ir-vector → flat|—|ir → ir-vector → flat|[FAISS](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)|无候选裁剪的基线，不归分区索引。|
|ivf|A2|macro-data → ir → ir-index → ir-vector → ivf|ir → ir-index → ir-vector → ivf|ir → ir-vector → ivf|[FAISS](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes)|按粗分区反查，不并入文本倒排索引。|
|lsh|A2|macro-data → ir → ir-index → ir-vector → lsh|ir → ir-index → ir-vector → lsh|ir → ir-vector → lsh|[LSH](https://graphics.stanford.edu/courses/cs468-06-fall/Papers/06%20indyk%20motwani%20-%20stoc98.pdf)|主动利用碰撞，区别于普通散列表的键相等查找。|
|SU050|A2|macro-data → ir → ir-index → ir-vector → SU050|ir → ir-index → ir-vector → SU050|ir → ir-vector → SU050|[HNSW](https://arxiv.org/abs/1603.09320)|分层近邻导航定义算法，普通图没有这种搜索职责。|
|neural-ir|第三轮新增|—|—|ir → neural-ir|[Survey](https://arxiv.org/abs/2508.17694) [DPR](https://aclanthology.org/2020.emnlp-main.550/) [SPLADE](https://arxiv.org/abs/2107.05720) [COLBERT](https://arxiv.org/abs/2004.12832)|保留学习到的匹配机制，排除仅在界面使用神经网络的系统。|
|dense-retrieval|A2|macro-data → ir → dense-retrieval|—|ir → neural-ir → dense-retrieval|[DPR](https://aclanthology.org/2020.emnlp-main.550/) [ANCE](https://arxiv.org/abs/2007.00808) [Survey](https://arxiv.org/abs/2508.17694)|比较整体表示和训练策略，不绑定 HNSW。|
|dpr|A2|macro-data → ir → dense-retrieval → dpr|—|ir → neural-ir → dense-retrieval → dpr|[DPR](https://aclanthology.org/2020.emnlp-main.550/)|独立检索模型，不能降为 RAG 的一个组件名。|
|ance|第三轮新增|—|—|ir → neural-ir → dense-retrieval → ance|[ANCE](https://arxiv.org/abs/2007.00808)|可替换训练负例来源，非新的近邻索引结构。|
|learned-sparse|A2|macro-data → ir → learned-sparse|—|ir → neural-ir → learned-sparse|[SPLADE](https://arxiv.org/abs/2107.05720) [Impact](https://arxiv.org/abs/2104.12016)|倒排是执行条件之一，不能解释权重的来源。|
|splade|A2|macro-data → ir → learned-sparse → splade|—|ir → neural-ir → learned-sparse → splade|[SPLADE](https://arxiv.org/abs/2107.05720)|可对照显式文档扩展方案，限定首篇。|
|deepimpact|第三轮新增|—|—|ir → neural-ir → learned-sparse → deepimpact|[Impact](https://arxiv.org/abs/2104.12016)|区分预先扩展再赋权与从词表联合学习扩展。|
|late-interaction|A2|macro-data → ir → late-interaction|—|ir → neural-ir → late-interaction|[COLBERT](https://arxiv.org/abs/2004.12832) [ColV2](https://arxiv.org/abs/2112.01488)|看交互时机与粒度，不按是否使用 BERT 分组。|
|colbert|A2|macro-data → ir → late-interaction → colbert|—|ir → neural-ir → late-interaction → colbert|[COLBERT](https://arxiv.org/abs/2004.12832)|原型保留细粒度对齐，不能泛指所有后期交互。|
|colbert-v2|第三轮新增|—|—|ir → neural-ir → late-interaction → colbert-v2|[ColV2](https://arxiv.org/abs/2112.01488)|保留索引表示与监督的联合改动，版本号本身不构成理由。|
|reranking|A2|macro-data → ir → reranking|—|ir → reranking|[RERANK](https://arxiv.org/abs/1901.04085) [Mono](https://arxiv.org/abs/2003.06713)|初始候选是定义条件，排除任意从零生成排名的任务。|
|bert-reranker|A2|macro-data → ir → reranking → bert-reranker|—|ir → reranking → bert-reranker|[RERANK](https://arxiv.org/abs/1901.04085)|独立的查询段落评分方案，与 BERT 预训练模型消歧。|
|mono-t5|第三轮新增|—|—|ir → reranking → mono-t5|[Mono](https://arxiv.org/abs/2003.06713)|对照联合分类头，不能等同 T5 本身。|
|learning-to-rank|第三轮新增|—|—|ir → learning-to-rank|[LTR](https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/) [Course](https://web.stanford.edu/class/cs276/)|排除手写固定打分公式，跨机器学习的默认入口待审。|
|ranknet|第三轮新增|—|—|ir → learning-to-rank → ranknet|[LTR](https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/)|明确偏好概率目标，便于对照指标加权梯度。|
|lambdarank|第三轮新增|—|—|ir → learning-to-rank → lambdarank|[LTR](https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/)|指标敏感的梯度构造可脱离某个具体学习器。|
|lambdamart|第三轮新增|—|—|ir → learning-to-rank → lambdarank → lambdamart|[LTR](https://www.microsoft.com/en-us/research/publication/from-ranknet-to-lambdarank-to-lambdamart-an-overview/)|保留梯度机制与树提升的组合，不能把所有提升树收进来。|
|rank-fusion|第三轮新增|—|—|ir → rank-fusion|[Fusion](https://arxiv.org/abs/2210.11934) [RRF](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion)|以多路结果为前提，区别于单路重排。|
|rrf|第三轮新增|—|—|ir → rank-fusion → rrf|[RRF](https://www.elastic.co/docs/reference/elasticsearch/rest-apis/reciprocal-rank-fusion) [Fusion](https://arxiv.org/abs/2210.11934)|用于产生新顺序，与评价首个相关项的 MRR 消歧。|
|convex-fusion|第三轮新增|—|—|ir → rank-fusion → convex-fusion|[Fusion](https://arxiv.org/abs/2210.11934)|利用分差，区别于只看名次的 RRF。|
|ir-evaluation|A2|macro-data → ir → ir-evaluation|ir → ir-evaluation|ir → ir-evaluation|[IREVAL](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-in-information-retrieval-1.html) [TREC](https://trec.nist.gov/data/reljudge_eng.html)|区分证据怎样收集和怎样计分，排除用于检索的匹配分。|
|trec-pooling|第三轮新增|—|—|ir → ir-evaluation → trec-pooling|[TREC](https://trec.nist.gov/data/reljudge_eng.html)|改变可用证据的范围，不能简化为评价指标。|
|precision-recall|A2|macro-data → ir → ir-evaluation → precision-recall|—|ir → ir-evaluation → precision-recall|[IREVAL](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-in-information-retrieval-1.html)|沿用原成对比较身份，两者不可互换。|
|mean-average-precision|A2|macro-data → ir → ir-evaluation → mean-average-precision|ir → ir-evaluation → mean-average-precision|ir → ir-evaluation → mean-average-precision|[IREVAL](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-in-information-retrieval-1.html)|强调多次命中的位置，区别于目标检测中的同名口径。|
|mrr|A2|macro-data → ir → ir-evaluation → mrr|ir → ir-evaluation → mrr|ir → ir-evaluation → mrr|[TRECMRR](https://github.com/usnistgov/trec_eval/blob/master/m_recip_rank.c)|适合关注首个命中的任务，区别于 MAP。|
|ndcg|A2|macro-data → ir → ir-evaluation → ndcg|ir → ir-evaluation → ndcg|ir → ir-evaluation → ndcg|[IREVAL](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-in-information-retrieval-1.html)|保留分级相关性与位置价值，非学习排序算法。|
|web-retrieval|第三轮新增|—|—|ir → web-retrieval|[IIR19](https://nlp.stanford.edu/IR-book/) [IIR20](https://nlp.stanford.edu/IR-book/) [IIR21](https://nlp.stanford.edu/IR-book/)|网页集合的获取和链接证据共同构成独立问题。|
|link-analysis|第三轮新增|—|—|ir → web-retrieval → link-analysis|[IIR21](https://nlp.stanford.edu/IR-book/)|去层会混淆页面内容匹配与链接证据，排除普通图存储。|
|pagerank|第三轮新增|—|—|ir → web-retrieval → link-analysis → pagerank|[IIR21](https://nlp.stanford.edu/IR-book/)|比较单一重要性和双角色，通用图算法归属待审。|
|hits-web|第三轮新增|—|—|ir → web-retrieval → link-analysis → hits-web|[IIR21](https://nlp.stanford.edu/IR-book/)|区分两类链接角色，不能简化成入度排名。|
