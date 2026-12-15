"""A6 只改数据结构分支，保留 A5 的身份、审查历史及其余空间。"""
import json
from pathlib import Path

here = Path(__file__).resolve().parent
a5 = here.parent / 'r4-a5-data-structures'


def read(p):
    return p.read_text(encoding='utf8')


def save(name, data):
    if not isinstance(data, str):
        data = json.dumps(data, ensure_ascii=False, indent=2)
    (here / name).write_text(data+'\n', encoding='utf8', newline='\n')


rules = {
    'data-structures': '比较访问规则、存储方式和结构家族。栈、队列等描述操作，数组、链表等描述组织方式。',
    'array': '动态数组改变容量管理，位数组改变元素的存储粒度。两者可以组合。',
    'queue': '以普通队列为参照。双端队列可在两端操作，优先队列按优先级取出。两者都不要求严格先进先出。',
    'tree': '分别按左右孩子、分隔键和公共前缀认识三种树族。',
    'binary-tree': '二叉搜索树增加键序，线索二叉树记录遍历线索。两种性质可以同时成立。',
    'b-tree': '比较多路平衡搜索树的节点容量和数据存放方式。',
    'linked-list': '按链接方向、首尾连接和跨层索引比较。双向链表也可以首尾相连。',
}
cards = {
    'data-structures': '抽象数据类型约定可以做什么。比如列表按位置访问，可以用数组或链表实现。',
    'array': '有序数组按键排列，这一约束可以和动态扩容并存。',
    'binary-tree': '完全二叉树的末层从左填充，其余层填满。严格二叉树的节点有零或两个孩子。完美二叉树还要求所有叶子同深。',
    'b-tree': '多路搜索树通过多个分隔键选择分支。B 树还约束节点容量，并让叶子保持同深。',
    'hash-table': '冲突可以在同一个桶中处理，也可以继续寻找其他槽位。具体策略见资料。',
    'graph': '邻接表为每个顶点列出邻居，邻接矩阵按顶点对记录边。方向和权重用来描述边。',
}


def build():
    space = json.loads(read(a5 / 'structure.json'))
    old = json.loads(read(a5 / 'branch.json'))['units']
    assert len(old) == 54 and 'graph' not in space['units']
    rest = {i:u for i,u in space['units'].items() if i not in old}
    branch, review = {}, {}
    for line in read(here / 'audit.txt').splitlines():
        i, action, target, reason = line.split('|')
        assert i in old and i not in review and reason and action in ('星体','卡片')
        u = old[i]
        review[i] = dict(label=u['label'], action=action, target=target, reason=reason, oldPath=u['path'])
        if action == '卡片':
            continue
        path = [] if target == '-' else branch[target]['path']
        branch[i] = dict(u, previousPath=u['path'], path=path+[i], members=[], rule=rules.get(i), origin='A5 复用')
    assert old.keys() == review.keys()
    root = 'data-structures'
    space['sources']['ODS §12'] = 'https://opendatastructures.org/ods-java/12_Graphs.html'
    branch['graph'] = dict(id='graph', name='图（Graph）', label='图', aliases=['Graph'], kind='结构',
                           path=[root,'graph'], previousPath=[], members=[], rule=None, origin='新增候选',
                           summary='用顶点表示对象，用边表示对象之间的连接。', status='候选待审',
                           sourceIds=['ODS §12'])
    branch[root]['summary']='组织、存取和维护数据的方式。'
    branch['heap-family']['label']='堆'
    for i,u in branch.items():
        if i != root:
            branch[u['path'][-2]]['members'].append(i)
        u['card'] = cards.get(i)
        u['topics'] = []
    for i,row in review.items():
        if row['action']=='卡片':
            host=branch[row['target']]
            assert host['card']
            host['topics'].append({k:old[i][k] for k in ('id','label','aliases','sourceIds')})
    for i,u in branch.items():
        if u['members']:
            u['rule'] = u['rule'] or old[i]['rule']
            assert u['rule'] and len(u['members'])>=2
        else:
            assert not u['rule']
    space['units'] = {**rest, **branch}
    stats = dict(stars=len(branch), cards=sum(len(u['topics']) for u in branch.values()),
                 groups=sum(bool(u['members']) for u in branch.values()), total=len(space['units']))
    save('branch.json',dict(stats=stats,units=branch,review=review))
    save('structure.json',space)
    report = ['# 数据结构 · 54 项去向', '', '图是新增候选，原“图的存储表示”保留为图卡片的说明。资料项可搜，随宿主显示。', '',
              '| 原单元 | 处理 | 当前上级或卡片宿主 | 依据 |','|---|---|---|---|']
    for row in review.values():
        parent = branch[row['target']]['label'] if row['target']!='-' else '独立入口'
        report.append(f"| {row['label']} | {row['action']} | {parent} | {row['reason']} |")
    save('review.md','\n'.join(report))
    page=read(here/'space.template.html')
    assert page.count('__DATA__')==1
    save('space.html',page.replace('__DATA__',json.dumps(space,ensure_ascii=False).replace('<',r'\u003c')))
    print(stats)


if __name__ == '__main__':
    build()
