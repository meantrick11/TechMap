# 数据结构 · 第二轮实际树

缩进为默认导航，括号为角色和 ID。

~~~text
数据结构（体系 · data-structures）
├── 抽象数据类型（接口体系 · adt）
│   ├── 列表（接口 · list-adt）
│   ├── 栈（接口 · stack）
│   ├── 队列（接口家族 · queue-family）
│   │   ├── FIFO Queue（接口 · queue）
│   │   ├── 双端队列（接口 · deque）
│   │   └── 优先队列（接口 · priority-queue）
│   ├── 集合体系（接口家族 · set-family）
│   │   ├── 集合（接口 · set-adt）
│   │   │   └── 有序集合（接口 · ordered-set）
│   │   ├── 多重集合（接口 · multiset）
│   │   └── 不相交集合（接口 · disjoint-set-adt）
│   └── 字典 / 映射（接口 · dictionary-adt）
│       ├── 有序映射（接口 · ordered-map）
│       └── 多重映射（接口 · multimap）
├── 数组（结构 · array）
│   ├── 动态数组（结构 · dynamic-array）
│   ├── 分块数组（数组结构 · segmented-array）
│   │   └── Rootish Array Stack（分块结构 · rootish-array）
│   ├── 位数组（结构 · bit-vector）
│   │   └── 秩选位向量（位索引 · rank-select-vector）
│   │       └── RRR Bit Vector（压缩位索引 · rrr-vector）
│   ├── 前缀和数组（序列摘要 · prefix-sums）
│   └── 后缀数组（全文索引 · suffix-array）
│       └── Compressed Suffix Array（全文索引 · compressed-suffix-array）
├── 链表（结构 · linked-list）
│   ├── 单向链表（结构 · singly-linked-list）
│   ├── 双向链表（结构 · doubly-linked-list）
│   ├── 循环链表（结构 · circular-list）
│   └── 展开链表（链表结构 · unrolled-linked-list）
├── 树（结构族 · tree）
│   ├── 二叉树（结构族 · binary-tree）
│   │   ├── 二叉搜索树（结构族 · binary-search-tree）
│   │   │   ├── 平衡二叉搜索树（结构族 · balanced-bst）
│   │   │   │   ├── AVL Tree（结构 · avl-tree）
│   │   │   │   ├── Red-Black Tree（结构 · red-black-tree）
│   │   │   │   ├── WAVL Tree（搜索树 · wavl-tree）
│   │   │   │   └── Scapegoat Tree（搜索树 · scapegoat-tree）
│   │   │   ├── Splay Tree（结构 · splay-tree）
│   │   │   ├── Treap（结构 · treap）
│   │   │   └── 增广二叉搜索树（搜索树族 · augmented-bst）
│   │   │       ├── Order-Statistic Tree（增广树 · order-statistic-tree）
│   │   │       └── Interval Search Tree（增广树 · interval-search-tree）
│   │   └── 线索二叉树（结构 · threaded-binary-tree）
│   ├── 多路搜索树（结构族 · multiway-search-tree）
│   │   └── B 树（技术家族 · b-tree）
│   │       ├── B+ Tree（变体 · b-plus-tree）
│   │       ├── B* Tree（变体 · b-star-tree）
│   │       ├── 2-3 Tree（变体 · two-three-tree）
│   │       ├── 2-3-4 Tree（变体 · two-three-four-tree）
│   │       ├── Bε-tree（有序索引 · be-tree）
│   │       └── Cache-Oblivious B-tree（有序索引 · cache-oblivious-btree）
│   ├── 前缀树（结构族 · trie）
│   │   ├── 压缩前缀树（变体 · compact-trie）
│   │   │   ├── Adaptive Radix Tree（前缀索引 · adaptive-radix-tree）
│   │   │   └── Suffix Tree（专用结构 · suffix-tree）
│   │   │       └── Compressed Suffix Tree（全文索引 · compressed-suffix-tree）
│   │   ├── Binary Trie（整数索引 · binary-trie）
│   │   │   └── X-fast Trie（整数索引 · x-fast-trie）
│   │   ├── Y-fast Trie（整数索引 · y-fast-trie）
│   │   ├── Ternary Search Trie（前缀索引 · ternary-search-trie）
│   │   └── HAMT（散列索引 · hamt）
│   ├── 线段树（序列索引 · segment-tree）
│   │   ├── Persistent Segment Tree（版本索引 · persistent-segment-tree）
│   │   └── Merge Sort Tree（序列索引 · merge-sort-tree）
│   ├── 空间划分树（空间索引族 · space-partition）
│   │   ├── Quadtree（空间索引 · quadtree）
│   │   ├── Octree（空间索引 · octree）
│   │   ├── KD Tree（空间索引 · kd-tree）
│   │   └── BSP Tree（空间索引 · bsp-tree）
│   ├── R 树（技术家族 · r-tree）
│   │   ├── R+ Tree（空间索引 · r-plus-tree）
│   │   └── R* Tree（空间索引 · r-star-tree）
│   ├── 包围体层次结构（空间索引族 · bvh）
│   │   └── AABB Tree（空间索引 · aabb-tree）
│   ├── 树形序列结构（结构族 · sequence-trees）
│   │   ├── Rope（文本结构 · text-rope）
│   │   ├── Piece Tree（文本结构 · piece-tree）
│   │   ├── Finger Tree（序列结构 · finger-tree）
│   │   └── RRB Tree（序列结构 · rrb-tree）
│   ├── 动态森林数据结构（动态结构族 · dynamic-forest）
│   │   ├── Link-Cut Tree（动态森林 · link-cut-tree）
│   │   └── Euler Tour Tree（动态森林 · euler-tour-tree）
│   ├── 小波树体系（索引族 · wavelet-family）
│   │   ├── Wavelet Tree（序列索引 · wavelet-tree）
│   │   └── Wavelet Matrix（序列索引 · wavelet-matrix）
│   ├── Ball Tree（度量索引 · ball-tree）
│   ├── Range Tree（几何索引 · range-tree）
│   ├── van Emde Boas Tree（整数索引 · veb-tree）
│   ├── Fusion Tree（整数索引 · fusion-tree）
│   ├── Succinct Tree（树编码 · succinct-tree）
│   └── Merkle 树（树结构 · merkle-tree）
├── 堆（结构族 · heap-family）
│   ├── 多叉堆（结构 · d-ary-heap）
│   │   └── Binary Heap（结构 · binary-heap）
│   ├── 可合并堆（堆族 · meldable-heaps）
│   │   ├── Binomial Heap（结构 · binomial-heap）
│   │   ├── Fibonacci Heap（结构 · fibonacci-heap）
│   │   ├── Leftist Heap（堆结构 · leftist-heap）
│   │   ├── Skew Heap（堆结构 · skew-heap）
│   │   ├── Pairing Heap（堆结构 · pairing-heap）
│   │   ├── Randomized Meldable Heap（堆结构 · randomized-meldable-heap）
│   │   └── Hollow Heap（堆结构 · hollow-heap）
│   ├── Weak Heap（堆结构 · weak-heap）
│   └── Min-Max Heap（堆结构 · min-max-heap）
├── 散列表（结构族 · hash-table）
│   ├── Cuckoo Hashing（散列表设计 · cuckoo-hashing）
│   ├── Swiss Table（散列表设计 · swiss-table）
│   └── 动态散列（散列表族 · dynamic-hashing）
│       ├── Extendible Hashing（动态散列 · extendible-hashing）
│       └── Linear Hashing（动态散列 · linear-hashing）
├── 图（结构 · graph）
│   ├── 有向图（图模型 · directed-graph）
│   │   └── 有向无环图（图模型 · dag）
│   ├── 无向图（图模型 · undirected-graph）
│   ├── 二分图（图模型 · bipartite-graph）
│   └── 多重图（图模型 · multigraph）
├── 跳表（结构 · skip-list）
│   └── 带跨度跳表（跳表变体 · indexed-skip-list）
├── 并查集（森林实现 · dsu）
├── 缓冲区结构（结构族 · buffer-structures）
│   ├── Circular Buffer（缓冲结构 · ring-buffer）
│   └── Gap Buffer（缓冲结构 · gap-buffer）
├── 树状数组（序列索引 · fenwick-tree）
├── 稀疏表（序列索引 · sparse-table）
├── 压缩位图（位图结构 · compressed-bitmap）
│   └── Roaring Bitmap（压缩位图 · roaring-bitmap）
├── 近似成员过滤器（过滤器族 · membership-filters）
│   ├── Bloom Filter（过滤器 · bloom-filter）
│   └── Cuckoo Filter（过滤器 · cuckoo-filter）
├── 数据摘要结构（摘要体系 · summaries）
│   ├── 频率摘要（摘要族 · frequency-sketches）
│   │   └── Count-Min Sketch（频率摘要 · count-min-sketch）
│   ├── 基数摘要（摘要族 · distinct-sketches）
│   │   ├── HyperLogLog（基数摘要 · hyperloglog）
│   │   └── Theta Sketch（集合摘要 · theta-sketch）
│   ├── 分位数摘要（摘要族 · quantile-sketches）
│   │   ├── KLL Sketch（分位数摘要 · kll-sketch）
│   │   └── t-digest（分位数摘要 · t-digest）
│   └── MinHash（相似度摘要 · minhash）
├── FM-index（全文索引 · fm-index）
└── Elias-Fano Representation（单调序列编码 · elias-fano）
~~~

[逐项变化](identities.md)
