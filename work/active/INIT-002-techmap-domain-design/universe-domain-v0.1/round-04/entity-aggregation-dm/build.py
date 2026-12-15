"""基于三样本成品增量生成，不执行历史脚本，不写历史目录。"""
import json
from hashlib import sha256
from pathlib import Path

here = Path(__file__).resolve().parent
prior = '../entity-aggregation-ir/'


def read(file):
    return (here / file).read_text(encoding='utf8')


def load(file):
    return json.loads(read(file))


def write(file, content):
    (here / file).write_text(content, encoding='utf8', newline='\n')


assert sha256((here / prior / 'branch.json').read_bytes()).hexdigest() == \
    '2808d45a686614921118529f8c43d03a8c766f4d59473430fa3272bd8fa288c7'
data = load(prior + 'branch.json')
page = read(prior + 'space.html')
old_json = json.dumps(data, ensure_ascii=False).replace('<', r'\u003c')
units = data['units']
a2 = load('../r4-a2/structure.json')
history = {u['id']: u for u in a2['units']}
paths = {u['id']: u['proposedPath'] for u in load('../r4-a3/navigation.json')['navigation']}
a8 = load('../r4-a8-data-structures/structure.json')['units']
sources = {s['id']: s['url'] for s in a2['sources']}
sources.update(load('sources.json'))
data['roots'].append('data-management')
ids = []
for row in read('dm.txt').splitlines():
    head, summary, card, rule = row.split('|')
    i, parent, label, aliases, kind, *refs = head.split()
    assert i not in units and i not in data['cardOwners'] and refs, i
    assert i in history or i not in (paths.keys() | a8.keys()), i
    assert (i == 'data-management' and parent == '-') or parent in ids
    ids.append(i)
    label = label.replace('_', ' ')
    old = history.get(i)
    names = aliases.replace('_', ' ').split(',')
    if old:
        names.extend([old['name'], *old['aliases']])
    for ref in refs:
        if ref.startswith('DB') and ref[2:].isdigit():
            sources[ref] = f'https://www.db-book.com/slides-dir/PDF-dir/ch{ref[2:]}.pdf'
        assert data['sources'].setdefault(ref, sources[ref]) == sources[ref]
    u = units[i] = dict(id=i, name=label, label=label, kind=kind,
                        aliases=list(dict.fromkeys(n for n in names if n != label)),
                        summary=summary, card=card, sourceIds=refs, topics=[],
                        previousPath=paths.get(i), members=[], rule=rule,
                        origin='A2' if old else '第四轮新增', status='试放待审',
                        path=units[parent]['path']+[i] if parent != '-' else [i])
    if parent != '-':
        units[parent]['members'].append(i)

tree = ['# 数据管理 · 全部试放路径', '', '缩进表示唯一演示路径。类型与 ID 见括号，★ 为历史身份复用。', '',
        '[统一演示](space.html) · [逐项依据与历史路径](identities.md) · [审核](README.md)', '', '~~~text']
ledger = ['# 数据管理 · 实际身份与证据', '',
          'A3 是历史导航提案，A8 未展示该领域。— 表示未见该路径。本轮复用 A2 身份，其余为新候选。各行待审。DB 数字指 Database System Concepts 第七版章号。', '',
          '|名称|身份|来源状态|A3|A8|本轮|技术证据|取舍或反例|', '|---|---|---|---|---|---|---|---|']


def visit(i, prefix='', arm=''):
    u = units[i]
    mark = '★' if i in history else ''
    tree.append(f"{prefix}{arm}{u['label']}（{u['kind']} · {i}）{mark}")
    refs = ' '.join(f'[{k}]({sources[k]})' for k in u['sourceIds'])
    route = lambda p: ' → '.join(p or []) or '—'
    ledger.append('|'+'|'.join([u['label'], i, u['origin'], route(paths.get(i)), route(a8.get(i, {}).get('path')),
                               route(u['path']), refs, u['rule']])+'|')
    for n, child in enumerate(u['members']):
        visit(child, prefix+('│   ' if arm == '├── ' else '    ' if arm else ''),
              '└── ' if n == len(u['members'])-1 else '├── ')


visit('data-management')
write('tree.md', '\n'.join(tree+['~~~', '']))
write('identities.md', '\n'.join(ledger)+'\n')
write('branch.json', json.dumps(data, ensure_ascii=False, indent=2)+'\n')
# 直接复用上一轮已生成的模板和交互，只替换内嵌数据与入口文案。
for before, after in [
        (old_json, json.dumps(data, ensure_ascii=False).replace('<', r'\u003c')),
        ('独立建设验证 · 第三轮待审', '独立建设验证 · 第四轮待审'),
        ('三个样本共用搜索和知识身份。', '四个样本共用搜索和知识身份。'),
        ("+button('ir')+", "+button('ir')+button('data-management')+"),
        ('从信息检索进入向量近邻检索，比较 HNSW 与穷举，再搜索“图”查看存储结构。',
         '从向量数据库系统进入 Qdrant，再找 HNSW 和图，比较产品、算法与结构。'),
        ('搜索 DPR 与 BERT 段落重排，再看神经网络架构中的仅编码器型。',
         '搜索 GIN，区分图同构网络与 PostgreSQL 的索引。再从数据集成进入实体解析。')]:
    assert page.count(before) == 1, before[:60]
    page = page.replace(before, after)
write('space.html', page)
print('DM', len(ids), 'reused', len(history.keys() & set(ids)), 'total', len(units))
