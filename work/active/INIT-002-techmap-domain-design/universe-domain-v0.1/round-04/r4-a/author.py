"""R4-A初始录入研究记录，非日常维护入口。已生成的structure.json为本批唯一权威编辑数据；不要用本脚本覆盖审核修改。"""
from pathlib import Path
import json,copy,hashlib
BASE=Path(__file__).resolve().parent
PREV=BASE/'../../round-03/structure.json'
d=copy.deepcopy(json.loads(PREV.read_text(encoding='utf-8')))
d.update(schemaVersion='universe-domain-v0.1-round-04-a',phase='round-04-a',decision='D028',status='experimental',reviewStatus='pending')
d['provenance']['round03Sha256']=hashlib.sha256(PREV.read_bytes()).hexdigest()
U={u['id']:u for u in d['units']};P={p['unitId']:p for p in d['placements']};oldIds=set(U);oldParents={i:p['parentId'] for i,p in P.items()}
d['priorRoundRecords']['round03UnitChanges']=d['unitChanges'];d['priorRoundRecords']['round03OrganizationAdjustments']=d['organizationAdjustmentsRound03']
d['relationAuditScope']='继承Round02逐条审计，非本轮对全部237条关系的复审；R4-C待执行。'
d['relationCarryForward']=[{'relationId':r['id'],'action':'carried_forward_not_reaudited','reason':'R4-A保留真实语义，不以不默认画线为删除理由；新结构下的细化/去重留R4-C','reviewStatus':'pending'} for r in d['relations']]
S={s['id']:s for s in d['sources']}
specs="""
SKSUP|scikit-learn Supervised learning|https://scikit-learn.org/stable/supervised_learning.html|监督学习总览及对应模型章节
SKCLUSTER|scikit-learn Clustering|https://scikit-learn.org/stable/modules/clustering.html|DBSCAN、层次聚类、谱聚类
SKMIX|scikit-learn Gaussian mixture models|https://scikit-learn.org/stable/modules/mixture.html|高斯混合与EM
SKNB|scikit-learn Naive Bayes|https://scikit-learn.org/stable/modules/naive_bayes.html|条件独立与Gaussian/Multinomial变体
SKGP|scikit-learn Gaussian processes|https://scikit-learn.org/stable/modules/gaussian_process.html|GaussianProcessRegressor及核
VGG|Very Deep Convolutional Networks|https://arxiv.org/abs/1409.1556|摘要及架构配置
INCEPTION|Going Deeper with Convolutions|https://arxiv.org/abs/1409.4842|摘要及Inception结构
DENSENET|Densely Connected Convolutional Networks|https://arxiv.org/abs/1608.06993|摘要及DenseBlock
MOBILENET|MobileNets原始方案|https://arxiv.org/abs/1704.04861|摘要及深度可分离卷积
ALEXNET|ImageNet Classification with Deep CNNs|https://papers.nips.cc/paper/4824-imagenet-classification-with-deep-convolutional-neural-networks|2012论文架构说明
ROPE|RoFormer|https://arxiv.org/abs/2104.09864|旋转位置编码
RMSNORM|Root Mean Square Layer Normalization|https://arxiv.org/abs/1910.07467|归一化定义
COLBERT|ColBERT|https://arxiv.org/abs/2004.12832|BERT上下文表示及后期交互
SPLADE|Sparse Lexical and Expansion Model|https://arxiv.org/abs/2107.05720|学习式稀疏词项扩展
REALNVP|Density estimation using Real NVP|https://arxiv.org/abs/1605.08803|可逆变换及密度估计
SCORESDE|Score-Based Generative Modeling through SDEs|https://arxiv.org/abs/2011.13456|得分建模及随机微分方程框架
SAC|Soft Actor-Critic|https://arxiv.org/abs/1801.01290|最大熵离策略Actor-Critic
TD3|Addressing Function Approximation Error|https://arxiv.org/abs/1802.09477|双评论家与延迟更新方案
PLAN|AIFCA Chapter6 Deterministic Planning|https://artint.info/3e/html/ArtInt3e.Ch6.html|状态动作表示、前向和回归规划
AGARCH|AIFCA Chapter2 Agent Architectures|https://artint.info/3e/html/ArtInt3e.Ch2.html|主体、环境及分层控制
RDF|RDF 1.1 Concepts|https://www.w3.org/TR/rdf11-concepts/|图、三元组及数据模型
OWL|OWL2 Overview|https://www.w3.org/TR/owl2-overview/|本体语言语义与逻辑配置
SPM|SentencePiece|https://arxiv.org/abs/1808.06226|分词/反分词工具及子词算法
DISTILL|Distilling the Knowledge in a Neural Network|https://arxiv.org/abs/1503.02531|教师软目标训练学生
PTCOMP|PyTorch compiler官方文档|https://docs.pytorch.org/docs/stable/torch.compiler.html|计算图捕获与编译，非固定后端要求
PTDIST|PyTorch distributed官方文档|https://docs.pytorch.org/docs/stable/distributed.html|分布式通信与数据并行
PTAMP|PyTorch AMP官方文档|https://docs.pytorch.org/docs/stable/amp.html|自动混合精度及梯度缩放
CACHE|Transformers cache explanation|https://huggingface.co/docs/transformers/cache_explanation|自回归注意力K/V复用
TOOLCALL|Function calling官方文档|https://developers.openai.com/api/docs/guides/function-calling|模型结构化工具请求与外部执行职责
POSTGRES|PostgreSQL Concepts|https://www.postgresql.org/docs/current/tutorial-concepts.html|关系模型及关系数据库系统
QDRANT|Qdrant Overview|https://qdrant.tech/documentation/overview/|向量数据、检索和附加属性
SCIOPT|SciPy optimize|https://docs.scipy.org/doc/scipy/reference/optimize.html|BFGS、L-BFGS及约束优化接口
IRBOOK|Introduction to Information Retrieval|https://www-nlp.stanford.edu/IR-book/|第2/8/9章，文本处理、评估和反馈
BST|Princeton Algorithms BST|https://algs4.cs.princeton.edu/32bst/|二叉搜索树结构
SKDECOMP|scikit-learn Matrix Decomposition|https://scikit-learn.org/stable/modules/decomposition.html|NMF及矩阵因子化
RLSB|Sutton/Barto Reinforcement Learning|https://incompleteideas.net/book/the-book-2nd.html|第6章TD与SARSA
TACOTRON|Tacotron|https://arxiv.org/abs/1703.10135|文字到语音的任务与生成
TRECMRR|NIST trec_eval reciprocal rank|https://github.com/usnistgov/trec_eval/blob/master/m_recip_rank.c|首个相关结果的倒数排名定义
UNET|U-Net|https://arxiv.org/abs/1505.04597|卷积分割架构
MASKRCNN|Mask R-CNN|https://arxiv.org/abs/1703.06870|检测与实例掩码方案
HASH|Princeton Algorithms Hash Tables|https://algs4.cs.princeton.edu/34hash/|散列符号表
"""
for line in specs.strip().splitlines():
 i,title,url,locator=line.split('|');s={'id':i,'title':title,'url':url,'evidence':locator,'checkedOn':'2026-12-11','checkMethod':'来源的正文/摘要或官方说明；不表示全文逐页审读，受限来源见evidenceLimitations'};d['sources'].append(s);S[i]=s
