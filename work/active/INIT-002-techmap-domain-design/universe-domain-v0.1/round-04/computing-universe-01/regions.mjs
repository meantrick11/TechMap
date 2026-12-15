// 每项依次给出历史入口、候选身份、局部位置、问题、边界、对照和可进入的代表对象。
// 坐标仅用于本轮试放。共同色调表示探索背景，不构成上层知识实体。
export const regions=[
['macro-hci','macro-hci','人机交互','Human–computer interaction',[-1.35,-.68,.06,.138],'hci',
'人怎样理解、操作和评价一个系统？','从任务和人的反馈观察界面。原型让设计可试用，可用性测试让理解偏差变得可见。','visualization','可视化关注数据怎样让人看懂；交互评价还需观察人是否能完成任务。普通应用有按钮不足以归入。',[
['ui-prototyping','交互原型','Interaction prototyping','在完整系统实现前模拟关键操作，暴露任务流程中的断点。'],
['usability-testing','可用性测试','Usability testing','观察参与者执行具体任务时的成功、阻碍与误解。']]],
['macro-graphics','computer-graphics','计算机图形学','Computer graphics',[-.84,-.99,-.12,.16],'graphics',
'如何由场景描述生成图像？','几何对象、光照、材质与相机共同决定像素。这里取渲染为窗口。','visualization','渲染解决图像如何产生，可视化解决数据如何编码。识别图中对象则应回到计算机视觉。',[
['ray-tracing','光线追踪','Ray tracing','沿光线求场景交点，进而估计哪些表面可见和光如何传播。'],
['volume-rendering','体绘制','Volume rendering','沿视线累积参与介质中的吸收和散射。可使用光线追踪，两者并不互斥。']]],
['macro-graphics','visualization','数据可视化','Visualization',[-.25,-.81,.19,.13],'vis',
'怎样把数据差异变成可辨认的视觉差异？','先辨认数据类型与观察任务，再选择位置、形状和颜色等视觉通道。','macro-hci','分析任务可以使用交互，但静态图表也能承载可视化。与图形学共享绘制技术。',[
['scatter-plot','散点图','Scatterplot','以位置表示数值对，适于察看关联、离群和局部聚集。'],
['node-link','节点链接图','Node-link diagram','用节点和边呈现网络结构。没有额外定义时，画面邻近不能替代明确连接。']]],
['macro-ai','macro-ai','人工智能','Artificial intelligence',[.49,-.77,.02,.245],'ai math',
'机器如何学习、推理、感知和行动？','机器学习提供方法，语言、视觉和语音给出问题背景，同一个系统可能跨过这些入口。沿机器学习可追踪到具体架构。','ir','检索可采用学习模型，另有独立的索引、相关性与评价问题。具体 NLP、智能体成员放到第二轮复审。',[]],
['macro-data','ir','信息检索','Information retrieval',[1.32,-.83,-.12,.17],'ir',
'在海量候选中，哪些内容更符合需求？','索引缩小候选，评分和重排处理相关性。可比较词项和向量两种检索线索。','data-management','同一篇文档可以被数据库存储，又被搜索系统排序。按相关性寻找信息与维护数据各有问题主线。',[]],
['macro-software','macro-software','软件工程','Software engineering',[-1.43,-.08,-.13,.15],'se',
'如何协作交付、验证和持续修改软件？','从需求到测试，关键是让预期、实现和变更能被检查。这里展示两个工程知识体系。','macro-programs','用某种语言交付软件不意味着需求与测试属于该语言。应用类别也不自动组成工程分支。',[
['requirements-engineering','需求工程','Requirements engineering','获取、分析和管理相关方对软件行为与约束的要求。'],
['software-testing','软件测试','Software testing','通过设计和执行测试发现偏差，提供行为证据。通过有限测试不能证明没有缺陷。']]],
['macro-programs','macro-programs','编程语言与实现','Programming languages',[-.82,-.32,.12,.144],'lang comp',
'程序表达什么，如何变成可执行形式？','语言的语法和类型约束界定程序，编译器分析并翻译程序。选择两者交界处的具体对象。','macro-os','语言实现可生成机器代码，系统负责进程与资源隔离。程序可执行不等于它自身是语言实现。',[
['type-system','类型系统','Type system','规定表达式和操作的类型约束。静态类型检查是检验其中一些规则的方式。'],
['compiler','编译器','Compiler','分析源程序并翻译为目标表示。目标可以是另一种语言、中间表示或机器指令。']]],
['macro-security','computer-security','计算机安全','Computer security',[-.22,-.08,-.16,.132],'security sa',
'系统如何保护资源免受未授权访问？','以身份验证和访问控制为例，区分确认请求者与决定允许的操作。','information-privacy','合法授权的处理仍可能造成隐私风险。安全保护并不穷尽数据使用问题。',[
['authentication','身份验证','Authentication','核验所声明的身份，例如账户持有人能否提供相应凭据。'],
['access-control','访问控制','Access control','按策略决定主体可对资源执行哪些操作，不能仅凭登录成功推断全部权限。']]],
['macro-security','information-privacy','信息隐私','Information privacy',[.31,.01,.11,.126],'privacy dp',
'数据处理会给个人带来什么影响？','从收集范围与统计发布两处观察风险。隐私涉及处理目的、个人影响和保护技术。','computer-security','访问控制可以保护隐私；经授权的过量采集仍需单独评估。此处只取技术相关切片。',[
['data-minimization','数据最小化','Data minimization','围绕明确目的限制收集和使用的数据，减少不必要的暴露。'],
['differential-privacy','差分隐私','Differential privacy','限制相邻数据集上输出分布的差异，以约束个体参与对统计结果的影响。']]],
['macro-data','data-management','数据管理','Data management',[1.16,-.22,.06,.186],'db ir',
'系统如何组织、保存并可靠地访问数据？','数据库管理系统面向应用提供能力，存储引擎处理记录与索引。沿 MySQL 与 InnoDB 可观察两者的分工。','ir','存储引擎能保存索引，但文档相关性排序不能由存储位置推导。数据集成、治理等留待后续，不以数据库概括整个领域。',[]],

['macro-os','macro-os','操作系统','Operating systems',[-1.21,.38,.16,.158],'os',
'多个程序怎样共享一台机器？','系统调度处理器、隔离地址空间并组织持久文件。选择处理器、内存和存储三类资源。','macro-hardware','硬件提供指令及地址转换支持，操作系统决定如何分配和回收资源。运行平台不一概归入操作系统。',[
['cpu-scheduling','处理器调度','CPU scheduling','在可运行任务之间分配处理器时间，影响响应与吞吐。'],
['virtual-memory','虚拟内存','Virtual memory','为进程提供地址空间抽象，由系统与硬件配合实现地址映射和保护。'],
['file-system','文件系统','File system','提供命名、目录和文件访问机制，组织持久数据。']]],
['macro-parallel','parallel-computing','并行计算','Parallel computing',[-.66,.23,-.12,.15],'par omp',
'一个计算怎样拆分，使不同部分同时推进？','看可并行的工作、依赖和合并代价。按数据划分与按任务划分可以组合。','distributed-computing','单机多核也可并行；跨机器计算还需应对延迟与部分故障。分布式训练的默认位置要按具体对象审核。',[
['data-parallelism','数据并行','Data parallelism','将相似操作分配到数据的不同部分，再按计算需要合并结果。'],
['task-parallelism','任务并行','Task parallelism','将依赖允许同时执行的任务分配给不同执行单元。']]],
['macro-parallel','distributed-computing','分布式计算','Distributed computing',[-.1,.48,.13,.14],'dist raft',
'多台机器怎样在延迟或故障下共同工作？','远程调用提供交互方式，共识处理多个节点如何作出一致决定。只选两个代表问题。','macro-network','网络提供通信能力，通信成功不自动保证副本一致。数据库复制还需要区分通用协议与产品实现。',[
['rpc','远程过程调用','RPC','以调用形式请求另一进程的服务，必须面对网络延迟与远端故障。'],
['raft-consensus','Raft 共识算法','Raft','通过领导者选举与日志复制维护一致的复制日志，适用于相应故障假设下的集群。']]],
['macro-network','macro-network','计算机网络','Computer networking',[.56,.48,-.09,.17],'net ip tcp',
'数据如何跨越网络抵达另一台主机？','用网际层的分组寻址与传输层的字节流服务比较协议责任。仅展示互联网协议样本。','distributed-computing','可靠字节流并不负责多个服务的共同决定。一般通信工程与物理信号处理未在此展开。',[
['ipv6','IPv6','Internet Protocol Version 6','为分组提供地址与转发所需的网际层格式，不承诺可靠字节流。'],
['tcp','TCP','Transmission Control Protocol','向应用提供可靠、有序的字节流传输。可以运行在 IPv6 等网际层协议之上。']]],
['macro-algorithms','data-structures','数据结构','Data structures',[1.32,.31,.12,.147],'ds algo',
'数据如何组织，才能支持需要的操作？','可比较数组、树和图的组织方式。优先队列描述操作契约，具体实现可有多种。','algorithms','搜索过程可以使用队列，队列仍有自己的操作定义。本轮只沿用 04 局部，不替代数据结构完整样板。',[]],
['macro-hardware','macro-hardware','硬件与体系结构','Computer architecture',[-1.38,.94,-.07,.167],'hw',
'程序指令如何在机器上执行？','从指令接口到处理器执行及存储层次，关注物理机器怎样组织计算。只选数字计算机切片。','macro-os','调度策略由系统软件管理，编译策略由语言实现决定。使用加速器训练的模型不属于硬件。',[
['instruction-set-architecture','指令集架构','ISA','定义软件可观察的指令、寄存器等接口。不同微架构可以实现相同指令集。'],
['cpu-pipeline','指令流水线','Instruction pipeline','让不同指令的处理阶段重叠，须处理依赖与控制转移。'],
['cpu-cache','处理器缓存','CPU cache','在靠近处理器的位置保留数据副本，利用访问局部性减少平均访问代价。']]],
['macro-math','macro-math','数学与优化','Mathematical foundations',[-.54,.94,.09,.175],'math',
'怎样描述数量、变化、不确定性与最优选择？','线性代数、微积分、概率和优化为多个计算领域提供语言。此处是计算所需的共享基础切片。','computation-theory','数学有自己的研究边界，不能因 AI 使用梯度就把微积分放入 AI。统计与数值计算沿用历史候选，尚未在此全面建设。',[]],
['macro-algorithms','computation-theory','计算理论','Theory of computation',[.11,1.06,-.13,.142],'theory',
'哪些问题能计算，需要多少资源？','比较计算模型、可判定性与复杂性，先明确能做什么，再追问代价。','algorithms','证明某问题的资源下界与设计具体求解步骤是不同问题。算法分析与复杂性理论有交叉。',[
['finite-automata','有限自动机','Finite automata','仅用有限状态读取输入并识别语言，能力与通用计算模型不同。'],
['turing-machine','图灵机','Turing machine','用有限控制和可扩展的带刻画计算过程，可研究可计算性的边界。'],
['computational-complexity','计算复杂性理论','Computational complexity','研究问题求解所需时间、空间等资源，以及由资源限制形成的问题类别。']]],
['macro-algorithms','algorithms','算法','Algorithms',[.97,.96,.02,.17],'algo ds',
'给定输入，怎样构造有效的求解步骤？','比较在状态空间寻找解与把元素排成有序序列。两条样本不构成算法全分类。','data-structures','同一结构支持不同算法。信息检索寻找相关内容，不等同于搜索状态空间。约束求解的上级保留待审。',[
['sorting-algorithms','排序算法','Sorting algorithms','按指定次序重排输入。比较合并有序段与利用值域统计两类做法。']]]
]
export const sorting=[
['merge-sort','归并排序','Merge sort','分别排好较小片段，再将有序片段合并。'],
['counting-sort','计数排序','Counting sort','在适用的整数键范围内统计出现次数，利用计数确定输出位置。']
]
