# 数据结构 03 · 实际导航与审核

142 个单元含根，41 个可展开，101 个当前不展开。复用 39，从卡片恢复 4，新建 99。原有单元直接上级变化 19 项，保留 12 个旧卡片标识。

▸ 表示可展开。方括号为稳定 ID。仅含试放实体，卡片和跨域参照另列。

~~~text
数据结构 ▸  [data-structures]
├── 抽象数据类型 ▸  [adt]
│   ├── 列表  [list-adt]
│   ├── 栈  [stack]
│   ├── 队列  [queue]
│   ├── 双端队列  [deque]
│   ├── 优先队列  [priority-queue]
│   ├── 集合  [set-adt]
│   ├── 多重集合  [multiset]
│   ├── 有序集合  [ordered-set]
│   └── 字典  [dictionary-adt]
├── 数组与序列结构 ▸  [sequence-storage]
│   ├── 数组 ▸  [array]
│   │   ├── 动态数组  [dynamic-array]
│   │   ├── 位数组  [bit-vector]
│   │   └── Rootish 数组栈  [rootish-array]
│   ├── 链表 ▸  [linked-list]
│   │   ├── 单向链表  [singly-linked-list]
│   │   ├── 双向链表  [doubly-linked-list]
│   │   └── 循环链表  [circular-list]
│   ├── 环形缓冲区  [ring-buffer]
│   ├── 间隙缓冲区  [gap-buffer]
│   └── 树形序列 ▸  [sequence-trees]
│       ├── 绳索字符串  [text-rope]
│       ├── 片段树  [piece-tree]
│       ├── 指树  [finger-tree]
│       └── RRB 树  [rrb-tree]
├── 树与有序搜索 ▸  [tree-search]
│   ├── 树 ▸  [tree]
│   │   ├── 二叉树 ▸  [binary-tree]
│   │   │   ├── 二叉搜索树 ▸  [binary-search-tree]
│   │   │   │   ├── 平衡二叉搜索树 ▸  [balanced-bst]
│   │   │   │   │   ├── AVL 树  [avl-tree]
│   │   │   │   │   ├── 红黑树  [red-black-tree]
│   │   │   │   │   ├── 替罪羊树  [scapegoat-tree]
│   │   │   │   │   └── 弱 AVL 树  [wavl-tree]
│   │   │   │   ├── 伸展树  [splay-tree]
│   │   │   │   ├── 树堆  [treap]
│   │   │   │   └── 增广搜索树 ▸  [augmented-bst]
│   │   │   │       ├── 顺序统计树  [order-statistic-tree]
│   │   │   │       └── 区间搜索树  [interval-search-tree]
│   │   │   └── 线索二叉树  [threaded-binary-tree]
│   │   └── 多路搜索树 ▸  [multiway-search-tree]
│   │       ├── B 树 ▸  [b-tree]
│   │       │   ├── B+ 树  [b-plus-tree]
│   │       │   ├── B* 树  [b-star-tree]
│   │       │   ├── 2-3 树  [two-three-tree]
│   │       │   └── 2-3-4 树  [two-three-four-tree]
│   │       ├── 缓存无关 B 树  [cache-oblivious-btree]
│   │       └── 缓冲写入 Bε 树  [be-tree]
│   └── 跳表  [skip-list]
├── 堆 ▸  [heap-family]
│   ├── 数组隐式堆 ▸  [implicit-heaps]
│   │   ├── 二叉堆  [binary-heap]
│   │   ├── 多叉堆  [d-ary-heap]
│   │   ├── 弱堆  [weak-heap]
│   │   └── 最小最大堆  [min-max-heap]
│   └── 可合并堆 ▸  [meldable-heaps]
│       ├── 二项堆  [binomial-heap]
│       ├── 斐波那契堆  [fibonacci-heap]
│       ├── 左偏堆  [leftist-heap]
│       ├── 斜堆  [skew-heap]
│       ├── 配对堆  [pairing-heap]
│       ├── 随机可合并堆  [randomized-meldable-heap]
│       └── 空心堆  [hollow-heap]
├── 散列结构 ▸  [hash-structures]
│   ├── 散列表 ▸  [hash-table]
│   │   ├── 布谷鸟散列  [cuckoo-hashing]
│   │   ├── Swiss Table  [swiss-table]
│   │   └── 动态散列 ▸  [dynamic-hashing]
│   │       ├── 可扩展散列  [extendible-hashing]
│   │       └── 线性散列  [linear-hashing]
│   └── 散列数组映射树  [hamt]
├── 字符串与文本索引 ▸  [text-index]
│   ├── 前缀树 ▸  [trie]
│   │   ├── 压缩前缀树  [compact-trie]
│   │   ├── 自适应基数树  [adaptive-radix-tree]
│   │   └── 三向单词查找树  [ternary-search-trie]
│   ├── 后缀索引 ▸  [suffix-index]
│   │   ├── 后缀树  [suffix-tree]
│   │   ├── 压缩后缀树  [compressed-suffix-tree]
│   │   ├── 后缀数组  [suffix-array]
│   │   ├── 压缩后缀数组  [compressed-suffix-array]
│   │   └── FM 索引  [fm-index]
│   └── 字符串匹配自动机 ▸  [string-automata]
│       ├── AC 自动机  [ac-automaton]
│       └── 后缀自动机  [suffix-automaton]
├── 区间与序列查询 ▸  [range-structures]
│   ├── 静态区间查询结构 ▸  [static-range]
│   │   ├── 前缀和数组  [prefix-sums]
│   │   └── 稀疏表  [sparse-table]
│   ├── 树状数组  [fenwick-tree]
│   ├── 线段树 ▸  [segment-tree]
│   │   ├── 持久化线段树  [persistent-segment-tree]
│   │   └── 归并树  [merge-sort-tree]
│   └── 小波序列索引 ▸  [wavelet-family]
│       ├── 小波树  [wavelet-tree]
│       └── 小波矩阵  [wavelet-matrix]
├── 整数搜索 ▸  [integer-index]
│   ├── 二进制前缀树 ▸  [binary-trie]
│   │   ├── X-fast Trie  [x-fast-trie]
│   │   └── Y-fast Trie  [y-fast-trie]
│   ├── van Emde Boas 树  [veb-tree]
│   └── 融合树  [fusion-tree]
├── 空间与几何结构 ▸  [geometry-index]
│   ├── 空间划分树 ▸  [space-partition]
│   │   ├── 四叉树  [quadtree]
│   │   ├── 八叉树  [octree]
│   │   ├── KD 树  [kd-tree]
│   │   └── BSP 树  [bsp-tree]
│   ├── 包围体层次结构 ▸  [bvh]
│   │   ├── AABB 树  [aabb-tree]
│   │   ├── 球树  [ball-tree]
│   │   └── R 树 ▸  [r-tree]
│   │       ├── R+ 树  [r-plus-tree]
│   │       └── R* 树  [r-star-tree]
│   ├── 范围树  [range-tree]
│   └── 双向连接边表  [dcel]
├── 图与连通性 ▸  [graph-connectivity]
│   ├── 图  [graph]
│   ├── 并查集  [dsu]
│   └── 动态森林 ▸  [dynamic-forest]
│       ├── 动态树 LCT  [link-cut-tree]
│       └── 欧拉游览树  [euler-tour-tree]
├── 过滤与流式摘要 ▸  [summaries]
│   ├── 近似成员过滤器 ▸  [membership-filters]
│   │   ├── 布隆过滤器  [bloom-filter]
│   │   └── 布谷鸟过滤器  [cuckoo-filter]
│   ├── Count-Min 摘要  [count-min-sketch]
│   ├── 基数摘要 ▸  [distinct-sketches]
│   │   ├── HyperLogLog  [hyperloglog]
│   │   └── Theta 摘要  [theta-sketch]
│   ├── MinHash 签名  [minhash]
│   └── 分位数摘要 ▸  [quantile-sketches]
│       ├── KLL 摘要  [kll-sketch]
│       └── t-digest  [t-digest]
└── 紧凑存储与导航 ▸  [compact-structures]
    ├── 秩选位向量  [rank-select-vector]
    ├── RRR 位向量  [rrr-vector]
    ├── Elias–Fano 表示  [elias-fano]
    ├── Roaring 位图  [roaring-bitmap]
    └── 简洁树  [succinct-tree]
