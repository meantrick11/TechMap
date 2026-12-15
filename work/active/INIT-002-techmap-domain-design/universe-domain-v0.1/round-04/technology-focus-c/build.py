"""按 C 候选整体生成四样本视图。历史数据只用于复用身份和核对去向。"""
from copy import deepcopy
from pathlib import Path
from hashlib import sha256
import json

here = Path(__file__).resolve().parent
root = 'data-management'
old = here.parent / 'direct-members-ab'


def read(file):
    return (here / file).read_text(encoding='utf8')


def rows(file):
    return [line.split('|') for line in read(file+'.txt').splitlines()]


def write(file, text):
    (here / file).write_text(text, encoding='utf8', newline='\n')


def encode(value, pretty=False):
    return json.dumps(value, ensure_ascii=False, indent=2 if pretty else None).replace('<', r'\u003c')


for f, digest in [
    ('../entity-aggregation-dm/branch.json', 'e7f58ae36b83309a8d28fb932295c51898ff00bb2f4c8b72683804d54fa1d4eb'),
    ('../direct-members-ab/branch-b.json', '478cb6714210ebcfcd099bdeb7d85af596a9342625252e5e9282858ada452f5a'),
    ('../direct-members-ab/space.html', 'ce446d21f08f28e9d09733858c75bb8a89e011a3535742957f9b5b6cc9c5ae19')]:
    assert sha256((here / f).read_bytes()).hexdigest() == digest, f

groups, active = {}, {root}
for head, question, basis, counter in rows('groups'):
    i, *kids = head.split()
    assert kids and i not in groups
    groups[i] = dict(members=kids, question=question, basis=basis, counter=counter)
    active.update(kids)

a = json.loads(read('../entity-aggregation-dm/branch.json'))
b = json.loads(read(old / 'branch-b.json'))
ab = json.loads(read(old / 'changes.json'))
history = {u['id'] for u in json.loads(read('../r4-a2/structure.json'))['units']}
registry = {i:b['units'].get(i) or a['units'][i] for i in ab}
c = deepcopy(a)
U = c['units']
for i in ab:
    U.pop(i, None)
c['sources'].update(b['sources'])
for k, url in json.loads(read('sources.json')).items():
    assert k not in c['sources']
    c['sources'][k] = url
new = {}
for i, name, aliases, kind, refs, summary, card, reason in rows('new'):
    assert i in active and i not in (registry.keys() | U.keys() | history | new.keys() | c['cardOwners'].keys())
    new[i] = dict(id=i, name=name, label=name, aliases=aliases.split(','), kind=kind,
                  summary=summary, card=card, sourceIds=refs.split(), origin='C 新候选',
                  rule=reason, status='试放待审')
registry.update(new)
routes = {}
for head, reason in rows('routes'):
    host, *items = head.split()
    action = {'?':'归属待审','-':'暂缓','@':'跨域参照'}.get(host,'内部表达')
    assert host in active or host in ('?', '-', '@')
    for i in items:
        assert i in ab and i not in active and i not in routes
        routes[i] = dict(action=action, reason=reason, host=host if host in active else None)
assert active | routes.keys() == registry.keys(), registry.keys() - active - routes.keys()

# 从原始身份取正文和资料，不继承 B 的位置或内部主题。
for i in sorted(active):
    u = U[i] = deepcopy(registry[i])
    u.update(members=groups.get(i, {}).get('members', []), topics=[], previousPath=b['units'].get(i, {}).get('path'))
    if i in groups:
        u['rule'] = groups[i]['basis']
    assert all(k in c['sources'] for k in u['sourceIds'])
for i, row in routes.items():
    if row['host']:
        u = registry[i]
        U[row['host']]['topics'].append(dict(id=i,label=u['label'],aliases=u['aliases'],sourceIds=u['sourceIds']))
        c['cardOwners'][i] = row['host']
U[root]['card'] = '可从数据建模和查询语言认识表达方式，从数据库系统、存储引擎、集成与计算认识运行边界，再比较分析架构、文件与表格式、目录和验证工具。'
U['analytics-architecture']['card'] = '比较仓库、湖与湖仓对结构和共享的处理。另搜开放表格式，比较多个引擎怎样读取同一版本的表。'
U['data-integration']['card'] = '从连接器同步、数据流路由、托管转换和增量捕获比较系统职责。跨源字段如何对应可查看内部说明。'
U['dbms']['card'] = '下层比较系统管理的数据与主要访问契约。按部署方式或事务能力也能比较。需要了解记录如何持久化，可搜索数据库存储引擎。'
U['flink']['rule'] = '按计算执行边界与其他引擎比较，不限于连续作业。'
U['kafka-streams']['rule'] = '应用实例分摊流任务，保留库与集群引擎的边界。'
U['debezium']['rule'] = '变更捕获作为交付手段；与其他集成技术直接比较。'
U['data-catalog']['card'] += '目录可服务治理，数据治理还要决定责任与政策。'
U['rocksdb']['card'] += '其 LSM 树的本位仍待审；过滤机制可搜索已有布隆过滤器。'
U['milvus']['card'] += 'HNSW 是近邻算法，保留在信息检索中。'
U['sparql']['card'] += 'RDF 沿用历史身份 rdf，此处只解释它在查询中的角色。'

