"""只读第四轮快照。两版共用身份，按当前试验视图选择成员。"""
from pathlib import Path
from copy import deepcopy
from hashlib import sha256
import json

here = Path(__file__).resolve().parent
prior = here.parent / 'entity-aggregation-dm'
root = 'data-management'


def read(name):
    return (here / name).read_text(encoding='utf8')


def write(name, content):
    (here / name).write_text(content, encoding='utf8', newline='\n')


def rows(name):
    return [line.split('|') for line in read(name+'.txt').splitlines()]


def pack(value):
    return json.dumps(value, ensure_ascii=False).replace('<', r'\u003c')


for file, digest in {
    'branch.json': 'e7f58ae36b83309a8d28fb932295c51898ff00bb2f4c8b72683804d54fa1d4eb',
    'space.html': 'fdb6be9316e66c227a50afbdF903c1bf49611d52ebe0a81ef575426dc559e6bf',
    'tree.md': '1f8f18d78fda3e0eddc303e2b6ae50e9963c6f7df796bb29ca313870869e6ce7'
}.items():
    assert sha256((prior / file).read_bytes()).hexdigest() == digest.lower(), file

a = json.loads(read(prior / 'branch.json'))
b = deepcopy(a)
A, B = a['units'], b['units']
original = {i: u for i, u in A.items() if u['path'][0] == root}
history = {u['id'] for u in json.loads(read('../r4-a2/structure.json'))['units']}
new, omitted, audit = {}, {}, {}
for i, label, alias, kind, ref, url, summary, card, rule in rows('additions'):
    assert i not in B and i not in history and i not in b['cardOwners'] and ref not in b['sources']
    b['sources'][ref] = url
    new[i] = B[i] = dict(id=i, label=label, name=label, aliases=[alias], kind=kind, sourceIds=[ref],
                          summary=summary, card=card, rule=rule, topics=[], members=[], previousPath=None,
                          origin='B 新候选', status='试放待审')
for i in original:
    B[i]['members'] = []
    B[i]['previousPath'] = A[i]['path']
for head, question, reason, limit in rows('groups'):
    i, *kids = head.split()
    assert i not in audit and kids and i in original
    audit[i] = dict(question=question, reason=reason, limit=limit)
    B[i]['members'] = kids
    B[i]['rule'] = reason

# 只修改 B 的展示去向。原说明和证据仍由 A 的同一 ID 提供。
for head, reason in rows('dispositions'):
    host, *items = head.split()
    for i in items:
        assert i in original and i not in omitted
        u = B.pop(i)
        action = {'-': '暂缓', '?': '归属待审'}.get(host, '内部表达')
        omitted[i] = dict(action=action, reason=reason, host=host if action == '内部表达' else None)
        if action == '内部表达':
            B[host]['topics'].append(dict(id=i, label=u['label'], aliases=[u['name'], *u['aliases']],
                                          sourceIds=u['sourceIds']))
            b['cardOwners'][i] = host
B['spanner']['sourceIds'].append('SpannerSchema')
b['sources']['SpannerSchema'] = 'https://docs.cloud.google.com/spanner/docs/schema-and-data-model'
B['spanner']['card'] += '这里沿关系表与 SQL 接口进入，分布式事务和其他模型能力仍然成立。'
B['spanner']['rule'] = '改按可直接比较的关系表和 SQL 系统入口试放。跨地域一致性仍是另一合理入口。'
B['dimensional-modeling']['rule'] = '按粒度、事实与维度的设计方法进入；仓库是主要使用环境。'
B['analytics-architecture']['card'] += '开放表格式描述共享表状态，是独立组成，不能按第四种部署架构解读。'
B['stream-processing']['card'] += '可比较分布式执行引擎与嵌入应用的客户端库。'
B['dbms']['card'] += '存储、计划和事务是不同类别可以共用的系统原理。'
B['data-warehouse']['card'] += '可搜索维度建模查看设计方法。'

seen = set()
tree = ['# B · 数据管理实际聚合树', '', '[A 实树](tree-a.md) · [逐层审核](groups.md) · [去向](changes.md)', '',
        '＋ 为本轮新增，↗ 为相对 A 路径变化。', '', '~~~text']
groups = ['# B · 每个展开整体的直接成员复读', '',
          '按 B 实树顺序。两列列出实际直接成员，均用相同 ID 取名。每个问题只供本次对照。', '']


def labels(units, i):
    return '、'.join(units[k]['label'] for k in units.get(i, {}).get('members', [])) or '无'


