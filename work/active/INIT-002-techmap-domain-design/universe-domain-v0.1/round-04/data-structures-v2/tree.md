# Data Structures · V2

父子只表示本版默认组织。内部知识不占节点。

~~~text
数据结构（Data Structures）
├── 抽象数据类型（ADT）
│   ├── 列表（List）
│   ├── 栈（Stack）
│   ├── 队列（Queue Family）
│   │   ├── FIFO Queue
│   │   ├── 双端队列（Deque）
│   │   └── 优先队列（Priority Queue）
│   ├── 集合体系（Set Family）
│   │   ├── 集合（Set）
│   │   │   └── 有序集合（Ordered Set）
│   │   ├── 多重集合（Multiset）
│   │   └── 不相交集合（Disjoint Set ADT）
│   └── 字典 / 映射（Map）
│       ├── 有序映射（Ordered Map）
│       └── 多重映射（Multimap）
├── 数组（Array）
│   ├── 动态数组（Dynamic Array）
│   ├── 分块数组（Segmented Array）
│   │   └── Rootish Array Stack
│   ├── 位数组（Bit Array）
│   │   └── 秩选位向量（Rank/Select Bit Vector）
│   │       └── RRR Bit Vector
│   ├── 前缀和数组（Prefix Sum Array）
│   └── 后缀数组（Suffix Array）
│       └── Compressed Suffix Array
├── 链表（Linked List）
│   ├── 单向链表（Singly Linked List）
│   ├── 双向链表（Doubly Linked List）
│   ├── 循环链表（Circular Linked List）
│   └── 展开链表（Unrolled Linked List）
├── 树（Tree）
│   ├── 二叉树（Binary Tree）
│   │   ├── 二叉搜索树（BST）
│   │   │   ├── 平衡二叉搜索树（Balanced BST）
│   │   │   │   ├── AVL Tree
│   │   │   │   ├── Red-Black Tree
│   │   │   │   ├── WAVL Tree
│   │   │   │   └── Scapegoat Tree
│   │   │   ├── Splay Tree
│   │   │   ├── Treap
│   │   │   └── 增广二叉搜索树（Augmented BST）
│   │   │       ├── Order-Statistic Tree
│   │   │       └── Interval Search Tree
│   │   └── 线索二叉树（Threaded Binary Tree）
│   ├── 多路搜索树（Multiway Search Tree）
│   │   └── B 树（B-tree Family）
│   │       ├── B+ Tree
│   │       ├── B* Tree
│   │       ├── 2-3 Tree
│   │       ├── 2-3-4 Tree
│   │       ├── Bε-tree
│   │       └── Cache-Oblivious B-tree
│   ├── 前缀树（Trie）
│   │   ├── 压缩前缀树（Compressed Trie）
│   │   │   ├── Adaptive Radix Tree
│   │   │   └── Suffix Tree
│   │   │       └── Compressed Suffix Tree
│   │   ├── Binary Trie
│   │   │   └── X-fast Trie
│   │   ├── Y-fast Trie
│   │   ├── Ternary Search Trie
│   │   └── HAMT
│   ├── 线段树（Segment Tree）
│   │   ├── Persistent Segment Tree
│   │   └── Merge Sort Tree
│   ├── 空间划分树（Space Partitioning Trees）
│   │   ├── Quadtree
│   │   ├── Octree
│   │   ├── KD Tree
│   │   └── BSP Tree
│   ├── R 树（R-tree Family）
│   │   ├── R+ Tree
│   │   └── R* Tree
│   ├── 包围体层次结构（BVH）
│   │   └── AABB Tree
│   ├── 树形序列结构（Tree-based Sequences）
│   │   ├── Rope
│   │   ├── Piece Tree
│   │   ├── Finger Tree
│   │   └── RRB Tree
│   ├── 动态森林数据结构（Dynamic Forest）
│   │   ├── Link-Cut Tree
│   │   └── Euler Tour Tree
│   ├── 小波树体系（Wavelet Tree Family）
│   │   ├── Wavelet Tree
│   │   └── Wavelet Matrix
│   ├── Ball Tree
│   ├── Range Tree
│   ├── van Emde Boas Tree
│   ├── Fusion Tree
│   └── Succinct Tree
├── 堆（Heap）
│   ├── 多叉堆（D-ary Heap）
│   │   └── Binary Heap
│   ├── 可合并堆（Meldable Heap Family）
│   │   ├── Binomial Heap
│   │   ├── Fibonacci Heap
│   │   ├── Leftist Heap
│   │   ├── Skew Heap
│   │   ├── Pairing Heap
│   │   ├── Randomized Meldable Heap
│   │   └── Hollow Heap
│   ├── Weak Heap
│   └── Min-Max Heap
├── 散列表（Hash Table）
│   ├── Cuckoo Hashing
│   ├── Swiss Table
│   └── 动态散列（Dynamic Hashing）
│       ├── Extendible Hashing
│       └── Linear Hashing
├── 图（Graph）
│   ├── 有向图（Directed Graph）
│   │   └── 有向无环图（DAG）
│   ├── 无向图（Undirected Graph）
│   ├── 二分图（Bipartite Graph）
│   └── 多重图（Multigraph）
├── 跳表（Skip List）
├── 并查集（Union-Find / DSU）
├── 缓冲区结构（Buffer Structures）
│   ├── Circular Buffer
│   └── Gap Buffer
├── 树状数组（Fenwick Tree）
├── 稀疏表（Sparse Table）
├── 压缩位图（Compressed Bitmap）
│   └── Roaring Bitmap
├── 近似成员过滤器（Approximate Membership Filters）
│   ├── Bloom Filter
│   └── Cuckoo Filter
├── 数据摘要结构（Data Sketches）
│   ├── 频率摘要（Frequency Sketches）
│   │   └── Count-Min Sketch
│   ├── 基数摘要（Cardinality Sketches）
│   │   ├── HyperLogLog
│   │   └── Theta Sketch
│   ├── 分位数摘要（Quantile Sketches）
│   │   ├── KLL Sketch
│   │   └── t-digest
│   └── MinHash
├── FM-index
└── Elias-Fano Representation
~~~
