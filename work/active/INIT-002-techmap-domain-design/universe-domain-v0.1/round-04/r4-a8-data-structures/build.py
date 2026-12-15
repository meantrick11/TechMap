"""只生成 A8 隔离审核快照。输入为 A7、A5 旧身份和本目录的调整。"""
from copy import deepcopy
from pathlib import Path
import json

here = Path(__file__).resolve().parent
def read(path):
    return (here / path).read_text(encoding='utf8')

def load(path):
    return json.loads(read(path))

def write(path, content):
    (here / path).write_text(content, encoding='utf8', newline='\n')

def save(path, value):
    write(path, json.dumps(value, ensure_ascii=False, indent=2) + '\n')

root = 'data-structures'
base = load('../r4-a7-data-structures/structure.json')
old = {i:u for i,u in base['units'].items() if u['path'][0] == root}
a5 = load('../r4-a5-data-structures/branch.json')['units']
a2 = load('../r4-a2/structure.json')
nav = load('../r4-a3/navigation.json')['navigation']
known = {u['id'] for u in nav + a2['units']}
src = base['sources']
src.update(load('sources.json'))
retired = {'tree-search', 'graph-connectivity', 'compact-structures'}
restored = {'adjacency-list','adjacency-matrix','chaining','open-addressing'}
units = {i:deepcopy(u) for i,u in old.items() if i not in retired}
for i in sorted(restored):
    units[i] = deepcopy(a5[i])
for line in read('new.txt').splitlines():
    i,label,en,kind,keys,summary = line.split('|')
    assert i not in known | base['units'].keys() | a5.keys() | units.keys(), i
    aliases = en.split(';')
    units[i] = dict(id=i, label=label, name=f'{label}（{aliases[0]}）', aliases=aliases,
                    kind=kind, sourceIds=keys.split(), summary=summary, rule=None)
for i,u in units.items():
    origin = 'A7 复用' if i in old else 'A5 恢复' if i in restored else 'A8 新增'
    u.update(origin=origin, status='候选待审', previousPath=old[i]['path'] if i in old else [], members=[])
    u.setdefault('card',None)
    u['topics'] = [t for t in u.get('topics',[]) if t['id'] not in restored]
for line in read('changes.txt').splitlines():
    i,field,value = line.split('|')
    assert field in {'rule','summary','card','label'}
    u = units[i]
    if field == 'label':
        u['aliases'].append(u['label'])
        u['name'] = u['name'].replace(u['label'],value)
    u[field] = value

# 迁移解释材料也保留原标识，旧关系端点不随宿主变更。
for t in list(units['hash-table']['topics']):
    if t['id'] in {'linear-probing','quadratic-probing','double-hashing'}:
        units['open-addressing']['topics'].append(t)
        units['hash-table']['topics'].remove(t)
for i,keys in {'open-addressing':'a8-probing swiss mit','chaining':'a8-probing ods',
               'adjacency-list':'ods a8-edges','adjacency-matrix':'a8-graph',
               'graph':'a8-edges a8-graph','bit-vector':'a8-succ sdsl oroar',
               'bvh':'a8-bvh a8-obb','b-tree':'a8-btree','heap-family':'a8-heap'}.items():
    units[i]['sourceIds'].extend(keys.split())
for line in read('groups.txt').splitlines():
    i,*kids = line.split()
    assert kids and not units[i]['members']
    units[i]['members'] = kids

lines, seen = [], set()
def visit(i,path,prefix='',mark=''):
    assert i not in seen,i
    seen.add(i)
    u = units[i]
    assert u['sourceIds'] and all(src[k].startswith(('http://','https://')) for k in u['sourceIds'])
    u['path'] = path + [i]
    kids = u['members']
    assert bool(kids) == bool(u['rule']), i
    lines.append(prefix + mark + u['label'])
    for j,child in enumerate(kids):
        visit(child,u['path'],prefix + ('' if not mark else '    ' if mark=='└── ' else '│   '),
              '└── ' if j+1 == len(kids) else '├── ')
