# 数据结构 · 19 个研究方向

这里记录覆盖、证据和未决边界。分支外 ID 指 A2/A3 快照，卡片标识保留原引用。只用于比较，不生成包含或语义关系。资料支持具体结构，试放位置由本轮提出。

MIT 6.851 讲次索引：1–2 版本与追溯，3–4 正交范围，5 伸展，7–9 缓存，10 散列，11–12 整数，15–18 区间、文本与简洁结构，19–20 动态森林。

## 01 抽象数据类型

按位置、出入顺序、优先级、键与成员资格分辨契约。列表不保证底层连续。集合与多重集合并列。

本支 · adt / 本支 · priority-queue / 本支 · dictionary-adt

双端极值、可合并性留在优先队列卡片。按接口比较有序映射与多重映射，暂不各建一星。并查集按分区维护定位。

核对资料 [ods](https://opendatastructures.org/ods-java/Contents.html) [doublepq](https://xlinux.nist.gov/dads/HTML/doubleendpq.html)

## 02 数组与序列

分块数组保留下标寻址。Rope 管字符串连接，Piece Tree 管缓冲区片段，Finger Tree 和 RRB 支持不同的序列拼接。

本支 · sequence-storage / 本支 · sequence-trees

Finger Tree 与按邻近键查找的 Finger Search Tree 需消歧。XOR、展开链表和自组织列表待比较，暂不按方向、容量、维度做笛卡尔积。

核对资料 [ods2](https://opendatastructures.org/ods-java/2_Array_Based_Lists.html) [text](https://www.cs.tufts.edu/comp/150FP/archive/hans-boehm/ropes.pdf#page=1) [piece](https://code.visualstudio.com/blogs/2018/03/23/text-buffer-reimplementation) [finger](https://www.cs.ox.ac.uk/ralf.hinze/publications/FingerTrees.pdf) [seq](https://rtheunissen.github.io/bst/docs/references/2012_bagwell_rompf.pdf#page=1)

## 03 树与有序搜索

树形、搜索约束、平衡与增广逐层区分。Treap 按键导航，堆序用于控制形状。跳表依靠有层次的有序链接。

本支 · tree / 本支 · skip-list / 本支 · multiway-search-tree / 本支 · augmented-bst

B 树兼家族代表。B-link 的并发语义、AA 与权重平衡、Fractal Tree 产品名和缓冲树谱系待核。

核对资料 [ods](https://opendatastructures.org/ods-java/Contents.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [bst](https://tildesites.bowdoin.edu/~ltoma/teaching/cs231/fall11/Lectures/10-augmentedTrees/augtrees.pdf#page=5) [wavl](https://collaborate.princeton.edu/en/publications/rank-balanced-trees/) [be](https://www.usenix.org/publications/login/oct15/bender)

## 04 堆与优先级

数组寻址和合并代价是两条比较路径。最小最大堆交替维护两种堆序，有别于简单翻转比较器。

本支 · implicit-heaps / 本支 · meldable-heaps / 本支 · priority-queue

日历队列按时间桶服务事件队列，基数堆有单调键约束。二者不塞进可合并堆。区间堆、Deap、Brodal 与秩配对堆留待比较。

核对资料 [pair](https://sedgewick.io/wp-content/themes/sedgewick/papers/1986Pairing.pdf#page=2) [two](https://doi.org/10.1145/6617.6621) [hollow](https://arxiv.org/abs/1510.06535) [qu](https://xlinux.nist.gov/dads/HTML/calendarQueue.html) [radix](https://www.princeton.edu/~alaink/Orf467F11/AhujaRadixHeap.pdf#page=1)

## 05 散列结构

布谷鸟散列限制每个键的候选位置，Swiss Table 以控制字节筛选，HAMT 用哈希片段导航。CHAMP 优化紧凑布局。

本支 · hash-table / 本支 · open-addressing / 本支 · chaining / 本支 · dynamic-hashing / 本支 · hamt / 本支 · perfect-hashing

线性散列的分桶扩张区别于线性探测。FKS 留在完美散列说明。Robin Hood 与 Hopscotch 的搬移策略和最小完美散列暂缓独立定位。

核对资料 [a8-hash](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/5e4c05ec33ad4e733c1e6a247f21d1de_MIT6_046JS15_lec08.pdf#page=5) [a8-meth](https://theory.stanford.edu/~matias/papers/fks.pdf#page=1) [hash](https://courses.cs.duke.edu/fall19/compsci516/Lectures/Lecture-9-10-storage-index-notes.pdf#page=11) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [swiss](https://abseil.io/about/design/swisstables) [chmp](https://www.ponylang.io/media/other-papers/champ-steindorfer-vinju-2015.pdf#page=5)

## 06 文本与文档索引

前缀导航、文本后缀排序和预存匹配状态分开。压缩后缀树保留树导航，压缩后缀数组保留序号访问，FM 侧重反向匹配。

本支 · text-index / 外部复用 · SU046 / 外部复用 · positional-index

倒排及位置倒排沿用检索身份。FM 与 CSA 实现可重叠。DAWG 需确认语言定义，双数组 Trie、回文树、签名文件未定。

核对资料 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [pat](https://xlinux.nist.gov/dads/HTML/patriciatree.html) [art](https://db.in.tum.de/~leis/papers/ART.pdf#page=1) [sa](https://cp-algorithms.com/string/suffix-array.html) [fm](https://pages.di.unipi.it/ferragina/Libraries/fmindexV2/index.html) [ac](https://cp-algorithms.com/string/aho_corasick.html) [sam](https://cp-algorithms.com/string/suffix-automaton.html)

## 07 区间与序列统计

给出下标求摘要、给出区间找交叠、给出几何盒找点和按排名找键各有不同对象。线段树仅取序列语境。

本支 · segment-tree / 本支 · fenwick-tree / 本支 · interval-search-tree / 本支 · range-tree / 本支 · order-statistic-tree / 本支 · wavelet-family

持久化线段树支持多根的版本比较，保留。延迟、按需建点留卡片。中心区间树、Fischer-Heun、优先搜索树仍需分辨。

核对资料 [st](https://cp-algorithms.com/data_structures/sparse-table.html) [seg](https://cp-algorithms.com/data_structures/segment_tree.html) [bst](https://tildesites.bowdoin.edu/~ltoma/teaching/cs231/fall11/Lectures/10-augmentedTrees/augtrees.pdf#page=5) [wave](https://www.sciencedirect.com/science/article/pii/S0306437914000945)

## 08 整数搜索

固定字长让前缀散列、递归值域和机器字并行成为独立设计。X-fast 维护前缀层，Y-fast 索引代表键。

本支 · integer-index / 本支 · bit-vector

位图沿用位数组。直接寻址、Atomic Heap 与指数搜索树的机器模型和独立价值待审。

核对资料 [char](https://opendatastructures.org/ods-java/13_Data_Structures_Integers.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

## 09 空间与几何

按空间分割、对象包围、正交查询和邻接拓扑比较。DCEL 存半边与关联面，不能当搜索树。

本支 · space-partition / 本支 · bvh / 本支 · obb-tree / 本支 · r-tree / 本支 · metric-index / 本支 · vp-tree / 本支 · range-tree / 本支 · dcel

球树与支点树按距离界组织，R 树独立。BK、Cover 和 M-tree 的纳入待审。网格、动态凸包及点定位未成体系。

核对资料 [a8-metric](https://www.cs.umd.edu/users/hjs/pubs/hjaltasontods03.pdf#page=25) [a8-bvh](https://www.pbr-book.org/4ed/Primitives_and_Intersection_Acceleration/Bounding_Volume_Hierarchies) [a8-obb](https://techreports.cs.unc.edu/papers/96-013.pdf#page=2) [space](https://doc.cgal.org/6.2/Orthtree/index.html) [geometric](https://doc.cgal.org/latest/Manual/packages.html) [grid](https://doc.cgal.org/latest/Spatial_searching/index.html) [spatial](https://www.boost.org/doc/libs/latest/libs/geometry/doc/html/geometry/spatial_indexes/introduction.html) [geod](https://doc.cgal.org/6.1.2/Arrangement_on_surface_2/classAosDcel.html) [bk](https://dsl.cds.iisc.ac.in/~course/TIDS/papers/metric.pdf#page=11)

## 10 向量与近邻

Flat 存向量并穷举，IVF 分桶，HNSW 用分层邻接，PQ 编码子向量。索引、量化、搜索参数和库分开。

外部复用 · ir-vector / 外部复用 · flat / 外部复用 · ivf / 外部复用 · SU050 / 外部复用 · lsh / 外部复用 · product-quantization / 外部复用 · faiss / 本支 · kd-tree / 本支 · ball-tree

沿用检索分支。KD 和球树默认在几何。精确与近似依查询设置判断。NSG、Vamana、随机投影树、多探针及组合索引尚未逐项核验。

核对资料 [faiss](https://github.com/facebookresearch/faiss/wiki/Faiss-indexes) [sklearn](https://scikit-learn.org/stable/modules/neighbors.html)

## 11 图与动态连通性

图模型、存边、维护分区和维护动态森林分开。只增加连接用并查集，需切断树边可比较 LCT 和 ETT。

本支 · graph / 本支 · edge-list / 本支 · adjacency-list / 本支 · adjacency-matrix / 本支 · dynamic-connectivity / 本支 · dsu / 本支 · dynamic-forest / 外部复用 · SU029 / 外部复用 · SU030

有向、加权和无环可组合。三种存边表示独立，图的存储表示保留为说明。Top Tree、动态可达、压缩 Web 图与一般动态图替代边结构未完成。遍历不纳入。

核对资料 [a8-edges](https://www.boost.org/doc/libs/develop/libs/graph/doc/html/graph/about/graph_theory_review.html) [a8-dynamic](https://ocw.mit.edu/courses/6-851-advanced-data-structures-spring-2012/f3ecf5c244fadc71424d81de8a8364f0_MIT6_851S12_Lec20.pdf#page=2) [ods](https://opendatastructures.org/ods-java/Contents.html) [dsu](https://cp-algorithms.com/data_structures/disjoint_set_union.html) [tgraph](https://networkx.org/documentation/networkx-3.0/reference/generated/networkx.linalg.graphmatrix.incidence_matrix.html) [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/)

## 12 矩阵、张量与稀疏布局

COO 列坐标和值，CSR 按行指针找列和值，CSC 反向按列，BSR 以块为单位。DOK、LIL 适合逐步装配，DIA 利用对角线。

外部复用 · matrix / 外部复用 · tensor / 本支 · graph / 本支 · sparse-storage / 本支 · coo-matrix / 本支 · csr-matrix / 本支 · csc-matrix / 本支 · bsr-matrix

CSR 亦可存图。已试放四种格式，位置与数值计算的边界待确认。张量坐标、压缩纤维和块稀疏另审，ELL、HYB、SELL 不自动拆星。

核对资料 [a8-sparse](https://docs.scipy.org/doc/scipy/reference/sparse.html) [sparse](https://docs.scipy.org/doc/scipy/tutorial/sparse.html) [ell](https://docs.nvidia.com/cuda/cusparse/) [tens](https://doi.org/10.1145/3295500.3356216)

## 13 过滤与流式摘要

分别回答可能存在、出现次数、不同项数、集合相似度和分位点。Count-Min 的非负增量条件不能套用到任意流。

本支 · summaries / 本支 · membership-filters / 本支 · distinct-sketches / 本支 · quantile-sketches

确定性摘要不沿用概率保证。GK、Misra-Gries、Space-Saving、集合差异恢复与静态过滤器是明显缺口。

核对资料 [redis](https://redis.io/docs/latest/develop/data-types/probabilistic/) [cm](https://dimacs.rutgers.edu/~graham/pubs/papers/encalgs-cm.pdf#page=1) [sketch](https://datasketches.apache.org/docs/Architecture/MajorSketchFamilies.html) [minhash](https://web.stanford.edu/class/cs276/handouts/lecture15-webchar-handout-1-per.pdf#page=52) [kll](https://datasketches.apache.org/docs/KLL/KLLSketch.html)

## 14 空间效率

隐式结构从位置恢复链接，紧凑强调少占空间，简洁对照信息下界与低阶冗余，压缩可利用输入分布。几种性质能重叠。

本支 · bit-vector / 本支 · rrr-vector / 本支 · roaring-bitmap / 本支 · succinct-tree / 本支 · elias-fano / 本支 · wavelet-family / 本支 · fm-index / 本支 · compressed-suffix-tree

保留秩选、RRR、单调序列、Roaring 与简洁树。LOUDS 与括号编码先入卡。游程位图、DFUDS、K² 树和简洁图待核。

核对资料 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [succ](https://www2.wild-inter.net/teaching/advds/06-succinct-data-structures) [sdsl](https://github.com/simongog/sdsl-lite) [ef](https://vigna.di.unimi.it/algoweb/EliasFano.pdf#page=6) [oroar](https://roaringbitmap.org/)

## 15 版本与时间

部分持久化读旧写新，完全持久化可从旧版分叉，可融合持久化允许多版合成。追溯结构允许改动历史操作序列。

本支 · persistent-segment-tree / 本支 · rrb-tree / 本支 · dsu

路径复制、胖节点和共享是机制。回滚不必保留全部版本。仅当版本操作形成可独立辨认的索引时再拆分，暂不复制持久化栈、队列与并查集。

核对资料 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [seg](https://cp-algorithms.com/data_structures/segment_tree.html) [seq](https://rtheunissen.github.io/bst/docs/references/2012_bagwell_rompf.pdf#page=1)

## 16 外存与内存层次

分别观察块传输、缓存参数与写入批处理。Bε 树沿搜索路径缓冲消息，LSM 以多个有序组件及归并摊薄写入。

本支 · b-tree / 本支 · be-tree / 本支 · cache-oblivious-btree / 本支 · dynamic-hashing / 外部复用 · data-management

LSM-tree 优先作为存储索引候选，与具体数据库引擎分开。缓存感知依赖参数，缓存无关不预设块大小。COLA、PMA、外存队列缺少对照。

核对资料 [mit](https://courses.csail.mit.edu/6.851/spring21/lectures/) [be](https://www.usenix.org/publications/login/oct15/bender) [tim](https://dsf.berkeley.edu/cs286/papers/lsm-acta1996.pdf#page=1) [lsm](https://github.com/facebook/rocksdb/wiki/RocksDB-Overview)

## 17 并发

Treiber、Michael–Scott 与 Chase–Lev 分别给出栈、队列和工作窃取的具体并发设计。SPSC、MPMC 描述参与者约束。

本支 · stack / 本支 · queue / 本支 · deque / 本支 · ring-buffer

锁、无锁、无等待、无阻碍的进展保证需按实现核验。Hazard Pointer、Epoch、RCU 先按回收或同步机制处理。并发跳表、Ctrie 待审。

核对资料 [concurrent](https://www.cs.rochester.edu/research/synchronization/pseudocode/queues.html) [treiber](https://www.cs.yale.edu/homes/hoffmann/papers/lockfree2013TR.pdf#page=8) [chase](https://www.dre.vanderbilt.edu/~schmidt/PDF/work-stealing-dequeue.pdf#page=1) [ring](https://www.kernel.org/doc/html/latest/core-api/circular-buffers.html)

## 18 分布式与可合并结构

副本收敛与摘要合并目标不同。G-Counter 逐副本计数取最大合并，PN 分开增减，OR-Set 按观察到的添加标识删除。Chord 处理分布式键定位。

本支 · hash-table / 本支 · theta-sketch

保留 CRDT 作为复制数据类型候选，寄存器冲突与序列顺序另审。DHT 不下挂本地散列表。协议、可合并摘要和分布式索引各自定界。

核对资料 [crdt](https://perso.lip6.fr/Marc.Shapiro/papers/2011/Comprehensive-CRDTs-RR7506-2011-01.pdf) [dht](https://people.csail.mit.edu/karger/Papers/chord.pdf) [sketch](https://datasketches.apache.org/docs/Architecture/MajorSketchFamilies.html)

## 19 认证与验证

Merkle 树以根摘要核验包含证明，Merkle Patricia Trie 结合键路径和哈希承诺，Merkle DAG 允许共享子对象。认证字典是查询与证明契约。

本支 · trie / 本支 · tree / 本支 · hash-table

候选归属为认证结构或密码学。哈希链与累加器需核对证明接口。稀疏 Merkle、MMR、Verkle 和认证跳表暂不扩树。

核对资料 [merkle](https://www.rfc-editor.org/rfc/rfc9162.html) [auth](https://ethereum.org/developers/docs/data-structures-and-encoding/patricia-merkle-trie/) [cry](https://docs.ipfs.tech/concepts/merkle-dag/) [authdict](https://cs.brown.edu/cgc/stms/papers/discex2001.pdf#page=1)
