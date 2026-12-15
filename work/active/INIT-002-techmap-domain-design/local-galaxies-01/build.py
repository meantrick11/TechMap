"""验证局部结构，并从唯一 JSON 数据生成可离线打开的审核页面。"""
from pathlib import Path
import json

BASE = Path(__file__).resolve().parent


def validate(data):
    units = {u['id']: u for u in data['units']}
    assert len(units) == len(data['units']), '知识身份重复'
    assert data['status'] == 'experimental' and data['reviewStatus'] == 'pending'
    sources = {s['id'] for s in data['sources']}
    assignments = {a['unitId']: a for a in data['placements']}
    assert len(assignments) == len(data['placements']) and set(assignments) == set(units)
    children = {i: [] for i in units}
    for u in units.values():
        assert u['name'] and u['summary'] and u['scope'] and u['sourceIds']
        assert u['reviewStatus'] == 'pending'
        assert set(u['sourceIds']) <= sources
    for i, a in assignments.items():
        assert a['state'] in {'selected', 'provisional', 'unresolved'}
        assert a['reviewStatus'] == 'pending' and a['rationale'] and a['role']
        assert set(a['sourceIds']) <= sources
        parent = a['parentId']
        if parent is None:
            assert a['state'] == 'unresolved'
        else:
            assert parent in units and 'aggregation' in units[parent] and a['sourceIds']
            assert a['state'] != 'unresolved'
            children[parent].append(i)
        seen = {i}
        while parent is not None:
            assert parent not in seen, f'包含循环：{i}'
            seen.add(parent)
            parent = assignments[parent]['parentId']
    roots = set(data['roots'])
    shared = set(data['sharedUnits'])
    assert roots.isdisjoint(shared)
    assert roots | shared == {i for i, a in assignments.items() if a['parentId'] is None}
    for i, u in units.items():
        if 'aggregation' in u:
            assert children[i], f'空聚合：{i}'
            assert all(u['aggregation'].get(k) for k in ['basisKind', 'basis', 'dimension', 'coverage', 'exclusion'])
    relation_ids = set()
    for r in data['relations']:
        assert r['id'] not in relation_ids
        relation_ids.add(r['id'])
        assert r['source'] in units and r['target'] in units and r['source'] != r['target']
        assert r['predicate'] not in {'related_to', '相关', ''} and r['scope']
        assert r['sourceIds'] and set(r['sourceIds']) <= sources
        assert r['evidenceState'] in {'supported', 'candidate'} and r['reviewStatus'] == 'pending'
    for c in data['conflicts']:
        assert set(c['unitIds']) <= set(units) and c['currentHandling'] and c['resolutionTrigger']
    return children


def render(data):
    # 防止正文或将来的名称提前终止内嵌 JSON script 标签。
    payload = json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')
    template = (BASE / 'review.template.html').read_text(encoding='utf-8')
    return template.replace('__STRUCTURE_DATA__', payload)


if __name__ == '__main__':
    data = json.loads((BASE / 'structure.json').read_text(encoding='utf-8'))
    children = validate(data)
    (BASE / 'review.html').write_text(render(data), encoding='utf-8', newline='\n')
    print(f"PASS: {len(data['units'])} 单元 / {sum(bool(v) for v in children.values())} 可展开单元 / "
          f"{len(data['relations'])} 关系 / {len(data['conflicts'])} 冲突；已生成 review.html")
