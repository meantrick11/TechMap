"""从 A2 身份事实及 A3 首批提案生成全量审核投影；无网络依赖。"""
from pathlib import Path
from collections import Counter
from hashlib import sha256
import json

base = Path(__file__).resolve().parent


def read(file):
    return (base / file).read_text(encoding='utf8')


def save(file, text):
    (base / file).write_text(text + '\n', encoding='utf8', newline='\n')


def dump(obj):
    return json.dumps(obj, ensure_ascii=False, indent=2)


def path(i, parent):
    route = []
    while i:
        assert i not in route, ('cycle', route, i)
        route.append(i)
        i = parent[i]
    return route[::-1]


def build():
    raw = (base.parent / 'r4-a2/structure.json').read_bytes()
    d = json.loads(raw)
    seed = json.loads(read('first-pass/navigation.json'))
    assert sha256(raw).hexdigest() == seed['sha256']
    old = {u['id']: u for u in d['units']}
    rows = {v['id']: v for v in seed['navigation']}
    assert len(old) == 347 and len(rows) == 348 and set(rows)-set(old) == {'ml-frameworks'}
    rows['model-training'] = dict(id='model-training', name='模型训练', oldPath=[], proposedPath=[],
                                  basis=None, sourceIds=['MLB', 'MLP', 'PTAD', 'PTDIST'])
    prev = {p['unitId']: p for p in d['placements']}
    roots = d['roots']
    bounds = dict(line.split(' ', 1) for line in read('boundaries.txt').splitlines())
    bounds.update(seed['macroChecks'])
    assert all(i in bounds for i, u in old.items() if u.get('aggregation'))
    parent, notes, roles = {}, {}, {}
    for i, row in rows.items():
        route = row['proposedPath']
        parent[i] = route[-2] if len(route) > 1 else None
        if row['basis']:
            notes[i] = row['basis'] + '。' + (row['counterexample'] or '')
    for line in read('decisions.txt').splitlines():
        i, p, role, name, why = line.split('|')
        assert i in rows and i not in roles
        if p != '=':
            parent[i] = None if p == '-' else p
        if name:
            rows[i]['name'] = name
        if i in roots:
            bounds[i] = why
        roles[i], notes[i] = role, why

    children = {i: [] for i in rows}
    for i, p in parent.items():
        if p:
            children[p].append(i)
    pending = [i for i in rows if not parent[i] and i not in roots]
    assert all(not children[i] for i in pending)
    assert all(not parent[i] for i in roots)
    assert all(i in bounds for i, c in children.items() if c), [i for i,c in children.items() if c and i not in bounds]
    assert all(i in rows for i in bounds)
    source = {s['id']: s for s in d['sources']}
    routes = {i: path(i, parent) if i not in pending else [] for i in rows}
    result = []
    for i, row in rows.items():
        u = old.get(i, dict(kind='技术类别', summary='提供模型构建、训练及执行能力的机器学习框架。',
                             scope='比较框架能力，不包括只负责交换模型的格式。'))
        if i == 'model-training':
            u = dict(kind='技术体系', summary='通过学习目标与数据调整模型参数的过程及方法。',
                     scope='训练循环、约束、适配和协同训练为不同环节，不等同于推理或离线评估。')
        p = parent[i]
        before = row['oldPath']
        if i in old:
            assert before == path(i, {k: v['parentId'] for k, v in prev.items()})
        assert row['sourceIds'] and set(row['sourceIds']) <= source.keys()
        changed = before != routes[i] or u.get('name') != row['name']
        disposition = ('暂缓定位' if i in pending else '新增候选' if not before else
                       '调整' if changed else '保留')
        if i in roots:
            role = roles.get(i, '保留入口')
        else:
            role = roles.get(i, u['kind'])
        # 每条路径复用经过复核的上级边界，避免把空间成员关系误写成分类事实。
        reason = notes.get(i) or prev[i]['rationale']
        if i in roots or i == 'regularization':
            definition = bounds[i]
        else:
            definition = u['summary']
        if i == 'predictive-models':
            definition = bounds[i]
        item = dict(id=i, name=row['name'], aliases=u.get('aliases', []), kind=u['kind'],
                    summary=definition, scope=u['scope'] if i not in roots and i != 'regularization' else bounds[i],
                    sourceIds=row['sourceIds'], role=role, disposition=disposition,
                    admission='保留待判' if i in pending else '建议独立' if i not in roots else role,
                    review='待用户审核', oldPath=before, proposedPath=routes[i],
                    basis=reason, boundary=bounds.get(i), memberIds=children[i],
                    alternative=u['scope'] if i not in roots and i != 'regularization' else bounds[i],
                    counterexample=bounds[p] if p else notes[i])
        if u.get('name') and u['name'] != row['name']:
            item['aliases'] = list(item['aliases'] or []) + [u['name']]
        item['ancestorChecks'] = [j for j in routes[i][:-1]]
        item['alternativeMacroIds'] = next((x['candidateMacroIds'] for x in d['macroMappings']
                                           if x['unitId'] == i), [])
        if i in ('distributed-training', 'data-parallel', 'pytorch-ddp'):
            item['alternativeMacroIds'] = ['macro-parallel']
        elif i in ('SU058','semantic-web'):
            item['alternativeMacroIds'] = ['macro-data']
        item['alternativeMacroIds'] = [j for j in item['alternativeMacroIds'] if j not in routes[i]]
        result.append(item)
    facts = d['relations']
    assert len(facts) == len({f['id'] for f in facts}) == 269
    assert all(f['source'] in old and f['target'] in old and set(f['sourceIds']) <= source.keys() for f in facts)
    assert all(set(v['relationIds']) <= {f['id'] for f in facts} for v in d['views'])
    assert not children['macro-programs'] and parent['tensorflow'] == 'ml-frameworks'
    assert parent['distributed-training'] == 'model-training' and parent['SU058'] == 'knowledge'
    assert parent['numpy'] == 'numerical-computation' and parent['binary-heap'] == 'data-structures'
    stats = dict(Counter(x['disposition'] for x in result))
    stats.update(已定位=len(rows)-len(pending), 可展开=sum(bool(c) for c in children.values()),
                 入口=len(roots), 空入口=sum(not children[i] for i in roots), 事实=len(facts),
                 待定位端点事实=sum(f['source'] in pending or f['target'] in pending for f in facts))
    nav = dict(status='R4-A3 待用户审核', sha256=seed['sha256'], stats=stats,
               roots=roots, deferred=pending, navigation=result, macroChecks={i: bounds[i] for i in roots},
               oldNames={i: u['name'] for i,u in old.items()}, source='../r4-a2/structure.json')
    save('navigation.json', dump(nav))
    payload = dict(**nav, units=result, sharedUnits=[], relations=facts,
                   placements=[dict(unitId=i, parentId=p) for i,p in parent.items()],
                   views=d['views'], sources=source, identityResolutions=d['identityResolutions'])
    del payload['navigation']
    html = read('space.template.html').replace('__BASE__', read('../../round-03/spatial-core.cjs'))
    html = html.replace('__CORE__',read('../../observation-01/observation-core.cjs'))
    save('space.html', html.replace('__DATA__', json.dumps(payload, ensure_ascii=False).replace('<',r'\u003c')))
    print(stats, pending)


if __name__ == '__main__':
    build()
