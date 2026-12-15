"""检查历史审计与事实/观察边界，并注入错误证明校验器会拒绝损坏数据。"""
import copy, json
from pathlib import Path
from collections import Counter
from build import validate
BASE=Path(__file__).resolve().parent
d=json.loads((BASE/'structure.json').read_text(encoding='utf-8'));validate(d)
checks=[{'name':'完整结构、历史身份、两轮快照及来源引用通过','passed':True}]
def reject(name, mutate):
    bad=copy.deepcopy(d);mutate(bad)
    try:validate(bad)
    except (AssertionError,KeyError):checks.append({'name':name,'passed':True})
    else:raise AssertionError('未拒绝：'+name)
reject('拒绝重复身份',lambda x:x['units'].append(x['units'][0]))
reject('拒绝无效来源',lambda x:x['relations'][0]['sourceIds'].append('MISSING'))
reject('拒绝失效关系端点',lambda x:x['relations'][0].update(target='MISSING'))
reject('拒绝空间聚合循环',lambda x:x['placements'][0].update(parentId=x['placements'][0]['unitId']))
reject('拒绝撤回事实回流有效关系',lambda x:x['relations'].append(x['relationAudit'][27]['original']))
reject('拒绝漏审历史关系',lambda x:x['relationAudit'].pop())
reject('拒绝案例引用不存在的事实',lambda x:x['caseStudies'][0]['implementations'][0]['relationIds'].append('MISSING'))
reject('拒绝路径伪装为领域事实',lambda x:x['observationPaths'][0].update(status='domain_fact'))
for html in ['review.html','space.html','relations.html']:
    content=(BASE/html).read_text(encoding='utf-8')
    assert '__STRUCTURE_DATA__' not in content and json.dumps(d,ensure_ascii=False).replace('<','\\u003c') in content
checks.append({'name':'三个离线页面嵌入同一当前快照','passed':True})
report={'date':d['date'],'status':'passed','checks':checks,'auditOutcomes':dict(Counter(a['outcome'] for a in d['relationAudit'])),'newRelations':sum(int(r['id'][1:])>138 for r in d['relations']),'units':len(d['units']),'relations':len(d['relations']),'newUnits':sum(u['action']=='created' for u in d['unitChanges']),'reactivatedUnits':sum(u['action']=='reactivated' for u in d['unitChanges'])}
(BASE/'validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
print(json.dumps(report,ensure_ascii=False,indent=2))
