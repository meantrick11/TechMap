"""V2 只读取历史快照。groups.txt 逐行记载用户指定的父级与有序直接成员。"""
from pathlib import Path
from copy import deepcopy
import json

here = Path(__file__).resolve().parent
def read(p):
    return (here / p).read_text(encoding='utf8')

def load(p):
    return json.loads(read(p))

def write(p, text):
    (here / p).write_text(text, encoding='utf8', newline='\n')

def save(p, obj):
    write(p, json.dumps(obj, indent=2, ensure_ascii=False)+'\n')

a7 = load('../r4-a7-data-structures/branch.json')
old = a7['units']
base = load('../r4-a7-data-structures/structure.json')
native = load('../r4-a7-native-demo/structure.json')
prior = native['units']
sources = base['sources'] | native['sources']
nx = 'https://networkx.org/documentation/stable/reference/'
sources.update({
    'NetworkX · Graph types': nx+'classes/index.html',
    'NetworkX · DAG': nx+'algorithms/dag.html',
    'NetworkX · Bipartite': nx+'algorithms/bipartite.html',
    'SortedMap': 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/SortedMap.html',
    'Multimap': 'https://guava.dev/releases/33.4.8-jre/api/docs/com/google/common/collect/Multimap.html',
})
new = {
    'queue-family': ('队列','Queue Family','接口家族','比较入队与取出规则的广义家族。FIFO 按到达顺序，双端队列按端点，优先队列按优先级。',['NIST · queue','NIST · priority queue','ods']),
    'set-family': ('集合体系','Set Family','接口家族','围绕成员资格、出现次数及分区组织元素的抽象契约。',['NIST · set','bag','dsu']),
    'disjoint-set-adt': ('不相交集合','Disjoint Set ADT','接口','维护元素集合的分区。能创建单元素集合、判断是否同组并合并组，不限定表示方式。',['dsu']),
    'ordered-map': ('有序映射','Ordered Map','接口','除按键取值外，还按键的顺序遍历或选取范围。',['SortedMap']),
    'multimap': ('多重映射','Multimap','接口','一个键可对应多个值，重复键值对的处理由契约决定。',['Multimap']),
    'directed-graph': ('有向图','Directed Graph','图模型','边有起点和终点，反方向的连接需要另外给出。',['NetworkX · Graph types']),
    'dag': ('有向无环图','DAG','图模型','沿有向边无法经过一条非空路径回到起点。',['NetworkX · DAG']),
    'undirected-graph': ('无向图','Undirected Graph','图模型','每条边连接两个端点，不区分从哪个端点出发。',['NetworkX · Graph types']),
    'bipartite-graph': ('二分图','Bipartite Graph','图模型','顶点可分成两组，每条边的两个端点都属于不同组。',['NetworkX · Bipartite']),
    'multigraph': ('多重图','Multigraph','图模型','同一对端点之间允许保留多条不同的边。',['NetworkX · Graph types']),
    'frequency-sketches': ('频率摘要','Frequency Sketches','摘要族','用有限状态估计各元素的出现频率，区别于估计不同元素的总数。',['cm','sketch']),
}
# 名称变化不转移旧 ID 的所指。原 queue 仍是 R081 的 FIFO 端点。
labels = {
    'heap-family':'堆','d-ary-heap':'多叉堆','dynamic-forest':'动态森林数据结构',
    'elias-fano':'Elias-Fano Representation','succinct-tree':'Succinct Tree','rrr-vector':'RRR Bit Vector',
    'quadtree':'Quadtree','octree':'Octree','suffix-tree':'Suffix Tree',
    'queue':'FIFO Queue','b-tree':'B 树','r-tree':'R 树','wavelet-family':'小波树体系',
    'summaries':'数据摘要结构','distinct-sketches':'基数摘要','meldable-heaps':'可合并堆',
    'fm-index':'FM-index','minhash':'MinHash',
    'link-cut-tree':'Link-Cut Tree','euler-tour-tree':'Euler Tour Tree',
    'cache-oblivious-btree':'Cache-Oblivious B-tree','wavelet-tree':'Wavelet Tree',
    'count-min-sketch':'Count-Min Sketch','kll-sketch':'KLL Sketch','theta-sketch':'Theta Sketch',
    'bloom-filter':'Bloom Filter','cuckoo-filter':'Cuckoo Filter','bipartite-graph':'二分图',
}
names = {
    'data-structures':'数据结构（Data Structures）','adt':'抽象数据类型（ADT）',
    'list-adt':'列表（List）','stack':'栈（Stack）','deque':'双端队列（Deque）',
    'priority-queue':'优先队列（Priority Queue）','set-adt':'集合（Set）','array':'数组（Array）',
    'dynamic-array':'动态数组（Dynamic Array）','bit-vector':'位数组（Bit Array）',
    'linked-list':'链表（Linked List）','singly-linked-list':'单向链表（Singly Linked List）',
    'doubly-linked-list':'双向链表（Doubly Linked List）','circular-list':'循环链表（Circular Linked List）',
    'tree':'树（Tree）','binary-tree':'二叉树（Binary Tree）','binary-search-tree':'二叉搜索树（BST）',
    'balanced-bst':'平衡二叉搜索树（Balanced BST）','threaded-binary-tree':'线索二叉树（Threaded Binary Tree）',
    'multiway-search-tree':'多路搜索树（Multiway Search Tree）','trie':'前缀树（Trie）',
    'compact-trie':'压缩前缀树（Compressed Trie）','space-partition':'空间划分树（Space Partitioning Trees）',
    'bvh':'包围体层次结构（BVH）','sequence-trees':'树形序列结构（Tree-based Sequences）',
    'dynamic-forest':'动态森林数据结构（Dynamic Forest）','heap-family':'堆（Heap）',
    'hash-table':'散列表（Hash Table）','skip-list':'跳表（Skip List）',
    'queue':'FIFO Queue（先进先出队列）','b-tree':'B 树（B-tree Family）','r-tree':'R 树（R-tree Family）',
    'wavelet-family':'小波树体系（Wavelet Tree Family）','summaries':'数据摘要结构（Data Sketches）',
    'meldable-heaps':'可合并堆（Meldable Heap Family）','distinct-sketches':'基数摘要（Cardinality Sketches）',
    'dsu':'并查集（Union-Find / DSU）','dictionary-adt':'字典 / 映射（Map）',
    'd-ary-heap':'多叉堆（D-ary Heap）','augmented-bst':'增广二叉搜索树（Augmented BST）',
}
summaries = {
    'data-structures':'在同一默认位置探索结构、抽象契约与技术家族。父子表示目录归属，不自动推导严格子类关系。',
    'dsu':'这里取父指针森林实现。每棵树表示一个集合，根代表该集合。查找沿父指针到根，合并把两棵树的根连接起来。',
    'b-tree':'以平衡多路搜索和节点内分隔键为核心的技术家族，沿用 B 树身份。各变体的物理布局和更新方式可以不同。',
    'r-tree':'以层次化包围矩形组织空间对象的索引家族，查询沿与目标相交的区域深入。',
    'graph':'用顶点和边表示连接。方向、二分性和是否允许平行边是可交叉的约束。',
    'summaries':'用有限状态概括数据，支持频率、基数、分位数或集合相似度的估计。',
    'dictionary-adt':'以键定位关联值。此处包含有序访问与一键多值两种契约扩展。',
}
cards = {
    'adt':'操作契约规定可观察的行为。数组、链表或其他实现可满足同一契约，操作复杂度取决于具体设计。',
    'array':'容量可固定或动态调整。常见布局使用连续存储，下标可为一维或多维。交错表示允许各行长度不同，有序性是附加约束。',
    'linked-list':'节点用指针连接，插入或删除需要维护相邻链接。链接方向、首尾相连和节点内分块可以组合。',
    'tree':'根没有父节点，叶没有孩子。子树以某个节点为根。度数、深度和高度描述局部与整体形态。遍历次序和节点存储表示可分别选择。',
    'binary-search-tree':'搜索、插入和删除遵守键序。平衡条件因树种而异，旋转能调整形状并保持中序次序。',
    'binary-trie':'二进制键逐位导航。X-fast 索引各层前缀，Y-fast 则对代表键建立上层索引。',
    'segment-tree':'查询按区间分解后合并摘要。更新可使用懒标记延迟传播，隐式建点按需分配空间。',
    'heap-family':'堆序可以取最小或最大方向。数组可隐式表示亲子位置，堆化、上浮和下沉维护顺序。合并操作的实现取决于堆族。',
    'hash-table':'链地址法在桶内组织冲突项。开放寻址在表中寻找槽位，可采用线性探测、二次探测或双重散列。装载因子影响冲突，扩容时可能重新散列。',
    'graph':'顶点与边可用邻接表、邻接矩阵或边列表记录。CSR 按行压缩稀疏邻接矩阵。权重与稀疏性不决定图的默认归属。',
    'dsu':'Find 查找代表元，Union 合并集合。路径压缩缩短查找路径，按秩合并或按大小合并控制树高。',
    'dictionary-adt':'有序性和多值性可以同时成立。',
    'queue':'队尾入、队首出。这里仅指 FIFO，其他取出规则见上级队列家族。',
    'bit-vector':'一个位置保存一个二值状态。秩选索引提供前缀计数与按序号定位，压缩位图在领域中单独展开。',
}
groups = {}
for row in read('groups.txt').splitlines():
    parent,*kids = row.split()
    assert parent not in groups and kids,row
    groups[parent] = kids
