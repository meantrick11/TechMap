# Universe 05 · 局部复核

## 计算机硬件

数字逻辑构成电路，体系结构约定指令与执行方式。处理器执行指令，主存保存正在使用的指令和数据。 处理器提供执行能力，操作系统分配运行时间。两者在同一台机器上承担不同职责。

[依据 1](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/) · [依据 2](https://www.nand2tetris.org/course)

## 计算机硬件 › 计算机体系结构

研究机器向程序提供的接口以及如何组织硬件执行计算。 指令集约定可见行为。流水线组织指令执行，缓存缩短访问时间，MMU 转换地址。

[依据 1](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/)

## 计算机硬件 › 处理器

执行指令、对数据进行运算的硬件。 比较通用计算与大量相似任务的并行处理。两种处理器都能并行工作。

[依据 1](https://aws.amazon.com/compare/the-difference-between-gpus-and-cpus/)

## 操作系统

操作系统管理程序执行、内存和文件。进程与线程描述运行中的程序，调度决定谁能获得处理器时间。 硬件执行指令并支持地址转换，内核管理资源分配。可以分别进入资源管理机制与具体内核。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/) · [依据 2](https://pdos.csail.mit.edu/6.828/2025/xv6.html) · [依据 3](https://docs.kernel.org/mm/index.html)

## 操作系统 › 进程管理

管理进程的创建、运行状态与退出。可从资源边界与执行流两个角度理解正在运行的程序。 进程提供资源边界，线程表示其中的执行流。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/)

## 操作系统 › 内存管理

分配、映射和回收内存，让程序拥有可用且受保护的地址空间。 虚拟内存解释程序看到的地址，页面置换决定内存紧张时让哪些页腾出空间。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/) · [依据 2](https://docs.kernel.org/mm/page_tables.html)

## 计算基础 › 数据结构

数组和链表组织序列，散列表按键定位，树和图表达节点间的结构。抽象数据类型约定可用操作。 栈规定后进先出。用数组还是链表存放元素，是实现时的选择。

[依据 1](https://xlinux.nist.gov/dads/HTML/abstractDataType.html) · [依据 2](https://opendatastructures.org/versions/edition-0.1f/ods-cpp.pdf#page=19) · [依据 3](https://opendatastructures.org/) · [依据 4](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) · [依据 5](https://algs4.cs.princeton.edu/13stacks/) · [依据 6](https://algs4.cs.princeton.edu/24pq/) · [依据 7](https://algs4.cs.princeton.edu/41graph/)

## 计算基础 › 数据结构 › 树

树用父子分支组织节点。二叉树限制左右位置，多路搜索树按分隔键选择子树，前缀树共享键的前缀。 这三个入口分别突出形状、搜索次序和键的组织。前缀树也可以只有两个分支。

[依据 1](https://xlinux.nist.gov/dads/HTML/tree.html) · [依据 2](https://opendatastructures.org/ods-java/Contents.html)

## 计算基础 › 数据结构 › 树 › 二叉树

每个节点至多有左、右两个子节点，左右位置有区别。 左右分支规定形状，查找时能否排除半边还要看键的次序。

[依据 1](https://xlinux.nist.gov/dads/HTML/binarytree.html)

## 计算基础 › 数据结构 › 树 › 二叉树 › 二叉搜索树

左子树的键小于根键，右子树的键大于根键，递归保持该性质。重复键需单独约定。 搜索次序让查找可以只进入一侧，树的高度仍可能很大。

[依据 1](https://xlinux.nist.gov/dads/HTML/binarySearchTree.html)

## 计算基础 › 数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树

在搜索次序之外增加平衡约束，使树高保持在对数级。 比较 AVL 树的高度约束与红黑树的颜色约束。

[依据 1](https://xlinux.nist.gov/dads/HTML/balancedbist.html)

## 计算基础 › 数据结构 › 树 › 多路搜索树 › B 树家族

以平衡多路搜索和节点内分隔键为核心的技术家族，沿用 B 树身份。各变体的物理布局和更新方式可以不同。 外存索引是典型用途。B+ 树的数据落点和 B* 树的再分配策略可以组合。

[依据 1](https://xlinux.nist.gov/dads/HTML/btree.html) · [依据 2](https://courses.csail.mit.edu/6.851/spring21/lectures/)

## 计算基础 › 数据结构 › 链表

通过节点间的链接表示顺序，访问后继无须相邻内存地址。 数组按位置访问，链表要沿链接寻找下一个节点。两者都可以实现栈。

[依据 1](https://xlinux.nist.gov/dads/HTML/linkedList.html) · [依据 2](https://opendatastructures.org/ods-java/Contents.html) · [依据 3](https://opendatastructures.org/ods-java/Contents.html)

## 计算基础 › 数据结构 › 散列表

将键散列到槽位或桶，结合冲突处理完成查找与更新。 不同键可能落在同一个桶里，需要继续辨别键。

[依据 1](https://xlinux.nist.gov/dads/HTML/hashtab.html) · [依据 2](https://opendatastructures.org/ods-java/Contents.html) · [依据 3](https://courses.csail.mit.edu/6.851/spring21/lectures/)

## 计算基础 › 数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › AVL 树

每个节点左右子树高度差不超过一，通过旋转恢复平衡。 在搜索路径上检查高度差，更新后可能需要调整局部结构。

[依据 1](https://xlinux.nist.gov/dads/HTML/avltree.html)

## 计算基础 › 数据结构 › 树 › 二叉树 › 二叉搜索树 › 平衡二叉搜索树 › 红黑树

以节点颜色、红节点邻接限制和黑高约束控制树高。 红黑规则允许深度有差异，同时限制最长路径。

[依据 1](https://xlinux.nist.gov/dads/HTML/redblack.html)

## 计算基础 › 数据结构 › 树 › 前缀树

沿键的字符或位逐步选择分支，让公共前缀共享路径。 例如 car 和 cat 可以共享 c、a 两步，再走向不同的末尾。

[依据 1](https://xlinux.nist.gov/dads/HTML/trie.html)

## 计算基础 › 数据结构 › 树 › 多路搜索树 › B 树家族 › B+ 树

内部节点用于路由，数据条目集中在叶层，常借叶间链接支持区间扫描。 从分隔键找到起始叶，再顺着叶层读出一个范围内的记录。

[依据 1](https://xlinux.nist.gov/dads/HTML/bplustree.html)

## 计算机硬件 › 处理器 › 中央处理器 CPU

执行通用程序指令，处理运算、分支和控制。 同一颗处理器可以轮流执行多个任务。操作系统决定可运行任务何时获得处理器时间。

[依据 1](https://aws.amazon.com/compare/the-difference-between-gpus-and-cpus/) · [依据 2](https://pages.cs.wisc.edu/~remzi/OSTEP/)

## 计算机硬件 › 处理器 › 图形处理器 GPU

用大量并行执行单元处理相似的计算。 渲染像素和训练神经网络都能利用这种并行能力。

[依据 1](https://aws.amazon.com/compare/the-difference-between-gpus-and-cpus/)

## 计算机硬件 › 主存

存放正在执行的程序需要的指令和数据，常见实现是 DRAM。 处理器缓存保存其中部分内容的副本。虚拟地址如何对应到物理内存，由系统和硬件共同处理。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf) · [依据 2](https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/)

## 计算机硬件 › 计算机体系结构 › 内存管理单元 MMU

处理器访问内存时，硬件根据映射把虚拟地址转换为物理地址。 在典型分页系统里，操作系统维护页表，MMU 使用地址映射并检查权限。

[依据 1](https://docs.kernel.org/mm/page_tables.html)

## 操作系统 › 内存管理 › 页面置换算法

物理内存不足时，选择可以被替换的页。 可以比较先进入内存的页和最近较少使用的页。不同访问模式下，选择的代价不同。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf)

## 操作系统 › 进程管理 › 进程

正在运行的程序实例，拥有地址空间等执行资源。 同一份程序可以启动多个进程，进程内可以有多个线程。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf)

## 操作系统 › 进程管理 › 线程

进程内的一条执行路径，有自己的栈和执行状态。 同一进程的线程共享地址空间，访问共享数据时需要协调。

[依据 1](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf)
