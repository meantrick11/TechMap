"""读取本批唯一JSON，校验并复用审核工具；不调用初始录入author.py。"""
from pathlib import Path
import json,importlib.util,hashlib
from collections import Counter
BASE=Path(__file__).resolve().parent;UNIVERSE=BASE.parent.parent
spec=importlib.util.spec_from_file_location('round03_validation',UNIVERSE/'round-03/build.py');previous=importlib.util.module_from_spec(spec);spec.loader.exec_module(previous)
def validate(d):
    previous.validate(d)
    assert (BASE/d['provenance']['base']).exists() and (BASE/d['provenance']['seed']).exists()
    old=json.loads((UNIVERSE/'round-03/structure.json').read_text(encoding='utf-8'))
    assert d['provenance']['round03Sha256']==hashlib.sha256((UNIVERSE/'round-03/structure.json').read_bytes()).hexdigest()
    U={u['id']:u for u in d['units']};P={p['unitId']:p for p in d['placements']};R={r['id']:r for r in d['relations']}
    assert set(u['id'] for u in old['units'])<=set(U)
    for r in old['relations']:assert R[r['id']]==r, 'A阶段不冒充C阶段全量修订'
    assert {x['relationId'] for x in d['relationCarryForward']}=={r['id'] for r in old['relations']}
    assert len(d['relationCarryForward'])==len(old['relations'])
    assert set(d['newRelationIdsR4A'])==set(R)-{r['id'] for r in old['relations']}
    A={a['unitId']:a for a in d['membershipAssertions']};assert len(A)==len(d['membershipAssertions'])==len(U)
    for i,a in A.items():
        assert a['parentId']==P[i]['parentId']
        assert set(a.get('sourceIds',[]))<={s['id'] for s in d['sources']}
        for rid in a.get('relationIds',[]):
            r=R[rid];assert (r['source']==i and r['target']==a['parentId'] and r['family']=='Classification') or (r['source']==a['parentId'] and r['target']==i and r['family']=='Composition')
        assert U[i]['construction']['permanentlyAtomic'] is False
        assert U[i]['construction']['internalStructure']==('partial' if 'aggregation'in U[i] else 'not_built')
    for s in d['conceptDemoInputs']:
        assert set(s['unitIds'])<=set(U) and set(s['relationIds'])<=set(R)
        for a,b in zip(s['aggregationPath'],s['aggregationPath'][1:]):assert P[b]['parentId']==a,(s['id'],a,b)
    for c in d['derivedObservationCandidates']:
        q=R[c['queryFactId']];assert q['source']==c['queryUnitId'] and q['target']==c['categoryId'] and q['family']=='Classification'
        for m in c['matches']:
            assert c['queryFactId'] in m['evidenceRelationIds'] and len(set(m['evidenceRelationIds']))==2
            rs=[R[i] for i in m['evidenceRelationIds']];assert any(r['source']==m['unitId'] and r['target']==c['categoryId'] and r['family']=='Classification' for r in rs)
    for rel,h in json.loads((BASE/'historical-inputs.json').read_text(encoding='utf-8')).items():assert hashlib.sha256((UNIVERSE/rel).read_bytes()).hexdigest()==h,rel
if __name__=='__main__':
    d=json.loads((BASE/'structure.json').read_text(encoding='utf-8'));validate(d);payload=json.dumps(d,ensure_ascii=False).replace('<','\\u003c')
    for template,out in [('review.template.html','review.html'),('relations.template.html','relations.html')]:
        (BASE/out).write_text((BASE/template).read_text(encoding='utf-8').replace('__STRUCTURE_DATA__',payload),encoding='utf-8',newline='\n')
    space=(BASE/'space.template.html').read_text(encoding='utf-8').replace('__DATA__',payload).replace('__BASE__',(UNIVERSE/'round-03/spatial-core.cjs').read_text(encoding='utf-8')).replace('__CORE__',(UNIVERSE/'observation-01/observation-core.cjs').read_text(encoding='utf-8'))
    (BASE/'space.html').write_text(space,encoding='utf-8',newline='\n')
    stats={'stage':'R4-A','units':len(d['units']),'newRecords':len(d['units'])-211,'created':sum(x['action']=='created' for x in d['unitChanges']),'reactivated':sum(x['action']=='reactivated' for x in d['unitChanges']),'currentlyExpandable':sum('aggregation'in u for u in d['units']),'currentlyNoInternalStructure':sum('aggregation'not in u for u in d['units']),'relations':len(d['relations']),'carriedForwardRelations':len(d['relationCarryForward']),'newStructuralRelations':len(d['newRelationIdsR4A']),'roots':len(d['roots']),'sharedUnits':d['sharedUnits'],'sources':len(d['sources']),'membershipKinds':dict(Counter(a['semanticKind'] for a in d['membershipAssertions'])),'coverage':[dict(c,count=len(c['unitIds'])) for c in d['coverage']],'nextStagesExecuted':False}
    (BASE/'inventory-report.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n');print(json.dumps({k:v for k,v in stats.items() if k!='coverage'},ensure_ascii=False,indent=2))
