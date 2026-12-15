"""沿用 V2 的分支格式与离线模板。所有输入快照只读。"""
import json
from copy import deepcopy
from hashlib import sha256
from pathlib import Path

here = Path(__file__).resolve().parent


def read(path):
    return (here / path).read_text(encoding='utf8')


def write(path, text):
    (here / path).write_text(text, encoding='utf8', newline='\n')


def load(path):
    return json.loads(read(path))


# 以完整前版为基准，避免从若干较早的局部历史快照反推当前身份。

base = '../entity-aggregation-check-v1/branch.json'
assert sha256((here / base).read_bytes()).hexdigest() == 'a103e442f9a907b574c9d8a52a9cbbfea529cad6680d12fdfbf9cc7f34175ce1'
previous = load(base)
data = deepcopy(previous)
units = data['units']
sources = data['sources']
historical = {u['id'] for u in load('../r4-a2/structure.json')['units']}
for key, url in load('increment-sources.json').items():
    assert key not in sources
    sources[key] = url

for line in read('increment.txt').splitlines():
    i, label, kind, refs, summary, card, reason, *extra = line.split('|')
    assert i not in historical and i not in units and i not in data['cardOwners'], i
    units[i] = dict(id=i, name=label, label=label, kind=kind,
                    aliases=extra[0].split(',') if extra else [], summary=summary,
                    card=card, sourceIds=refs.split(), topics=[], previousPath=None,
                    members=[], origin='第二轮新增', rule=reason, status='试放待审')

for line in read('groups.txt').splitlines():
    parent, *members = line.split()
    units[parent]['members'] = members
for line in read('structure-additions.txt').splitlines():
    parent, child = line.split()
    units[parent]['members'].append(child)

# 限定整体范围，保持具体原型及历史别名不变。
units['skip-list'].update(
    summary='在底层顺序链之上设置稀疏的跨步链接。常见有序集合按键查找，也可维护跨度按位置查找。',
    card='上层链接跳过一段底层元素。随机层高是常见构造选择，按位置访问还需知道跨过了多少元素。',
    rule='分层链接是共同结构，按键排序只限定有序集合方案。')
units['skip-list']['sourceIds'].append('ODS43')
units['tree']['card'] += '这里也收录以多棵树为维护对象的结构，例如动态森林。森林本身不要求有唯一根。'
units['SU017']['summary'] = '循环神经网络通过循环连接传递状态，在序列上反复使用共享的状态更新规则。'
units['SU017']['sourceIds'] += ['TreeLSTM', 'Reservoir']
units['SU017']['card'] += '储备池分支比较内部状态与读出的分工。LSTM 下的 Tree-LSTM 按单元谱系展示，它沿树递归，并不要求沿时间循环。'
units['gnn']['card'] += '还可比较沿图迭代门控更新与同时处理时间维的卷积。'
units['nn']['card'] += '也可从动态记忆切入，比较吸引子、随机状态与脉冲事件。各家族允许交叉。'
units['nn']['sourceIds'] += ['DL20', 'Hopfield82', 'Spiking', 'ODE', 'RBF']
units['resnet']['card'] += '下层 ResNeXt 表示残差块的派生谱系，不是原论文的层数配置。'
units['resnet']['sourceIds'].append('ResNeXt')

seen = set()
ledger = ['# 两个样本的逐项变化', '', '前版为首次统一演示。保留行也逐一列出，路径均为样本内 ID。'
          '新增与移动理由见末列。来源仅支持技术内容。原有 A3 路径见[首轮核对](../entity-aggregation-check-v1/identities.md)。',
          '', '|身份|处置|前版路径|当前路径|依据|判断|', '|---|---|---|---|---|---|']
changes = {}


def visit(i, path, lines, prefix='', arm=''):
    assert i not in seen, i
    seen.add(i)
    u = units[i]
    old = previous['units'].get(i)
    u['path'] = path + [i]
    if not old:
        action = '新增'
    elif old['path'] != u['path']:
        action = '移动'
        u['previousPath'] = old['path']
    elif old != u:
        action = '补充说明' if old['members'] == u['members'] else '局部展开'
        if old['summary'] != u['summary']:
            action += '、校准范围'
    else:
        action = '原样保留'
    changes.setdefault(action, []).append(i)
    names = {'googlenet': '原始 Inception-v1，保留原型身份。',
             'mobilenet-v1': '具体首代方案，不扩大为全家族。',
             'mamba': '原始选择性骨干，与核心层改造方案并列。'}
    before = ' → '.join(old['path']) if old else '—'
    evidence = ' '.join(f'[{k}]({sources[k]})' for k in u['sourceIds'])
    reason = names.get(i) or u['rule'] or '沿用 V2'
    if old and old['members'] != u['members']:
        added = [units[j]['label'] for j in u['members'] if j not in old['members']]
        reason += ' 新入口为' + '、'.join(added) + '。'
    ledger.append('|'+ '|'.join([i, action, before, ' → '.join(u['path']), evidence, reason])+'|')
    lines.append(f"{prefix}{arm}{u['label']}（{u['kind']} · {i}）")
    for n, child in enumerate(u['members']):
        visit(child, u['path'], lines, prefix+('│   ' if arm == '├── ' else '    ' if arm else ''),
              '└── ' if n == len(u['members'])-1 else '├── ')


for root, file in [('nn', 'tree.md'), ('data-structures', 'data-structures-tree.md')]:
    lines = ['# '+units[root]['label']+' · 第二轮实际树', '', '缩进为默认导航，括号为角色和 ID。', '', '~~~text']
    visit(root, [], lines)
    write(file, '\n'.join(lines+['~~~', '', '[逐项变化](identities.md)', '']))
assert seen == units.keys()
for key, values in changes.items():
    print(key, len(values))
write('identities.md', '\n'.join(ledger)+'\n')
write('branch.json', json.dumps(data, ensure_ascii=False, indent=2)+'\n')

# 入口只存在于页面视图。搜索、来源和真实路径始终使用原数据。
page = read('../data-structures-v2/space.template.html')
view = """root='@home',U={...data.units,[root]:{label:'演示入口',members:data.roots,path:[root]}};"""
intro = """function describe(){
 if(selected===root){
  panel.innerHTML='<small class="accent">持续建设验证 · 第二轮待审</small><h2>选择知识样本</h2>'+
   '<p>两个入口共用搜索和知识身份。并列展示仅用于对照。</p>'+
   button('data-structures','数据结构 · V2 增补')+button('nn')+
   '<hr><b>对照探索</b><p>从图查看邻接表，再搜索 GAT，比较图的存储与网络中的邻域计算。</p>'+
   '<p>从 CNN 进入 MobileNet 家族，或搜索 Tree-LSTM，比较网络状态与树结构。</p>';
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
