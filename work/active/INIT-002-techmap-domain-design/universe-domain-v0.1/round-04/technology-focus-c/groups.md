# C · 每个展开整体与两版直接成员

按实际树顺序复读。— 表示该版没有这个空间整体；“未展开”表示有其身份但没有直接子项。

## 数据管理 · data-management

管理和复用数据，有哪些关键技术选择？

- A　数据建模、数据库查询语言、数据库管理系统、数据库存储、数据库查询处理、事务管理、分布式数据库、数据集成、分析数据架构、联机分析处理、数据流处理、数据治理、数据生命周期管理、数据安全管理、元数据管理、数据质量管理、主数据管理、参考数据管理
- B　数据建模、数据库查询语言、数据库管理系统、数据集成、分析数据架构、数据流处理、主数据管理、元数据管理、数据质量管理、数据治理
- C　数据建模、数据库管理系统、数据库存储引擎、数据库查询语言、数据集成、分布式数据处理、分析数据架构、列式文件格式、开放表格式、数据目录、数据质量验证

模型和语言规定表达，系统、引擎和集成技术承载管理与计算，分析架构与格式决定共享边界，目录和验证工具支撑可用性。

治理职责、执行步骤没有并入同层。目录和列式格式比 DBMS 窄，但有独立可比较的技术。若仍像目录，应复查技术决策边界，不能按数量分桶。

## 数据建模 · data-modeling

如何表达对象、连接和分析粒度？

- A　实体联系模型、关系模型、文档数据模型、属性图模型
- B　实体联系模型、关系模型、文档数据模型、属性图模型、维度建模
- C　实体联系模型、关系模型、文档数据模型、属性图模型、维度建模

保留概念、逻辑和维度建模的不同抽象。

不按产品建一套模型；维度建模跨越模式与仓库设计，位置待审。

## 关系模型 · relational-model

关系上的计算、约束和设计怎样相互解释？

- A　关系代数、函数依赖、关系规范化
- B　关系代数、函数依赖、关系规范化
- C　关系代数、函数依赖、关系规范化

三者围绕同一形式对象，代数保证运算的表达能力，依赖为规范化提供依据。

这一层的理论本身值得比较。继续进入每种范式时已主要在解释设计条件，改由卡片承载。

## 数据库管理系统 · dbms

先比较系统对使用者公开的数据抽象和访问契约。

- A　关系数据库系统、键值数据库系统、文档数据库系统、宽列数据库系统、图数据库系统、向量数据库系统
- B　关系数据库系统、键值数据库系统、文档数据库系统、宽列数据库系统、图数据库系统、向量数据库系统
- C　关系数据库系统、键值数据库系统、文档数据库系统、宽列数据库系统、图数据库系统、向量数据库系统、时间序列数据库

每类选择至少有可对照的具体技术，事务强度和部署方式在产品中解释。

不另建 NoSQL 兜底。时序、向量和多模型产品可与其他类别重叠。

## 关系数据库系统 · relational-databases

同样面向关系表，系统的运行边界有哪些差异？

- A　PostgreSQL、DuckDB
- B　PostgreSQL、MySQL、SQLite、DuckDB、Spanner
- C　PostgreSQL、MySQL、SQLite、DuckDB、Spanner

从客户端服务到进程内引擎、跨地域事务。SQLite 与 DuckDB 都可嵌入，分析取向并不相同。

Spanner 只取关系接口视角，保留多模型与分布式语义。存储引擎不列为产品同级。

## 键值数据库系统 · kv-db

按键访问时，用户交给系统的值和分区责任有何不同？

- A　Redis
- B　Redis
- C　Redis、Amazon DynamoDB

Redis 提供类型操作，DynamoDB 强调分区键和托管访问。

DynamoDB 也支持文档，选择键是本地比较取舍，普通散列表排除。

## 文档数据库系统 · document-db

嵌套文档怎样暴露给查询和读写？

- A　MongoDB
- B　MongoDB
- C　MongoDB、Couchbase Server

两者都有字段查询，比较文档集合与可直接按键访问的 JSON 文档。

Couchbase 的键值能力不复制到相邻入口。

## 宽列数据库系统 · wide-column-db

宽列系统怎样定位数据？

- A　Bigtable
- B　Bigtable、Apache Cassandra
- C　Bigtable、Apache Cassandra

按行键范围与按分区组织进行比较。

宽列寻址不同于列式文件，Bigtable 限定原始论文系统。

## 图数据库系统 · graph-db

怎样管理可直接遍历的图？