for sid in ['BST','HASH','RLSB']:
 S[sid]['checkMethod']='直开受限；既有教材知识及同站/作者索引交叉核对，具体条目待审'
# 稳定身份、范围和具体作用由建设清单明确，覆盖标签不构成空间树。
rows="""
cluster-methods|聚类方法|技术类别|unsupervised|传统机器学习|SKCLUSTER|依据数据相似性形成组的代表性算法集合。|仅当前算法样本，非全部无监督学习。|r
density-estimation|概率密度估计|技术类别|ml|传统机器学习|SKMIX|从样本刻画概率密度的模型与方法。|可与聚类共享模型，但不等同聚类。|r
naive-bayes|Naive Bayes（朴素贝叶斯）|模型家族|predictive-models|传统机器学习|SKNB|在给定类别的特征条件独立假设下估计分类后验。|身份指分类器家族，不指贝叶斯定理。|r
gaussian-nb|Gaussian Naive Bayes|概率分类模型|naive-bayes|传统机器学习|SKNB|用类条件高斯分布描述连续特征。|条件独立假设不保证真实特征独立。|c
multinomial-nb|Multinomial Naive Bayes|概率分类模型|naive-bayes|传统机器学习|SKNB|用多项式模型处理计数特征分类。|不是任意文本模型或语言生成器。|c
gp-regression|Gaussian Process Regression|概率回归方法|predictive-models|传统机器学习|SKGP|以核定义函数先验并进行概率回归。|限定回归，非全部高斯过程应用。|r
gmm|Gaussian Mixture Model（GMM）|概率模型|density-estimation|传统机器学习|SKMIX|用高斯成分的加权混合表达密度。|可用于聚类，但不将软分配视为唯一用途。|r
em|Expectation-Maximization（EM）|估计算法|statistics|基础支撑|SKMIX|交替估计隐变量分布与更新模型参数。|GMM是典型案例，EM不等同GMM且非全局最优保证。|r
dbscan|DBSCAN|聚类算法|cluster-methods|传统机器学习|SKCLUSTER|以局部密度可达性形成簇并识别噪声。|对距离与密度参数敏感。|c
agglomerative|Agglomerative Clustering|聚类方法|cluster-methods|传统机器学习|SKCLUSTER|按连接准则逐步合并样本或簇。|不同连接准则不混作单一结果。|c
spectral-clustering|Spectral Clustering|聚类方法|cluster-methods|传统机器学习|SKCLUSTER|由相似图的谱表示进行分组。|图构造与谱嵌入影响结果。|c
nmf|Non-negative Matrix Factorization（NMF）|表示方法|representation|表示学习|SKDECOMP|以非负因子近似非负数据矩阵。|不等同PCA，也不保证唯一分解。|r
alexnet|AlexNet（2012架构）|具体架构|SU016|神经网络架构|ALEXNET|用于图像分类的深层卷积网络架构。|不指任意已训练权重或所有CNN。|c
vgg|VGG（2014架构家族）|架构家族|SU016|神经网络架构|VGG|以堆叠小卷积核构成深层卷积网络。|不同深度配置不全部拆成独立身份。|c
googlenet|GoogLeNet（Inception-v1）|具体架构|SU016|神经网络架构|INCEPTION|使用多分支Inception模块构造卷积网络。|限定原方案，不泛指所有Inception后续版本。|c
densenet|DenseNet|架构家族|SU016|神经网络架构|DENSENET|在密集块中串接此前层的特征。|特征拼接不同于ResNet的残差相加。|c
mobilenet-v1|MobileNet（2017原始架构）|具体架构|SU016|神经网络架构|MOBILENET|利用深度可分离卷积构建轻量网络。|不包含所有后续MobileNet版本。|c
unet|U-Net（2015原始架构）|具体架构|SU016|神经网络架构|UNET|以收缩路径和扩张路径进行像素定位。|本项限定卷积架构，非所有U形网络。|c
mask-rcnn|Mask R-CNN|具体模型方法|instance-segmentation|视觉感知|MASKRCNN|在目标检测分支之外预测实例掩码。|是该任务的代表模型，不等于任务整体。|r
bidirectional-rnn|Bidirectional RNN|架构方法|SU017|神经网络架构|RNN|沿序列双方向处理并结合状态。|完整双向上下文不适于直接当作在线因果处理。|c
seq2seq|Sequence-to-Sequence（编码器解码器方法）|建模方法|representation|表示学习|RNN|将输入序列编码后生成输出序列。|不限定RNN或Transformer实现。|r
rope|Rotary Position Embedding（RoPE）|计算机制|mechanisms|计算机制|ROPE|通过对查询和键的旋转引入位置信息。|不等同原始Transformer正弦位置编码。|r
rmsnorm|RMSNorm|归一化机制|normalization|计算机制|RMSNORM|按均方根尺度归一化激活。|与中心化LayerNorm区分。|c
cross-attention|Cross-Attention|注意力机制|SU054|计算机制|TR|查询与键值来自不同表示集合的注意力。|不能由名字推断一定用于文本翻译。|c
causal-mask|Causal Attention Mask|计算约束机制|SU054|计算机制|TR|在自回归注意力中屏蔽未来位置。|是可见性约束，不是独立模型架构。|r
positionwise-ffn|Position-wise Feed-forward Network|计算模块|mechanisms|计算机制|TR|对各序列位置施用共享参数的前馈变换。|限定Transformer语境，不是整段Transformer。|r
contrastive-learning|Contrastive Representation Learning|学习方法|representation|表示学习|CLIP|通过正负匹配关系学习可比较的表示。|具体目标与负例机制依实现。|r
SU066|Natural Language Processing（NLP）|技术领域||语言建模|SLP|研究计算系统对自然语言的处理与建模。|成熟领域入口，不预设它是完整AI的一级划分。|n
tokenization|文本分词与子词编码|技术体系|SU066|语言建模|SLP|将文本转换为模型或检索可处理的单元。|包含方法和工具角色，非互斥算法全集。|r
wordpiece|WordPiece（BERT分词语境）|子词编码方法|tokenization|语言建模|BERT|将词汇表示为可复用的子词单元。|限定BERT文献用法，不混同BPE。|r
sentencepiece|SentencePiece|工具|tokenization|语言建模|SPM|在原始文本上训练并应用子词分词与反分词。|工具支持不同算法，不能等同一个分词算法。|r
language-tasks|语言分析与转换任务|任务体系|SU066|语言建模|SLP|按需要分析或转换语言的任务组织内容。|任务、模型和工具角色分别记录。|r
pos-tagging|Part-of-Speech Tagging|语言任务|language-tasks|语言建模|SLP|为文本单元分配词性类别。|词性体系及标注粒度依语料。|r
named-entity-recognition|Named Entity Recognition（NER）|语言任务|language-tasks|语言建模|SLP|识别文本中的实体提及及其类别。|不等同实体链接或现实对象身份解析。|r
dependency-parsing|Dependency Parsing|语言任务|language-tasks|语言建模|SLP|分析词语间的句法依存结构。|句法依存不同于Universe技术依赖。|r
machine-translation|Machine Translation|语言任务|language-tasks|语言建模|SLP|将一种自然语言的内容转换为另一种语言。|任务不绑定某个模型或架构。|r
text-summarization|Text Summarization|语言任务|language-tasks|语言建模|SLP|生成或选择保留主要内容的较短文本。|抽取与生成路线不混为必需机制。|r
decoding-methods|序列解码方法|技术类别|language-modeling|语言建模|SLP7|由序列模型输出分布选择或搜索输出序列。|方法不等于语言模型身份或训练目标。|r
greedy-decoding|Greedy Decoding|解码方法|decoding-methods|语言建模|SLP7|逐步选取当前最高分候选。|局部最高分不保证整体最佳序列。|c
beam-search|Beam Search（序列解码）|搜索方法|decoding-methods|语言建模|SLP7|每步保留有限数量的候选序列。|本项限定解码语境，非通用最优搜索保证。|c
ngram-lm|N-gram Language Model|概率语言模型|language-modeling|语言建模|SLP|以有限历史上下文估计下一词概率。|与神经语言模型区分，不泛指任意n-gram统计。|r
speech-processing|语音处理|技术领域||语言建模|SLP|处理语音信号及语言内容的技术体系。|本轮仅语音识别和合成入口，不覆盖全部音频。|n
asr|Automatic Speech Recognition（ASR）|任务|speech-processing|语言建模|SLP|将语音信号转换为文字。|不等于语义理解或说话人识别。|r
tts|Text-to-Speech（TTS）|任务|speech-processing|语言建模|TACOTRON|从文字生成对应语音。|语音合成任务不绑定单个神经模型。|r
computer-vision|Computer Vision（计算机视觉）|技术领域||视觉感知|VISION|从视觉数据中估计语义或场景结构的技术领域。|本轮为任务与方法入口，不承诺完整视觉分类。|n
image-classification|Image Classification|视觉任务|vision|视觉感知|CNN|判断图像所属类别。|与定位目标、像素分割输出不同。|r
instance-segmentation|Instance Segmentation|视觉任务|vision|视觉感知|VISION|区分对象实例并预测其像素区域。|与仅按像素类别区分的语义分割不同。|r
normalizing-flows|Normalizing Flow模型|模型类别|generation|生成模型|REALNVP|借助可逆变换构造可计算密度的模型。|具体可逆和密度条件须按方案说明。|r
real-nvp|Real NVP|具体模型方法|normalizing-flows|生成模型|REALNVP|使用仿射耦合变换进行可逆密度建模。|不是任意可逆网络或全部流模型。|c
score-modeling|得分函数生成建模|方法类别|generation|生成模型|SCORESDE|学习概率密度对数据的对数梯度以支持生成。|与扩散存在交叉，不强建互斥分类。|r
score-sde|Score-SDE（2020框架）|生成建模框架|score-modeling|生成模型|SCORESDE|以正向与反向随机微分方程统一得分建模。|指论文方法框架，非软件框架。|r
sarsa|SARSA|强化学习算法|value-methods|强化学习|RLSB|按当前策略采样的下一动作更新动作价值。|与Q-learning的更新目标不同。|r
td-learning|Temporal-Difference Learning|学习方法|value-methods|强化学习|RLSB|结合即时奖励和已有价值估计更新预测。|不等于一种特定深度网络。|r
sac|Soft Actor-Critic（SAC）|强化学习算法|actor-critic|强化学习|SAC|以最大熵目标进行离策略Actor-Critic学习。|熵项权重及具体实现依论文设置。|c
td3|Twin Delayed DDPG（TD3）|强化学习算法|actor-critic|强化学习|TD3|采用双评论家等机制控制Actor-Critic估计误差。|不是所有Actor-Critic都需要该机制。|c
classical-planning|经典确定性规划|技术体系|decision-system|规划决策|PLAN|在明确动作模型下寻找达成目标的行动序列。|不将不确定决策和语言生成都归入此处。|r
strips-style|STRIPS式动作表示|形式化表示|classical-planning|规划决策|PLAN|用动作前提及效果描述状态改变。|表示法不是求解算法。|r
forward-planning|Forward State-space Planning|规划方法|classical-planning|规划决策|PLAN|从初始状态沿可用动作搜索目标。|与回归规划的搜索方向区分。|r
regression-planning|Regression Planning|规划方法|classical-planning|规划决策|PLAN|从目标条件反向寻找必要前提。|动作和条件语义需满足具体规划假设。|r
constraint-solving|约束求解方法|技术类别|search|搜索求解|CSP|为满足变量约束选择赋值。|问题CSP与求解方法区分。|r
backtracking|Backtracking（约束赋值）|搜索算法|constraint-solving|搜索求解|CSP|在部分赋值失败时撤回选择并搜索替代。|不把所有DFS都等同完整约束求解器。|r
arc-consistency|Arc Consistency|约束传播性质/方法|constraint-solving|搜索求解|CSP|去除与相邻约束没有支持的变量取值。|局部一致性不保证全局可满足。|r
semantic-web|语义Web表示技术|技术体系|knowledge|知识表示|RDF,OWL|组织资源、类型与本体语义的标准体系。|不是所有知识图谱都依赖这些标准。|r
rdf|RDF 1.1数据模型|标准数据模型|semantic-web|知识表示|RDF|用主语谓语宾语三元组表达资源描述。|不指具体图数据库或序列化格式。|r
owl2|OWL 2|本体语言标准|semantic-web|知识表示|OWL|为本体表达提供形式化语义及不同配置。|不等同任意知识图谱或项目数据模型。|r
query-processing|查询处理与反馈|技术体系|ir|信息检索|IRBOOK|组织查询分析、扩展及反馈等检索环节。|成员承担不同角色，不视为同类算法。|r
query-expansion|Query Expansion|检索方法|query-processing|信息检索|IRBOOK|扩充查询表达以改善词项匹配。|扩展可能损害相关性，不保证提升。|r
relevance-feedback|Relevance Feedback|检索方法|query-processing|信息检索|IRBOOK|利用相关性反馈修改查询或检索表示。|区分显式反馈与伪相关反馈。|r
rocchio|Rocchio Relevance Feedback|具体算法|query-processing|信息检索|IRBOOK|用相关和不相关文档向量调整查询向量。|限定向量空间反馈语境。|r
learned-sparse|学习式稀疏检索|技术类别|ir|信息检索|SPLADE|学习词项空间的稀疏表示用于检索。|与稠密表示不同，不要求丢弃倒排索引。|r
splade|SPLADE（2021原始方案）|检索模型方法|learned-sparse|信息检索|SPLADE|借助语言模型输出学习稀疏词项扩展。|不是所有稀疏检索或所有后续SPLADE版本。|r
late-interaction|后期交互检索|技术路线|ir|信息检索|COLBERT|对预编码的细粒度查询与文档表示再交互评分。|与单向量及交叉编码器路线区分。|r
colbert|ColBERT（2020原始方案）|检索模型方法|late-interaction|信息检索|COLBERT|以BERT产生的词元表示进行后期交互检索。|限定原始方案，不等同所有多向量模型。|r
product-quantization|Product Quantization（PQ）|向量编码方法|ir-vector|信息检索|FAISS|把向量分成子空间并用码字组合压缩表示。|压缩机制不是完整检索算法，默认位置为支撑角色。|r
faiss|Faiss|技术库|ir|信息检索|FAISS|实现向量相似性搜索与索引的程序库。|库身份不同于Flat、IVF、HNSW算法。|r
mean-average-precision|Mean Average Precision（检索mAP）|评估指标|ir-evaluation|信息检索|IREVAL|对查询平均精度进行汇总评价。|限定检索语境，不混同检测中的不同mAP协议。|r
mrr|Mean Reciprocal Rank（MRR）|评估指标|ir-evaluation|信息检索|TRECMRR|平均首个相关结果排名的倒数。|不反映全部相关文档覆盖。|r
matrix-decompositions|矩阵分解方法|数学方法类别|linear-algebra|基础支撑|LINALG|将矩阵表达为结构化因子。|不同分解有不同适用条件。|r
eigendecomposition|Eigenvalue Decomposition|数学方法|matrix-decompositions|基础支撑|LINALG|在可对角化条件下用特征向量与特征值分解。|不保证任意矩阵都存在实正交特征分解。|c
vector|Vector（线性代数对象）|数学对象|linear-algebra|基础支撑|LINALG|向量空间中的元素，坐标依基而定。|区别于具体框架中的一维数组存储。|r
matrix|Matrix（矩阵）|数学对象|linear-algebra|基础支撑|LINALG|用二维系数表达线性映射或数据。|数学矩阵不等同某库Tensor类。|r
inner-product|Inner Product（内积）|数学运算|linear-algebra|基础支撑|LINALG|为向量对给出满足内积公理的标量。|点积是欧氏情形，不将任意相似度当内积。|r
matrix-rank|Matrix Rank|数学概念|linear-algebra|基础支撑|LINALG|刻画矩阵独立行列所张成空间的维数。|低秩参数化与具体求解算法分别认识。|r
linear-system|Linear System of Equations|数学问题|linear-algebra|基础支撑|LINALG|寻找满足线性方程组的未知向量。|可能无解、多解或唯一解。|r
prob-distributions|概率分布|数学对象类别|probability|基础支撑|PROB|描述随机对象概率规律的代表分布。|本轮非完整分布目录。|r
gaussian|Gaussian Distribution|概率分布|prob-distributions|基础支撑|PROB|由均值和协方差刻画的正态分布。|允许多维情形，不等同高斯过程。|c
bernoulli|Bernoulli Distribution|概率分布|prob-distributions|基础支撑|PROB|以一个概率描述二值随机结果。|区别于多次试验计数。|c
categorical|Categorical Distribution|概率分布|prob-distributions|基础支撑|PROB|描述有限类别中单次结果的概率。|不是多次抽样计数的多项分布。|c
variance|Variance（方差）|统计量|probability|基础支撑|PROB|度量随机变量偏离均值的平方期望。|存在性依相应矩条件。|r
covariance|Covariance（协方差）|统计量|probability|基础支撑|PROB|度量随机变量共同变化的二阶量。|零协方差一般不保证独立。|r
map-estimation|Maximum A Posteriori（MAP）|估计方法|statistics|基础支撑|MLB|在给定数据与先验下选择后验密度的极大点。|与MLE以及后验分布整体推断区分。|r
partial-derivative|Partial Derivative（偏导数）|微分概念|calculus|基础支撑|NUM|固定其他坐标时对一个坐标求导。|不自动代表任意方向导数存在。|r
jacobian|Jacobian Matrix|微分对象|calculus|基础支撑|NUM|以各输出对各输入的偏导数组成矩阵。|形状取决于输入输出维数。|r
forward-ad|Forward-mode Automatic Differentiation|计算方法|autodiff|基础支撑|PTAD,JAX|按计算图传播输入方向的导数信息。|与反向模式在计算方向和成本上不同。|r
conditioning|Conditioning（数值条件性）|数值概念|numerical-computation|基础支撑|NUM|刻画问题解对输入扰动的敏感性。|不是某个算法的数值稳定性同义词。|r
logsumexp|Log-Sum-Exp（稳定计算）|数值机制|numerical-computation|基础支撑|NUM|通过平移处理指数和的对数以缓解溢出。|有限精度仍可能造成误差。|r
overflow-underflow|浮点溢出与下溢|数值现象|floating-point|基础支撑|NUM|有限表示范围导致量级不能正常表达。|与舍入误差相关但不完全等同。|r
momentum|Momentum（梯度动量法）|优化方法|opt-first|数值优化|OPT|用累积的梯度方向辅助更新。|动量状态不是Hessian。|c
adagrad|AdaGrad|优化算法|opt-first|数值优化|OPT|用历史平方梯度调整各参数步长。|平方梯度累积不等于二阶导。|c
rmsprop|RMSProp|优化算法|opt-first|数值优化|OPT|以平方梯度的滑动平均缩放更新。|更新细节依实现，非Newton方法。|c
quasi-newton|拟Newton方法|优化方法类别|opt|数值优化|SCIOPT|用迭代信息近似曲率以形成搜索方向。|与直接计算Hessian的Newton法区分。|r
bfgs|BFGS|优化算法|quasi-newton|数值优化|SCIOPT|利用迭代位移和梯度变化更新曲率近似。|不要求每步直接求Hessian。|c
lbfgs|L-BFGS|优化算法|quasi-newton|数值优化|SCIOPT|用有限历史向量隐式表示BFGS近似。|不表示任意问题都适合低内存求解。|c
binary-search-tree|Binary Search Tree（BST）|数据结构|data-structures|数据结构|BST|按键序组织树以支持有序查找。|普通BST不保证平衡或对数最坏复杂度。|r
hash-table|Hash Table（散列表）|数据结构|data-structures|数据结构|HASH|通过散列定位并处理键冲突。|不等同密码学哈希或所有索引。|r
execution-optimizations|模型执行优化方法|技术体系|training-execution|工程框架|PTCOMP,PTAMP,CACHE|组织精度、编译及状态复用等执行优化角色。|不是互斥类别，也不都是每次执行所需。|r
mixed-precision|Mixed Precision Training|计算方法|execution-optimizations|工程框架|PTAMP|以不同数值精度执行训练中的不同运算。|不等同模型量化或通用低精度必优。|r
torch-compile|torch.compile|编译接口|execution-optimizations|工程框架|PTCOMP|对PyTorch程序进行图捕获并交给编译后端优化。|接口不等同单一固定编译后端。|r
kv-cache|Key-Value Cache（自回归注意力）|计算机制|inference-execution|工程框架|CACHE|复用历史注意力键和值以减少解码重复计算。|缓存实现与模型结构有关，非所有推理必需。|r
distributed-training|分布式训练|计算体系|training-execution|工程框架|PTDIST|跨多个工作进程协作执行参数训练。|不预设具体设备、通信或并行方案。|r
data-parallel|Data Parallel Training|并行方法|distributed-training|工程框架|PTDIST|让模型副本处理不同数据并协调参数更新。|区别于按模型结构切分。|r
pytorch-ddp|PyTorch DistributedDataParallel|框架组件|distributed-training|工程框架|PTDIST|以通信协调多个模型副本的训练梯度。|是实现机制，不等同所有分布式训练。|r
knowledge-distillation|Knowledge Distillation|训练方法|regularization|训练适配|DISTILL|用教师分布或软目标指导学生训练。|不要求教师与学生同架构，也非只用于压缩。|r
SU065|Agent（AI中的行动主体）|概念与体系入口||规划决策|AGENT,AGARCH|在环境中感知并采取行动的计算主体。|范围不限LLM应用；具体控制和工具调用机制另行限定。|n
agent-control|Agent控制架构|技术体系|SU065|规划决策|AGARCH|组织感知、内部状态及行动控制方式。|不是所有Agent都使用同一推理循环。|r
reactive-agent|Reactive Agent（反应式控制）|控制方式|agent-control|规划决策|AGARCH|直接或依有限状态对感知作出行动选择。|不默认意味着完全无内部状态。|r
llm-agent-methods|语言模型驱动的Agent方法|方法体系|SU065|规划决策|REACT,TOOLCALL|组织语言模型参与推理及外部交互的方法。|只是Agent的一部分，不代表通用主体定义。|r
tool-calling|Tool Calling（结构化工具请求）|交互机制|llm-agent-methods|工程框架|TOOLCALL|由模型提出工具名及参数并交外部执行。|不表示模型可直接运行任意函数；协议实现须分别限定。|r
data-management|数据管理技术|技术领域||相邻数据技术|POSTGRES,QDRANT|组织结构化数据的持久管理和检索系统。|本轮仅相邻数据库入口，不是完整数据领域。|n
relational-databases|关系数据库系统|系统类别|data-management|相邻数据技术|POSTGRES|以关系模型组织数据并提供管理能力。|系统类别不等同SQL语言。|r
postgresql|PostgreSQL|技术系统|relational-databases|相邻数据技术|POSTGRES|以关系模型为核心的数据库管理系统。|不把其向量扩展等同内置模型或所有部署。|c
vector-databases|向量数据库系统|系统类别|data-management|相邻数据技术|QDRANT|管理向量及元数据并提供相似检索的系统。|不是所有向量索引算法都属于数据库系统。|r
qdrant|Qdrant|技术系统|vector-databases|相邻数据技术|QDRANT|提供向量相似检索及属性过滤的数据库系统。|用于RAG是可选部署，不代表每种RAG依赖它。|c
"""
newRelations=[];membership=[];seq=241
for line in rows.strip().splitlines():
 i,name,kind,parent,tag,sources,summary,scope,semantic=line.split('|');src=sources.split(',');assert i not in U,i
 if i in {x['id'] for x in d['deferredCandidates']}:
  rec=next(x for x in d['deferredCandidates'] if x['id']==i);d['reactivatedCandidates'].append({'unitId':i,'from':rec,'reason':'R4-A按明确领域/主体定义恢复；不因历史初筛C类永久禁止','reviewStatus':'pending'});d['deferredCandidates']=[x for x in d['deferredCandidates'] if x['id']!=i]
 u={'id':i,'name':name,'kind':kind,'summary':summary,'scope':scope,'sourceIds':src,'aliases':[],'reviewStatus':'pending','origin':'round-04-a-addition','recordStatus':'built_pending_review','seedRef':i if i.startswith('SU') else None,'coverageTags':[tag],'cognitiveValue':'在既有领域缺口中独立识别该对象，支持体系定位及后续关系审核。','identityReview':{'status':'agent_screened_pending_user'},'evidence':[{'sourceId':s,'locator':S[s].get('evidence') or S[s]['title'],'supports':summary+' '+scope,'reviewStatus':'pending'} for s in src]}
 d['units'].append(u);U[i]=u;placement={'unitId':i,'parentId':parent or None,'state':'provisional' if parent else 'unresolved','role':'family_member' if semantic=='c' else 'system_role','rationale':scope+' 作为本轮候选导航位置，不排斥其他分类。','sourceIds':src,'reviewStatus':'pending'};P[i]=placement;d['placements'].append(placement)
 if semantic=='c':
  r={'id':f'R{seq:03d}','source':i,'target':parent,'predicate':'属于该技术类别或家族','family':'Classification','scope':scope,'sourceIds':src,'evidenceState':'supported','reviewStatus':'pending','necessity':'within_stated_definition','evidence':[{'sourceId':s,'locator':S[s].get('evidence') or S[s]['title'],'supports':summary} for s in src]};seq+=1;d['relations'].append(r);newRelations.append(r['id'])
  membership.append({'unitId':i,'parentId':parent,'semanticKind':'classification_reference','relationIds':[r['id']],'sourceIds':[],'reviewStatus':'pending'})
 else:membership.append({'unitId':i,'parentId':parent or None,'semanticKind':'technical_system_role' if parent else 'unplaced_entry','role':kind,'sourceIds':src,'claim':summary,'organizationProposal':True,'reviewStatus':'pending'})
