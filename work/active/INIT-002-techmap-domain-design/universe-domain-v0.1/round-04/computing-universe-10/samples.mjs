// 每行依次为标题、直接成员和局部位置。分区不占知识路径。
export const samples={
 'data-structures':{
 question:'栈换一种存法，取出顺序会变吗？',
 intro:'栈规定后进先出。数组和链表都能实现它。树可以表达层次，图可以表示更一般的连接。',
 reason:'按学习时要区分的问题分开读。抽象数据类型讲行为约定，常见数据结构列出可直接探索的结构。两组不宣称互斥。',
 alternative:'“基础”讲难度或教学范围，“非线性”讲逻辑关系。树同时满足两者。去掉二次点击仍能看懂分区，加入堆也能直达。',
 rows:[['抽象与行为约定',['adt']],['常见数据结构',['array','linked-list','hash-table','tree','graph']]],
 slots:[[[0,-.55,.24]], [[-.65,.06,.15],[0,.06,.15],[.65,.06,.15],[-.38,.58,.235],[.38,.58,.2]]]
 },
 ir:{
 question:'怎样从一批文档中找到有用的结果？',
 intro:'倒排索引帮助定位词项，稠密检索用向量表示查询和文档。获得候选后，可以重新排序并评价结果。',
 reason:'标题说明检索中的职责。查找候选时就可以打分，排序也能参与召回。这些角色可以重叠。',
 alternative:'“检索技术”无法解释 BM25 与索引的差别。新增评分方法可以直接放进评分区。评价有独立问题和指标，值得进入一层。',
 rows:[['查找候选文档',['SU046','dense-retrieval','ir-vector']],['评分与排序',['SU048','reranking']],['检验结果质量',['ir-evaluation']]],
 slots:[[[-.68,-.49,.16],[0,-.49,.2],[.68,-.49,.19]],[[-.39,.08,.16],[.39,.08,.18]],[[0,.64,.21]]]
 },
 'macro-os':{
 question:'程序读文件时，哪些工作交给操作系统？',
 intro:'程序通过系统调用提出请求。内核管理运行和资源。命中缓存时可以省去设备读取。',
 reason:'按执行、资源和实例分读。在实例一侧仍区分 Linux 内核与包含用户程序的 xv6 教学系统。',
 alternative:'合成“操作系统技术”会让内核、教学系统和调度机制看似同类。新增调度算法应进入调度内部，不必给每个实例增加一层。',
 rows:[['执行与协调',['process-management','cpu-scheduling','synchronization']],['资源与系统接口',['memory-management','syscall','io-devices','file-system']],['内核与教学系统',['os-kernels','xv6']]],
 slots:[[[-.66,-.52,.17],[0,-.52,.125],[.66,-.52,.16]],[[-.81,.04,.15],[-.28,.04,.11],[.27,.04,.11],[.81,.04,.12]],[[-.37,.6,.18],[.37,.6,.125]]]
 },
 'macro-programs':{
 question:'从写下代码到运行程序，语言和工具各负责什么？',
 intro:'类型系统约束程序如何组合值。编译器翻译程序，运行时支持执行。LLVM 为多种语言工具提供可复用的组件。',
 reason:'按设计语言和实现语言两个问题组织。LLVM 留在实现一侧，以角色标识区分基础设施与编译器。',
 alternative:'将 LLVM 放入编译器列表会让它看似与 Clang 等价。新的编译器进入原有家族，无须创建按厂商命名的上层。',
 rows:[['语言及其规则',['languages','type-system']],['语言实现',['compiler','llvm','runtime']]],
 slots:[[[-.42,-.39,.31],[.42,-.39,.16]],[[-.69,.36,.24],[0,.36,.13],[.69,.36,.235]]]
 },
 dbms:{
 question:'选用哪类数据库，与系统如何保证数据可靠，有何区别？',
 intro:'先按数据组织和查询特点认识常见系统，再看事务隔离与故障恢复。一个系统可以同时支持多种数据模型。',
 reason:'上方是可比较的系统类型，下方是系统内部的问题。向量检索能力可以与其他模型共存，不能推断数据库产品只能支持一种类别。',
 alternative:'将隔离、恢复和关系数据库并排会混淆机制与系统。加入新的数据库产品时，先找自然类别，存储引擎仍在数据管理中独立展示。',
 rows:[['常见数据库系统',['relational-databases','document-db','graph-db','vector-databases','kv-db']],['事务与恢复机制',['transaction-isolation','crash-recovery']]],
 slots:[[[-.69,-.55,.21],[0,-.55,.17],[.69,-.55,.17],[-.36,-.03,.19],[.36,-.03,.17]],[[-.39,.6,.14],[.39,.6,.14]]]
 }
}
export const smaller={
 'data-management':[['保存与管理',['dbms','storage-engines']],['处理数据',['distributed-processing']]],
 dl:[['网络结构与计算',['nn','mechanisms']],['学习与训练',['objectives','regularization','SU061']],['工程实现',['dl-frameworks']]],
 'computer-vision':[['要完成的任务',['vision']],['代表模型',['sam']]],
 'macro-software':[['需求与设计',['requirements-engineering','design','software-architecture']],['质量验证',['software-testing']],['协作与集成',['version-control','ci']]],
 'computation-theory':[['计算模型',['finite-automata','turing-machine']],['计算所需的资源',['computational-complexity']]],
 persistence:[['对象映射方法',['orm']],['显式 SQL 映射工具',['mybatis']]],
 'container-tools':[['构建和运行容器',['docker','podman']],['编排容器',['kubernetes']]],
 'api-design':[['架构风格',['rest']],['查询语言',['graphql']],['描述规范',['openapi']]],
 'data-access':[['访问接口',['db-api']],['映射方式',['persistence']],['框架家族',['spring-data']]],
 packages:[['管理工具',['package-tools']],['注册与分发',['registries']],['语言生态中的模块机制',['gomod']]]
}
export const tones=['#c0a4ff','#66e7d1','#ffbf86']
