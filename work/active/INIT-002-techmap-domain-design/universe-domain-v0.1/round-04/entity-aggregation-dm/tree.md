# 数据管理 · 全部试放路径

缩进表示唯一演示路径。类型与 ID 见括号，★ 为历史身份复用。

[统一演示](space.html) · [逐项依据与历史路径](identities.md) · [审核](README.md)

~~~text
数据管理（领域 · data-management）★
├── 数据建模（体系 · data-modeling）
│   ├── 实体联系模型（概念模型 · er-model）
│   ├── 关系模型（数据模型 · relational-model）
│   │   ├── 关系代数（形式体系 · relational-algebra）
│   │   ├── 函数依赖（约束理论 · functional-dependency）
│   │   └── 关系规范化（设计理论 · schema-normalization）
│   │       ├── 第三范式（范式 · third-normal-form）
│   │       ├── BCNF（范式 · bcnf）
│   │       └── 第四范式（范式 · fourth-normal-form）
│   ├── 文档数据模型（数据模型 · document-model）
│   └── 属性图模型（数据模型 · property-graph-model）
├── 数据库查询语言（语言体系 · db-languages）
│   ├── SQL（语言 · sql）
│   └── Cypher（语言 · cypher）
├── 数据库管理系统（系统类别 · dbms）
│   ├── 关系数据库系统（系统类别 · relational-databases）★
│   │   ├── PostgreSQL（产品 · postgresql）★
│   │   └── DuckDB（产品 · duckdb）
│   ├── 键值数据库系统（系统类别 · kv-db）
│   │   └── Redis（产品 · redis）
│   ├── 文档数据库系统（系统类别 · document-db）
│   │   └── MongoDB（产品 · mongodb）
│   ├── 宽列数据库系统（系统类别 · wide-column-db）
│   │   └── Bigtable（论文系统 · bigtable）
│   ├── 图数据库系统（系统类别 · graph-db）
│   │   └── Neo4j（产品 · neo4j）
│   └── 向量数据库系统（系统类别 · vector-databases）★
│       └── Qdrant（产品 · qdrant）★
├── 数据库存储（体系 · db-storage）
│   ├── 记录布局（物理组织 · record-layout）
│   │   ├── 行式存储（布局 · row-store）
│   │   └── 列式存储（布局 · column-store）
│   ├── 数据库缓冲管理（机制体系 · buffer-management）
│   └── 数据库访问方法（技术体系 · db-access）
│       ├── LSM 树（结构族 · lsm-tree）
│       ├── PostgreSQL GIN 索引（访问方法 · pg-gin）
│       └── 学习型索引（索引方法族 · learned-index）
├── 数据库查询处理（体系 · db-query-processing）
│   ├── 查询优化（专门问题 · query-optimization）
│   │   ├── 等价查询改写（方法体系 · query-rewrite）
│   │   └── 基于代价的优化（方法体系 · cost-optimization）
│   │       └── 基数估计（估计问题 · cardinality-estimation）
│   └── 查询执行（技术体系 · query-execution）
│       └── 连接算法（算法体系 · join-algorithms）
│           ├── 嵌套循环连接（算法族 · nested-loop-join）
│           ├── 哈希连接（算法族 · hash-join）
│           └── 归并连接（算法族 · merge-join）
├── 事务管理（体系 · transaction-management）
│   ├── 可串行化（正确性条件 · serializability）
│   ├── 并发控制（体系 · concurrency-control）
│   │   ├── 两阶段锁（协议 · two-phase-locking）
│   │   ├── 多版本并发控制（机制族 · mvcc）
│   │   └── 乐观并发控制（协议族 · optimistic-cc）
│   ├── 快照隔离（隔离语义 · snapshot-isolation）
│   └── 数据库恢复（技术体系 · db-recovery）
│       ├── 预写日志（持久化原则 · wal）
│       └── ARIES（恢复算法 · aries）
├── 分布式数据库（专门领域 · distributed-db）
│   ├── 数据分区（分布机制 · data-partitioning）
│   ├── 数据复制（机制体系 · data-replication）
│   ├── 分布式事务（专门问题 · distributed-transactions）
│   │   └── 两阶段提交（协议 · two-phase-commit）
│   └── Spanner（具体系统 · spanner）
├── 数据集成（体系 · data-integration）
│   ├── 模式匹配（方法体系 · schema-matching）
│   ├── 模式映射（形式机制 · schema-mapping）
│   ├── 实体解析（技术体系 · entity-resolution）
│   │   └── 概率记录链接（方法 · probabilistic-linkage）
│   ├── 数据虚拟化（技术路线 · data-virtualization）
│   ├── ETL（集成模式 · etl）
│   ├── ELT（集成模式 · elt）
│   └── 变更数据捕获（机制体系 · cdc）
├── 分析数据架构（架构体系 · analytics-architecture）
│   ├── 数据仓库（架构 · data-warehouse）
│   │   └── 维度建模（方法体系 · dimensional-modeling）
│   │       ├── 星型模式（模式 · star-schema）
│   │       └── 缓慢变化维（方法族 · scd）
│   ├── 数据湖（架构 · data-lake）
│   ├── 数据湖仓（架构 · lakehouse）
│   └── 开放表格式（格式体系 · open-table-formats）
│       ├── Apache Iceberg（表格式 · iceberg）
│       └── Delta表协议（表协议 · delta-protocol）
├── 联机分析处理（专门体系 · olap）
│   └── 数据立方体（多维模型 · data-cube）
├── 数据流处理（技术体系 · stream-processing）
│   ├── 流窗口（机制族 · stream-windowing）
│   └── 水位线（机制 · watermark）
├── 数据治理（治理体系 · data-governance）
│   └── 数据管护（管理实践 · data-stewardship）
├── 数据生命周期管理（管理体系 · data-lifecycle）
├── 数据安全管理（体系 · data-security）
│   └── 行级安全（访问机制 · row-level-security）
├── 元数据管理（体系 · metadata-management）
│   ├── 数据目录（体系 · data-catalog）
│   │   └── DCAT（词汇规范 · dcat）
│   └── 数据溯源（来源描述体系 · data-provenance）
│       ├── 数据血缘（技术体系 · data-lineage）
│       └── PROV-DM（概念模型 · prov-dm）
├── 数据质量管理（体系 · data-quality）
│   ├── 数据剖析（方法体系 · data-profiling）
│   ├── 数据质量度量（方法体系 · dq-measurement）
│   └── 数据清洗（方法体系 · data-cleansing）
├── 主数据管理（体系 · mdm）
└── 参考数据管理（体系 · reference-data）
~~~
