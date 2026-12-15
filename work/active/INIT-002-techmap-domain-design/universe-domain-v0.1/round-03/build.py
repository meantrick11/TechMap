"""验证局部结构，并从唯一 JSON 数据生成可离线打开的审核页面。"""
from pathlib import Path
import json
from collections import Counter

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
    normalized_names = {}
    for u in units.values():
        key = u['name'].casefold().strip()
        assert key not in normalized_names, f"名称重复：{u['name']}"
        normalized_names[key] = u['id']
        assert isinstance(u['aliases'], list) and u['coverageTags'] and u['origin']
        assert u['evidence'] and all(e['sourceId'] in u['sourceIds'] for e in u['evidence'])
    assert len(sources) == len(data['sources']), '来源ID重复'
    for section, field in [('coverage', 'unitIds'), ('foundationSystems', 'unitIds'), ('nextRoundInputs', 'unitIds')]:
        for entry in data[section]:
            assert set(entry[field]) <= set(units), (section, entry)
    alias_owners = {}
    for u in units.values():
        for name in [u['name']] + u['aliases']:
            key = name.casefold().strip()
            assert key not in alias_owners or alias_owners[key] == u['id'], f'别名身份冲突：{name}'
            alias_owners[key] = u['id']
    deferred = {u['id'] for u in data['deferredCandidates']}
    assert not deferred.intersection(units)
    assert len(deferred) == len(data['deferredCandidates'])
    for u in data['deferredCandidates']:
        assert set(u['sourceIds']) <= sources and u['reviewStatus'] == 'pending'
    base = json.loads((BASE / '../../local-galaxies-01/structure.json').read_text(encoding='utf-8'))
    for u in base['units']:
        assert u['id'] in units and units[u['id']]['name'] == u['name'], '继承身份被改写'
    assert len({(r['source'], r['target'], r['predicate'], r['scope']) for r in data['relations']}) == len(data['relations']), '重复关系'
    previous = json.loads((BASE / '../round-02/structure.json').read_text(encoding='utf-8'))
    redirects = {e['oldId']: e['canonicalId'] for e in data['identityResolutions']}
    assert len(redirects) == len(data['identityResolutions'])
    for u in previous['units']:
        assert u['id'] in units or u['id'] in redirects, f"原身份丢失：{u['id']}"
    for old, target in redirects.items():
        assert old not in units and target in units and target not in redirects
    for u in units.values():
        if 'aggregation' in u:
            a = u['aggregation']
            assert set(a['memberIds']) == set(children[u['id']])
            assert a['candidateParentId'] == assignments[u['id']]['parentId'] and a['gap']
            assert set(a['externalRelationIds']) <= relation_ids
    for v in data['views']:
        assert set(v['unitIds']) <= set(units) and set(v['relationIds']) <= relation_ids
        assert set(v['sourceIds']) <= sources and v['status'] == 'experimental_view'
        for p in v['paths']:
            assert p['fromId'] in units and p['toId'] in units and set(p['sourceIds']) <= sources
    assert data['provenance']['round01Sha256'] == __import__('hashlib').sha256((BASE / '../round-01/structure.json').read_bytes()).hexdigest(), '第一轮快照变化'
    validate_round03(data, units, sources, relation_ids)
    return children



def validate_round03(data, units, sources, relation_ids):
    import hashlib
    previous_path = BASE / '../round-02/structure.json'
    assert hashlib.sha256(previous_path.read_bytes()).hexdigest() == data['provenance']['round02Sha256'], '第二轮快照改变'
    previous = json.loads(previous_path.read_text(encoding='utf-8'))
    old = {r['id']: r for r in previous['relations']}
    audit = {a['relationId']: a for a in data['relationAudit']}
    assert len(audit) == len(data['relationAudit']) and set(audit) == set(old), '必须逐条审核原有关系'
    current = {r['id']: r for r in data['relations']}
    retired = {r['id'] for r in data['retiredRelations']}
    assert retired.isdisjoint(current)
    for i, a in audit.items():
        assert a['original'] == old[i] and a['reason'] and a['userApproval'] == 'pending'
        assert a['outcome'] in {'retained', 'revised', 'retired'}
        if a['outcome'] == 'retired':
            assert i in retired and i not in current
        else:
            assert i in current
            assert a['current'] == {k:current[i][k] for k in ['source','target','predicate','family','scope']}
            if a['outcome'] == 'retained':
                assert all(current[i][k] == old[i][k] for k in ['source','target','predicate','family','scope','sourceIds'])
    assert retired == {i for i,a in audit.items() if a['outcome']=='retired'}
    for r in data['relations']:
        assert r['evidence'] and all(e['sourceId'] in r['sourceIds'] for e in r['evidence'])
    for case in data['caseStudies']:
        assert case['unitId'] in units and set(case['sourceIds']) <= sources
        assert set(case['optionalTechnologies'] + case['foundationIds']) <= set(units)
        assert all(role['unitId'] in units and role['required'] for role in case['genericRoles'])
        for impl in case['implementations']:
            assert impl['unitId'] in units and set(impl['memberIds']) <= set(units)
            assert set(impl['relationIds']) <= relation_ids and set(impl['sourceIds']) <= sources
    for path in data['observationPaths']:
        assert path['status'] in {'scenario_navigation_not_new_fact', 'optional_technology_navigation'}
        assert path['themeUnitId'] in units and set(path['unitIds']) <= set(units)
        assert set(path['relationIds']) <= relation_ids
    for issue in data['modelIssues'] + data['round04Inputs']:
        assert set(issue['unitIds']) <= set(units)