root = 'data-structures'
units, tree = {}, []
def visit(i,path,prefix='',arm=''):
    assert i not in units,i
    if i in new:
        assert i not in prior and i not in base['units']
        label,en,kind,summary,refs = new[i]
        u = dict(id=i,label=label,name=f'{label}（{en}）',aliases=[en],kind=kind,summary=summary,sourceIds=refs)
        origin = 'V2 补充'
    else:
        u = deepcopy(old[i] if i in old else prior[i])
        origin = 'A7' if i in old else 'A7 本位演示'
    label = labels.get(i,prior.get(i,u)['label'])
    aliases = [*u['aliases'],u['label'],u['name']]
    if i in prior:
        aliases.extend(prior[i]['aliases'])
    if i=='queue':
        aliases = ['FIFO Queue','FIFO','先进先出队列']
    if i=='dag':
        aliases.append('Directed Acyclic Graph')
    if i=='summaries':
        aliases = ['Data Sketches']
    if i in ('b-tree','r-tree'):
        u['kind']='技术家族'
    if i=='dsu':
        u['kind']='森林实现'
    if i=='graph':
        edge = prior['edge-list']
        u['topics'].append(dict(id='edge-list',label='边列表',aliases=edge['aliases'],sourceIds=edge['sourceIds']))
    kids = groups.get(i,[])
    u.update(name=names.get(i,u['name']),label=label,aliases=list(dict.fromkeys(aliases)),
             path=path+[i],previousPath=u.get('path',[]),members=kids,origin=origin,status='V2 独立演示待审',
             rule=None,summary=summaries.get(i,u['summary']),card=cards.get(i,u.get('card')),topics=u.get('topics',[]))
    units[i]=u
    tree.append(prefix+arm+(u['name'] if u['name'].startswith(label+'（') and not label.isascii() else label))
    for j,k in enumerate(kids):
        visit(k,u['path'],prefix+('' if not arm else '    ' if arm=='└── ' else '│   '),'└── ' if j==len(kids)-1 else '├── ')