def route(view, i):
    return ' → '.join(view['units'][j]['label'] for j in view['units'][i]['path']) if i in view['units'] else '—'


tree = ['# C · 数据管理完整实际树','','[A](../direct-members-ab/tree-a.md) · [B](../direct-members-ab/tree-b.md) · [对照演示](space.html) · [逐层组织](groups.md) · [全部身份](ledger.md)','',
        '＋ 为相对 A/B 新增，↗ 为与 B 路径不同。缩进只表示本次导航。','','~~~text']
audit = ['# C · 每个展开整体与两版直接成员','','按实际树顺序复读。— 表示该版没有这个空间整体；“未展开”表示有其身份但没有直接子项。','']
seen = set()


def members(view, i):
    units = view['units']
    if i not in units:
        return '—'
    return '、'.join(units[k]['label'] for k in units[i]['members']) or '未展开'


def visit(i, path, prefix='', arm=''):
    assert i not in seen
    seen.add(i)
    u = U[i]
    u['path'] = path + [i]
    mark = '＋' if i in new else '↗' if u['previousPath'] != u['path'] else ''
    tree.append(f"{prefix}{arm}{u['label']}（{u['kind']} · {i}）{mark}")
    if i in groups:
        g = groups[i]
        audit.extend([f"## {u['label']} · {i}",'',g['question'],'',
                      '- A　'+members(a,i),'- B　'+members(b,i),'- C　'+members(c,i),'',
                      g['basis'],'',g['counter'],''])
    if i in new:
        action, reason = '新增', new[i]['rule']
    elif mark:
        action, reason = '候选迁移', u['rule']
        if i in ('iceberg', 'delta-protocol'):
            reason = '随开放表格式移动，直接上级不变。'+reason
        elif i == 'open-table-formats':
            reason = '表状态契约可跨分析架构使用，单独进入。'+reason
        elif i == 'data-catalog':
            reason = '按可采用的目录技术直接进入，不以更广的元数据职责代替。'+reason
    elif u['members'] != b['units'][i]['members']:
        action = '成员调整'
        reason = groups[i]['basis'] if i in groups else '比较重点回到方法本身。原成员在本卡保留。'
    else:
        action, reason = '保留', u['rule']
    routes[i] = dict(action=action, reason=reason, host=None)
    for n, child in enumerate(u['members']):
        visit(child,u['path'],prefix+('│   ' if arm=='├── ' else '    ' if arm else ''),
              '└── ' if n==len(u['members'])-1 else '├── ')


visit(root,[])
assert seen == active and groups.keys() <= active
routes = {i:routes[i] for i in registry}
ledger = ['# A / B → C · 逐项身份核对','','处置相对 B，历史路径分别保留。卡片路径为知识说明去向，不表示宿主获得该身份。来源支持技术事实。','',
          '|身份|A|B|C 或说明去向|处置|理由|来源|','|---|---|---|---|---|---|---|']
for i,r in routes.items():
    u = U.get(i) or registry[i]
    links = ' '.join(f"[{k}]({c['sources'][k]})" for k in u['sourceIds'])
    prior = '卡片 · '+route(b,ab[i]['host']) if i in ab and ab[i]['host'] else route(b,i)
    if prior == '—' and i in ab:
        prior = ab[i]['action']
    now = '卡片 · '+route(c,r['host']) if r['host'] else route(c,i)
    ledger.append('|'+'|'.join([u['label']+' · '+i,route(a,i),prior,now,r['action'],r['reason'],links])+'|')
for name, lines in [('tree',tree+['~~~']),('groups',audit),('ledger',ledger)]:
    write(name+'.md','\n'.join(lines)+'\n')
write('branch-c.json', encode(c,True)+'\n')
write('routes.json', encode(routes,True)+'\n')

# 保持 A/B 的原有视觉和导航函数，只扩展比较控件与快照选择。
page = read(old/'space.html')
extra = dict(units={i:U[i] for i in U if i in active},
             sources={k:v for k,v in c['sources'].items() if k not in b['sources']},
             cardOwners={k:v for k,v in c['cardOwners'].items() if k not in a['cardOwners']})
for before,after in [
    ('<button id="list">','<button id="c">C 本轮</button><button id="list">'),
    ('#b[aria-pressed=true]', '#b[aria-pressed=true],#c[aria-pressed=true]'),
    ('切换 A / B 比较数据管理','切换 A / B / C 比较数据管理'),
    ('直接成员对照 · 试验待审','技术认知主体 · 试验待审'),
    (read(old/'compare.js'), 'const extra='+encode(extra)+', routes='+encode(routes)+';\n'+read('compare.js')),
    ('data===trial&&changes[t.id]?.host','data!==base&&dmRows()[t.id]?.host'),
    ('switchTo("A","data-management")','switchTo("C","data-management")')]:
    assert page.count(before)==1,before[:60]
    page=page.replace(before,after)
write('space.html', page)
print(len(seen),'C units,',len(groups),'groups,',len(new),'new,',len(routes),'traced')
