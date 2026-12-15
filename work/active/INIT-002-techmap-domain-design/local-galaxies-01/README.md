# 局部知识星系结构试验 01

本轮已实际建立五个独立局部星系。共 52 个知识单元，其中 20 个可展开；52 条位置记录、25 条语义关系、7 项未解决组织问题。它们不是同层的五个 AI 一级分类，不要求共同上级。

直接打开 [交互审核页](review.html)，可离线使用。三角控制递归展开/塌缩，名称打开身份、范围、聚合依据、归属和关系。支持搜索、星系筛选、关系家族筛选与底层关系投影明细。页面是组织审核工具，不是新的 3D 产品原型。

## 实际组织

以下为 structure.json 的当前结构摘录；修改数据后应同步此摘录。每个编号代表一个身份，聚合自身也使用同一知识单元记录。此处的父子表示试验导航结构，不自动推导 IS_A。

```text
- 信息检索 [ir]
  - 向量近邻检索技术 [ir-vector]
    - Flat（原向量穷举近邻搜索） [flat]
    - IVF（向量分区倒排检索） [ivf]
    - LSH（近邻检索中的局部敏感哈希） [lsh]
    - Hierarchical Navigable Small World（HNSW） [SU050]
  - 词项索引技术 [ir-term]
    - Inverted Index（倒排索引） [SU046]
      - 位置倒排索引 [positional-index]
  - 文本表示 [ir-representation]
    - Bag of Words（词袋表示） [bag-of-words]
    - TF-IDF [SU047]
  - 相关性评分 [ir-score]
    - BM25 [SU048]
    - Query Likelihood（查询似然评分） [query-likelihood]
- 神经网络架构 [nn]
  - Multilayer Perceptron（MLP） [SU015]
  - Convolutional Neural Network（CNN） [SU016]
  - Recurrent Neural Network（RNN） [SU017]
    - Long Short-Term Memory（LSTM） [SU018]
    - GRU（门控循环单元） [gru]
  - Transformer（2017 原始架构） [SU019]
    - Multi-Head Attention（多头注意力） [SU022]
      - Scaled Dot-Product Attention [SU020]
    - Positional Encoding（Transformer 位置编码） [SU023]
    - Layer Normalization（层归一化） [SU053]
- 数值优化 [opt]
  - 一阶更新方法 [opt-first]
    - Gradient Descent（梯度下降） [SU010]
    - Stochastic Gradient Descent（SGD） [SU011]
    - Adam [SU012]
  - 二阶更新方法 [opt-second]
    - Newton法（无约束优化） [newton]
- 搜索算法 [search]
  - 无启发式路径搜索 [search-uninformed]
    - Breadth-First Search（BFS，广度优先搜索） [SU029]
    - Depth-First Search（DFS，深度优先搜索） [SU030]
    - Uniform-Cost Search（一致代价搜索） [SU031]
  - 启发式路径搜索 [search-informed]
    - A* [SU032]
    - Greedy Best-First Search（贪心最佳优先搜索） [greedy-search]
  - Monte Carlo Tree Search（MCTS） [SU034]
- 概率图模型 [pgm]
  - 模型与分解表示 [pgm-models]
    - Bayesian Network（贝叶斯网络） [SU041]
      - Hidden Markov Model（HMM） [SU042]
    - Markov Random Field（马尔可夫随机场） [mrf]
    - Factor Graph（因子图） [factor-graph]
  - 概率推断算法 [pgm-inference]
    - Variable Elimination（概率推断的变量消元） [SU043]
```

余弦相似度（SU049）与反向传播（SU013）作为共享单元独立保留，默认归属暂未确定。Embedding、RAG、Agent 只登记为后续组织问题，本轮不强行安放。

## 数据与使用

[structure.json](structure.json) 是唯一可编辑数据源；[review.html](review.html) 是生成快照。修改 JSON 后在仓库根目录执行：

```powershell
python -X utf8 work/active/INIT-002-techmap-domain-design/local-galaxies-01/build.py
```

无需安装依赖、运行服务器或连接外部服务；来源链接需联网打开。生成器先检查身份、循环、引用、聚合边界与试验状态，再由 [页面模板](review.template.html) 生成单文件审核页。它不写入 universe-01 或 universe-02 数据。

| 数据字段 | 含义 |
|---|---|
| schemaVersion / status / date / decision / reviewStatus | 本轮试验格式、状态、建设日期和 D021 依据；不是产品持久化接口 |
| roots | 五个已建设局部星系的入口，上级都未定；不是整套宇宙的根分类 |
| sharedUnits | 有独立身份和关系、但默认归属暂未定的共享单元 |
| units | 稳定 ID、名称、类型、定义、范围、来源与可选 seedRef；有 aggregation 时可展开 |
| units.aggregation | 组织依据、维度、覆盖和排除边界；不是独立于原单元的第二身份 |
| placements | 每个单元一条本轮默认位置：parentId、state、角色、理由、来源和审核状态 |
| relations | 两端、具体谓词、关系家族、适用范围、证据状态与来源；与展示包含分离 |
| conflicts | 未决问题、受影响单元、当前处理和后续复查条件；不把待定关系冒充事实 |
| sources | 来源 ID、标题、URL、证据用途；来源支持技术定义，不代替产品聚合判决 |

`placements.state` 为 `selected`（试验内已选定）、`provisional`（临时放置，有待解决冲突）或 `unresolved`（上级未定，parentId 为 null）。所有 `reviewStatus` 都是 `pending`，不能理解为用户已经正式批准。`relations.evidenceState=supported` 表示技术陈述有来源支持，仍待用户审核；没有把尚未解决的跨域假设写成已成立关系。

本轮唯一默认父级是用于展开/塌缩的试验导航选择，不限制长期多重分类。52 个单元包含 5 个领域/类别入口及其他聚合；不会将“52”冒充新增的具体技术数量。来源中 IR 页面部分直开失败，已用同站搜索索引和作者整书内容核对。

## 关键取舍

- 信息检索可作为成熟领域先建立；四个子聚合按技术体系角色组织，不要求都是同一种算法类型。
- Flat 是精确扫描基线；IVF、LSH、HNSW 具有不同机制和精确性条件，不能统一标成无条件近似或精确。LSH 不限某个库实现。
- 架构家族与原始 Transformer 可同时有认知价值；变体、成员、内部机制分别标注。共享机制暂放，不创建重复身份。
- 一阶/二阶按更新所用信息区分，Adam 的梯度二阶矩不等于使用 Hessian。
- 概率图模型中的模型、分解表示与推断算法按角色组织；因子图不是与有向/无向模型互斥的第三种分布族。
- 局部只含一个已建设成员的分支保留覆盖限制，不代表完整分类；以后有认知收益再扩充，不按数量凑节点。

## 验证与边界

结构验证：52 个唯一身份、无包含循环、全部单元有明确位置状态、所有聚合可展开、所有关系端点/来源可解析，均通过。

浏览器实际操作通过 8 项检查，见 [机器记录](browser-checks.json)：入口数量、全部展开、局部筛选、搜索跨域定位、塌缩保持身份、四层递归定位、关系家族筛选和观察不改变身份。截图见 [信息检索局部](review-ir.png)。

这只证明试验数据和审核交互可用，不证明分类正确性或用户认知收益。最终准入、永久主位置和全宇宙分类仍待用户审核。最先可审核信息检索四个环节及其成员，再审核其余局部星系；跨域冲突登记在 JSON 和页面中，不阻塞局部评审。
