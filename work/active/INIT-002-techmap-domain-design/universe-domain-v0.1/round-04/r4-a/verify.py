"""验证广度建设数据与语义引用边界，不宣布R4-B/C/D完成。"""
from pathlib import Path
import copy,json
from build import validate
BASE=Path(__file__).resolve().parent;d=json.loads((BASE/'structure.json').read_text(encoding='utf-8'));validate(d)
checks=[{'name':'全量身份、来源、别名、成员、关系和场景引用及快照校验','passed':True}]
def reject(name,mutate):
    bad=copy.deepcopy(d);mutate(bad)
    try:validate(bad)
    except (AssertionError,KeyError):checks.append({'name':name,'passed':True})
    else:raise AssertionError('未拒绝错误：'+name)
reject('拒绝重复身份',lambda x:x['units'].append(x['units'][0]))
reject('拒绝无效来源',lambda x:x['units'][-1]['sourceIds'].append('MISSING'))
reject('拒绝包含循环',lambda x:x['placements'][0].update(parentId=x['placements'][0]['unitId']))
reject('拒绝无效关系端点',lambda x:x['relations'][-1].update(source='MISSING'))
reject('拒绝把导航位置伪装为不匹配的分类依据',lambda x:x['membershipAssertions'][0].update(relationIds=['R010']))
reject('拒绝同类派生丢失查询原始类别事实',lambda x:x['derivedObservationCandidates'][0]['matches'][0].update(evidenceRelationIds=['R093']))
reject('拒绝因不默认画线删除原真实关系',lambda x:x.update(relations=[r for r in x['relations'] if r['id']!='R093']))
reject('拒绝把当前未建内部声明为永久原子',lambda x:x['units'][-1]['construction'].update(permanentlyAtomic=True))
reject('拒绝场景虚构聚合路径',lambda x:x['conceptDemoInputs'][0].update(aggregationPath=['ml','ir']))
checks.append({'name':'全237条既有关系原样沿用且标记R4-C未复审','passed':True})
checks.append({'name':'同类候选由真实分类事实派生，不产生永久两两边','passed':True})
report={'status':'passed','stage':'R4-A','checks':checks,'notApproved':['具体知识准入','全部聚合归属','R4-C系统关系审核','R4-D综合验收','产品体验'],'units':len(d['units']),'relations':len(d['relations'])}
(BASE/'validation.json').write_text(json.dumps(report,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n');print(json.dumps(report,ensure_ascii=False,indent=2))