# 补必要的已知类别事实，成员记录只引用一次语义来源。
for source,target,sid in [('SU005','cluster-methods','SKCLUSTER'),('svd','matrix-decompositions','LINALG')]:
    r={'id':f'R{seq:03d}','source':source,'target':target,'predicate':'属于该方法类别','family':'Classification','scope':'限定当前明确技术身份；不从导航位置推断','sourceIds':[sid],'evidenceState':'supported','reviewStatus':'pending','necessity':'within_stated_definition','evidence':[{'sourceId':sid,'locator':S[sid].get('evidence') or S[sid]['title'],'supports':U[source]['summary']}]}
    seq+=1;d['relations'].append(r);newRelations.append(r['id'])
U['tool-calling']['aliases']=['Function Calling（本轮工具请求语境）']

# 只在实际出现成员后建立整体；子体系不被虚构成同类算法。
children={i:[] for i in U}
for i,p in P.items():
 if p['parentId'] is not None:assert p['parentId'] in U,(i,p['parentId']);children[p['parentId']].append(i)
# 成熟领域/家族及体系角色是组织依据；不从导航自动生成分类边。
for i,kids in children.items():
 if kids and 'aggregation' not in U[i]:U[i]['aggregation']={'basisKind':'technical_family' if i in ['naive-bayes','normalizing-flows','quasi-newton'] else 'technical_system','basis':U[i]['summary'],'dimension':'逐项标记类别成员、体系角色或具体实现，不假定互斥分类。','coverage':U[i]['scope'],'exclusion':'同场景使用不自动纳入；不从空间包含推导分类或依赖。','gap':'本轮为代表性广度，核心样本深建及边界待R4-B/C。','reviewStatus':'pending'}