visit(root,[])
assert seen == units.keys(),units.keys()-seen
topics = {t['id']:i for i,u in units.items() for t in u['topics']}
assert not topics.keys() & seen and a5.keys() <= seen | topics.keys()
assert len(topics) == sum(len(u['topics']) for u in units.values())
audit = []
for fact in a2['relations']:
    endpoints = [fact[k] for k in ('source','target')]
    assert not retired.intersection(endpoints)
    if any(i in seen or i in topics for i in endpoints):
        audit.append(dict(id=fact['id'], endpoints=endpoints, predicate=fact['predicate'],
                          cards={i:topics[i] for i in endpoints if i in topics}))
save('branch.json', dict(units=units, cardOwners=topics, historicalReferences=audit))
for i in retired:
    del base['units'][i]
base['units'].update(units)
save('structure.json',base)
write('space.html',read('space.template.html').replace('__DATA__',json.dumps(base,ensure_ascii=False).replace('<',r'\u003c')))
groups = sum(bool(u['members']) for u in units.values())
moves = [i for i in old if i in seen and old[i]['path'][-2:-1] != units[i]['path'][-2:-1]]
counts = (f"分支 {len(seen)} 项含根，{groups} 个可展开，{len(seen)-groups} 个当前不展开。"
          f"原 {len(old)} 项沿用 {len(seen & old.keys())}，退出 {len(retired)}，恢复 {len(restored)}，新增 {len(seen-old.keys()-restored)}。"
          f"沿用项中 {len(moves)} 个直接上级变化。全景 {len(base['units'])} 项。")
print(counts)
review = ['# 数据结构 04 · 实际聚合树', counts,'~~~text\n'+'\n'.join(lines)+'\n~~~',
          '## 身份逐项对照','沿用项即使直接上级相同，也可能因祖先变更而改道。退出项仍以原 ID 留在 A7，不转向任何成员。',
          '|ID|A7 路径|A8 路径|处理|\n|---|---|---|---|']
def location(m,i):
    return ' › '.join(m[j]['label'] for j in m[i]['path'])
for i in dict.fromkeys([*old,*units]):
    prev = location(old,i) if i in old else '内部资料' if i in restored else '—'
    now = location(units,i) if i in units else '退出默认树'
    result = '撤下聚合' if i in retired else units[i]['origin'] if i not in old else (
        '移动' if i in moves else '成员调整' if old[i]['members']!=units[i]['members'] else
        '祖先调整' if old[i]['path']!=units[i]['path'] else '沿用')
    review.append(f'|{i}|{prev}|{now}|{result}|')
review.extend(['','## A7 内部标识去向','','|旧标识|原宿主|本次处理|','|---|---|---|'])
for i,owner in load('../r4-a7-data-structures/branch.json')['cardOwners'].items():
    dest = '恢复独立 · '+units[i]['label'] if i in units else '内部 · '+units[topics[i]]['label']
    review.append(f"|{i}|{old[owner]['label']}|{dest}|")
review.extend(['','## 历史引用核对','','以下仅引用 A2 原记录，范围和来源见 [A2](../r4-a2/structure.json)。',''])
for fact in audit:
    left,right = fact['endpoints']
    review.append(f"- {fact['id']} · {left} {fact['predicate']} {right}")
write('review.md','\n\n'.join(review[:5])+'\n\n'+'\n'.join(review[5:])+'\n')

coverage = ['# 数据结构 · 19 个研究方向', '这里记录覆盖、证据和未决边界。分支外 ID 指 A2/A3 快照，卡片标识保留原引用。只用于比较，不生成包含或语义关系。资料支持具体结构，试放位置由本轮提出。',
            'MIT 6.851 讲次索引：1–2 版本与追溯，3–4 正交范围，5 伸展，7–9 缓存，10 散列，11–12 整数，15–18 区间、文本与简洁结构，19–20 动态森林。']
for n,line in enumerate(read('coverage.txt').splitlines(),1):
    title, ids, keys, detail, pending = line.split('|')
    points = []
    for i in ids.split():
        assert i in seen or i in topics or i in known, i
        scope = '本支' if i in seen else '卡片' if i in topics else '外部复用'
        points.append(f'{scope} · {i}')
    refs = ' '.join(f'[{k}]({src[k]})' for k in keys.split())
    coverage.extend([f'## {n:02} {title}',detail, ' / '.join(points),pending, '核对资料 '+refs])
assert n == 19, '本轮覆盖对照缺行'
write('coverage.md', '\n\n'.join(coverage)+'\n')