- A　Neo4j
- B　Neo4j
- C　Neo4j、Amazon Neptune

比较以属性图为核心的系统与兼容 RDF 和属性图的托管系统。

不是任意使用图算法的软件。语义 Web 的 RDF 身份留在原位。

## 向量数据库系统 · vector-databases

哪些系统同时管理向量、记录和过滤查询？

- A　Qdrant
- B　Qdrant
- C　Qdrant、Milvus

比较点与载荷、集合与向量字段。

不把独立搜索库或 HNSW 收进产品组。

## 时间序列数据库 · timeseries-db

时间在数据组织中扮演什么角色？

- A　—
- B　—
- C　InfluxDB、QuestDB

比较以时间点记录测量和以指定时间戳组织表的两种系统。

有日期列的普通数据库不自动进入。

## 数据库存储引擎 · storage-engines

哪些实现能独立承担持久读写？

- A　—
- B　—
- C　InnoDB、WiredTiger、RocksDB

比较面向关系事务、文档存储及嵌入式键值访问的引擎。

它们有可辨别的引擎身份。索引和缓存只是其中的技术，边界与键值系统交叉。

## 数据库查询语言 · db-languages

如何以语言表达查询？

- A　SQL、Cypher
- B　SQL、Cypher
- C　SQL、Cypher、SPARQL

比较表运算、属性图路径、RDF 图模式。

语法步骤和产品方言留在内部，未把 RDF 迁入此处。

## 数据集成 · data-integration

用哪些实际技术交付跨源数据？

- A　模式匹配、模式映射、实体解析、数据虚拟化、ETL、ELT、变更数据捕获
- B　模式映射、实体解析、数据虚拟化、ETL、ELT、变更数据捕获
- C　Airbyte、Apache NiFi、AWS Glue、Debezium、Flink CDC

比较连接器同步、数据流路由、托管集成和增量捕获。Debezium 与 Flink CDC 可直接对照。

差异在交付方式与边界，并非所有工具互为替代。没有以 ETL 等执行次序作为父级。

## 分布式数据处理 · distributed-processing

如何把计算分摊到多个执行者？

- A　—
- B　—
- C　Apache Spark、Apache Flink、Trino、Kafka Streams

统一批流引擎、状态流引擎、分布式 SQL 与嵌入式流处理库提供不同的执行契约。

Kafka Streams 是应用内库，不能称为独立集群。Beam 是编程模型，不能按同一执行语义硬塞进来。

## 分析数据架构 · analytics-architecture

分析数据由什么架构组织？

- A　数据仓库、数据湖、数据湖仓、开放表格式
- B　数据仓库、数据湖、数据湖仓、开放表格式
- C　数据仓库、数据湖、数据湖仓

仓库、湖、湖仓能围绕持久管理和共享表语义比较。

去掉表格式这一不同角色，湖仓不独占任何表协议。数据湖不按对象存储品牌填充。

## 数据仓库 · data-warehouse

哪些系统把仓库能力作为服务交付？

- A　维度建模
- B　BigQuery、Amazon Redshift
- C　BigQuery、Amazon Redshift

分别考察计算存储分离与并行分析。

两种特性不互斥，保留云端样本偏差。更宽的平台需单独消歧。

## 列式文件格式 · columnar-formats

同一文件内如何定位一组列？

- A　—
- B　—
- C　Apache Parquet、Apache ORC

比较行组和列块与条带和流的组织。

排除管理整表快照的协议。行式容器格式不为对称强行建层。

## 开放表格式 · open-table-formats

跨文件怎样表达表版本和数据更新？

- A　Apache Iceberg、Delta表协议
- B　Apache Iceberg、Delta表协议
- C　Apache Iceberg、Delta表协议、Hudi 表格式

比较清单快照、日志动作、时间线与文件组。

Hudi 限表层契约，不把全套处理框架归入格式。

## 数据目录 · data-catalog

哪些实际系统能登记、查找和理解数据资产？

- A　DCAT
- B　未展开
- C　DataHub、OpenMetadata、AWS Glue Data Catalog

比较面向发现协作的目录平台与引擎可访问的技术目录。

DCAT 描述交换方式，血缘可辅助理解，不与目录产品混列。治理平台角色待审。

## 数据质量验证 · data-validation

如何让数据要求可执行、可复查？

- A　—
- B　—
- C　GX Core、Deequ、Soda Core

对照预期集合、分布式约束计算与声明式检查。

限定质量验证而非整个质量管理，清洗和业务裁决不在本组。

