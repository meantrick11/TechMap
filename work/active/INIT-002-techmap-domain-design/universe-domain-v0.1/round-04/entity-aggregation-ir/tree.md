# 信息检索 · 全部试放路径

缩进表示唯一演示路径。类型与 ID 见括号，★ 为历史身份复用。

[统一演示](space.html) · [逐项依据与历史路径](identities.md) · [审核](README.md)

~~~text
信息检索（领域 · ir）★
├── 查询处理与反馈（体系 · query-processing）★
│   ├── 查询纠错（方法体系 · query-correction）
│   ├── 查询扩展（方法体系 · query-expansion）★
│   └── 相关反馈（机制 · relevance-feedback）★
│       ├── Rocchio 相关反馈（算法 · rocchio）★
│       └── 伪相关反馈（方法 · pseudo-feedback）
├── 文本表示（体系 · ir-representation）★
│   ├── 词袋表示（表示 · bag-of-words）★
│   └── TF-IDF（加权方法族 · SU047）★
├── 布尔检索（检索模型 · boolean-retrieval）
├── 相关性评分（体系 · ir-score）★
│   ├── 向量空间检索模型（检索模型 · vector-space-model）
│   ├── 概率相关性框架（理论框架 · probabilistic-relevance）
│   │   ├── 二元独立模型（检索模型 · binary-independence）
│   │   └── BM25（评分函数族 · SU048）★
│   │       └── BM25F（评分方法 · bm25f）
│   └── 查询似然（检索模型 · query-likelihood）★
├── 检索索引技术（体系 · ir-index）★
│   ├── 倒排索引（索引结构 · SU046）★
│   │   └── 位置倒排索引（索引结构 · positional-index）★
│   ├── 索引构建（专门问题 · index-construction）
│   │   ├── 分块排序建索引（算法 · bsbi）
│   │   └── 单遍内存建索引（算法 · spimi）
│   └── 索引压缩（技术体系 · index-compression）
├── 查询求值（体系 · query-evaluation）
│   ├── 倒排表求交（算法 · postings-intersection）
│   └── WAND（算法 · wand）
│       └── Block-Max WAND（算法 · block-max-wand）
├── 向量近邻检索（专门问题 · ir-vector）★
│   ├── 原向量穷举（精确方法 · flat）★
│   ├── 向量倒排分区（索引族 · ivf）★
│   ├── 局部敏感哈希（方法族 · lsh）★
│   └── HNSW（近邻索引 · SU050）★
├── 神经检索（技术体系 · neural-ir）
│   ├── 稠密检索（方法体系 · dense-retrieval）★
│   │   ├── DPR（检索方案 · dpr）★
│   │   └── ANCE（训练机制 · ance）
│   ├── 学习式稀疏检索（方法体系 · learned-sparse）★
│   │   ├── SPLADE 2021（检索方案 · splade）★
│   │   └── DeepImpact（检索方案 · deepimpact）
│   └── 后期交互检索（方法体系 · late-interaction）★
│       ├── ColBERT 2020（检索方案 · colbert）★
│       └── ColBERTv2（检索方案 · colbert-v2）
├── 候选重排（专门问题 · reranking）★
│   ├── BERT 段落重排（检索方案 · bert-reranker）★
│   └── monoT5（检索方案 · mono-t5）
├── 学习排序（方法体系 · learning-to-rank）
│   ├── RankNet（排序算法 · ranknet）
│   └── LambdaRank（排序方法 · lambdarank）
│       └── LambdaMART（排序算法 · lambdamart）
├── 检索结果融合（方法体系 · rank-fusion）
│   ├── 倒数排名融合（融合算法 · rrf）
│   └── 凸组合融合（融合方法 · convex-fusion）
├── 检索评估（体系 · ir-evaluation）★
│   ├── 汇集评判（评测方法 · trec-pooling）
│   ├── 查准率与查全率（对照指标 · precision-recall）★
│   ├── 平均精度均值（评价指标 · mean-average-precision）★
│   ├── 平均倒数排名（评价指标 · mrr）★
│   └── 归一化折损累计增益（评价指标 · ndcg）★
└── Web检索（子领域 · web-retrieval）
    └── 链接分析（技术体系 · link-analysis）
        ├── PageRank（算法 · pagerank）
        └── HITS（算法 · hits-web）
~~~
