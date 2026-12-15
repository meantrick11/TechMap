"""A7 仅编译试放数据与离线审阅页，不回写任何既有快照。"""
from pathlib import Path
from copy import deepcopy
import json

here = Path(__file__).resolve().parent
rd = here.parent
def read(path):
    return (here / path).read_text(encoding='utf8')

def load(path):
    return json.loads(read(path))

def write(path, content):
    (here / path).write_text(content, encoding='utf8', newline='\n')

def save(path, value):
    write(path, json.dumps(value, ensure_ascii=False, indent=2) + '\n')

root = 'data-structures'
base = load('../r4-a6-data-structures/structure.json')
old = {i:u for i,u in base['units'].items() if u['path'][0] == root}
a5 = load('../r4-a5-data-structures/branch.json')['units']
a2 = load('../r4-a2/structure.json')
nav = load('../r4-a3/navigation.json')['navigation']
known = {u['id'] for u in nav + a2['units']}
src = base['sources']
src.update(load('sources.json'))
units, parents = {}, {}
for line in read('catalog.txt').splitlines():
    if not line.strip():
        continue
    head, *fields = line.split('|')
    i, parent = head.split()
    assert i not in units, i
    if i in old or i in a5:
        u = deepcopy(old[i] if i in old else a5[i])
        assert len(fields) <= 1, i
        if fields:
            u['rule'] = fields[0] or None
        u['origin'] = '沿用 A6' if i in old else '恢复 A5 身份'
    else:
        assert i not in known and i not in base['units'], i
        label, en, kind, keys, summary, *rule = fields
        assert len(rule) <= 1
        aliases = en.split(';')
        name = label if label == aliases[0] else f'{label}（{aliases[0]}）'
        u = dict(id=i, name=name, label=label, aliases=aliases, kind=kind,
                 sourceIds=keys.split(), summary=summary, origin='A7 新增',
                 rule=rule[0] if rule else None)
    u.update(previousPath=old[i]['path'] if i in old else [], members=[], status='候选待审')
    u.setdefault('topics', [])
    u.setdefault('card', None)
    parents[i] = parent
    units[i] = u

assert old.keys() <= units.keys()
units['singly-linked-list']['aliases'] = ['Singly Linked List']
units['d-ary-heap']['aliases'].append('D-ary Heap')
units['multiway-search-tree']['aliases'] = ['Multiway Search Tree']
units['cuckoo-hashing'].update(kind='散列表设计',summary='给每个键限定少数候选槽。发生冲突时迁移已有键，必要时重建表。')
units['data-structures']['card'] = None
units['graph']['topics'][0]['aliases'] = ['Graph Representation']
for line in read('cards.txt').splitlines():
    i, keys, text = line.split('|')
    units[i]['card'] = text
    units[i]['sourceIds'] = list(dict.fromkeys(units[i]['sourceIds'] + keys.split()))

for i,u in units.items():
    u['topics'] = [t for t in u['topics'] if t['id'] not in units]
    if i != root:
        units[parents[i]]['members'].append(i)
        assert parents[i] != '-'
    assert u['sourceIds'] and all(src[k].startswith('https://') or src[k].startswith('http://') for k in u['sourceIds']), i

lines, seen = [], set()
def visit(i, path, prefix='', mark=''):
    assert i not in seen, i
    seen.add(i)
    u = units[i]
    u['path'] = path + [i]
    kids = u['members']
    assert bool(kids) == bool(u['rule']), i
    lines.append(prefix + mark + u['label'] + (' ▸' if kids else '') + '  [' + i + ']')
    for j, child in enumerate(kids):
        visit(child, u['path'], prefix + ('' if not mark else '    ' if mark=='└── ' else '│   '),
              '└── ' if j+1 == len(kids) else '├── ')
visit(root, [])
assert seen == units.keys()
topics = {t['id']:i for i,u in units.items() for t in u['topics']}
assert not topics.keys() & seen and a5.keys() <= seen | topics.keys()
assert len(topics) == sum(len(u['topics']) for u in units.values())
audit = []
for fact in a2['relations']:
    endpoints = [fact[k] for k in ('source','target')]
    if any(i in seen or i in topics for i in endpoints):
        audit.append(dict(id=fact['id'], endpoints=endpoints, predicate=fact['predicate'],
                          cards={i:topics[i] for i in endpoints if i in topics}))
save('branch.json', dict(units=units, cardOwners=topics, historicalReferences=audit))
base['units'].update(units)
save('structure.json', base)
write('space.html', read('space.template.html').replace('__DATA__', json.dumps(base,ensure_ascii=False).replace('<',r'\u003c')))
groups = sum(bool(u['members']) for u in units.values())
moves = [i for i in old if old[i]['path'][-2:-1] != units[i]['path'][-2:-1]]
counts = (f"{len(units)} 个单元含根，{groups} 个可展开，{len(units)-groups} 个当前不展开。"
          f"复用 {len(old)}，从卡片恢复 {len(seen & (a5.keys()-old.keys()))}，新建 {len(seen-a5.keys()-old.keys())}。"
          f"原有单元直接上级变化 {len(moves)} 项，保留 {len(topics)} 个旧卡片标识。")
print(counts)
review = ['# 数据结构 03 · 实际导航与审核', counts, '▸ 表示可展开。方括号为稳定 ID。仅含试放实体，卡片和跨域参照另列。', '~~~text\n'+'\n'.join(lines)+'\n~~~',
          '## 直接上级变化', '|单元|A6|A7|\n|---|---|---|\n'+'\n'.join(f"|{old[i]['label']}|{old[old[i]['path'][-2]]['label']}|{units[parents[i]]['label']}|" for i in moves),
          '## 卡片保留身份', '\n'.join(f"- {k} → {units[v]['label']}" for k,v in topics.items()),
          '## 原关系端点核对', '沿用 A2 原陈述和适用范围，仅核对引用。卡片宿主不替代端点。',
          '\n'.join(f"- {a['id']} · {a['endpoints'][0]} {a['predicate']} {a['endpoints'][1]}" for a in audit),
          '## 逐项依据']
for i,u in units.items():
    refs = ' '.join(f'[{k}]({src[k]})' for k in u['sourceIds'])
    review.append('**' + ' › '.join(units[k]['label'] for k in u['path']) + '** · '+u['origin']+' · '+u['kind']+'\n\n'+u['summary']+(u['rule'] or '')+(u['card'] or '')+' '+refs)
write('review.md', '\n\n'.join(review)+'\n')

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
write('coverage.md', '\n\n'.join(coverage)+'\n')
