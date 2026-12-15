# 数据管理 C · 技术认知主体第一版验证

**[打开四样本 A/B/C Demo](space.html) · [C 完整实树](tree.md) · [逐层组织依据](groups.md) · [三版身份对照](ledger.md)**

[权威认知审核及改动](audit.md) · [领域范围与建设前候选](scope.md) · [三个样板反向审核](reverse.md) · [A 树](../direct-members-ab/tree-a.md) · [B 树](../direct-members-ab/tree-b.md) · [原始 A/B Demo](../direct-members-ab/space.html)

**试放待审，2026-12-12。** 这次改变最明显的地方是，进入数据管理以后，能分清哪些对象是用户可以直接选择和比较的系统、引擎、语言、架构、格式或基础模型，哪些知识用来解释它们。C 对系统及技术协议的比较支持更充分；沿着并发、查询执行或治理实践系统学习时，A 仍比 C 连贯。未进行目标用户实验，不据此批准 C。

## 如何对照

页面默认停在 C 的数据管理。顶栏点 A、B、C 可切换。同一 ID 尽量保留焦点，转为内部说明时展开卡片，另一版没有该身份时退到切换前路径中可用的共同上级，直接切回可复原。点「查看变化」可按 C 处置筛选，搜索名称、别名、ID 或路径，并从每行跳到各版的真实位置。返回演示入口可进入原三个样本。共同入口与版本开关均不计作知识身份。

|建议在页面做的比较|审核问题|
|---|---|
|C → 数据库管理系统 → 向量数据库系统；切 B 再切 C|Qdrant 和 Milvus 能否说明产品所管理的记录？HNSW 的正确入口仍在信息检索。|
|搜索 MySQL、InnoDB、RocksDB，再查 LSM 树|是否能分开服务、引擎和存储结构？独立引擎是否值得和 DBMS 分立？|
|C → 列式文件格式 → Parquet；再到开放表格式 → Iceberg|能否回答一个文件里的列在哪里，哪些文件共同组成某次提交的表？|
|从 B 的数据流处理进入 Flink，再切 A、C|同一主题在 A 比较窗口和水位线，在 B 比较引擎和库，在 C 跨批流与分布式查询比较执行技术。窗口和水位线可搜回。|
|搜索 3NF、MVCC、2PC、OLAP|分别检查理论卡片、跨产品机制示例、暂缓的协议和未定的问题体系。哪些值得恢复空间路径？|
|进入数据目录与数据质量验证；切回 B|能否意识到具体工具只覆盖治理中的部分技术问题？管理责任、术语和数据修复仍需在更宽范围中理解。|

## 为什么根层换了主体

A 的 18 项主要回答“数据管理要研究什么”，B 的 10 项减少了内部技术分支，但仍在按专业职责找位置。C 的 11 项从数据的表达、持久化、计算、共享与可信使用中识别可独立探索的技术体系。下面分行是为了对照，页面没有这些分组层。

|C 的实际直接成员|与 A/B 的关键差异|
|---|---|
|数据建模、数据库查询语言|保留基础抽象和可独立掌握的语言。关系代数、函数依赖、关系规范化仍同属关系模型。第三、第四范式与 BCNF 在规范化内对读。补入 SPARQL，与 SQL、Cypher 比较表达对象。|
|数据库管理系统、数据库存储引擎|从 A/B 的系统入口继续研究每类契约，补入时序数据库，以及 DynamoDB、Couchbase、Neptune、Milvus 等不同实物。另建可独立识别的存储引擎体系。它和 A 的“数据库存储”所指不同，原知识未改名。|
|数据集成、分布式数据处理|集成直接比较 Airbyte、NiFi、Glue、Debezium 和 Flink CDC。执行技术比较 Spark、Flink、Trino 和 Kafka Streams。ETL、ELT、CDC、流处理不再按所有可能的用途复制技术。分布式数据处理并非流处理的新名字。|
|分析数据架构、列式文件格式、开放表格式|架构只比较仓库、湖和湖仓。把开放表格式从架构下独立出来，Iceberg、Delta 表协议随原组移动，补入 Hudi 的表层契约。文件内部格式另由 Parquet 与 ORC 对照。|
|数据目录、数据质量验证|目录平台与技术目录能定位具体工具。质量验证只比较自动校验技术，不能代替全部质量管理。治理、生命周期和主数据在领域卡片保留背景，不把管理责任直接改称技术类别。|

**三组最能检验本轮判断的局部结构**　DBMS 的类别先按主要访问契约选，再在每类内比较不同技术。分析数据架构排除了开放表格式这一种原本合理的组成角色，保留了三个架构的共同问题。关系模型保留一组理论对象，避免把技术优先简化为软件名单。[21 个展开集合](groups.md)逐项给出三版成员、主线和排除边界。

## 研究来源与覆盖

[原全域研究](../entity-aggregation-dm/research.md)继续提供专业问题和理论背景。[本轮新增技术输入](new.txt)给出名称、范围、原理、反例和来源键，[来源映射](sources.json)保存本轮查阅的资料链接，[逐项表](ledger.md)合并历史和本轮出处。材料说明技术是什么，路径仍是试验选择。

