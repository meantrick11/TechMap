"""按指定目录投影 A7。只写入本演示目录，目标缩进每级两个空格。"""
from pathlib import Path
import json

here = Path(__file__).resolve().parent
def read(p):
    return (here / p).read_text(encoding='utf8')

def load(p):
    return json.loads(read(p))

def write(p, content):
    (here / p).write_text(content, encoding='utf8', newline='\n')

def save(p, content):
    write(p, json.dumps(content, ensure_ascii=False, indent=2) + '\n')

a7 = '../r4-a7-data-structures/'
base = load(a7+'structure.json')
prior = load(a7+'branch.json')
old = prior['units']
a5 = load('../r4-a5-data-structures/branch.json')['units']
src = base['sources']
src['ODS · SEList'] = 'https://opendatastructures.org/versions/edition-0.1e/ods-java.pdf#page=77'
src['a8-edges'] = 'https://www.boost.org/doc/libs/develop/libs/graph/doc/html/graph/about/graph_theory_review.html'
added = {
    'segmented-array': ('Segmented Array','数组结构','ods2','将逻辑数组分成多个块，按索引确定块及块内位置。'),
    'compressed-bitmap': ('Compressed Bitmap','位图结构','oroar rrr','用压缩表示保存位集合，减少存储并支持查询或集合操作。'),
    'unrolled-linked-list': ('Unrolled Linked List','链表结构','ODS · SEList','每个链表节点容纳一组元素，在块内访问相邻项，在块间沿链接移动。'),
    'buffer-structures': ('Buffer Structures','结构族','ring gap','组织可复用的存储空间，用于连续读写或局部编辑。'),
    'probabilistic-structures': ('Probabilistic Data Structures','技术类别','sketch redis kll','通过散列或随机采样等机制，以有限空间近似回答成员、频率、基数等问题。'),
    'edge-list': ('Edge List','图表示','a8-edges','逐边保存端点和可选数据，适合顺序扫描全部边，找某个顶点的邻居可能要扫全表。')
}
notes = {
 'array':'按下标访问。容量可固定或变化，布局可连续或分块。一维、多维、交错与有序是不同性质。',
 'linked-list':'节点靠指针连接。链接方向与循环可以组合，插入、删除时要维护受影响的链接。',
 'stack':'LIFO，入栈与出栈在栈顶完成。数组或链表均可实现，容量限制由实现决定。',
 'queue':'FIFO，队尾入队、队首出队。可用数组或链表实现，容量与访问限制由实现决定。',
 'tree':'从根沿父子关系进入子树。叶无孩子，深度按到根的路径计算，高度按向下最长路径计算。',
 'binary-tree':'前序、中序、后序按根的访问时机区分。满二叉树一词有不同用法，需按下列条件辨认。',
 'binary-search-tree':'查找、插入和删除遵守键序。旋转可以调整形状并保持中序次序，平衡约束因树种而异。',
 'trie':'共享前缀可由字符、位或键片段表示。分支布局与路径压缩影响存储，既可用于字符串匹配，也可用于整数查找。',
 'segment-tree':'查询分解区间再合并摘要，更新沿受影响节点维护摘要。Lazy Propagation 延迟向下传递更新。',
 'heap-family':'堆序可朝最小或最大方向。数组能隐式存储亲子位置，上浮、下沉维护堆序。堆化与合并的代价取决于结构。',
 'hash-table':'散列函数定位桶或槽。装载因子影响冲突和扩容，重新散列可改变位置。',
 'graph':'顶点和边可形成有向或无向、加权或无权、稀疏或稠密的图。DAG 要求有向且无环。',
 'dsu':'Find 查代表元，Union 合并集合。路径压缩和按秩或大小合并用于控制查找代价。',
}
root = 'data-structures'
units, stack, origins = {}, [], {}
for row in read('target.txt').splitlines():
    depth, remainder = divmod(len(row)-len(row.lstrip()),2)
    assert not remainder and depth <= len(stack), row
    i, label = row.strip().split(' ',1)
    stack = stack[:depth]
    # 家族的同名代表与家族共用身份，不产生自环。
    if stack and i == stack[-1] and i in ('b-tree','r-tree'):
        continue
    assert i not in units and (bool(stack) or i==root), row
    if i in old or i in a5:
        u = dict(old[i] if i in old else a5[i])
        origins[i] = '复用 A7' if i in old else '恢复 A7 内部标识'
    else:
        en,kind,keys,summary = added[i]
        assert i not in base['units']
        u = dict(name=f'{label}（{en}）', aliases=[en], kind=kind, summary=summary,
                 sourceIds=[keys] if keys in src else keys.split())
        origins[i] = '沿用已有边列表 ID' if i=='edge-list' else '本版新增'
    aliases = list(dict.fromkeys([*u['aliases'],u.get('label',label)]))
    if i=='graph-representation':
        aliases = ['Graph Representation']
    if i=='bit-vector':
        aliases.append('Bit Array')
    if i=='linked-list':
        aliases.append('Linked List')
    if i=='circular-list':
        aliases.append('Circular Linked List')
    card = (notes.get(i,'') + (u.get('card') or '')) or None
    if i=='graph':
        card = notes[i]
    if i=='binary-trie':
        card = '这里以整数键为例。X-fast Trie 为各层前缀增加散列索引。'
    u.update(id=i,label=label,aliases=aliases,origin=origins[i],status='指定目录演示',
             path=stack+[i],previousPath=old[i]['path'] if i in old else [],
             members=[],rule=None,card=card,topics=u.get('topics',[]))
    if stack:
        units[stack[-1]]['members'].append(i)
    units[i] = u
    stack.append(i)
