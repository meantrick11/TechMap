# B · 数据管理实际聚合树

[A 实树](tree-a.md) · [逐层审核](groups.md) · [去向](changes.md)

＋ 为本轮新增，↗ 为相对 A 路径变化。

~~~text
数据管理（领域 · data-management）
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
│   ├── 属性图模型（数据模型 · property-graph-model）
│   └── 维度建模（方法体系 · dimensional-modeling）↗
│       ├── 星型模式（模式 · star-schema）↗
│       └── 缓慢变化维（方法族 · scd）↗
├── 数据库查询语言（语言体系 · db-languages）
│   ├── SQL（语言 · sql）
│   └── Cypher（语言 · cypher）
├── 数据库管理系统（系统类别 · dbms）
│   ├── 关系数据库系统（系统类别 · relational-databases）
│   │   ├── PostgreSQL（产品 · postgresql）
│   │   ├── MySQL（产品 · mysql）＋
│   │   ├── SQLite（数据库引擎 · sqlite）＋
│   │   ├── DuckDB（产品 · duckdb）
│   │   └── Spanner（具体系统 · spanner）↗
│   ├── 键值数据库系统（系统类别 · kv-db）
│   │   └── Redis（产品 · redis）
│   ├── 文档数据库系统（系统类别 · document-db）
│   │   └── MongoDB（产品 · mongodb）
│   ├── 宽列数据库系统（系统类别 · wide-column-db）
│   │   ├── Bigtable（论文系统 · bigtable）
│   │   └── Apache Cassandra（产品 · cassandra）＋
│   ├── 图数据库系统（系统类别 · graph-db）
│   │   └── Neo4j（产品 · neo4j）
│   └── 向量数据库系统（系统类别 · vector-databases）
│       └── Qdrant（产品 · qdrant）
├── 数据集成（体系 · data-integration）
│   ├── 模式映射（形式机制 · schema-mapping）
│   ├── 实体解析（技术体系 · entity-resolution）
│   ├── 数据虚拟化（技术路线 · data-virtualization）
│   ├── ETL（集成模式 · etl）
│   ├── ELT（集成模式 · elt）
│   └── 变更数据捕获（机制体系 · cdc）
│       └── Debezium（工具 · debezium）＋
├── 分析数据架构（架构体系 · analytics-architecture）
│   ├── 数据仓库（架构 · data-warehouse）
│   │   ├── BigQuery（托管仓库 · bigquery）＋
│   │   └── Amazon Redshift（托管仓库 · redshift）＋
│   ├── 数据湖（架构 · data-lake）
│   ├── 数据湖仓（架构 · lakehouse）
│   └── 开放表格式（格式体系 · open-table-formats）
│       ├── Apache Iceberg（表格式 · iceberg）
│       └── Delta表协议（表协议 · delta-protocol）
├── 数据流处理（技术体系 · stream-processing）
│   ├── Apache Flink（执行引擎 · flink）＋
│   └── Kafka Streams（客户端库 · kafka-streams）＋
├── 主数据管理（体系 · mdm）
├── 元数据管理（体系 · metadata-management）
│   ├── 数据目录（体系 · data-catalog）
│   └── 数据溯源（来源描述体系 · data-provenance）
├── 数据质量管理（体系 · data-quality）
│   ├── 数据剖析（方法体系 · data-profiling）
│   ├── 数据质量度量（方法体系 · dq-measurement）
│   └── 数据清洗（方法体系 · data-cleansing）
└── 数据治理（治理体系 · data-governance）
~~~