def visit(i, path, prefix='', arm=''):
    assert i not in seen and (i in original or i in new), i
    seen.add(i)
    u = B[i]
    u['path'] = path + [i]
    mark = '＋' if i in new else '↗' if u['path'] != A[i]['path'] else ''
    tree.append(f"{prefix}{arm}{u['label']}（{u['kind']} · {i}）{mark}")
    if u['members']:
        g = audit[i]
        groups.extend([f"## {u['label']} · {i}", '', g['question'], '',
                       '- A　'+labels(A, i), '- B　'+labels(B, i), '', g['reason'], '', g['limit'], ''])
    for idx, child in enumerate(u['members']):
        visit(child, u['path'], prefix+('│   ' if arm == '├── ' else '    ' if arm else ''),
              '└── ' if idx == len(u['members'])-1 else '├── ')


visit(root, [])
assert seen == (original.keys() | new.keys()) - omitted.keys()
assert audit.keys() <= seen
write('tree-b.md', '\n'.join(tree+['~~~', '']))
write('groups.md', '\n'.join(groups))
write('tree-a.md', '# A · 数据管理实际聚合树\n\n[原版](../entity-aggregation-dm/tree.md) · [B 实树](tree-b.md)\n\n'
      '★ 为第四轮标出的历史复用身份。\n\n~~~text'+read(prior / 'tree.md').split('~~~text')[1])

changes = {}
lines = ['# A → B · 全量身份与表达去向', '', '旧身份、原路径与出处均保留。内部表达的 B 路径为宿主，不产生父子事实。归属待审与暂缓不进入 B 树。', '',
         '|身份|处置|A|B 或宿主|判断|依据|', '|---|---|---|---|---|---|']


def route(units, i):
    return ' → '.join(units[k]['label'] for k in units[i]['path']) if i in units else '—'


for i in [*original, *new]:
    if i in omitted:
        row = omitted[i]
    else:
        u = B[i]
        action, reason = '保留', u['rule']
        if i in new:
            action = '新增'
        elif u['path'] != A[i]['path']:
            action = '候选迁移'
            if u['path'][-2] == A[i]['path'][-2]:
                reason = '跟随维度建模移动，直接上级与局部比较不变。'
        elif u['members'] != A[i]['members']:
            action = '成员调整'
            if not u['members']:
                reason = '保留整体。'+omitted[A[i]['members'][0]]['reason']
        row = dict(action=action, reason=reason, host=None)
    changes[i] = row
    u = B.get(i) or A[i]
    refs = ' '.join(f"[{k}]({b['sources'][k]})" for k in u['sourceIds'])
    lines.append('|'+'|'.join([u['label']+' · '+i, row['action'], route(A, i),
                               route(B, row['host'] or i), row['reason'], refs])+'|')
write('changes.md', '\n'.join(lines)+'\n')
for file, value in [('branch-b.json', b), ('changes.json', changes)]:
    write(file, json.dumps(value, ensure_ascii=False, indent=2)+'\n')

# 页面只内嵌一份其他领域数据。原绘图、尺寸、点击和滚轮逻辑均复用。
page = read(prior / 'space.html')
delta = dict(units={i:B[i] for i in changes if i in B}, sources={k:v for k,v in b['sources'].items() if k not in a['sources']},
             cardOwners={k:v for k,v in b['cardOwners'].items() if k not in a['cardOwners']})
for before, after in [
    ('</style>', read('compare.css')+'</style>'),
    ('<small id="stats">', '<div class="row" aria-label="数据管理对照"><button id="a">A 原版</button><button id="b">B 试验</button><button id="list">查看变化</button></div><small id="stats">'),
    ('<script>', '<dialog id="compare"></dialog><script>'),
    ('const data='+pack(a)+';', 'const base='+pack(a)+', delta='+pack(delta)+', changes='+pack(changes)+';\nlet data=base;'),
    (",U={...data.units", ";let U={...data.units"),
    ('独立建设验证 · 第四轮待审', '直接成员对照 · 试验待审'),
    ('四个样本共用搜索和知识身份。此入口仅用于对照。', '切换 A / B 比较数据管理。其他三个样本不变。'),
    ('function el(', read('compare.js')+'\nfunction el('),
    ('function enter(i){', 'function enter(i){\n counterpart=null;'),
    ('window.onresize=resize;resize();enter(root);', 'window.onresize=resize;resize();switchTo("A","data-management");'),
    ("(p?'<b>直接上级", "notesFor(u)+(p?'<b>直接上级"),
    ("button(u.id,t.label+' · 见'+u.label+'卡片')",
     "data===trial&&changes[t.id]?.host?topicButton(t,u):button(u.id,t.label+' · 见'+u.label+'卡片')"),
    ("panel.innerHTML='<b>星体 ", "panel.innerHTML=outside(q)+'<b>星体 "),
    ("(hits.length||notes.length?", "(hits.length||notes.length||outside(q)?")]:
    assert page.count(before) == 1, before[:70]
    page = page.replace(before, after)
write('space.html', page)
print(len(original), 'A,', len(seen), 'B,', len(audit), 'groups,', len(changes), 'identities')