for u in units.values():
    u['topics'] = [t for t in u['topics'] if t['id'] not in units]
    assert u['sourceIds'] and all(k in src for k in u['sourceIds'])
topics = {t['id']:i for i,u in units.items() for t in u['topics']}
refs = prior['historicalReferences']
for f in refs:
    f['cards'] = {i:topics[i] for i in f['endpoints'] if i in topics}
save('branch.json',dict(units=units,cardOwners=topics,historicalReferences=refs))
outside = {i:u for i,u in base['units'].items() if i not in old}
assert not outside.keys() & units.keys()
base['units'] = {**outside,**units}
save('structure.json',base)
write('space.html',read('space.template.html').replace('__DATA__',json.dumps(base,ensure_ascii=False).replace('<',r'\u003c')))

def tree(i,prefix='',mark=''):
    u = units[i]
    yield prefix + mark + u['label']
    for n,j in enumerate(u['members']):
        yield from tree(j,prefix+('' if not mark else '    ' if mark=='└── ' else '│   '),
                        '└── ' if n+1==len(u['members']) else '├── ')
write('tree.md','# 数据结构 · 本位归属演示\n\n~~~text\n'+'\n'.join(tree(root))+'\n~~~\n')
def path(m,i):
    return ' › '.join(m[k]['label'] for k in m[i]['path'])
excluded = {}
for i in old.keys()-units.keys():
    excluded[i] = ('保留自动机原身份，不迁移' if i in ('ac-automaton','suffix-automaton','string-automata')
                   else '仅取消本次空间聚合，保留 A7 记录')
save('excluded.json',{i:dict(reason=excluded[i],original=old[i]) for i in old if i in excluded})
moved = [i for i,u in units.items() if i in old and old[i]['path'][-2:-1]!=u['path'][-2:-1]]
audit = ['# A7 对照 · 本位归属演示','',
         f"共 {len(units)} 项含根，{len(units[root]['members'])} 个一级入口，{sum(bool(u['members']) for u in units.values())} 个展开整体。复用 A7 空间身份 {len(old)-len(excluded)} 项，{len(moved)} 项直接上级变化，{len(excluded)} 项不进入本次分支。",'',
         '逐项路径按 ID 比较。B-tree、R-tree 各以原技术 ID 兼任家族，不新增同名子节点。两项可通过原名检索。目录仅表示默认聚合。','',
         '## 本版补入的身份','']
for i in units:
    if i not in old:
        audit.append(f"- {units[i]['label']} · {i} · {origins[i]}")
audit += ['', '## A7 未纳入项','', '原始内容见 [完整保留记录](excluded.json)。HNSW、IVF、LSH 和倒排索引保持 A7 全景位置。原有 9 条关系引用仅作追溯，邻接表恢复独立展示，R085 和 R167 的端点不变。','']
audit += [f"- {old[i]['label']} · {i} · {excluded[i]}" for i in old if i in excluded]
audit += ['', '## 逐项路径','', '|ID|A7|演示|变化|','|---|---|---|']
for i,u in units.items():
    action = origins[i] if i not in old else '直接上级' if i in moved else '祖先' if old[i]['path']!=u['path'] else '同路径'
    audit.append(f"|{i}|{path(old,i) if i in old else '—'}|{path(units,i)}|{action}|")
write('changes.md','\n'.join(audit)+'\n')
print(audit[2])