visit(root,[])
assert groups.keys()<=units.keys() and new.keys()<=units.keys()
topics = {t['id']:i for i,u in units.items() for t in u['topics']}
assert not units.keys() & topics.keys()
refs = {k for u in units.values() for obj in [u,*u['topics']] for k in obj['sourceIds']}
data = dict(units=units,cardOwners=topics,historicalReferences=a7['historicalReferences'],sources={k:sources[k] for k in sorted(refs)})
save('branch.json',data)
write('space.html',read('space.template.html').replace('__DATA__',json.dumps(data,ensure_ascii=False).replace('<',r'\u003c')))
write('tree.md','# Data Structures · V2\n\n父子只表示本版默认组织。内部知识不占节点。\n\n~~~text\n'+'\n'.join(tree)+'\n~~~\n')
single = [i for i,kids in groups.items() if len(kids)==1]
pending = {'ac-automaton':'多模式匹配状态结构','suffix-automaton':'文本的状态索引','dcel':'几何拓扑存储',
           'SU050':'近邻图索引','ivf':'向量分区索引','lsh':'近邻散列检索','SU046':'词项到文档的倒排索引'}
global_units = {u['id']:u for u in load('../r4-a2/structure.json')['units']}
audit = ['# V2 · 目录核对','## 单成员聚合（按原目录保留）']
for i in single:
    audit.append(f"- {units[i]['label']} → {units[groups[i][0]]['label']}")
audit.extend(['','## 跨域待审（仅指向原快照，不创建新关系）'])
for i,role in pending.items():
    assert i not in units
    snap = 'r4-a7-data-structures/branch' if i in old else 'r4-a2/structure'
    u = old[i] if i in old else global_units[i]
    audit.append(f"- [{u['name']}](../{snap}.json) · {i} · {role}")
audit.extend(['','## 未在本版展开的 A7 身份','以下保留在 A7 快照，不删除、不转向。'])
for i in old.keys():
    if i not in units and i not in pending:
        audit.append(f"- {old[i]['label']} · {i}")
audit.extend(['','## 全量身份和路径对照','','|ID|A7 路径或来源|V2 路径|','|---|---|---|'])
for i,u in units.items():
    start = ' › '.join(old[j]['label'] for j in old[i]['path']) if i in old else u['origin']
    audit.append(f"|{i}|{start}|{' › '.join(units[j]['label'] for j in u['path'])}|")
write('audit.md','\n'.join(audit)+'\n')
print(len(units),'units',len(groups),'groups',len(single),'single',len(units.keys() & old.keys()),'from A7')