~~~

## 直接上级变化

|单元|A6|A7|
|---|---|---|
|数组|数据结构|数组与序列结构|
|链表|数据结构|数组与序列结构|
|跳表|链表|树与有序搜索|
|栈|数据结构|抽象数据类型|
|队列|数据结构|抽象数据类型|
|双端队列|队列|抽象数据类型|
|优先队列|队列|抽象数据类型|
|集合|数据结构|抽象数据类型|
|字典|数据结构|抽象数据类型|
|树|数据结构|树与有序搜索|
|B 树|树|多路搜索树|
|前缀树|树|字符串与文本索引|
|后缀树|前缀树|后缀索引|
|二叉堆|堆|数组隐式堆|
|多叉堆|堆|数组隐式堆|
|二项堆|堆|可合并堆|
|斐波那契堆|堆|可合并堆|
|散列表|数据结构|散列结构|
|图|数据结构|图与连通性|

## 卡片保留身份

- sorted-array → 数组
- complete-binary-tree → 二叉树
- full-binary-tree → 二叉树
- perfect-binary-tree → 二叉树
- chaining → 散列表
- open-addressing → 散列表
- linear-probing → 散列表
- quadratic-probing → 散列表
- double-hashing → 散列表
- graph-representation → 图
- adjacency-list → 图
- adjacency-matrix → 图

## 原关系端点核对

沿用 A2 原陈述和适用范围，仅核对引用。卡片宿主不替代端点。

- R081 · SU029 可用FIFO前沿实现 queue
- R082 · SU030 可用LIFO前沿实现 stack
- R083 · SU032 可维护按f值排序的前沿 priority-queue
- R084 · binary-heap 可实现该抽象类型 priority-queue
- R085 · SU050 可用邻接结构保存近邻图 adjacency-list
- R131 · data-structures 提供前沿与图存储实现 search
- R167 · gcn 图结构可由邻接表示提供 adjacency-list
- R227 · SU031 可用优先队列维护累计代价前沿 priority-queue
- R228 · greedy-search 可按启发式值维护前沿 priority-queue

## 逐项依据

**数据结构** · 沿用 A6 · 体系

