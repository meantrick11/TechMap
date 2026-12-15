# A7 对照 · 本位归属演示

共 129 项含根，20 个一级入口，33 个展开整体。复用 A7 空间身份 120 项，64 项直接上级变化，22 项不进入本次分支。

逐项路径按 ID 比较。B-tree、R-tree 各以原技术 ID 兼任家族，不新增同名子节点。两项可通过原名检索。目录仅表示默认聚合。

## 本版补入的身份

- 分块数组 · segmented-array · 本版新增
- 压缩位图 · compressed-bitmap · 本版新增
- 展开链表 · unrolled-linked-list · 本版新增
- 图的存储表示 · graph-representation · 恢复 A7 内部标识
- 邻接矩阵 · adjacency-matrix · 恢复 A7 内部标识
- 邻接表 · adjacency-list · 恢复 A7 内部标识
- 边列表 · edge-list · 沿用已有边列表 ID
- 缓冲区结构 · buffer-structures · 本版新增
- 概率数据结构 · probabilistic-structures · 本版新增

## A7 未纳入项

原始内容见 [完整保留记录](excluded.json)。HNSW、IVF、LSH 和倒排索引保持 A7 全景位置。原有 9 条关系引用仅作追溯，邻接表恢复独立展示，R085 和 R167 的端点不变。

- 数组与序列结构 · sequence-storage · 仅取消本次空间聚合，保留 A7 记录
- 树与有序搜索 · tree-search · 仅取消本次空间聚合，保留 A7 记录
- 数组隐式堆 · implicit-heaps · 仅取消本次空间聚合，保留 A7 记录
- 可合并堆 · meldable-heaps · 仅取消本次空间聚合，保留 A7 记录
- 散列结构 · hash-structures · 仅取消本次空间聚合，保留 A7 记录
- 字符串与文本索引 · text-index · 仅取消本次空间聚合，保留 A7 记录
- 后缀索引 · suffix-index · 仅取消本次空间聚合，保留 A7 记录
- 字符串匹配自动机 · string-automata · 保留自动机原身份，不迁移
- AC 自动机 · ac-automaton · 保留自动机原身份，不迁移
- 后缀自动机 · suffix-automaton · 保留自动机原身份，不迁移
- 区间与序列查询 · range-structures · 仅取消本次空间聚合，保留 A7 记录
- 静态区间查询结构 · static-range · 仅取消本次空间聚合，保留 A7 记录
- 小波序列索引 · wavelet-family · 仅取消本次空间聚合，保留 A7 记录
- 整数搜索 · integer-index · 仅取消本次空间聚合，保留 A7 记录
- 空间与几何结构 · geometry-index · 仅取消本次空间聚合，保留 A7 记录
- 图与连通性 · graph-connectivity · 仅取消本次空间聚合，保留 A7 记录
- 动态森林 · dynamic-forest · 仅取消本次空间聚合，保留 A7 记录
- 过滤与流式摘要 · summaries · 仅取消本次空间聚合，保留 A7 记录
- 近似成员过滤器 · membership-filters · 仅取消本次空间聚合，保留 A7 记录
- 基数摘要 · distinct-sketches · 仅取消本次空间聚合，保留 A7 记录
- 分位数摘要 · quantile-sketches · 仅取消本次空间聚合，保留 A7 记录
- 紧凑存储与导航 · compact-structures · 仅取消本次空间聚合，保留 A7 记录

## 逐项路径

