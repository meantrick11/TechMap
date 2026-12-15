"""沿用 V2 的分支格式与离线模板。所有输入快照只读。"""
import json
from pathlib import Path

here = Path(__file__).resolve().parent


def read(path):
    return (here / path).read_text(encoding='utf8')


def write(path, text):
    (here / path).write_text(text, encoding='utf8', newline='\n')


def load(path):
    return json.loads(read(path))


data = load('../data-structures-v2/branch.json')
units = data['units']
a2 = load('../r4-a2/structure.json')
history = {u['id']: u for u in a2['units']}
a3 = {u['id']: u for u in load('../r4-a3/navigation.json')['navigation']}
a8 = load('../r4-a8-data-structures/structure.json')['units']
sources = {s['id']: s['url'] for s in a2['sources']}
papers = dict(MIXER='2105.01601', TCN='1803.01271', CONVLSTM='1506.04214',
              GRU='1406.1078', T5='1910.10683', GPT3='2005.14165',
              SURVEY='1901.00596', SAGE='1706.02216', GIN='1810.00826',
              S4='2111.00396', S4D='2206.11893', MAMBA='2312.00752')
sources.update({key: 'https://arxiv.org/abs/'+v for key, v in papers.items()})

groups = {}
for line in read('groups.txt').splitlines():
    parent, *members = line.split()
    assert members and parent not in groups
    groups[parent] = members

catalog = {}
for line in read('architecture.txt').splitlines():
    i, label, kind, refs, summary, card, reason, *extra = line.split('|')
    assert i not in catalog and i not in units and i not in data['cardOwners'], i
    old = history.get(i, {})
    aliases = old.get('aliases', []) + a8.get(i, {}).get('aliases', [])
    aliases += extra[0].split(',') if extra else []
    name = old.get('name', label)
    if i == 'gnn':
        aliases.append(name)
        name = '图神经网络（GNN）'
    catalog[i] = dict(id=i, name=name, label=label, kind=kind, aliases=sorted(set(aliases)),
                      summary=summary, card=card, sourceIds=refs.split(), topics=[],
                      previousPath=a3.get(i, {}).get('proposedPath'), members=groups.get(i, []),
                      origin='A2' if old else '独立建设候选', rule=reason, status='试放待审')
    for ref in refs.split():
        assert data['sources'].setdefault(ref, sources[ref]) == sources[ref]

tree = ['# 神经网络架构 · 实际试放树', '', '缩进表示默认位置。括号标明成员角色与 ID。', '', '~~~text']
ledger = ['# 身份与路径核对', '', 'A3 与 A8 各自保留原路径。— 表示该快照未定位。'
          '本次根以上不作裁决。所有行待审。来源链接支持定义和机制，末列为本轮判断。', '',
          '|身份|A3 提案|A8 展示|当前路径|技术依据|单独定位收益与边界|', '|---|---|---|---|---|---|']
seen = set()


def path_text(path):
    return ' → '.join(path or []) or '—'


def visit(i, path, prefix='', arm=''):
    assert i not in seen, i
    seen.add(i)
    u = units[i] = catalog[i]
    u['path'] = path + [i]
    tree.append(f"{prefix}{arm}{u['label']}（{u['kind']} · {i}）")
    evidence = ' '.join(f'[{k}]({sources[k]})' for k in u['sourceIds'])
    ledger.append('|'+ '|'.join([i+' · '+u['origin'], path_text(u['previousPath']),
                  path_text(a8.get(i, {}).get('path')), path_text(u['path']), evidence, u['rule']])+'|')
    for n, child in enumerate(u['members']):
        visit(child, u['path'], prefix+('│   ' if arm == '├── ' else '    ' if arm else ''),
              '└── ' if n == len(u['members'])-1 else '├── ')


visit('nn', [])
assert seen == catalog.keys() and groups.keys() <= seen
assert {i for i, u in a3.items() if 'nn' in (u['proposedPath'] or [])} <= seen
data['roots'] = ['data-structures', 'nn']
write('tree.md', '\n'.join(tree+['~~~', '', '[逐项路径、依据与反例](identities.md)', '']))
write('identities.md', '\n'.join(ledger)+'\n')
write('branch.json', json.dumps(data, ensure_ascii=False, indent=2)+'\n')

# 入口只存在于页面视图。搜索、来源和真实路径始终使用原数据。
page = read('../data-structures-v2/space.template.html')
view = """root='@home',U={...data.units,[root]:{label:'演示入口',members:data.roots,path:[root]}};"""
intro = """function describe(){
 if(selected===root){
  panel.innerHTML='<small class="accent">独立建设验证 · 待审核</small><h2>选择知识样本</h2>'+
   '<p>两个入口共用搜索和知识身份。并列展示仅用于对照。</p>'+
   button('data-structures','数据结构 · V2')+button('nn')+
   '<hr><b>对照探索</b><p>从图查看邻接表，再搜索 GAT，比较图的存储与网络中的邻域计算。</p>'+
   '<p>搜索 ViT 和 U-Net，沿面包屑回看两种图像架构的家族。</p>';
  return
 }"""
for before, after in [
        ('数据结构 V2', '知识建设对照'), ('数据结构 · V2', '知识建设对照'),
        ('数据结构星图', '知识样本星图'), ('回到数据结构', '回到演示入口'),
        ('V2 试放', '试放待审'), ("U=data.units,root='data-structures';", view),
        ('Object.values(U)', 'Object.values(data.units)'),
        ('function describe(){', intro),
        ('U[current].path.map', '(current===root?[root]:[root,...U[current].path]).map'),
        ('out=U[prev].path.includes(current)', 'out=current===root||U[prev].path.includes(current)'),
        ('__DATA__', json.dumps(data, ensure_ascii=False).replace('<', r'\u003c'))]:
    assert before in page, before
    page = page.replace(before, after)
write('space.html', page)