# 有明确理由的局部向上组织；不建立AI总根。
adjustments=[]
def move(i,parent,reason):
 prior=P[i]['parentId'];P[i].update(parentId=parent,state='provisional',rationale=reason)
 adjustments.append({'unitId':i,'oldParentId':prior,'newParentId':parent,'reason':reason,'reviewStatus':'pending'})
move('language-modeling','SU066','语言建模作为自然语言处理中的局部技术体系；任务/模型/目标角色分别记录，非语言学全体系。')
move('vision','computer-vision','保留原视觉任务身份，向上组织为计算机视觉局部领域；具体模型与任务混排问题留B审核。')
move('SU024','tokenization','BPE作为子词方法进入分词体系，不改变其在语言建模中的作用事实。')
move('SU005','cluster-methods','k-means以明确聚类类别进入中间聚合，不复制原身份。')
move('svd','matrix-decompositions','SVD归入明确矩阵分解类别，跨领域关系仍保留。')
move('react','llm-agent-methods','ReAct作为语言模型驱动交互的具体方法，原技术关系保留，不把所有Agent等同ReAct。')
# 补充上列移动产生的成员，统一从单一placement计算。
children={i:[] for i in U}
for i,p in P.items():
 if p['parentId']:children[p['parentId']].append(i)
for i,u in U.items():
 if children[i] and 'aggregation' not in u:
  u['aggregation']={'basisKind':'mature_domain','basis':u['summary'],'dimension':'领域内任务与方法角色','coverage':u['scope'],'exclusion':'不从导航推断所有成员属于同一类型','gap':'领域内部深建仍待B阶段','reviewStatus':'pending'}
 if 'aggregation' in u:
  a=u['aggregation'];a.update(memberIds=children[i],candidateParentId=P[i]['parentId'],externalRelationIds=[r['id'] for r in d['relations'] if (r['source'] in [i]+children[i]) != (r['target'] in [i]+children[i])])
 u['candidateMemberships']=[{'parentId':P[i]['parentId'],'status':P[i]['state'],'rationale':P[i]['rationale']}]
 u['construction']={'internalStructure':'partial' if children[i] else 'not_built','coverageLevel':'r4b_priority' if i in ['nn','ir','linear-algebra','probability','calculus','opt','numerical-computation','data-structures','SU064'] else 'local_outline' if children[i] else 'representative_entry','scope':u['scope'],'reviewStatus':'pending','permanentlyAtomic':False}
