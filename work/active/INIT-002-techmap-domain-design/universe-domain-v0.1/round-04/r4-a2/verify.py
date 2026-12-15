"""数据准入边界及历史保护的回归/反例检查。"""
import json,copy
from pathlib import Path
from build import validate,BASE
original=json.loads((BASE/'structure.json').read_text(encoding='utf8'));result=[]
validate(original);result.append({'check':'full_validation_and_historical_hashes','pass':True})
def reject(name,mutate):
    d=copy.deepcopy(original);mutate(d)
    try:validate(d)
    except (AssertionError,KeyError,ValueError):result.append({'check':name,'pass':True});return
    raise AssertionError('未拒绝反例：'+name)
reject('missing_macro_mapping',lambda d:d['macroMappings'].pop())
reject('duplicate_identity',lambda d:d['units'].append(copy.deepcopy(d['units'][0])))
reject('changed_real_fact',lambda d:d['relations'][0].update(predicate='错误的新事实'))
reject('math_wrongly_nested_under_ai',lambda d:next(p for p in d['placements']if p['unitId']=='macro-math').update(parentId='macro-ai'))
reject('aggregation_cycle',lambda d:next(p for p in d['placements']if p['unitId']=='macro-ai').update(parentId='ml'))
reject('untraceable_relation_review',lambda d:d['relationReviewQueue'].pop())
reject('fake_macro_layout_endpoint',lambda d:d['macroLayouts'][0]['positions'][0].update(unitId='fake-domain'))
reject('identity_scope_overwrite',lambda d:d['units'][0].update(scope='错误重定义'))
(BASE/'verification.json').write_text(json.dumps({'checks':result,'count':len(result),'status':'pass'},ensure_ascii=False,indent=2)+'\n',encoding='utf8',newline='\n');print('PASS',len(result),'data checks')