|ID|A7|演示|变化|
|---|---|---|
|data-structures|数据结构|数据结构|同路径|
|adt|数据结构 › 抽象数据类型|数据结构 › 抽象数据类型|同路径|
|list-adt|数据结构 › 抽象数据类型 › 列表|数据结构 › 抽象数据类型 › 列表|同路径|
|stack|数据结构 › 抽象数据类型 › 栈|数据结构 › 抽象数据类型 › 栈|同路径|
|queue|数据结构 › 抽象数据类型 › 队列|数据结构 › 抽象数据类型 › 队列|同路径|
|deque|数据结构 › 抽象数据类型 › 双端队列|数据结构 › 抽象数据类型 › 双端队列|同路径|
|priority-queue|数据结构 › 抽象数据类型 › 优先队列|数据结构 › 抽象数据类型 › 优先队列|同路径|
|set-adt|数据结构 › 抽象数据类型 › 集合|数据结构 › 抽象数据类型 › 集合|同路径|
|ordered-set|数据结构 › 抽象数据类型 › 有序集合|数据结构 › 抽象数据类型 › 集合 › 有序集合|直接上级|
|multiset|数据结构 › 抽象数据类型 › 多重集合|数据结构 › 抽象数据类型 › 多重集合|同路径|
|dictionary-adt|数据结构 › 抽象数据类型 › 字典|数据结构 › 抽象数据类型 › 字典 / 映射|同路径|
|array|数据结构 › 数组与序列结构 › 数组|数据结构 › 数组|直接上级|
|dynamic-array|数据结构 › 数组与序列结构 › 数组 › 动态数组|数据结构 › 数组 › 动态数组|祖先|
|segmented-array|—|数据结构 › 数组 › 分块数组|本版新增|
|rootish-array|数据结构 › 数组与序列结构 › 数组 › Rootish 数组栈|数据结构 › 数组 › 分块数组 › Rootish Array Stack|直接上级|
|bit-vector|数据结构 › 数组与序列结构 › 数组 › 位数组|数据结构 › 数组 › 位数组|祖先|
|rank-select-vector|数据结构 › 紧凑存储与导航 › 秩选位向量|数据结构 › 数组 › 位数组 › 秩选位向量|直接上级|
|rrr-vector|数据结构 › 紧凑存储与导航 › RRR 位向量|数据结构 › 数组 › 位数组 › 秩选位向量 › RRR 位向量|直接上级|
|compressed-bitmap|—|数据结构 › 数组 › 位数组 › 压缩位图|本版新增|
|roaring-bitmap|数据结构 › 紧凑存储与导航 › Roaring 位图|数据结构 › 数组 › 位数组 › 压缩位图 › Roaring Bitmap|直接上级|
|linked-list|数据结构 › 数组与序列结构 › 链表|数据结构 › 链表|直接上级|
|singly-linked-list|数据结构 › 数组与序列结构 › 链表 › 单向链表|数据结构 › 链表 › 单向链表|祖先|
|doubly-linked-list|数据结构 › 数组与序列结构 › 链表 › 双向链表|数据结构 › 链表 › 双向链表|祖先|
|circular-list|数据结构 › 数组与序列结构 › 链表 › 循环链表|数据结构 › 链表 › 循环链表|祖先|
|unrolled-linked-list|—|数据结构 › 链表 › 展开链表|本版新增|
|tree|数据结构 › 树与有序搜索 › 树|数据结构 › 树|直接上级|
|binary-tree|数据结构 › 树与有序搜索 › 树 › 二叉树|数据结构 › 树 › 二叉树|祖先|
|binary-search-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树|祖先|
|balanced-bst|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树|祖先|
|avl-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › AVL 树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › AVL Tree|祖先|
|red-black-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 红黑树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › Red-Black Tree|祖先|
|wavl-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 弱 AVL 树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › WAVL Tree|祖先|
|scapegoat-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 替罪羊树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › Scapegoat Tree|祖先|
|splay-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 伸展树|数据结构 › 树 › 二叉树 › 二叉搜索树 › Splay Tree|祖先|
|treap|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 树堆|数据结构 › 树 › 二叉树 › 二叉搜索树 › Treap|祖先|
|augmented-bst|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 增广二叉搜索树|祖先|
|order-statistic-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树 › 顺序统计树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 增广二叉搜索树 › Order-Statistic Tree|祖先|
|interval-search-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 二叉搜索树 › 增广搜索树 › 区间搜索树|数据结构 › 树 › 二叉树 › 二叉搜索树 › 增广二叉搜索树 › Interval Search Tree|祖先|
|threaded-binary-tree|数据结构 › 树与有序搜索 › 树 › 二叉树 › 线索二叉树|数据结构 › 树 › 二叉树 › 线索二叉树|祖先|
|multiway-search-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树|数据结构 › 树 › 多路搜索树|祖先|
|b-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树|数据结构 › 树 › 多路搜索树 › B-tree 家族|祖先|
|b-plus-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › B+ 树|数据结构 › 树 › 多路搜索树 › B-tree 家族 › B+ Tree|祖先|
|b-star-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › B* 树|数据结构 › 树 › 多路搜索树 › B-tree 家族 › B* Tree|祖先|
|two-three-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › 2-3 树|数据结构 › 树 › 多路搜索树 › B-tree 家族 › 2-3 Tree|祖先|
|two-three-four-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › B 树 › 2-3-4 树|数据结构 › 树 › 多路搜索树 › B-tree 家族 › 2-3-4 Tree|祖先|
|be-tree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › 缓冲写入 Bε 树|数据结构 › 树 › 多路搜索树 › B-tree 家族 › Bε-tree|直接上级|
|trie|数据结构 › 字符串与文本索引 › 前缀树|数据结构 › 树 › 前缀树|直接上级|
|compact-trie|数据结构 › 字符串与文本索引 › 前缀树 › 压缩前缀树|数据结构 › 树 › 前缀树 › 压缩前缀树|祖先|
|adaptive-radix-tree|数据结构 › 字符串与文本索引 › 前缀树 › 自适应基数树|数据结构 › 树 › 前缀树 › 压缩前缀树 › Adaptive Radix Tree|直接上级|
|suffix-tree|数据结构 › 字符串与文本索引 › 后缀索引 › 后缀树|数据结构 › 树 › 前缀树 › 压缩前缀树 › 后缀树|直接上级|
|compressed-suffix-tree|数据结构 › 字符串与文本索引 › 后缀索引 › 压缩后缀树|数据结构 › 树 › 前缀树 › 压缩前缀树 › 后缀树 › Compressed Suffix Tree|直接上级|
|binary-trie|数据结构 › 整数搜索 › 二进制前缀树|数据结构 › 树 › 前缀树 › Binary Trie|直接上级|
|x-fast-trie|数据结构 › 整数搜索 › 二进制前缀树 › X-fast Trie|数据结构 › 树 › 前缀树 › Binary Trie › X-fast Trie|祖先|
|y-fast-trie|数据结构 › 整数搜索 › 二进制前缀树 › Y-fast Trie|数据结构 › 树 › 前缀树 › Y-fast Trie|直接上级|
|ternary-search-trie|数据结构 › 字符串与文本索引 › 前缀树 › 三向单词查找树|数据结构 › 树 › 前缀树 › Ternary Search Trie|祖先|
|hamt|数据结构 › 散列结构 › 散列数组映射树|数据结构 › 树 › 前缀树 › HAMT|直接上级|
|segment-tree|数据结构 › 区间与序列查询 › 线段树|数据结构 › 树 › 线段树|直接上级|
|persistent-segment-tree|数据结构 › 区间与序列查询 › 线段树 › 持久化线段树|数据结构 › 树 › 线段树 › Persistent Segment Tree|祖先|
|merge-sort-tree|数据结构 › 区间与序列查询 › 线段树 › 归并树|数据结构 › 树 › 线段树 › Merge Sort Tree|祖先|
|space-partition|数据结构 › 空间与几何结构 › 空间划分树|数据结构 › 树 › 空间划分树|直接上级|
|quadtree|数据结构 › 空间与几何结构 › 空间划分树 › 四叉树|数据结构 › 树 › 空间划分树 › 四叉树|祖先|
|octree|数据结构 › 空间与几何结构 › 空间划分树 › 八叉树|数据结构 › 树 › 空间划分树 › 八叉树|祖先|
|kd-tree|数据结构 › 空间与几何结构 › 空间划分树 › KD 树|数据结构 › 树 › 空间划分树 › KD Tree|祖先|
|bsp-tree|数据结构 › 空间与几何结构 › 空间划分树 › BSP 树|数据结构 › 树 › 空间划分树 › BSP Tree|祖先|
|r-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › R 树|数据结构 › 树 › R-tree 家族|直接上级|
|r-plus-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › R 树 › R+ 树|数据结构 › 树 › R-tree 家族 › R+ Tree|祖先|
|r-star-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › R 树 › R* 树|数据结构 › 树 › R-tree 家族 › R* Tree|祖先|
|sequence-trees|数据结构 › 数组与序列结构 › 树形序列|数据结构 › 树 › 树形序列结构|直接上级|
|text-rope|数据结构 › 数组与序列结构 › 树形序列 › 绳索字符串|数据结构 › 树 › 树形序列结构 › Rope|祖先|
|piece-tree|数据结构 › 数组与序列结构 › 树形序列 › 片段树|数据结构 › 树 › 树形序列结构 › Piece Tree|祖先|
|finger-tree|数据结构 › 数组与序列结构 › 树形序列 › 指树|数据结构 › 树 › 树形序列结构 › Finger Tree|祖先|
|rrb-tree|数据结构 › 数组与序列结构 › 树形序列 › RRB 树|数据结构 › 树 › 树形序列结构 › RRB Tree|祖先|
|bvh|数据结构 › 空间与几何结构 › 包围体层次结构|数据结构 › 树 › 包围体层次结构|直接上级|
|aabb-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › AABB 树|数据结构 › 树 › 包围体层次结构 › AABB Tree|祖先|
|ball-tree|数据结构 › 空间与几何结构 › 包围体层次结构 › 球树|数据结构 › 树 › Ball Tree|直接上级|
|range-tree|数据结构 › 空间与几何结构 › 范围树|数据结构 › 树 › Range Tree|直接上级|
|wavelet-tree|数据结构 › 区间与序列查询 › 小波序列索引 › 小波树|数据结构 › 树 › Wavelet Tree|直接上级|
|veb-tree|数据结构 › 整数搜索 › van Emde Boas 树|数据结构 › 树 › van Emde Boas Tree|直接上级|
|fusion-tree|数据结构 › 整数搜索 › 融合树|数据结构 › 树 › Fusion Tree|直接上级|
|succinct-tree|数据结构 › 紧凑存储与导航 › 简洁树|数据结构 › 树 › 简洁树|直接上级|
|link-cut-tree|数据结构 › 图与连通性 › 动态森林 › 动态树 LCT|数据结构 › 树 › Link-Cut Tree|直接上级|
|euler-tour-tree|数据结构 › 图与连通性 › 动态森林 › 欧拉游览树|数据结构 › 树 › Euler Tour Tree|直接上级|
|heap-family|数据结构 › 堆|数据结构 › 堆|同路径|
|binary-heap|数据结构 › 堆 › 数组隐式堆 › 二叉堆|数据结构 › 堆 › Binary Heap|直接上级|
|d-ary-heap|数据结构 › 堆 › 数组隐式堆 › 多叉堆|数据结构 › 堆 › D-ary Heap|直接上级|
|weak-heap|数据结构 › 堆 › 数组隐式堆 › 弱堆|数据结构 › 堆 › Weak Heap|直接上级|
|min-max-heap|数据结构 › 堆 › 数组隐式堆 › 最小最大堆|数据结构 › 堆 › Min-Max Heap|直接上级|
|binomial-heap|数据结构 › 堆 › 可合并堆 › 二项堆|数据结构 › 堆 › Binomial Heap|直接上级|
|fibonacci-heap|数据结构 › 堆 › 可合并堆 › 斐波那契堆|数据结构 › 堆 › Fibonacci Heap|直接上级|
|leftist-heap|数据结构 › 堆 › 可合并堆 › 左偏堆|数据结构 › 堆 › Leftist Heap|直接上级|
|skew-heap|数据结构 › 堆 › 可合并堆 › 斜堆|数据结构 › 堆 › Skew Heap|直接上级|
|pairing-heap|数据结构 › 堆 › 可合并堆 › 配对堆|数据结构 › 堆 › Pairing Heap|直接上级|
|randomized-meldable-heap|数据结构 › 堆 › 可合并堆 › 随机可合并堆|数据结构 › 堆 › Randomized Meldable Heap|直接上级|
|hollow-heap|数据结构 › 堆 › 可合并堆 › 空心堆|数据结构 › 堆 › Hollow Heap|直接上级|
|hash-table|数据结构 › 散列结构 › 散列表|数据结构 › 散列表|直接上级|
|cuckoo-hashing|数据结构 › 散列结构 › 散列表 › 布谷鸟散列|数据结构 › 散列表 › Cuckoo Hashing|祖先|
|swiss-table|数据结构 › 散列结构 › 散列表 › Swiss Table|数据结构 › 散列表 › Swiss Table|祖先|
|dynamic-hashing|数据结构 › 散列结构 › 散列表 › 动态散列|数据结构 › 散列表 › 动态散列|祖先|
|extendible-hashing|数据结构 › 散列结构 › 散列表 › 动态散列 › 可扩展散列|数据结构 › 散列表 › 动态散列 › Extendible Hashing|祖先|
|linear-hashing|数据结构 › 散列结构 › 散列表 › 动态散列 › 线性散列|数据结构 › 散列表 › 动态散列 › Linear Hashing|祖先|
|graph|数据结构 › 图与连通性 › 图|数据结构 › 图|直接上级|
|graph-representation|—|数据结构 › 图 › 图的存储表示|恢复 A7 内部标识|
|adjacency-matrix|—|数据结构 › 图 › 图的存储表示 › 邻接矩阵|恢复 A7 内部标识|
|adjacency-list|—|数据结构 › 图 › 图的存储表示 › 邻接表|恢复 A7 内部标识|
|edge-list|—|数据结构 › 图 › 图的存储表示 › 边列表|沿用已有边列表 ID|
|dcel|数据结构 › 空间与几何结构 › 双向连接边表|数据结构 › 图 › 双向连接边表|直接上级|
|skip-list|数据结构 › 树与有序搜索 › 跳表|数据结构 › 跳表|直接上级|
|dsu|数据结构 › 图与连通性 › 并查集|数据结构 › 并查集|直接上级|
|buffer-structures|—|数据结构 › 缓冲区结构|本版新增|
|ring-buffer|数据结构 › 数组与序列结构 › 环形缓冲区|数据结构 › 缓冲区结构 › Circular Buffer|直接上级|
|gap-buffer|数据结构 › 数组与序列结构 › 间隙缓冲区|数据结构 › 缓冲区结构 › Gap Buffer|直接上级|
|prefix-sums|数据结构 › 区间与序列查询 › 静态区间查询结构 › 前缀和数组|数据结构 › 前缀和数组|直接上级|
|sparse-table|数据结构 › 区间与序列查询 › 静态区间查询结构 › 稀疏表|数据结构 › 稀疏表|直接上级|
|fenwick-tree|数据结构 › 区间与序列查询 › 树状数组|数据结构 › 树状数组|直接上级|
|suffix-array|数据结构 › 字符串与文本索引 › 后缀索引 › 后缀数组|数据结构 › 后缀数组|直接上级|
|compressed-suffix-array|数据结构 › 字符串与文本索引 › 后缀索引 › 压缩后缀数组|数据结构 › 后缀数组 › Compressed Suffix Array|直接上级|
|wavelet-matrix|数据结构 › 区间与序列查询 › 小波序列索引 › 小波矩阵|数据结构 › Wavelet Matrix|直接上级|
|fm-index|数据结构 › 字符串与文本索引 › 后缀索引 › FM 索引|数据结构 › FM-index|直接上级|
|cache-oblivious-btree|数据结构 › 树与有序搜索 › 树 › 多路搜索树 › 缓存无关 B 树|数据结构 › Cache-Oblivious B-tree|直接上级|
|elias-fano|数据结构 › 紧凑存储与导航 › Elias–Fano 表示|数据结构 › Elias-Fano Representation|直接上级|
|probabilistic-structures|—|数据结构 › 概率数据结构|本版新增|
|bloom-filter|数据结构 › 过滤与流式摘要 › 近似成员过滤器 › 布隆过滤器|数据结构 › 概率数据结构 › Bloom Filter|直接上级|
|cuckoo-filter|数据结构 › 过滤与流式摘要 › 近似成员过滤器 › 布谷鸟过滤器|数据结构 › 概率数据结构 › Cuckoo Filter|直接上级|
|count-min-sketch|数据结构 › 过滤与流式摘要 › Count-Min 摘要|数据结构 › 概率数据结构 › Count-Min Sketch|直接上级|
|hyperloglog|数据结构 › 过滤与流式摘要 › 基数摘要 › HyperLogLog|数据结构 › 概率数据结构 › HyperLogLog|直接上级|
|theta-sketch|数据结构 › 过滤与流式摘要 › 基数摘要 › Theta 摘要|数据结构 › 概率数据结构 › Theta Sketch|直接上级|
|minhash|数据结构 › 过滤与流式摘要 › MinHash 签名|数据结构 › 概率数据结构 › MinHash|直接上级|
|kll-sketch|数据结构 › 过滤与流式摘要 › 分位数摘要 › KLL 摘要|数据结构 › 概率数据结构 › KLL Sketch|直接上级|
|t-digest|数据结构 › 过滤与流式摘要 › 分位数摘要 › t-digest|数据结构 › t-digest|直接上级|