# 现有导航成员只引用确实存在的分类/组成事实，未有明确事实则保留导航角色，留后续审核。
for i in oldIds:
 parent=P[i]['parentId'];rels=[r['id'] for r in d['relations'] if (r['source']==i and r['target']==parent and r['family']=='Classification') or (r['source']==parent and r['target']==i and r['family']=='Composition')]
 membership.append({'unitId':i,'parentId':parent,'semanticKind':'explicit_fact_reference' if rels else 'navigation_only_pending_semantic_review','relationIds':rels,'sourceIds':[] if rels else P[i]['sourceIds'],'reviewStatus':'pending','note':'不从placement反推分类；已有语义只引用原关系ID。'})
d['membershipAssertions']=membership;d['organizationAdjustmentsR4A']=adjustments;d['newRelationIdsR4A']=newRelations
d['unitChanges']=[{'unitId':i,'action':'reactivated' if i in ['SU065','SU066'] else 'created','reason':U[i]['summary'],'reviewStatus':'pending'} for i in U if i not in oldIds]+[{'unitId':a['unitId'],'action':'placement_revised','reason':a['reason'],'reviewStatus':'pending'} for a in adjustments]
d['roots']=[i for i,p in P.items() if p['parentId'] is None and 'aggregation' in U[i]];d['sharedUnits']=[i for i,p in P.items() if p['parentId'] is None and 'aggregation' not in U[i]]
for c in d['coverage']:c['unitIds']=[i for i,u in U.items() if c['direction'] in u['coverageTags']];c['status']='partial_r4a'
d['coverage'].append({'direction':'相邻数据技术','unitIds':[i for i,u in U.items() if '相邻数据技术' in u['coverageTags']],'gap':'仅关系/向量系统代表；事务、存储、分布式数据管理未展开。','status':'representative_entry','isSpatialClassification':False})
for c in d['conflicts']:
 if c['id']=='C01':c['currentHandling']='R4-A继续按有依据局部向上组织，根入口数量由roots统计，不以其推导AI一级分类。'