def render(data):
    # 防止正文或将来的名称提前终止内嵌 JSON script 标签。
    payload = json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')
    template = (BASE / 'review.template.html').read_text(encoding='utf-8')
    return template.replace('__STRUCTURE_DATA__', payload)


if __name__ == '__main__':
    data = json.loads((BASE / 'structure.json').read_text(encoding='utf-8'))
    children = validate(data)
    (BASE / 'review.html').write_text(render(data), encoding='utf-8', newline='\n')
    report = dict(date=data['date'], units=len(data['units']), expandableUnits=sum('aggregation' in u for u in data['units']),
                  nonExpandableUnits=sum('aggregation' not in u for u in data['units']),
                  identityRedirects=len(data['identityResolutions']), adjustmentCount=len(data['adjustments']),
                  views=len(data['views']), observationPaths=sum(len(v['paths']) for v in data['views']),
                  relations=len(data['relations']), localEntries=len(data['roots']), deferredCandidates=len(data['deferredCandidates']),
                  origins=dict(Counter(u['origin'] for u in data['units'])),
                  placementStates=dict(Counter(p['state'] for p in data['placements'])),
                  unplacedUnits=data['sharedUnits'], foundationSystems=len(data['foundationSystems']),
                  coverage=[dict(c, count=len(c['unitIds'])) for c in data['coverage']],
                  organizationConflicts=data['conflicts'], sources=len(data['sources']))
    parents = {a['unitId']:a['parentId'] for a in data['placements']}
    def root(i):
        while parents[i] is not None: i=parents[i]
        return i
    report.update(adjustmentCount=len(data['organizationAdjustmentsRound03']), priorRoundAdjustmentCount=len(data['adjustments']), auditOutcomes=dict(Counter(a['outcome'] for a in data['relationAudit'])),
                  newRelations=sum(int(r['id'][1:])>138 for r in data['relations']),
                  newUnits=sum(u['action']=='created' for u in data['unitChanges']),
                  reactivatedUnits=sum(u['action']=='reactivated' for u in data['unitChanges']),
                  crossCurrentRootRelations=sum(root(r['source'])!=root(r['target']) for r in data['relations']),
                  crossRelationMeaning='按当前试验森林根计算，不等于最终领域分类',
                  caseStudies=len(data['caseStudies']), observationPaths=len(data['observationPaths']),
                  modelIssues=data['modelIssues'], round04Inputs=data['round04Inputs'])
    (BASE / 'inventory-report.json').write_text(json.dumps(report, ensure_ascii=False, indent=2) + '\n', encoding='utf-8', newline='\n')
    spatial = (BASE / 'spatial.template.html').read_text(encoding='utf-8').replace('__STRUCTURE_DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')).replace('__CORE__', (BASE / 'spatial-core.cjs').read_text(encoding='utf-8'))
    (BASE / 'space.html').write_text(spatial, encoding='utf-8', newline='\n')
    (BASE / 'relations.html').write_text((BASE / 'relations.template.html').read_text(encoding='utf-8').replace('__STRUCTURE_DATA__', json.dumps(data, ensure_ascii=False).replace('<', '\\u003c')), encoding='utf-8', newline='\n')
    print(f"PASS: {len(data['units'])} 单元 / {sum(bool(v) for v in children.values())} 可展开单元 / "
          f"{len(data['relations'])} 关系 / {len(data['conflicts'])} 冲突；已生成 review.html")
