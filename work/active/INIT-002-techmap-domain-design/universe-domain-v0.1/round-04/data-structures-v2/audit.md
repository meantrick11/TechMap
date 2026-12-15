# V2 · 目录核对
## 单成员聚合（按原目录保留）
- 集合 → 有序集合
- 分块数组 → Rootish Array Stack
- 位数组 → 秩选位向量
- 秩选位向量 → RRR Bit Vector
- 后缀数组 → Compressed Suffix Array
- 多路搜索树 → B 树
- Suffix Tree → Compressed Suffix Tree
- Binary Trie → X-fast Trie
- 包围体层次结构 → AABB Tree
- 多叉堆 → Binary Heap
- 有向图 → 有向无环图
- 压缩位图 → Roaring Bitmap
- 频率摘要 → Count-Min Sketch

## 跨域待审（仅指向原快照，不创建新关系）
- [AC 自动机（Aho-Corasick Automaton）](../r4-a7-data-structures/branch.json) · ac-automaton · 多模式匹配状态结构
- [后缀自动机（Suffix Automaton）](../r4-a7-data-structures/branch.json) · suffix-automaton · 文本的状态索引
- [双向连接边表（Doubly Connected Edge List）](../r4-a7-data-structures/branch.json) · dcel · 几何拓扑存储
- [Hierarchical Navigable Small World（HNSW）](../r4-a2/structure.json) · SU050 · 近邻图索引
- [IVF（向量分区倒排检索）](../r4-a2/structure.json) · ivf · 向量分区索引
- [LSH（近邻检索中的局部敏感哈希）](../r4-a2/structure.json) · lsh · 近邻散列检索
- [Inverted Index（倒排索引）](../r4-a2/structure.json) · SU046 · 词项到文档的倒排索引

## 未在本版展开的 A7 身份
以下保留在 A7 快照，不删除、不转向。
- 数组与序列结构 · sequence-storage
- 树与有序搜索 · tree-search
- 数组隐式堆 · implicit-heaps
- 散列结构 · hash-structures
- 字符串与文本索引 · text-index
- 后缀索引 · suffix-index
- 字符串匹配自动机 · string-automata
- 区间与序列查询 · range-structures
- 静态区间查询结构 · static-range
- 整数搜索 · integer-index
- 空间与几何结构 · geometry-index
- 图与连通性 · graph-connectivity
- 紧凑存储与导航 · compact-structures

## 全量身份和路径对照