d['evidenceLimitations']+=['R4-A继承来源不重新逐页抓取；新增来源按摘要/对应教材或官方说明核对身份和范围，不进行性能验证。','IR书和Princeton部分页面直开失败；使用已留存研究/同站索引核对，相关条目仍待用户审核。','R4-A只补结构性事实，不代表已执行R4-C对237条既有关系的全面审计。']
gaps={
'传统机器学习':'补概率分类、GP回归、GMM与聚类中间层；核方法/校准、密度估计及泛化边界仍待B/C。',
'神经网络架构':'CNN补AlexNet/VGG/GoogLeNet/DenseNet/MobileNet/U-Net，RNN补双向结构；架构、模型实例及内部机制仍须核心深建。',
'计算机制':'补交叉注意力、因果掩码、逐位置前馈、RoPE与RMSNorm；计算路线及数学支撑留C。',
'表示学习':'补对比学习、NMF与seq2seq身份；表示过程/产物、多模态边界及相邻归属待审。',
'语言建模':'恢复NLP入口并组织语言建模、分词与任务，新增语音浅入口；模型家族与解码目标仍薄，不是完整NLP树。',
'视觉感知':'新计算机视觉上级、分类/实例分割及Mask R-CNN样本；跟踪、几何视觉、完整检测体系未建设。',
'生成模型':'补RealNVP/流模型与得分SDE路线；得分与扩散交叉关系、采样细节及评价仍缺。',
'强化学习':'补SARSA/TD与SAC/TD3；多维分类、离线/模型式学习与探索仍不足。',
'知识表示':'补RDF/OWL2及语义Web局部体系；不将全部KG限定为RDF，逻辑推理和本体细节仍薄。',
'搜索求解':'补约束回溯和弧一致性方法；CSP问题与算法角色区分，复杂度和启发式仍待C。',
'规划决策':'补经典规划、动作表示和前向/回归规划；恢复Agent及有限控制/LLM方法入口，不声称完整Agent系统。',
'训练适配':'补知识蒸馏；适配分类、偏好优化交叉与量化训练界限仍待B/C。',
'信息检索':'补查询反馈、学习稀疏/后期交互、PQ、Faiss与评估；混合检索、学习排序、协议与实际RAG协作仍需B/C。',
'数值优化':'补动量/AdaGrad/RMSProp及拟Newton中间层；适用条件、曲率概念与约束优化仍待审。',
'基础支撑':'线代补矩阵分解/对象/秩，概率补分布/统计量，微分/数值补Jacobian/前向AD/条件性；仅服务选定场景，不建设完整数学。',
'工程框架':'补编译、混合精度、KV缓存、分布式训练和DDP；执行依赖、并行模型、调度及硬件体系仍薄。',
'数据结构':'补BST与散列表，已有搜索结构仍保留；复杂度/实现条件与算法联系留C。'}
for c in d['coverage']:c['gap']=gaps.get(c['direction'],c['gap'])
for f in d['foundationSystems']:
    root=f.get('rootId') or f.get('unitId')
    if root in U:
        out=[]
        def walk(i):
            out.append(i)
            for child in children[i]:walk(child)
        walk(root);f['unitIds']=out

(BASE/'structure.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
print('units',len(U),'new',len(U)-len(oldIds),'expandable',sum('aggregation'in u for u in U.values()),'relations',len(d['relations']))
