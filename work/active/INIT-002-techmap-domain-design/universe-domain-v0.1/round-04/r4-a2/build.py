"""R4-A2可重复构建；structure.json是本轮唯一可编辑领域数据。"""
from pathlib import Path
import json,importlib.util,hashlib
from collections import Counter
BASE=Path(__file__).resolve().parent;UNIVERSE=BASE.parent.parent
spec=importlib.util.spec_from_file_location('r4a_validation',BASE.parent/'r4-a/build.py');previous=importlib.util.module_from_spec(spec);spec.loader.exec_module(previous)
def validate(d):
    previous.validate(d)
    old=json.loads((BASE.parent/'r4-a/structure.json').read_text(encoding='utf8'))
    U={u['id']:u for u in d['units']};P={p['unitId']:p['parentId'] for p in d['placements']};O={u['id']:u for u in old['units']}
    assert d['relations']==old['relations'], '宏观投影不能新增或修改领域事实'
    assert set(O)<=set(U) and len(U)==len(d['units'])
    for i,u in O.items():
        for k in ['id','name','aliases','kind','summary','scope','sourceIds']:
            assert U[i].get(k)==u.get(k),(i,k,'身份或范围发生变化')
    macro=set(d['macroFramework']['macroIds']);assert set(d['roots'])==macro and len(macro)==13
    assert set(U)-set(O)==macro and all(P[i] is None and 'macro'in U[i] for i in macro)
    assert {x['unitId'] for x in d['macroMappings']}==set(O) and len(d['macroMappings'])==len(O)
    def root(i):
        seen=set()
        while P[i]:
            assert i not in seen,'循环';seen.add(i);i=P[i]
        return i
    for row in d['macroMappings']:
        actual=root(row['unitId']);assert row['macroId']==(actual if actual in macro else None)
        assert set(row['candidateMacroIds'])<=macro
    assert root('linear-algebra')=='macro-math' and root('opt')=='macro-math'
    assert root('ml')=='macro-ai' and root('rl')=='macro-ai' and root('search')=='macro-algorithms'
    assert root('ir')=='macro-data' and P['rl']=='ml'
    assert d['sharedUnits']==['SU060']
    assert {x['relationId']for x in d['relationReviewQueue']}=={r['id']for r in old['relations']}
    assert len(d['relationReviewQueue'])==len(old['relations'])
    for layout in d['macroLayouts']:
        assert {p['unitId']for p in layout['positions']}==macro and len(layout['positions'])==13
        assert len({(p['x'],p['y'],p['z'])for p in layout['positions']})==13
        assert all(isinstance(p[k],(int,float))for p in layout['positions']for k in ['x','y','z'])
    assert {c['areaCode']for c in d['curriculumCrosswalk']}==set('AL AR AI DM FPL GIT HCI MSF NC OS PDC SEC SE SDF SPD SF SEP'.split())
    for c in d['curriculumCrosswalk']:assert set(c['macroIds'])<=macro
    for r in d['admissionReviews']:
        assert r['unitId']in U and set(r['sourceIds'])<={s['id']for s in d['sources']}
    for c in d['macroPlacementChanges']:
        assert c['newParentId']==P[c['unitId']] and c['reason']==next(p['rationale']for p in d['placements']if p['unitId']==c['unitId']) and set(c['sourceIds'])<={s['id']for s in d['sources']}
    for q in d['macroOpenQuestions']:assert set(q['unitIds'])<=set(U)
    for x in d['round04Inputs']:assert set(x['unitIds'])<=set(U)
    assert next(x for x in d['r4cInputs']if x['id']=='C-AUDIT')['relationCount']==len(d['relations'])
    assert d['stageScope']['notExecuted']==['R4-B','R4-C','R4-D','R5','Concept Demo']
    assert hashlib.sha256((BASE.parent/'r4-a/structure.json').read_bytes()).hexdigest()==d['provenance']['r4aSha256']
    for path,h in json.loads((BASE/'historical-inputs.json').read_text(encoding='utf8')).items():
        assert hashlib.sha256((UNIVERSE/path).read_bytes()).hexdigest()==h,path
    return {'stage':'R4-A2','units':len(U),'originalIdentities':len(O),'newMacroIdentities':len(macro),'relations':len(d['relations']),'changedFacts':0,'expandable':sum('aggregation'in u for u in U.values()),'mappedExisting':sum(r['macroId']is not None for r in d['macroMappings']),'unplaced':d['sharedUnits'],'placementChanges':len(d['macroPlacementChanges']),'areas':[{'id':i,'name':U[i]['name'],'knownUnits':sum(root(j)==i for j in O),'state':'partial' if 'aggregation'in U[i] else 'macro_entry'}for i in d['roots']],'laterStagesExecuted':False}
if __name__=='__main__':
    d=json.loads((BASE/'structure.json').read_text(encoding='utf8'));stats=validate(d);payload=json.dumps(d,ensure_ascii=False).replace('<','\\u003c')
    for template,out in [('review.template.html','review.html'),('relations.template.html','relations.html')]:
        (BASE/out).write_text((BASE/template).read_text(encoding='utf8').replace('__STRUCTURE_DATA__',payload),encoding='utf8',newline='\n')
    html=(BASE/'space.template.html').read_text(encoding='utf8').replace('__DATA__',payload).replace('__BASE__',(UNIVERSE/'round-03/spatial-core.cjs').read_text(encoding='utf8')).replace('__CORE__',(UNIVERSE/'observation-01/observation-core.cjs').read_text(encoding='utf8'))
    (BASE/'space.html').write_text(html,encoding='utf8',newline='\n')
    (BASE/'inventory-report.json').write_text(json.dumps(stats,ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n');print(json.dumps(stats,ensure_ascii=False,indent=2))