|ID|A7 路径或来源|V2 路径|
|---|---|---|
|data-structures|数据结构|数据结构|
|adt|数据结构 › 抽象数据类型|数据结构 › 抽象数据类型|
|list-adt|数据结构 › 抽象数据类型 › 列表|数据结构 › 抽象数据类型 › 列表|
|stack|数据结构 › 抽象数据类型 › 栈|数据结构 › 抽象数据类型 › 栈|
|queue-family|V2 补充|数据结构 › 抽象数据类型 › 队列|
|queue|数据结构 › 抽象数据类型 › 队列|数据结构 › 抽象数据类型 › 队列 › FIFO Queue|
|deque|数据结构 › 抽象数据类型 › 双端队列|数据结构 › 抽象数据类型 › 队列 › 双端队列|
|priority-queue|数据结构 › 抽象数据类型 › 优先队列|数据结构 › 抽象数据类型 › 队列 › 优先队列|
|set-family|V2 补充|数据结构 › 抽象数据类型 › 集合体系|
|set-adt|数据结构 › 抽象数据类型 › 集合|数据结构 › 抽象数据类型 › 集合体系 › 集合|
|ordered-set|数据结构 › 抽象数据类型 › 有序集合|数据结构 › 抽象数据类型 › 集合体系 › 集合 › 有序集合|
|multiset|数据结构 › 抽象数据类型 › 多重集合|数据结构 › 抽象数据类型 › 集合体系 › 多重集合|
|disjoint-set-adt|V2 补充|数据结构 › 抽象数据类型 › 集合体系 › 不相交集合|
|dictionary-adt|数据结构 › 抽象数据类型 › 字典|数据结构 › 抽象数据类型 › 字典 / 映射|
|ordered-map|V2 补充|数据结构 › 抽象数据类型 › 字典 / 映射 › 有序映射|
|multimap|V2 补充|数据结构 › 抽象数据类型 › 字典 / 映射 › 多重映射|
|array|数据结构 › 数组与序列结构 › 数组|数据结构 › 数组|
|dynamic-array|数据结构 › 数组与序列结构 › 数组 › 动态数组|数据结构 › 数组 › 动态数组|
|segmented-array|A7 本位演示|数据结构 › 数组 › 分块数组|
|rootish-array|数据结构 › 数组与序列结构 › 数组 › Rootish 数组栈|数据结构 › 数组 › 分块数组 › Rootish Array Stack|
|bit-vector|数据结构 › 数组与序列结构 › 数组 › 位数组|数据结构 › 数组 › 位数组|
|rank-select-vector|数据结构 › 紧凑存储与导航 › 秩选位向量|数据结构 › 数组 › 位数组 › 秩选位向量|
|rrr-vector|数据结构 › 紧凑存储与导航 › RRR 位向量|数据结构 › 数组 › 位数组 › 秩选位向量 › RRR Bit Vector|
|prefix-sums|数据结构 › 区间与序列查询 › 静态区间查询结构 › 前缀和数组|数据结构 › 数组 › 前缀和数组|
|suffix-array|数据结构 › 字符串与文本索引 › 后缀索引 › 后缀数组|数据结构 › 数组 › 后缀数组|
|compressed-suffix-array|数据结构 › 字符串与文本索引 › 后缀索引 › 压缩后缀数组|数据结构 › 数组 › 后缀数组 › Compressed Suffix Array|
|linked-list|数据结构 › 数组与序列结构 › 链表|数据结构 › 链表|
|singly-linked-list|数据结构 › 数组与序列结构 › 链表 › 单向链表|数据结构 › 链表 › 单向链表|
|doubly-linked-list|数据结构 › 数组与序列结构 › 链表 › 双向链表|数据结构 › 链表 › 双向链表|
|circular-list|数据结构 › 数组与序列结构 › 链表 › 循环链表|数据结构 › 链表 › 循环链表|
|unrolled-linked-list|A7 本位演示|数据结构 › 链表 › 展开链表|
|tree|数据结构 › 树与有序搜索 › 树|数据结构 › 树|
|binary-tree|数据结构 › 树与有序搜索 › 树 › 二叉树|数据结构 › 树 › 二叉树|
|binary-search-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树|
|balanced-bst|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树|
|avl-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › AVL 树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › AVL Tree|
|red-black-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 红黑树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › Red-Black Tree|
|wavl-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 弱 AVL 树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › WAVL Tree|
|scapegoat-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 替罪羊树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › Scapegoat Tree|
|splay-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 伸展树|数据结构 › 树 › 二叉树 › 二叉搜索树 › Splay Tree|
|treap|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 树堆|数据结构 › 树 › 二叉树 › 二叉搜索树 › Treap|
|augmented-bst|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 增广二叉搜索树|
|order-statistic-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树 › 顺序统计树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 增广二叉搜索树 › Order-Statistic Tree|
|interval-search-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树 › 区间搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 增广二叉搜索树 › Interval Search Tree|
|threaded-binary-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 线索二叉树|数据结构 › 树 › 二叉树 › 线索二叉树|
|multiway-search-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树|数据结构 › 树 › 多路搜索树|
|b-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树|数据结构 › 树 › 多路搜索树 › B 树|
|b-plus-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › B+ 树|数据结构 › 树 › 多路搜索树 › B 树 › B+ Tree|
|b-star-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › B* 树|数据结构 › 树 › 多路搜索树 › B 树 › B* Tree|
|two-three-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › 2-3 树|数据结构 › 树 › 多路搜索树 › B 树 › 2-3 Tree|
|two-three-four-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › 2-3-4 树|数据结构 › 树 › 多路搜索树 › B 树 › 2-3-4 Tree|
|be-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › 缓冲写入 Bε 树|数据结构 › 树 › 多路搜索树 › B 树 › Bε-tree|
|cache-oblivious-btree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › 缓存无关 B 树|数据结构 › 树 › 多路搜索树 › B 树 › Cache-Oblivious B-tree|
|trie|数据结构 › 字符串与文本索引 › 前缀树|数据结构 › 树 › 前缀树|
|compact-trie|数据结构 › 字符串与文本索引 › 前缀树 › 压缩前缀树|数据结构 › 树 › 前缀树 › 压缩前缀树|
|adaptive-radix-tree|数据结构 › 字符串与文本索引 › 前缀树 › 自适应基数树|数据结构 › 树 › 前缀树 › 压缩前缀树 › Adaptive Radix Tree|
|suffix-tree|数据结构 › 字符串与文本索引 › 后缀索引 › 后缀树|数据结构 › 树 › 前缀树 › 压缩前缀树 › Suffix Tree|
|compressed-suffix-tree|数据结构 › 字符串与文本索引 › 后缀索引 › 压缩后缀树|数据结构 › 树 › 前缀树 › 压缩前缀树 › Suffix Tree › Compressed Suffix Tree|
|binary-trie|数据结构 › 整数搜索 › 二进制前缀树|数据结构 › 树 › 前缀树 › Binary Trie|
|x-fast-trie|数据结构 › 整数搜索 › 二进制前缀树 › X-fast Trie|数据结构 › 树 › 前缀树 › Binary Trie › X-fast Trie|
|y-fast-trie|数据结构 › 整数搜索 › 二进制前缀树 › Y-fast Trie|数据结构 › 树 › 前缀树 › Y-fast Trie|
|ternary-search-trie|数据结构 › 字符串与文本索引 › 前缀树 › 三向单词查找树|数据结构 › 树 › 前缀树 › Ternary Search Trie|
|hamt|数据结构 › 散列结构 › 散列数组映射树|数据结构 › 树 › 前缀树 › HAMT|
|segment-tree|数据结构 › 区间与序列查询 › 线段树|数据结构 › 树 › 线段树|
|persistent-segment-tree|数据结构 › 区间与序列查询 › 线段树 › 持久化线段树|数据结构 › 树 › 线段树 › Persistent Segment Tree|
|merge-sort-tree|数据结构 › 区间与序列查询 › 线段树 › 归并树|数据结构 › 树 › 线段树 › Merge Sort Tree|
|space-partition|数据结构 › 空间与几何结构 › 空间划分树|数据结构 › 树 › 空间划分树|
|quadtree|数据结构 › 空间与几何结构 › 空间划分树 › 四叉树|数据结构 › 树 › 空间划分树 › Quadtree|
|octree|数据结构 › 空间与几何结构 › 空间划分树 › 八叉树|数据结构 › 树 › 空间划分树 › Octree|
|kd-tree|数据结构 › 空间与几何结构 › 空间划分树 › KD 树|数据结构 › 树 › 空间划分树 › KD Tree|
|bsp-tree|数据结构 › 空间与几何结构 › 空间划分树 › BSP 树|数据结构 › 树 › 空间划分树 › BSP Tree|
|r-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › R 树|数据结构 › 树 › R 树|
|r-plus-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › R 树 › R+ 树|数据结构 › 树 › R 树 › R+ Tree|
|r-star-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › R 树 › R* 树|数据结构 › 树 › R 树 › R* Tree|
|bvh|数据结构 › 空间与几何结构 › 包围体层次结构|数据结构 › 树 › 包围体层次结构|
|aabb-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › AABB 树|数据结构 › 树 › 包围体层次结构 › AABB Tree|
|sequence-trees|数据结构 › 数组与序列结构 › 树形序列|数据结构 › 树 › 树形序列结构|
|text-rope|数据结构 › 数组与序列结构 › 树形序列 › 绳索字符串|数据结构 › 树 › 树形序列结构 › Rope|
|piece-tree|数据结构 › 数组与序列结构 › 树形序列 › 片段树|数据结构 › 树 › 树形序列结构 › Piece Tree|
|finger-tree|数据结构 › 数组与序列结构 › 树形序列 › 指树|数据结构 › 树 › 树形序列结构 › Finger Tree|
|rrb-tree|数据结构 › 数组与序列结构 › 树形序列 › RRB 树|数据结构 › 树 › 树形序列结构 › RRB Tree|
|dynamic-forest|数据结构 › 图与连通性 › 动态森林|数据结构 › 树 › 动态森林数据结构|
|link-cut-tree|数据结构 › 图与连通性 › 动态森林 › 动态树 LCT|数据结构 › 树 › 动态森林数据结构 › Link-Cut Tree|
|euler-tour-tree|数据结构 › 图与连通性 › 动态森林 › 欧拉游览树|数据结构 › 树 › 动态森林数据结构 › Euler Tour Tree|
|wavelet-family|数据结构 › 区间与序列查询 › 小波序列索引|数据结构 › 树 › 小波树体系|
|wavelet-tree|数据结构 › 区间与序列查询 › 小波序列索引 › 小波树|数据结构 › 树 › 小波树体系 › Wavelet Tree|
|wavelet-matrix|数据结构 › 区间与序列查询 › 小波序列索引 › 小波矩阵|数据结构 › 树 › 小波树体系 › Wavelet Matrix|
|ball-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › 球树|数据结构 › 树 › Ball Tree|
|range-tree|数据结构 › 空间与几何结构 › 范围树|数据结构 › 树 › Range Tree|
|veb-tree|数据结构 › 整数搜索 › van Emde Boas 树|数据结构 › 树 › van Emde Boas Tree|
|fusion-tree|数据结构 › 整数搜索 › 融合树|数据结构 › 树 › Fusion Tree|
|succinct-tree|数据结构 › 紧凑存储与导航 › 简洁树|数据结构 › 树 › Succinct Tree|
|heap-family|数据结构 › 堆|数据结构 › 堆|
|d-ary-heap|数据结构 › 堆 › 数组隐式堆 › 多叉堆|数据结构 › 堆 › 多叉堆|
|binary-heap|数据结构 › 堆 › 数组隐式堆 › 二叉堆|数据结构 › 堆 › 多叉堆 › Binary Heap|
|meldable-heaps|数据结构 › 堆 › 可合并堆|数据结构 › 堆 › 可合并堆|
|binomial-heap|数据结构 › 堆 › 可合并堆 › 二项堆|数据结构 › 堆 › 可合并堆 › Binomial Heap|
|fibonacci-heap|数据结构 › 堆 › 可合并堆 › 斐波那契堆|数据结构 › 堆 › 可合并堆 › Fibonacci Heap|
|leftist-heap|数据结构 › 堆 › 可合并堆 › 左偏堆|数据结构 › 堆 › 可合并堆 › Leftist Heap|
|skew-heap|数据结构 › 堆 › 可合并堆 › 斜堆|数据结构 › 堆 › 可合并堆 › Skew Heap|
|pairing-heap|数据结构 › 堆 › 可合并堆 › 配对堆|数据结构 › 堆 › 可合并堆 › Pairing Heap|
|randomized-meldable-heap|数据结构 › 堆 › 可合并堆 › 随机可合并堆|数据结构 › 堆 › 可合并堆 › Randomized Meldable Heap|
|hollow-heap|数据结构 › 堆 › 可合并堆 › 空心堆|数据结构 › 堆 › 可合并堆 › Hollow Heap|
|weak-heap|数据结构 › 堆 › 数组隐式堆 › 弱堆|数据结构 › 堆 › Weak Heap|
|min-max-heap|数据结构 › 堆 › 数组隐式堆 › 最小最大堆|数据结构 › 堆 › Min-Max Heap|
|hash-table|数据结构 › 散列结构 › 散列表|数据结构 › 散列表|
|cuckoo-hashing|数据结构 › 散列结构 › 散列表 › 布谷鸟散列|数据结构 › 散列表 › Cuckoo Hashing|
|swiss-table|数据结构 › 散列结构 › 散列表 › Swiss Table|数据结构 › 散列表 › Swiss Table|
|dynamic-hashing|数据结构 › 散列结构 › 散列表 › 动态散列|数据结构 › 散列表 › 动态散列|
|extendible-hashing|数据结构 › 散列结构 › 散列表 › 动态散列 › 可扩展散列|数据结构 › 散列表 › 动态散列 › Extendible Hashing|
|linear-hashing|数据结构 › 散列结构 › 散列表 › 动态散列 › 线性散列|数据结构 › 散列表 › 动态散列 › Linear Hashing|
|graph|数据结构 › 图与连通性 › 图|数据结构 › 图|
|directed-graph|V2 补充|数据结构 › 图 › 有向图|
|dag|V2 补充|数据结构 › 图 › 有向图 › 有向无环图|
|undirected-graph|V2 补充|数据结构 › 图 › 无向图|
|bipartite-graph|V2 补充|数据结构 › 图 › 二分图|
|multigraph|V2 补充|数据结构 › 图 › 多重图|
|skip-list|数据结构 › 树与有序搜索 › 跳表|数据结构 › 跳表|
|dsu|数据结构 › 图与连通性 › 并查集|数据结构 › 并查集|
|buffer-structures|A7 本位演示|数据结构 › 缓冲区结构|
|ring-buffer|数据结构 › 数组与序列结构 › 环形缓冲区|数据结构 › 缓冲区结构 › Circular Buffer|
|gap-buffer|数据结构 › 数组与序列结构 › 间隙缓冲区|数据结构 › 缓冲区结构 › Gap Buffer|
|fenwick-tree|数据结构 › 区间与序列查询 › 树状数组|数据结构 › 树状数组|
|sparse-table|数据结构 › 区间与序列查询 › 静态区间查询结构 › 稀疏表|数据结构 › 稀疏表|
|compressed-bitmap|A7 本位演示|数据结构 › 压缩位图|
|roaring-bitmap|数据结构 › 紧凑存储与导航 › Roaring 位图|数据结构 › 压缩位图 › Roaring Bitmap|
|membership-filters|数据结构 › 过滤与流式摘要 › 近似成员过滤器|数据结构 › 近似成员过滤器|
|bloom-filter|数据结构 › 过滤与流式摘要 › 近似成员过滤器 › 布隆过滤器|数据结构 › 近似成员过滤器 › Bloom Filter|
|cuckoo-filter|数据结构 › 过滤与流式摘要 › 近似成员过滤器 › 布谷鸟过滤器|数据结构 › 近似成员过滤器 › Cuckoo Filter|
|summaries|数据结构 › 过滤与流式摘要|数据结构 › 数据摘要结构|
|frequency-sketches|V2 补充|数据结构 › 数据摘要结构 › 频率摘要|
|count-min-sketch|数据结构 › 过滤与流式摘要 › Count-Min 摘要|数据结构 › 数据摘要结构 › 频率摘要 › Count-Min Sketch|
|distinct-sketches|数据结构 › 过滤与流式摘要 › 基数摘要|数据结构 › 数据摘要结构 › 基数摘要|
|hyperloglog|数据结构 › 过滤与流式摘要 › 基数摘要 › HyperLogLog|数据结构 › 数据摘要结构 › 基数摘要 › HyperLogLog|
|theta-sketch|数据结构 › 过滤与流式摘要 › 基数摘要 › Theta 摘要|数据结构 › 数据摘要结构 › 基数摘要 › Theta Sketch|
|quantile-sketches|数据结构 › 过滤与流式摘要 › 分位数摘要|数据结构 › 数据摘要结构 › 分位数摘要|
|kll-sketch|数据结构 › 过滤与流式摘要 › 分位数摘要 › KLL 摘要|数据结构 › 数据摘要结构 › 分位数摘要 › KLL Sketch|
|t-digest|数据结构 › 过滤与流式摘要 › 分位数摘要 › t-digest|数据结构 › 数据摘要结构 › 分位数摘要 › t-digest|
|minhash|数据结构 › 过滤与流式摘要 › MinHash 签名|数据结构 › 数据摘要结构 › MinHash|
|fm-index|数据结构 › 字符串与文本索引 › 后缀索引 › FM 索引|数据结构 › FM-index|
|elias-fano|数据结构 › 紧凑存储与导航 › Elias–Fano 表示|数据结构 › Elias-Fano Representation|