- 数据库类别的反例来自 [DynamoDB 的主键](https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/HowItWorks.CoreComponents.html)、[Couchbase 的键和文档](https://docs.couchbase.com/server/current/learn/data/data.html)与 [Neptune 的图接口](https://docs.aws.amazon.com/neptune/latest/userguide/get-started-access-graph.html)。一款系统有多种接口，不能依此重复建点。RocksDB 可称嵌入式键值存储，也可从[存储引擎边界](https://rocksdb.org/docs/support/faq)理解，暂选后者。
- [Flink CDC](https://nightlies.apache.org/flink/flink-cdc-docs-release-3.0/) 解决源端变化交付，[Flink](https://flink.apache.org/what-is-flink/flink-architecture/) 承担计算。两者分开有技术依据。[Beam](https://beam.apache.org/documentation/) 的模型与 Runner 要分别判断，不能把整个 Beam 当成同一种执行引擎。[dbt](https://docs.getdbt.com/docs/introduction) 面向转换模型，未因常和集成管道协作就放进搬运工具。两者暂缓独立建设。
- [Parquet](https://parquet.apache.org/docs/concepts/) 和 [ORC](https://orc.apache.org/specification/ORCv1/) 可比较列块和条带。[Avro](https://avro.apache.org/docs/1.11.4/specification/) 还有模式与序列化语义，不能塞入列式文件。[Hudi](https://hudi.apache.org/docs/concepts/) 限定表类型、时间线和文件组，与完整产品分开。数据交换格式的其他分支尚未建成。
- [DataHub](https://docs.datahub.com/)、[OpenMetadata](https://docs.open-metadata.org/v1.12.x/how-to-guides/data-discovery/discover) 与 [Glue Data Catalog](https://docs.aws.amazon.com/glue/latest/dg/catalog-and-crawler.html) 从资产发现和技术目录切入。[OpenLineage](https://openlineage.io/getting-started/) 给出作业、运行、数据集的交换语义，不能用作目录产品。血缘采集与标准体系待审。质量验证覆盖预期集合、Spark 约束和声明式检查，尚缺对数据修复工具及持续观测系统的专题比较。
- **明确缺口**。主数据、参考数据、数据保护、备份恢复、联机分析、空间数据库、流式数据库、数据编排和面向机器学习的数据管理技术均未系统覆盖。仓库代表偏云端。即使这些主题已经出现在卡片或旧表中，也不应记作技术体系已充分建设。

## 身份账与实际代价

A 105 项，B 65 项，C 75 项。C 复用 45 个既有空间身份、增加 30 个候选；历史 113 项与新候选共 143 个 ID 全部可追溯。相对 B，27 项保留位置和成员，11 项调整直接成员，7 项改变路径。其余历史知识分为内部表达 39、归属待审 7、暂缓 21、跨域参照 1。跨域参照这一处置指学习型索引暂不入 C，保留其 A 身份，并可另查 MLP；共享知识实际复用远不止一项。

- 开放表格式连同两个旧成员共三条路径变化，另外四项是数据目录、Debezium、Flink 和 Kafka Streams。原始 A、B 的路径由各自快照保存。原类别引用 R269、R270 仍在原材料，不随卡片增加或改写。
- C 复用数据结构的 B+ Tree、布隆过滤器、图等，复用信息检索的 HNSW、词项倒排及向量检索语境，保留神经网络的 MLP、GIN。pg-gin 和 gin 沿用不同 ID 和出处。RDF 沿用外部身份 rdf。文本提及与原搜索提供引导，不添加永久关系。
- 带有内部主题的卡片仍可按原名和别名检索。移出骨架不等于借可见性过滤藏起对象，C 的实际成员、卡片归属与暂缓记录分别由 [branch-c.json](branch-c.json) 和 [routes.json](routes.json) 核对。移回 A 可重新沿完整专业路径查看。

## 尚需审核

1. **技术体系的大小不均。** 列式文件格式和数据目录比数据库系统窄，目前值得直接比较的理由是跨系统复用。若使用者先找分析架构，很可能错过文件与表格式。不能据根层数量决定合并。
2. **技术优先可能挤掉重要原理。** 事务、查询优化和并发协议在 C 中的独立路径不足。尤其 2PC 和 2PL 需回到 A 对照。某个技术有单独比较需求时，可恢复原身份的局部体系，不能全靠产品说明代替。三个基础样板的反例见[反向审核](reverse.md)。
3. **系统类别有交叉。** Spanner、Couchbase、RocksDB、Kafka Streams 和 Glue Data Catalog 的另一种本位都成立。对新键值产品、新表协议可局部补入。若出现统一多模型平台，先比较主要契约是否仍能区分原组，证据不足可未定，不新增多份身份。
4. **未验证查找效果。** 快照是同一执行者的不同方案，不能证明跨 Agent 一致性或实际用户更易理解。建议先比较同一技术在三版中怎样进入、退出，再看变化清单。尚未批准成员、位置、迁移或产品基线。

## 复现

打开 space.html 即可离线浏览。构建与回归依赖原工作区的 A/B、A2 和 V2 测试工具。运行 `python -X utf8 build.py`、`node verify.cjs`，Windows 另可运行 `python -X utf8 browser-check.py`。构建只读历史并校验哈希，复用 B 页面的绘制、尺寸、搜索和导航，只扩展版本选择、去向与对照。首次 Edge 回归发现跨版退回使用了 C 路径，已改为按切换前版本定位共同上级。

已核对三版内嵌数据与独立 JSON、全部路径与卡片、逐项跨版往返、旧三样本逐字段一致。Edge 在 1440 × 900 下验证 A/B/C 首层标签、搜索、筛选、内部与暂缓定位、切换复原。自动检查不代替用户审核。