组织、存取和维护数据的方式。按操作契约、结构家族或有专门索引的问题进入。入口可交叉，默认只放一次。算法、应用和参数不占位置。 [NIST · data structure](https://xlinux.nist.gov/dads/HTML/dataStructure.html) [ODS 目录](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 抽象数据类型** · 恢复 A5 身份 · 接口体系

只规定允许的值、操作和行为，不指定存储布局。按可观察的操作与约束比较接口。数组、链表和堆是可选实现。先按允许的操作理解接口。一个接口可有多种实现，同一种存储也可以支持多个接口。 [NIST · abstract data type](https://xlinux.nist.gov/dads/HTML/abstractDataType.html) [ODS 目录](https://opendatastructures.org/ods-java/Contents.html) [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 抽象数据类型 › 列表** · 恢复 A5 身份 · 接口

按顺序保存元素，支持按位置访问和修改。这里的列表表示按位置操作的序列，不预设随机访问代价或指针布局。 [NIST · list](https://xlinux.nist.gov/dads/HTML/list.html) [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 抽象数据类型 › 栈** · 沿用 A6 · 接口

在同一端压入和弹出，最后压入的元素先取出。Treiber 栈用原子更新栈顶实现并发访问。并发保证不是栈的后进先出定义。 [NIST · stack](https://xlinux.nist.gov/dads/HTML/stack.html) [treiber](https://www.cs.yale.edu/homes/hoffmann/papers/lockfree2013TR.pdf#page=8)

**数据结构 › 抽象数据类型 › 队列** · 沿用 A6 · 接口

按到达顺序取出，先入先出。这里专指 FIFO。Michael–Scott 队列是具体并发实现，不能由 FIFO 推出无锁保证。 [NIST · queue](https://xlinux.nist.gov/dads/HTML/queue.html) [concurrent](https://www.cs.rochester.edu/research/synchronization/pseudocode/queues.html)

**数据结构 › 抽象数据类型 › 双端队列** · 沿用 A6 · 接口

允许在序列两端分别插入与删除。Chase–Lev 工作窃取双端队列区分所有者操作的一端与其他线程窃取的一端。 [NIST · deque](https://xlinux.nist.gov/dads/HTML/deque.html) [chase](https://www.dre.vanderbilt.edu/~schmidt/PDF/work-stealing-dequeue.pdf#page=1)

**数据结构 › 抽象数据类型 › 优先队列** · 沿用 A6 · 接口

按优先级而非入队时间取出元素。实现可以使用堆，也可以使用其他结构。双端优先队列可取两端极值，可合并优先队列支持合并。双端队列的两端按位置定义。 [NIST · priority queue](https://xlinux.nist.gov/dads/HTML/priorityque.html) [doublepq](https://xlinux.nist.gov/dads/HTML/doubleendpq.html) [meld](https://cp-algorithms.com/data_structures/randomized_heap.html)

**数据结构 › 抽象数据类型 › 集合** · 沿用 A6 · 接口

用成员资格描述不重复的元素，关注加入、移除及查找。 [NIST · set](https://xlinux.nist.gov/dads/HTML/set.html)

**数据结构 › 抽象数据类型 › 多重集合** · A7 新增 · 接口

同一个值可出现多次，能区分各值的出现次数。 [bag](https://xlinux.nist.gov/dads/HTML/bag.html)

**数据结构 › 抽象数据类型 › 有序集合** · A7 新增 · 接口

维护元素之间的次序，支持按序寻找邻近的键。 [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 抽象数据类型 › 字典** · 沿用 A6 · 接口

通过键定位关联值，支持查询、插入与移除。映射按键取值。有序映射另支持键序，多重映射容许同一键关联多个值。 [NIST · dictionary](https://xlinux.nist.gov/dads/HTML/dictionary.html) [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 数组与序列结构** · A7 新增 · 结构体系

研究如何保存有次序的元素并支持定位与编辑。比较连续槽位、链接、缓冲区和分层分块。操作接口在抽象数据类型中。 [ods](https://opendatastructures.org/ods-java/Contents.html) [text](https://www.cs.tufts.edu/comp/150FP/archive/hans-boehm/ropes.pdf#page=1) [piece](https://code.visualstudio.com/blogs/2018/03/23/text-buffer-reimplementation)

**数据结构 › 数组与序列结构 › 数组** · 沿用 A6 · 结构

通过下标直接定位元素，常见实现利用连续区域与定长槽位。比较可变容量、按位打包和分块扩展。数组的维数与是否有序可以独立变化。定长、维数、元素布局和有序性是不同维度。交错数组的各行可不等长，有序数组要求键按序排列。 [NIST · array](https://xlinux.nist.gov/dads/HTML/array.html) [ods2](https://opendatastructures.org/ods-java/2_Array_Based_Lists.html)

**数据结构 › 数组与序列结构 › 数组 › 动态数组** · 沿用 A6 · 结构

维护长度与容量，必要时重新分配存储以容纳增长。 [NIST · dynamic array](https://xlinux.nist.gov/dads/HTML/dynamicarray.html)

**数据结构 › 数组与序列结构 › 数组 › 位数组** · 沿用 A6 · 结构

每个逻辑位置表示一个二值状态，通常把多个状态打包到机器字。按整数位置置位可以表示集合。额外的秩选索引和分块压缩方案各有独立入口。 [NIST · bit vector](https://xlinux.nist.gov/dads/HTML/bitVector.html) [succ](https://www2.wild-inter.net/teaching/advds/06-succinct-data-structures) [oroar](https://roaringbitmap.org/)

**数据结构 › 数组与序列结构 › 数组 › Rootish 数组栈** · A7 新增 · 分块结构

第一个块放一个元素，后续块逐次增加一个位置，按索引计算块号。 [ods2](https://opendatastructures.org/ods-java/2_Array_Based_Lists.html)

**数据结构 › 数组与序列结构 › 链表** · 沿用 A6 · 结构

通过节点间的链接表示顺序，访问后继无须相邻内存地址。比较链接方向和是否首尾相接。循环与双向可以并存。跳表另按有序索引定位。方向与循环可组合。每个节点保存多个元素是分块设计，调整访问过的节点属于维护策略。 [NIST · linked list](https://xlinux.nist.gov/dads/HTML/linkedList.html) [ODS 目录](https://opendatastructures.org/ods-java/Contents.html) [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 数组与序列结构 › 链表 › 单向链表** · 沿用 A6 · 结构

每个节点仅保留到后继的遍历链接。 [NIST · linked list](https://xlinux.nist.gov/dads/HTML/linkedList.html) [ODS §3.1](https://opendatastructures.org/ods-java/3_1_SLList_Singly_Linked_Li.html)

**数据结构 › 数组与序列结构 › 链表 › 双向链表** · 沿用 A6 · 结构

同时保存前驱与后继链接，可双向遍历。 [NIST · doubly linked list](https://xlinux.nist.gov/dads/HTML/doublyLinkedList.html)

**数据结构 › 数组与序列结构 › 链表 › 循环链表** · 沿用 A6 · 结构

尾节点的后继回到首节点，循环性可与双向链接共存。 [NIST · circular list](https://xlinux.nist.gov/dads/HTML/circularlist.html)

**数据结构 › 数组与序列结构 › 环形缓冲区** · A7 新增 · 缓冲结构

读写位置在有限缓冲区内循环前进，复用已经释放的空间。 [ring](https://www.kernel.org/doc/html/latest/core-api/circular-buffers.html)

**数据结构 › 数组与序列结构 › 间隙缓冲区** · A7 新增 · 缓冲结构

把一段空闲空间移到编辑位置，让附近插入与删除主要改变间隙边界。 [gap](https://www.gnu.org/s/emacs/manual/pdf/elisp.pdf#page=740)

**数据结构 › 数组与序列结构 › 树形序列** · A7 新增 · 结构族

用树维护有序片段，按位置而非比较键寻找元素。比较分段、定位与拼接方式。限定在序列用途，通用搜索树按键维护次序。 [text](https://www.cs.tufts.edu/comp/150FP/archive/hans-boehm/ropes.pdf#page=1) [piece](https://code.visualstudio.com/blogs/2018/03/23/text-buffer-reimplementation) [finger](https://www.cs.ox.ac.uk/ralf.hinze/publications/FingerTrees.pdf) [seq](https://rtheunissen.github.io/bst/docs/references/2012_bagwell_rompf.pdf#page=1)

**数据结构 › 数组与序列结构 › 树形序列 › 绳索字符串** · A7 新增 · 文本结构

以叶片保存字符串片段，内部节点表示连接，支持共享片段。这里是文本片段的组织结构。模型位置编码 RoPE 仍使用原 ID rope。 [text](https://www.cs.tufts.edu/comp/150FP/archive/hans-boehm/ropes.pdf#page=1)

**数据结构 › 数组与序列结构 › 树形序列 › 片段树** · A7 新增 · 文本结构

以平衡树管理指向文本缓冲区的片段，并维护长度与换行信息。 [piece](https://code.visualstudio.com/blogs/2018/03/23/text-buffer-reimplementation)

**数据结构 › 数组与序列结构 › 树形序列 › 指树** · A7 新增 · 序列结构

两端保留易访问的小块，中间递归分组，可按累积度量分割序列。 [finger](https://www.cs.ox.ac.uk/ralf.hinze/publications/FingerTrees.pdf)

**数据结构 › 数组与序列结构 › 树形序列 › RRB 树** · A7 新增 · 序列结构

在宽分支向量树中允许不等长子树，通过大小信息兼顾索引和拼接。 [seq](https://rtheunissen.github.io/bst/docs/references/2012_bagwell_rompf.pdf#page=1)

**数据结构 › 树与有序搜索** · A7 新增 · 结构体系

从层次组织和有序键的导航方式理解查找结构。树按父子结构展开，跳表通过跨层链接查找。按键片段或整数位导航的专门结构另放。 [ods](https://opendatastructures.org/ods-java/Contents.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 树与有序搜索 › 树** · 沿用 A6 · 结构族

从根出发按父子关系组织节点，每个非根节点只有一个父节点。按父子结构比较二叉树与多路键分支。前缀、空间和区间专用树在相应索引中展开。这里采用有根树。根、叶、高度、分支度留在说明中。图论中的无根树需要另外说明观察角度。 [NIST · tree](https://xlinux.nist.gov/dads/HTML/tree.html) [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树** · 沿用 A6 · 结构族

每个节点至多有左、右两个子节点，左右位置有区别。二叉搜索树增加键序，线索二叉树记录遍历线索。两种性质可以同时成立。完全二叉树的末层从左填充，其余层填满。严格二叉树的节点有零或两个孩子。完美二叉树还要求所有叶子同深。 [NIST · binary tree](https://xlinux.nist.gov/dads/HTML/binarytree.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树** · 沿用 A6 · 结构族

左子树的键小于根键，右子树的键大于根键，递归保持该性质。重复键需单独约定。比较平衡、自调整、随机优先级和增广。增广可以叠加在平衡树上，不能从堆序推断左右键序。 [NIST · binary search tree](https://xlinux.nist.gov/dads/HTML/binarySearchTree.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树** · 沿用 A6 · 结构族

在搜索次序之外增加平衡约束，使树高保持在对数级。比较高度、颜色、秩及重建约束。伸展树按访问调整，不维持同类高度界。 [NIST · balanced binary search tree](https://xlinux.nist.gov/dads/HTML/balancedbist.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › AVL 树** · 沿用 A6 · 结构

每个节点左右子树高度差不超过一，通过旋转恢复平衡。 [NIST · avl tree](https://xlinux.nist.gov/dads/HTML/avltree.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 红黑树** · 沿用 A6 · 结构

以节点颜色、红节点邻接限制和黑高约束控制树高。 [NIST · red-black tree](https://xlinux.nist.gov/dads/HTML/redblack.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 替罪羊树** · A7 新增 · 搜索树

当插入深度超界时寻找失衡祖先并局部重建，删除累积后可整体重建。 [od8](https://opendatastructures.org/ods-java/8_Scapegoat_Trees.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 弱 AVL 树** · A7 新增 · 搜索树

用父子秩差为一或二的约束维持对数高度，秩不必等于高度。 [wavl](https://collaborate.princeton.edu/en/publications/rank-balanced-trees/)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 伸展树** · 沿用 A6 · 结构

通过旋转将访问节点提升到根附近，适应访问局部性，单次操作可较慢。 [NIST · splay tree](https://xlinux.nist.gov/dads/HTML/splaytree.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 树堆** · 沿用 A6 · 结构

按键维持二叉搜索次序，同时按优先级维持堆序，默认沿键查找路径定位。按键保持搜索次序，按随机优先级保持堆序。隐式 Treap 则用子树大小确定序列位置。 [NIST · treap](https://xlinux.nist.gov/dads/HTML/treap.html) [ods](https://opendatastructures.org/ods-java/Contents.html)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树** · A7 新增 · 搜索树族

在搜索树节点维护额外的子树摘要以支持新查询。按摘要回答的问题区分。平衡策略独立选择，不把所有区间结构归入这里。 [bst](https://tildesites.bowdoin.edu/~ltoma/teaching/cs231/fall11/Lectures/10-augmentedTrees/augtrees.pdf#page=5) [order](https://tildesites.bowdoin.edu/~ltoma/teaching/cs231/fall11/Lectures/10-augmentedTrees/augtrees.pdf#page=5)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树 › 顺序统计树** · A7 新增 · 增广树

维护子树大小，支持按秩选取和查询键的排名。 [order](https://tildesites.bowdoin.edu/~ltoma/teaching/cs231/fall11/Lectures/10-augmentedTrees/augtrees.pdf#page=5)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树 › 区间搜索树** · A7 新增 · 增广树

按区间低端排序，维护子树最大高端，排除不可能重叠的子树。这里仅指增广二叉搜索树。按中心划分区间的树另有组织方式，不能仅凭 Interval Tree 一词合并。 [bst](https://tildesites.bowdoin.edu/~ltoma/teaching/cs231/fall11/Lectures/10-augmentedTrees/augtrees.pdf#page=5)

**数据结构 › 树与有序搜索 › 树 › 二叉树 › 线索二叉树** · 沿用 A6 · 结构

利用空链接记录遍历前驱或后继，帮助沿遍历顺序移动。 [NIST · threaded binary tree](https://xlinux.nist.gov/dads/HTML/threadedBinaryTree.html)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树** · 恢复 A5 身份 · 结构族

在节点内用有序分隔键划分多个子树的查找区间。多键分隔子树是共同结构。B 树增加容量与同深约束，缓存无关与缓冲写入方案按设计目标比较，不要求沿用经典节点布局。 [NIST · b-tree](https://xlinux.nist.gov/dads/HTML/btree.html)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树** · 沿用 A6 · 结构族

平衡多路搜索树，用节点容量和占用约束维持等深叶层。以 B 树为家族代表，比较数据落点、空间利用与节点度数。限定度数的形态可与其他设计交叉。外存索引是典型用途。B+ 树的数据落点和 B* 树的再分配策略可以组合。 [NIST · b-tree](https://xlinux.nist.gov/dads/HTML/btree.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › B+ 树** · 沿用 A6 · 变体

内部节点用于路由，数据条目集中在叶层，常借叶间链接支持区间扫描。 [NIST · b+-tree](https://xlinux.nist.gov/dads/HTML/bplustree.html)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › B* 树** · 沿用 A6 · 变体

在分裂前优先向邻近节点重分配，通常要求更高的节点利用率。 [NIST · b*-tree](https://xlinux.nist.gov/dads/HTML/bstartree.html)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › 2-3 树** · 沿用 A6 · 变体

内部节点有两个或三个孩子，叶子保持同深。 [NIST · 2-3 tree](https://xlinux.nist.gov/dads/HTML/two3tree.html)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › 2-3-4 树** · 沿用 A6 · 变体

内部节点允许二至四个孩子，沿等深叶层组织有序键。 [NIST · 2-3-4 tree](https://xlinux.nist.gov/dads/HTML/two34tree.html)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › 缓存无关 B 树** · A7 新增 · 有序索引

通过递归布局在不预设传输块大小的条件下组织有序搜索与更新。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 树与有序搜索 › 树 › 多路搜索树 › 缓冲写入 Bε 树** · A7 新增 · 有序索引

在内部节点累积更新消息，批量向子树传递，以查询代价换取更高写入吞吐。 [be](https://www.usenix.org/publications/login/oct15/bender)

**数据结构 › 树与有序搜索 › 跳表** · 沿用 A6 · 结构

在有序链表之上增加稀疏层级，允许查找时跳过一段元素。 [NIST · skip list](https://xlinux.nist.gov/dads/HTML/skiplist.html)

**数据结构 › 堆** · 沿用 A6 · 结构族

按优先级维持局部堆序，使极值可快速访问。这里涵盖单树和可合并的多树结构。按典型布局和合并方式比较堆。一个堆可以同时满足多种约束，优先队列只规定操作。最小堆和最大堆改变极值方向。二叉堆是 d 叉堆在 d 为 2 时的常见特例。 [NIST · heap](https://xlinux.nist.gov/dads/HTML/heap.html) [ODS 目录](https://opendatastructures.org/ods-java/Contents.html) [ods10](https://opendatastructures.org/ods-java/10_Heaps.html)

**数据结构 › 堆 › 数组隐式堆** · A7 新增 · 堆族

通过位置计算亲子关系，省去逐节点的子指针。按分支数和堆序组织比较。最大或最小方向只是选择，弱堆可另存标志位。 [ods10](https://opendatastructures.org/ods-java/10_Heaps.html) [two](https://doi.org/10.1145/6617.6621) [weak](https://xlinux.nist.gov/dads/HTML/weakheap.html)

**数据结构 › 堆 › 数组隐式堆 › 二叉堆** · 沿用 A6 · 结构

以完全二叉树组织，父键按最小堆或最大堆规则不大于或不小于子键。 [NIST · binary heap](https://xlinux.nist.gov/dads/HTML/binaryheap.html)

**数据结构 › 堆 › 数组隐式堆 › 多叉堆** · 沿用 A6 · 结构

将二叉堆推广到每个节点至多有 d 个孩子的紧凑树形。 [NIST · k-ary heap](https://xlinux.nist.gov/dads/HTML/karyheap.html)

**数据结构 › 堆 › 数组隐式堆 › 弱堆** · A7 新增 · 堆结构

放宽常规堆序，只对指定方向的后代约束极值，用标志位区分方向。 [weak](https://xlinux.nist.gov/dads/HTML/weakheap.html)

**数据结构 › 堆 › 数组隐式堆 › 最小最大堆** · A7 新增 · 堆结构

交替维护最小层和最大层，让两端极值都靠近根。 [two](https://doi.org/10.1145/6617.6621)

**数据结构 › 堆 › 可合并堆** · A7 新增 · 堆族

把两个堆合为一个堆是这些设计的核心操作。按控制合并代价的结构比较。支持合并的接口与采用何种堆分开。 [meld](https://cp-algorithms.com/data_structures/randomized_heap.html) [pair](https://sedgewick.io/wp-content/themes/sedgewick/papers/1986Pairing.pdf#page=2) [heap](https://www.cs.cmu.edu/afs/cs/academic/class/15210-s13/www/recitations/rec15.pdf#page=1) [skew](https://www.cs.cmu.edu/~sleator/papers/adjusting-heaps.pdf#page=1)

**数据结构 › 堆 › 可合并堆 › 二项堆** · 沿用 A6 · 结构

以一组堆序二项树表示，按阶合并相同规模的树。 [NIST · binomial heap](https://xlinux.nist.gov/dads/HTML/binomialheap.html)

**数据结构 › 堆 › 可合并堆 › 斐波那契堆** · 沿用 A6 · 结构

用堆序树集合延缓合并，通过切断与级联调整支持高效降低键值。 [NIST · fibonacci heap](https://xlinux.nist.gov/dads/HTML/fibonacciHeap.html)

**数据结构 › 堆 › 可合并堆 › 左偏堆** · A7 新增 · 堆结构

限制右路径长度，沿较短的一侧递归合并。 [heap](https://www.cs.cmu.edu/afs/cs/academic/class/15210-s13/www/recitations/rec15.pdf#page=1) [left](https://xlinux.nist.gov/dads/HTML/leftisttree.html)

**数据结构 › 堆 › 可合并堆 › 斜堆** · A7 新增 · 堆结构

合并时交换沿途子树，以自调整代替显式的左偏距离。 [skew](https://www.cs.cmu.edu/~sleator/papers/adjusting-heaps.pdf#page=1)

**数据结构 › 堆 › 可合并堆 › 配对堆** · A7 新增 · 堆结构

通过链接根合并多叉堆，删除极值时对孩子进行配对合并。 [pair](https://sedgewick.io/wp-content/themes/sedgewick/papers/1986Pairing.pdf#page=2)

**数据结构 › 堆 › 可合并堆 › 随机可合并堆** · A7 新增 · 堆结构

随机选择递归合并的子树，避免显式维护平衡信息。 [meld](https://cp-algorithms.com/data_structures/randomized_heap.html)

**数据结构 › 堆 › 可合并堆 › 空心堆** · A7 新增 · 堆结构

降低键值时可把元素移到新节点，暂时保留无元素的旧节点。 [hollow](https://arxiv.org/abs/1510.06535)

**数据结构 › 散列结构** · A7 新增 · 结构体系

用散列值组织键的查找路径。比较直接选桶与按散列值分段下钻。验证数据完整性的哈希不以查找为目标。 [ods](https://opendatastructures.org/ods-java/Contents.html) [hamt](https://www-old.cs.utah.edu/plt/publications/dls21-tzf.pdf#page=2)

**数据结构 › 散列结构 › 散列表** · 沿用 A6 · 结构族

将键散列到槽位或桶，结合冲突处理完成查找与更新。比较受限候选槽、分组元数据和动态分桶。探测步长与冲突处理留在卡片。链地址法在桶内处理冲突。开放寻址在表内继续选槽，可用线性探测、二次探测或双重散列。完美散列需说明键集条件。 [NIST · hash table](https://xlinux.nist.gov/dads/HTML/hashtab.html) [ods](https://opendatastructures.org/ods-java/Contents.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 散列结构 › 散列表 › 布谷鸟散列** · 恢复 A5 身份 · 散列表设计

给每个键限定少数候选槽。发生冲突时迁移已有键，必要时重建表。 [NIST · cuckoo hashing](https://xlinux.nist.gov/dads/HTML/cuckooHashing.html)

**数据结构 › 散列结构 › 散列表 › Swiss Table** · A7 新增 · 散列表设计

以紧凑控制字节记录槽状态与指纹，成组筛选可能匹配的键。 [swiss](https://abseil.io/about/design/swisstables)

**数据结构 › 散列结构 › 散列表 › 动态散列** · A7 新增 · 散列表族

通过逐桶分裂让文件或散列表随数据量增长。按桶地址和分裂次序区分。常规整表扩容不在此处展开。 [hash](https://courses.cs.duke.edu/fall19/compsci516/Lectures/Lecture-9-10-storage-index-notes.pdf#page=11) [extend](https://xlinux.nist.gov/dads/HTML/extendibleHashing.html) [linear](https://xlinux.nist.gov/dads/HTML/linearHashing.html)

**数据结构 › 散列结构 › 散列表 › 动态散列 › 可扩展散列** · A7 新增 · 动态散列

以可扩展目录定位共享前缀或后缀的桶，局部分裂时按需加深目录。 [extend](https://xlinux.nist.gov/dads/HTML/extendibleHashing.html) [hash](https://courses.cs.duke.edu/fall19/compsci516/Lectures/Lecture-9-10-storage-index-notes.pdf#page=11)

**数据结构 › 散列结构 › 散列表 › 动态散列 › 线性散列** · A7 新增 · 动态散列

分轮推进分裂位置，逐步切换桶地址函数，不等于线性探测。 [linear](https://xlinux.nist.gov/dads/HTML/linearHashing.html) [hash](https://courses.cs.duke.edu/fall19/compsci516/Lectures/Lecture-9-10-storage-index-notes.pdf#page=11)

**数据结构 › 散列结构 › 散列数组映射树** · A7 新增 · 散列索引

逐层消费散列值的位段，以位图和紧凑子数组表示稀疏分支。 [hamt](https://www-old.cs.utah.edu/plt/publications/dls21-tzf.pdf#page=2)

**数据结构 › 字符串与文本索引** · A7 新增 · 索引体系

用前缀、后缀或匹配状态支持字符串定位。按被索引的对象和导航方式比较。文档集合的词项倒排沿用信息检索身份。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [ac](https://cp-algorithms.com/string/aho_corasick.html) [sam](https://cp-algorithms.com/string/suffix-automaton.html) [fm](https://pages.di.unipi.it/ferragina/Libraries/fmindexV2/index.html)

**数据结构 › 字符串与文本索引 › 前缀树** · 沿用 A6 · 结构族

沿键的字符或位逐步选择分支，让公共前缀共享路径。按键的符号选分支。比较路径压缩、节点布局与字符比较，整数位专用索引另放。 [NIST · trie](https://xlinux.nist.gov/dads/HTML/trie.html)

**数据结构 › 字符串与文本索引 › 前缀树 › 压缩前缀树** · 沿用 A6 · 变体

把连续单分支路径压缩为一条带多个键片段的边。压缩单分支路径。Radix Tree、PATRICIA 在资料中用法有重叠，按键片段和分支判定位核对，暂不拆成多个星体。 [NIST · compact trie](https://xlinux.nist.gov/dads/HTML/compactTrie.html) [pat](https://xlinux.nist.gov/dads/HTML/patriciatree.html)

**数据结构 › 字符串与文本索引 › 前缀树 › 自适应基数树** · A7 新增 · 前缀索引

按实际分支数切换节点表示，并压缩单分支路径。 [art](https://db.in.tum.de/~leis/papers/ART.pdf#page=1)

**数据结构 › 字符串与文本索引 › 前缀树 › 三向单词查找树** · A7 新增 · 前缀索引

比较当前字符，小于和大于在同一深度寻找，相等才推进字符位置。 [tst](https://algs4.cs.princeton.edu/lectures/keynote/52Tries.pdf#page=24)

**数据结构 › 字符串与文本索引 › 后缀索引** · A7 新增 · 索引族

借文本后缀的位置或顺序定位子串。比较显式路径、排序位置和压缩导航。匹配状态机独立比较。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [sa](https://cp-algorithms.com/string/suffix-array.html) [sdsl](https://github.com/simongog/sdsl-lite) [fm](https://pages.di.unipi.it/ferragina/Libraries/fmindexV2/index.html)

**数据结构 › 字符串与文本索引 › 后缀索引 › 后缀树** · 沿用 A6 · 专用结构

为字符串的后缀建立压缩前缀组织，支持子串查找。把后缀 Trie 的单分支路径压缩。广义后缀树可对多份文本建索引。 [NIST · suffix tree](https://xlinux.nist.gov/dads/HTML/suffixtree.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 字符串与文本索引 › 后缀索引 › 压缩后缀树** · A7 新增 · 全文索引

紧凑编码树拓扑和后缀次序，仍提供后缀树导航。 [sdsl](https://github.com/simongog/sdsl-lite) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 字符串与文本索引 › 后缀索引 › 后缀数组** · A7 新增 · 全文索引

按后缀字典序排列起始位置，让共享前缀的后缀连续出现。LCP 数组记录相邻后缀间最长公共前缀的长度，可辅助查询。 [sa](https://cp-algorithms.com/string/suffix-array.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 字符串与文本索引 › 后缀索引 › 压缩后缀数组** · A7 新增 · 全文索引

压缩后缀位置序列，按需恢复指定排名处的位置。 [sdsl](https://github.com/simongog/sdsl-lite) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 字符串与文本索引 › 后缀索引 › FM 索引** · A7 新增 · 全文索引

在文本的 BWT 上按字符计数反向缩小匹配区间，可配合采样定位。按游程压缩 BWT 是实现选择。并非所有 FM 索引都使用游程编码。 [fm](https://pages.di.unipi.it/ferragina/Libraries/fmindexV2/index.html) [sdsl](https://github.com/simongog/sdsl-lite)

**数据结构 › 字符串与文本索引 › 字符串匹配自动机** · A7 新增 · 索引族

预存字符转移和状态，使扫描可以复用已匹配的信息。按预处理模式集合或单份文本比较。这里只收状态结构，构造和扫描步骤不单列。 [ac](https://cp-algorithms.com/string/aho_corasick.html) [sam](https://cp-algorithms.com/string/suffix-automaton.html)

**数据结构 › 字符串与文本索引 › 字符串匹配自动机 › AC 自动机** · A7 新增 · 状态结构

在模式前缀树上保存失败链接与输出，扫描时可识别多个模式。 [ac](https://cp-algorithms.com/string/aho_corasick.html)

**数据结构 › 字符串与文本索引 › 字符串匹配自动机 › 后缀自动机** · A7 新增 · 状态结构

以结束位置等价类组织子串状态，标记终态后识别文本的后缀。 [sam](https://cp-algorithms.com/string/suffix-automaton.html)

**数据结构 › 区间与序列查询** · A7 新增 · 索引体系

在已有序列上预存摘要，避免每次查询重扫整段。按静态预处理、动态维护与值分布查询比较。查找重叠区间和几何点集另放。 [seg](https://cp-algorithms.com/data_structures/segment_tree.html) [fen](https://cp-algorithms.com/data_structures/fenwick.html) [st](https://cp-algorithms.com/data_structures/sparse-table.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [wave](https://www.sciencedirect.com/science/article/pii/S0306437914000945)

**数据结构 › 区间与序列查询 › 静态区间查询结构** · A7 新增 · 索引族

针对不频繁改变的序列预计算区间答案。比较前缀差与二次幂分块。查询任务本身不作为结构。 [st](https://cp-algorithms.com/data_structures/sparse-table.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 区间与序列查询 › 静态区间查询结构 › 前缀和数组** · A7 新增 · 序列摘要

保存各前缀之和，两个边界前缀相减得到区间和。 [st](https://cp-algorithms.com/data_structures/sparse-table.html) [seg](https://cp-algorithms.com/data_structures/segment_tree.html)

**数据结构 › 区间与序列查询 › 静态区间查询结构 › 稀疏表** · A7 新增 · 序列索引

预存长度为二的幂的区间摘要，幂等操作可组合两个重叠区间。 [st](https://cp-algorithms.com/data_structures/sparse-table.html)

**数据结构 › 区间与序列查询 › 树状数组** · A7 新增 · 序列索引

按索引二进制低位确定每项覆盖的区间，支持前缀查询和增量更新。 [fen](https://cp-algorithms.com/data_structures/fenwick.html)

**数据结构 › 区间与序列查询 › 线段树** · A7 新增 · 序列索引

递归分割下标区间，在各段保存可合并摘要。比较节点中存放的内容与跨版本复用。延迟标记和按需建点是可组合机制。懒标记延后传播，隐式建树按需分配节点。两者可独立使用。归并树虽常静态使用，仍保留区间分解。 [seg](https://cp-algorithms.com/data_structures/segment_tree.html)

**数据结构 › 区间与序列查询 › 线段树 › 持久化线段树** · A7 新增 · 版本索引

更新时复制变化路径并共享未改子树，按根访问历史版本，可用多版计数求区间第 k 小。 [seg](https://cp-algorithms.com/data_structures/segment_tree.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 区间与序列查询 › 线段树 › 归并树** · A7 新增 · 序列索引

在线段树节点保存区间的有序元素表，用于按值统计。典型构造为静态。 [seg](https://cp-algorithms.com/data_structures/segment_tree.html)

**数据结构 › 区间与序列查询 › 小波序列索引** · A7 新增 · 索引族

逐层分解符号值，用位序列把原区间映射到子区间。比较树节点和整层重排。按序列查询定位，压缩能力另记。 [wave](https://www.sciencedirect.com/science/article/pii/S0306437914000945) [sdsl](https://github.com/simongog/sdsl-lite)

**数据结构 › 区间与序列查询 › 小波序列索引 › 小波树** · A7 新增 · 序列索引

在符号树各节点记录元素向哪侧分流，支持计数和选择。 [sdsl](https://github.com/simongog/sdsl-lite) [wave](https://www.sciencedirect.com/science/article/pii/S0306437914000945)

**数据结构 › 区间与序列查询 › 小波序列索引 › 小波矩阵** · A7 新增 · 序列索引

逐层整体重排符号并记录位图与零的数量，省去逐节点导航信息。 [wave](https://www.sciencedirect.com/science/article/pii/S0306437914000945)

**数据结构 › 整数搜索** · A7 新增 · 索引体系

利用整数值域、二进制前缀或机器字操作加速有序查找。比较前缀导航、值域递归与字级并行。文本前缀树不要求固定字长。 [char](https://opendatastructures.org/ods-java/13_Data_Structures_Integers.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 整数搜索 › 二进制前缀树** · A7 新增 · 整数索引

沿整数各位选择左右分支，叶子按位串次序排列。比较逐位导航、散列前缀和抽样分桶。Y-fast 只对代表键建上层索引。本入口限定为定长整数键。X-fast 与 Y-fast 是这个技术体系中的比较对象，后者用代表键索引，不是把所有键重新建一次 Trie。 [char](https://opendatastructures.org/ods-java/13_Data_Structures_Integers.html)

**数据结构 › 整数搜索 › 二进制前缀树 › X-fast Trie** · A7 新增 · 整数索引

按深度散列已有前缀，通过二分深度寻找最长匹配前缀。 [char](https://opendatastructures.org/ods-java/13_Data_Structures_Integers.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 整数搜索 › 二进制前缀树 › Y-fast Trie** · A7 新增 · 整数索引

用 X-fast 索引稀疏代表键，其余键分桶维护有序集合。 [char](https://opendatastructures.org/ods-java/13_Data_Structures_Integers.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 整数搜索 › van Emde Boas 树** · A7 新增 · 整数索引

将整数宇宙递归分成簇，并用摘要记录非空簇，支持前驱和后继查询。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 整数搜索 › 融合树** · A7 新增 · 整数索引

抽取区分键的关键位，在一个机器字内并行比较多个分隔键。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 空间与几何结构** · A7 新增 · 结构体系

组织几何对象、位置或邻接拓扑，支持定位、裁剪或遍历。比较空间分割、对象包围、正交查询与拓扑。图形应用与数据库产品不作为成员。 [geometric](https://doc.cgal.org/latest/Manual/packages.html) [spatial](https://www.boost.org/doc/libs/latest/libs/geometry/doc/html/geometry/spatial_indexes/introduction.html) [sklearn](https://scikit-learn.org/stable/modules/neighbors.html)

**数据结构 › 空间与几何结构 › 空间划分树** · A7 新增 · 空间索引族

递归切分对象所在空间，沿相交子区域查找。按等分、轴向切分和一般超平面比较。包围对象的边界可以重叠，另放。 [space](https://doc.cgal.org/6.2/Orthtree/index.html) [sklearn](https://scikit-learn.org/stable/modules/neighbors.html) [bsp](https://xlinux.nist.gov/dads/HTML/bsptree.html)

**数据结构 › 空间与几何结构 › 空间划分树 › 四叉树** · A7 新增 · 空间索引

在二维区域内递归划分四个子区，此处以方形区域等分为例。 [space](https://doc.cgal.org/6.2/Orthtree/index.html) [quad](https://xlinux.nist.gov/dads/HTML/quadtree.html)

**数据结构 › 空间与几何结构 › 空间划分树 › 八叉树** · A7 新增 · 空间索引

将三维空间递归分为八个子区，可只细分有细节的区域。 [space](https://doc.cgal.org/6.2/Orthtree/index.html) [oct](https://xlinux.nist.gov/dads/HTML/octree.html)

**数据结构 › 空间与几何结构 › 空间划分树 › KD 树** · A7 新增 · 空间索引

递归选择坐标轴与切分值，把点集分到两侧。 [sklearn](https://scikit-learn.org/stable/modules/neighbors.html) [geometric](https://doc.cgal.org/latest/Manual/packages.html)

**数据结构 › 空间与几何结构 › 空间划分树 › BSP 树** · A7 新增 · 空间索引

用超平面递归二分空间，切分方向不必平行于坐标轴。 [bsp](https://xlinux.nist.gov/dads/HTML/bsptree.html)

**数据结构 › 空间与几何结构 › 包围体层次结构** · A7 新增 · 空间索引族

以包围区域概括一组对象，筛除不可能命中的子树。按包围形状和索引维护方式比较。R 树与球树在此共享剪枝思想，不主张同一派生谱系。 [geometric](https://doc.cgal.org/latest/Manual/packages.html) [spatial](https://www.boost.org/doc/libs/latest/libs/geometry/doc/html/geometry/spatial_indexes/introduction.html) [sklearn](https://scikit-learn.org/stable/modules/neighbors.html)

**数据结构 › 空间与几何结构 › 包围体层次结构 › AABB 树** · A7 新增 · 空间索引

用轴对齐包围盒逐级包住几何图元，缩小相交和距离查询范围。 [geometric](https://doc.cgal.org/latest/Manual/packages.html)

**数据结构 › 空间与几何结构 › 包围体层次结构 › 球树** · A7 新增 · 度量索引

按中心与半径包围点集，通过距离下界排除整组候选。 [sklearn](https://scikit-learn.org/stable/modules/neighbors.html)

**数据结构 › 空间与几何结构 › 包围体层次结构 › R 树** · A7 新增 · 空间索引

以多层包围矩形组织空间对象，查询时可进入多个相交分支。比较如何减少包围区域重叠。磁盘页的使用不使其归入普通 B 树。 [spatial](https://www.boost.org/doc/libs/latest/libs/geometry/doc/html/geometry/spatial_indexes/introduction.html)

**数据结构 › 空间与几何结构 › 包围体层次结构 › R 树 › R+ 树** · A7 新增 · 空间索引

限制中间层区域重叠，跨界对象可能在多个区域记录。 [rplus](https://xlinux.nist.gov/dads/HTML/rplustree.html)

**数据结构 › 空间与几何结构 › 包围体层次结构 › R 树 › R* 树** · A7 新增 · 空间索引

通过调整插入和分裂策略，控制包围矩形的重叠与覆盖。 [spatial](https://www.boost.org/doc/libs/latest/libs/geometry/doc/html/geometry/spatial_indexes/introduction.html)

**数据结构 › 空间与几何结构 › 范围树** · A7 新增 · 几何索引

在不同坐标维度嵌套有序索引，用于正交范围内的点查询。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [geometric](https://doc.cgal.org/latest/Manual/packages.html)

**数据结构 › 空间与几何结构 › 双向连接边表** · A7 新增 · 拓扑结构

用成对半边连接顶点、边界和面，支持沿细分边界遍历。 [geod](https://doc.cgal.org/6.1.2/Arrangement_on_surface_2/classAosDcel.html)

**数据结构 › 图与连通性** · A7 新增 · 结构体系

区分边的记录和连接变化时需要维护的状态。图保存邻接，集合分区和动态森林维护连通性。遍历与求路步骤属于算法。 [ods](https://opendatastructures.org/ods-java/Contents.html) [dsu](https://cp-algorithms.com/data_structures/disjoint_set_union.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 图与连通性 › 图** · 沿用 A6 · 结构

用顶点表示对象，用边表示对象之间的连接。顶点和边可带方向、权重等约束。边表列边，邻接表按点列邻居，邻接矩阵按顶点对记录连接。CSR 可编码稀疏邻接矩阵。DAG 是有向无环约束。 [ODS §12](https://opendatastructures.org/ods-java/12_Graphs.html) [ods](https://opendatastructures.org/ods-java/Contents.html) [sparse](https://docs.scipy.org/doc/scipy/tutorial/sparse.html)

**数据结构 › 图与连通性 › 并查集** · A7 新增 · 分区结构

用代表元维护互不相交的集合，支持合并与查找，不直接支持任意拆分。按秩或大小合并、路径压缩是维护策略。支持回滚还要记录更改，不把它等同于任意版本访问。 [dsu](https://cp-algorithms.com/data_structures/disjoint_set_union.html)

**数据结构 › 图与连通性 › 动态森林** · A7 新增 · 动态结构族

维护可连接和切断树边的森林，支持在线查询。比较按路径和按遍历序列组织。一般图还需要处理非树边。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 图与连通性 › 动态森林 › 动态树 LCT** · A7 新增 · 动态森林

把树分解为可调整的路径，支持连接、切断和路径查询。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 图与连通性 › 动态森林 › 欧拉游览树** · A7 新增 · 动态森林

用可切分和连接的序列保存树的欧拉游览，维护森林连通性。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

**数据结构 › 过滤与流式摘要** · A7 新增 · 摘要体系

用紧凑状态回答有限问题，以误差换空间。按要回答的问题比较。概率保证和确定性误差界有区别，可合并性也需单独核对。 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/) [sketch](https://datasketches.apache.org/docs/Architecture/MajorSketchFamilies.html)

**数据结构 › 过滤与流式摘要 › 近似成员过滤器** · A7 新增 · 过滤器族

判断一个键是否可能存在，容许一定误报。按位标记与指纹桶区分，不返回完整键值。 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/)

**数据结构 › 过滤与流式摘要 › 近似成员过滤器 › 布隆过滤器** · A7 新增 · 过滤器

将一个键映射到多个位，标准只增版本中任一位未置位即可排除。 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/)

**数据结构 › 过滤与流式摘要 › 近似成员过滤器 › 布谷鸟过滤器** · A7 新增 · 过滤器

在候选桶中存短指纹而非完整键，支持删除已知存在的条目。 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/)

**数据结构 › 过滤与流式摘要 › Count-Min 摘要** · A7 新增 · 频率摘要

更新多行散列计数器，在非负更新下取最小计数估计某项频率。 [cm](https://dimacs.rutgers.edu/~graham/pubs/papers/encalgs-cm.pdf#page=1) [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/)

**数据结构 › 过滤与流式摘要 › 基数摘要** · A7 新增 · 摘要族

估计不同元素数量，避免保存全集。比较寄存器统计与阈值采样。单项频率和集合相似度另放。 [sketch](https://datasketches.apache.org/docs/Architecture/MajorSketchFamilies.html) [data](https://datasketches.apache.org/docs/pdf/DataSketches_13Mar2025.pdf#page=23)

**数据结构 › 过滤与流式摘要 › 基数摘要 › HyperLogLog** · A7 新增 · 基数摘要

分桶维护哈希位串的极值统计，组合估计去重数量。 [sketch](https://datasketches.apache.org/docs/Architecture/MajorSketchFamilies.html) [data](https://datasketches.apache.org/docs/pdf/DataSketches_13Mar2025.pdf#page=23)

**数据结构 › 过滤与流式摘要 › 基数摘要 › Theta 摘要** · A7 新增 · 集合摘要

保留阈值以下的不同散列值，支持集合运算后的基数估计。 [sketch](https://datasketches.apache.org/docs/Architecture/MajorSketchFamilies.html) [data](https://datasketches.apache.org/docs/pdf/DataSketches_13Mar2025.pdf#page=23)

**数据结构 › 过滤与流式摘要 › MinHash 签名** · A7 新增 · 相似度摘要

保留多组最小哈希值，通过签名一致比例估计集合的 Jaccard 相似度。 [minhash](https://web.stanford.edu/class/cs276/handouts/lecture15-webchar-handout-1-per.pdf#page=52)

**数据结构 › 过滤与流式摘要 › 分位数摘要** · A7 新增 · 摘要族

近似回答数据流中的排名和分位点。按保留样本或聚类中心区分。尾部精度和误差保证不能互换。 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/) [kll](https://datasketches.apache.org/docs/KLL/KLLSketch.html)

**数据结构 › 过滤与流式摘要 › 分位数摘要 › KLL 摘要** · A7 新增 · 分位数摘要

分层压缩带权样本，以受控的秩误差估计分位数。 [kll](https://datasketches.apache.org/docs/KLL/KLLSketch.html)

**数据结构 › 过滤与流式摘要 › 分位数摘要 › t-digest** · A7 新增 · 分位数摘要

使用大小受限的带权中心概括分布，尤其关注尾部分位点。 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/)

**数据结构 › 紧凑存储与导航** · A7 新增 · 结构体系

在减少存储的同时保留查询或导航能力。这里收编码直接决定访问方式的结构。已形成独立家族的全文与序列索引不重复。 [succ](https://www2.wild-inter.net/teaching/advds/06-succinct-data-structures) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [sdsl](https://github.com/simongog/sdsl-lite) [oroar](https://roaringbitmap.org/)

**数据结构 › 紧凑存储与导航 › 秩选位向量** · A7 新增 · 位索引

为位串补充索引，快速回答前缀置位数与第几个置位出现在哪里。 [succ](https://www2.wild-inter.net/teaching/advds/06-succinct-data-structures) [sdsl](https://github.com/simongog/sdsl-lite)

**数据结构 › 紧凑存储与导航 › RRR 位向量** · A7 新增 · 压缩位索引

按块中一的数量和同类序号编码位串，配合采样支持秩选查询。 [rrr](https://simongog.github.io/sdsl/a00248.html) [sdsl](https://github.com/simongog/sdsl-lite)

**数据结构 › 紧凑存储与导航 › Elias–Fano 表示** · A7 新增 · 单调序列编码

拆分单调整数的高低位，用一元形式表达高位并紧凑保存低位。 [ef](https://vigna.di.unimi.it/algoweb/EliasFano.pdf#page=6)

**数据结构 › 紧凑存储与导航 › Roaring 位图** · A7 新增 · 压缩位图

把整数按高位分块，再按块内分布选择数组、位图或游程容器。 [oroar](https://roaringbitmap.org/)

**数据结构 › 紧凑存储与导航 › 简洁树** · A7 新增 · 树编码

以接近拓扑信息下界的空间编码树形并支持导航。平衡括号按进入和离开节点编码，LOUDS 按层记录度数。节省指针并不自动达到简洁表示的空间界。 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [succ](https://www2.wild-inter.net/teaching/advds/06-succinct-data-structures) [sdsl](https://github.com/simongog/sdsl-lite)
