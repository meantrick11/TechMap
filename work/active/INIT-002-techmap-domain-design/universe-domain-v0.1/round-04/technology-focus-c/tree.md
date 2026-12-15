# C · 数据管理完整实际树

[A](../direct-members-ab/tree-a.md) · [B](../direct-members-ab/tree-b.md) · [对照演示](space.html) · [逐层组织](groups.md) · [全部身份](ledger.md)

＋ 为相对 A/B 新增，↗ 为与 B 路径不同。缩进只表示本次导航。

~~~text
数据管理（领域 · data-management）
├── 数据建模（体系 · data-modeling）
│   ├── 实体联系模型（概念模型 · er-model）
│   ├── 关系模型（数据模型 · relational-model）
│   │   ├── 关系代数（形式体系 · relational-algebra）
│   │   ├── 函数依赖（约束理论 · functional-dependency）
│   │   └── 关系规范化（设计理论 · schema-normalization）
│   ├── 文档数据模型（数据模型 · document-model）
│   ├── 属性图模型（数据模型 · property-graph-model）
│   └── 维度建模（方法体系 · dimensional-modeling）
├── 数据库管理系统（系统类别 · dbms）
│   ├── 关系数据库系统（系统类别 · relational-databases）
│   │   ├── PostgreSQL（产品 · postgresql）
│   │   ├── MySQL（产品 · mysql）
│   │   ├── SQLite（数据库引擎 · sqlite）
│   │   ├── DuckDB（产品 · duckdb）
│   │   └── Spanner（具体系统 · spanner）
│   ├── 键值数据库系统（系统类别 · kv-db）
│   │   ├── Redis（产品 · redis）
│   │   └── Amazon DynamoDB（托管数据库 · dynamodb）＋
│   ├── 文档数据库系统（系统类别 · document-db）
│   │   ├── MongoDB（产品 · mongodb）
│   │   └── Couchbase Server（数据库系统 · couchbase）＋
│   ├── 宽列数据库系统（系统类别 · wide-column-db）
│   │   ├── Bigtable（论文系统 · bigtable）
│   │   └── Apache Cassandra（产品 · cassandra）
│   ├── 图数据库系统（系统类别 · graph-db）
│   │   ├── Neo4j（产品 · neo4j）
│   │   └── Amazon Neptune（托管图数据库 · neptune）＋
│   ├── 向量数据库系统（系统类别 · vector-databases）
│   │   ├── Qdrant（产品 · qdrant）
│   │   └── Milvus（数据库系统 · milvus）＋
│   └── 时间序列数据库（系统类别 · timeseries-db）＋
│       ├── InfluxDB（数据库系统 · influxdb）＋
│       └── QuestDB（数据库系统 · questdb）＋
├── 数据库存储引擎（技术类别 · storage-engines）＋
│   ├── InnoDB（存储引擎 · innodb）＋
│   ├── WiredTiger（存储引擎 · wiredtiger）＋
│   └── RocksDB（嵌入式引擎 · rocksdb）＋
├── 数据库查询语言（语言体系 · db-languages）
│   ├── SQL（语言 · sql）
│   ├── Cypher（语言 · cypher）
│   └── SPARQL（查询语言 · sparql）＋
├── 数据集成（体系 · data-integration）
│   ├── Airbyte（集成平台 · airbyte）＋
│   ├── Apache NiFi（数据流系统 · nifi）＋
│   ├── AWS Glue（集成服务 · glue）＋
│   ├── Debezium（工具 · debezium）↗
│   └── Flink CDC（增量集成框架 · flink-cdc）＋
├── 分布式数据处理（技术体系 · distributed-processing）＋
│   ├── Apache Spark（计算引擎 · spark）＋
│   ├── Apache Flink（执行引擎 · flink）↗
│   ├── Trino（查询引擎 · trino）＋
│   └── Kafka Streams（客户端库 · kafka-streams）↗
├── 分析数据架构（架构体系 · analytics-architecture）
│   ├── 数据仓库（架构 · data-warehouse）
│   │   ├── BigQuery（托管仓库 · bigquery）
│   │   └── Amazon Redshift（托管仓库 · redshift）
│   ├── 数据湖（架构 · data-lake）
│   └── 数据湖仓（架构 · lakehouse）
├── 列式文件格式（格式体系 · columnar-formats）＋
│   ├── Apache Parquet（文件格式 · parquet）＋
│   └── Apache ORC（文件格式 · orc）＋
├── 开放表格式（格式体系 · open-table-formats）↗
│   ├── Apache Iceberg（表格式 · iceberg）↗
│   ├── Delta表协议（表协议 · delta-protocol）↗
│   └── Hudi 表格式（表格式 · hudi-table）＋
├── 数据目录（体系 · data-catalog）↗
│   ├── DataHub（元数据平台 · datahub）＋
│   ├── OpenMetadata（元数据平台 · openmetadata）＋
│   └── AWS Glue Data Catalog（技术目录 · glue-catalog）＋
└── 数据质量验证（技术体系 · data-validation）＋
    ├── GX Core（验证工具 · gx-core）＋
    ├── Deequ（验证库 · deequ）＋
    └── Soda Core（验证工具 · soda-core）＋
~~~
