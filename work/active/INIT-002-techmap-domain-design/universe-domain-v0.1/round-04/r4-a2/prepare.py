"""初次构造记录；不作为日常编辑命令。后续人工修订以structure.json为准，build.py只读校验。"""
"""宏观初版录入记录；生成后的structure.json是本批权威数据，不用本脚本覆盖审核修改。"""
from pathlib import Path
import json,copy,hashlib
BASE=Path(__file__).resolve().parent;UNIVERSE=BASE.parent.parent;PREV=BASE/'../r4-a/structure.json'
d=copy.deepcopy(json.loads(PREV.read_text(encoding='utf-8')));old=copy.deepcopy(d)
U={u['id']:u for u in d['units']};P={p['unitId']:p for p in d['placements']};oldParent={i:p['parentId'] for i,p in P.items()};oldIds=set(U)
def root(i,parents):
 while parents[i] is not None:i=parents[i]
 return i
oldRoot={i:root(i,oldParent) for i in oldIds}
d.update(schemaVersion='universe-domain-v0.1-round-04-a2',phase='round-04-a2',decision='D029')
d['provenance']['r4aSha256']=hashlib.sha256(PREV.read_bytes()).hexdigest()
d['sources'].append({'id':'CS2023-MACRO','title':'ACM/IEEE-CS/AAAI CS2023 Final Report','url':'https://csed.acm.org/wp-content/uploads/2025/11/CS2023-Report.htm','evidence':'Knowledge Areas、AL/AR/AI/DM/FPL/GIT/HCI/MSF/NC/OS/PDC/SEC/SE等前言及范围','checkedOn':'2026-12-11','checkMethod':'官方知识领域目录与报告相应范围；用于边界对照，不复制为宇宙分类树'})
d['sources'].append({'id':'CS2023-AREAS','title':'CS2023 Knowledge Areas','url':'https://csed.acm.org/knowledge-areas/','evidence':'17个知识领域官方导航，仅作覆盖核对，不自动批准宏观导航合并','checkedOn':'2026-12-11'})
# 每项均说明独立关注点和与相邻域的边界；空领域只建真实高尺度身份。
rows=[
('macro-math','数学与统计基础',['Mathematical and Statistical Foundations'],'为计算技术提供数量、结构、变化和不确定性的数学语言与方法。','本轮只收录与计算相关的数学/统计/数值方法，不等于完整数学。','数学是共享基础，不被定义为AI或计算机科学内部学科。',['MSF'],['theoretical_basis','computational_methods'],['离散数学','统计推断','连续数学的必要局部']),
('macro-algorithms','计算理论、算法与数据结构',['Theory, Algorithms and Data Structures'],'研究计算能做什么、如何求解，以及计算资源与数据组织。','算法、复杂度、计算模型及数据结构；当前先复用通用搜索和结构。','不把某种算法因用于AI而限定为AI内部技术。',['AL'],['theoretical_basis','algorithmic_basis'],['可计算性与复杂度','算法设计','数据结构体系']),
('macro-hardware','硬件与计算机体系结构',['Computer Architecture and Hardware'],'研究数字计算系统的物理组织、处理器及存储层次。','硬件执行组织、CPU/GPU与存储体系的领域入口。','资源管理策略交OS，语言语义与编译执行交程序域。',['AR'],['implementation_support','mature_discipline'],['数字逻辑','处理器与异构计算','存储层次']),
('macro-programs','程序语言与程序执行',['Programming Languages and Execution'],'研究程序如何表达意义、被转换并执行。','语言、编译/解释、运行时及计算执行工具；本轮复用模型计算工具。','不宣称所有计算工具都是语言；OS负责系统资源管理。',['FPL','SDF','SF'],['implementation_support','mature_discipline'],['程序语言及类型','编译与解释','运行时与数值执行']),
('macro-os','操作系统与计算平台',['Operating Systems and Platforms'],'研究程序运行中的资源管理、隔离与系统服务。','进程、内存、文件及虚拟化等未来方向，本轮不虚构内部节点。','不是全部云服务/软件平台的统一类别；特定平台逐案审核。',['OS','SF','SPD'],['runtime_support','mature_discipline'],['进程与调度','内存与文件系统','虚拟化']),
('macro-network','网络与通信',['Networking and Communication'],'研究计算设备如何通过协议交换信息并组织互联。','通信、协议栈、路由与网络服务的宏观入口。','多计算单元的算法协作和一致性另由并行/分布式域解释。',['NC'],['runtime_support','mature_discipline'],['网络协议','路由与传输','网络系统']),
('macro-parallel','并行与分布式计算',['Parallel and Distributed Computing'],'研究多个计算单元如何协作执行、分工与协调状态。','含共享内存/分布式并行，不限定互联网通信。','不等于网络协议，也不等于GPU硬件本身。',['PDC'],['computational_methods','runtime_support'],['并行计算模型','分布式协调','数据与模型并行']),
('macro-data','数据管理与信息检索',['Data Management and Information Retrieval'],'组织数据的持久管理、表示及信息查找。','数据库、信息检索及知识数据表示以不同体系角色并列。','是宏观导航组合，不把IR视为数据库的子算法；AI用途不改变身份。',['DM','AI'],['mature_discipline','shared_data_support'],['数据管理体系','检索路线及评估','知识数据与语义表示']),
('macro-software','软件工程与应用构建',['Software Engineering and Construction'],'研究软件系统的构建、演进和质量保障。','软件开发、设计架构、测试及工程过程的入口。','不是收容所有技术组合/热门实践的应用杂货层。',['SE','SDF','SPD'],['mature_discipline','construction_support'],['设计与架构','软件质量','构建与演化']),
('macro-ai','人工智能',['Artificial Intelligence','AI'],'研究学习、推理、感知和行动等智能能力的计算方法。','复用已有ML、语言、视觉、规划、知识推理及具名方法。','使用的数学、通用算法、数据和运行支撑不自动成为AI内部。',['AI'],['mature_discipline','current_focus'],['AI内部体系校准','核心技术家族','具体机制与认知路径']),
('macro-graphics','图形学与可视化',['Graphics and Visualization'],'研究几何与图像的计算生成及数据的视觉表达。','图形表示、渲染和可视化的入口。','与视觉理解、交互目标有联系，但不因此合并为AI或HCI。',['GIT'],['mature_discipline'],['几何表示','渲染','科学与信息可视化']),
('macro-hci','人机交互',['Human-Computer Interaction','HCI'],'研究人与交互计算系统之间的行为、设计和评价。','交互技术、可用性与人机系统。','界面渲染技术可关联图形域，不能以呈现方式穷尽交互研究。',['HCI'],['mature_discipline'],['交互方法','可用性与评价','人机系统']),
('macro-security','安全与隐私',['Security and Privacy'],'研究计算系统与数据的保护、风险和隐私保障。','密码、系统/网络安全与隐私的宏观入口。','安全具有跨域角色，不将一切安全问题视为独立空间复制。',['SEC'],['mature_discipline','crosscutting_support'],['密码基础','系统与网络安全','隐私保护'])]
for i,name,aliases,definition,scope,boundary,areas,roles,future in rows:
 u={'id':i,'name':name,'aliases':aliases,'kind':'宏观领域候选','summary':definition,'scope':scope+' '+boundary,'sourceIds':['CS2023-MACRO','CS2023-AREAS'],'reviewStatus':'pending','origin':'round-04-a2-macro','recordStatus':'built_pending_review','seedRef':None,'coverageTags':['宏观框架'],'cognitiveValue':'帮助远景识别计算技术世界的主要关注点及后续扩展方向。','identityReview':{'status':'candidate_macro_pending_user'},'evidence':[{'sourceId':'CS2023-MACRO','locator':'Knowledge Areas '+','.join(areas),'supports':'领域身份与关注范围；组合/位置是TechMap导航候选，不是来源裁决'}],'construction':{'internalStructure':'not_built','coverageLevel':'macro_entry','scope':scope,'reviewStatus':'pending','permanentlyAtomic':False},'macro':{'scope':scope,'boundary':boundary,'referenceAreas':areas,'supportRoles':roles,'futureExpansion':future,'admission':'selected_for_trial_pending_user','navigationForm':'composite_navigation' if i in ['macro-programs','macro-data','macro-software','macro-algorithms'] else 'mature_field','spatialChoice':'见空间候选，不冻结物理位置'}}
 d['units'].append(u);U[i]=u;p={'unitId':i,'parentId':None,'state':'unresolved','role':'macro_entry','rationale':'Computing Universe初版宏观导航候选；不定义数学是计算机科学子学科。','sourceIds':u['sourceIds'],'reviewStatus':'pending'};d['placements'].append(p);P[i]=p
changes=[]
def move(i,parent,reason):
 before=P[i]['parentId'];P[i].update(parentId=parent,state='provisional',rationale=reason,sourceIds=list(dict.fromkeys(P[i]['sourceIds']+['CS2023-MACRO'])))
 changes.append({'unitId':i,'oldParentId':before,'newParentId':parent,'reason':reason,'status':'proposal_applied_pending_user'})
cohorts={
 'macro-math':['linear-algebra','probability','calculus','opt','numerical-computation'],
 'macro-algorithms':['search','data-structures'],
 'macro-programs':['engineering'],
 'macro-parallel':['distributed-training'],
 'macro-data':['ir','data-management','semantic-web','SU058'],
 'macro-ai':['ml','generation','decision-system','knowledge','SU064','SU066','speech-processing','computer-vision','SU065']}
for macro,ids in cohorts.items():
 for i in ids:move(i,macro,'按主要技术身份及本轮内容建立宏观导航；'+U[macro]['macro']['boundary'])
move('rl','ml','已有R088明确交互反馈学习范式归属，默认进入ML；规划决策联系仍保留，不声明互斥。')
move('pgm','probability','概率图模型主要表达联合分布及推断，暂置概率统计；AI概率推理为有效关联/备选组织，不归AI独占。')
move('SU049','linear-algebra','余弦相似度按归一化内积的数学含义暂置线代；在检索/表示中的用途通过关系保持。')
# 所有关系逐条保持，宏观位置不是新增领域事实。
d['relationReviewQueue']=[{'relationId':r['id'],'status':'pending_R4C','note':'宏观任务未重审或增删事实；位置不代替语义'} for r in d['relations']]
children={i:[] for i in U}
for i,p in P.items():
 if p['parentId']:children[p['parentId']].append(i)
for i,u in U.items():
 if i.startswith('macro-') and children[i]:u['aggregation']={'basisKind':'macro_navigation','basis':u['summary'],'dimension':'成熟领域及体系角色，不是排他分类','coverage':u['macro']['scope'],'exclusion':u['macro']['boundary'],'gap':'仅当前已建局部；未建内部不补装饰性节点','reviewStatus':'pending'}
 if 'aggregation'in u:
  u['aggregation'].update(memberIds=children[i],candidateParentId=P[i]['parentId'],externalRelationIds=[r['id'] for r in d['relations'] if (r['source'] in [i]+children[i])!=(r['target'] in [i]+children[i])])
 u['construction']['internalStructure']='partial' if children[i] else 'not_built'
 if i.startswith('macro-'):u['construction']['coverageLevel']='current_focus' if i=='macro-ai' else 'partly_built' if children[i] else 'macro_entry'
 u['candidateMemberships']=[{'parentId':P[i]['parentId'],'status':P[i]['state'],'rationale':P[i]['rationale']}]
A={a['unitId']:a for a in d['membershipAssertions']}
for i in U:
 if i not in A or i in {c['unitId'] for c in changes}:
  refs=[r['id'] for r in d['relations'] if r['source']==i and r['target']==P[i]['parentId'] and r['family']=='Classification']
  A[i]={'unitId':i,'parentId':P[i]['parentId'],'semanticKind':'explicit_fact_reference' if refs else 'macro_navigation_proposal' if P[i]['parentId'] else 'macro_entry' if i.startswith('macro-') else 'unresolved_scope','relationIds':refs,'sourceIds':[] if refs else P[i]['sourceIds'],'reviewStatus':'pending','note':'宏观导航包含不推导IS_A、依赖或学习先后。'}
d['membershipAssertions']=list(A.values());d['roots']=[r[0] for r in rows];d['sharedUnits']=['SU060']
d['macroPlacementChanges']=changes;d['macroMappings']=[]
secondary={'ir':(['macro-ai','macro-algorithms'],'IR采用AI方法/算法，但主框架保留独立检索体系。'),'pgm':(['macro-ai'],'概率表示/推断同时服务AI，当前数学默认位置待审核。'),'numerical-computation':(['macro-programs'],'数值方法与有限精度执行交叉，边界待审。'),'SU064':(['macro-data'],'RAG跨检索和生成；独立方法身份不等于宏观领域。'),'pytorch':(['macro-ai'],'计算执行工具实现AI模型，不因此成为AI专属。'),'tensorflow':(['macro-ai'],'框架实现模型训练/推理。'),'jax':(['macro-ai','macro-math'],'变换/数值计算与模型学习交叉。'),'numpy':(['macro-math'],'数组计算库为数学计算提供实现。'),'tensor':(['macro-programs'],'本项为框架数组，默认随数值计算；区别于数学张量。'),'tool-calling':(['macro-programs'],'结构化请求与外部执行跨AI/接口实现。')}
parents={i:p['parentId'] for i,p in P.items()}
for i in sorted(oldIds):
 macro=root(i,parents);macro=macro if macro.startswith('macro-') else None
 alt,note=secondary.get(i,([],''))
 d['macroMappings'].append({'unitId':i,'name':U[i]['name'],'previousRootId':oldRoot[i],'macroId':macro,'candidateMacroIds':alt if macro else ['macro-data','macro-algorithms'],'status':'proposed' if macro else 'pending_identity_scope','basis':P[i]['rationale'] if i in {c['unitId']for c in changes} else '继承局部内部组织，经上级宏观候选导航映射；不增加学科归属事实。','scopeNote':note if macro else '泛称Ranking身份/范围尚不够明确，不强行归属；保留原身份及有效关系。'})
d['admissionReviews']=[{'unitId':i,'identity':'保留已有身份，非重新批准','spaceUnit':'局部知识/解释单元候选','internalAggregation':'已有结构暂保留待审，不自动批准每个子聚合身份','macroArea':'不作为宏观领域','topic':'可作为跨域观察入口，不复制参与组件','decision':'空间暂放AI并明确跨域角色' if i=='SU064' else '保持可解释局部，具体身份粒度与组成待B/C'} for i in ['SU064','SU065','rag-roles','rag-methods','engineering','training-execution']]
d['macroFramework']={'scopeLabel':'Computing Universe','scopeMeaning':'计算技术及必要共享数学基础的覆盖空间，不是计算机科学包含所有区域的学科树','macroIds':d['roots'],'count':13,'status':'initial_trial_pending_user','why13':'将网络通信与并行/分布式拆开，其他组合明确为导航组合，避免照搬17课程知识域或无限扩张。','notAdditionalLayer':'不设应用与复杂体系永久层','unplacedIds':['SU060']}
# 实际坐标是审核候选，不是依赖/学习序或物理布局规范。
coords=[(-900,0,-1.3),(-450,350,-.8),(-350,-500,-.6),(150,-350,-.3),(650,-550,-.2),(1100,-50,.0),(650,250,-.1),(200,750,.2),(1100,800,.4),(-450,1050,.6),(-1000,650,.2),(-1000,1250,.5),(1050,1400,.3)]
rationale={
'macro-math':'靠近算法和AI以便解释共享数学支撑，深度非全局依赖序。','macro-algorithms':'连接理论与可复用计算方法，毗邻数学/实现区域。','macro-hardware':'与OS/程序执行保持认知邻近，不意味着三者合一。','macro-programs':'处于程序表达与运行支撑的交界，保留工具角色。','macro-os':'邻近硬件、程序和通信，以资源运行角色解释。','macro-network':'与分布式相邻但独立，区分互联与计算协作。','macro-parallel':'连接程序执行和通信，不局限多机网络。','macro-data':'邻近AI和计算协作，以信息管理/访问角色解释，不是AI子域。','macro-software':'与交互、系统和数据相邻，工程角色可跨域。','macro-ai':'靠近数学、算法与数据，仍保留跨域支撑事实。','macro-graphics':'与HCI和AI感知相邻，但生成呈现与理解目标不同。','macro-hci':'与图形、工程相邻，突出人与系统的交互目标。','macro-security':'跨系统角色保留，不用空间位置表示重要性高低。'}
layouts=[]
for layout in ['planar','depth','hybrid']:
 positions=[]
 for n,(row,xyz) in enumerate(zip(rows,coords)):
  i=row[0];x,y,z=xyz
  if layout=='planar':x=(n%4)*650-975;y=(n//4)*550-825;z=0
  elif layout=='depth':x=(n%4)*650-975;y=(n//4)*400-600
  positions.append({'unitId':i,'x':x,'y':y,'z':z,'rationale':rationale[i]})
 layouts.append({'id':layout,'name':{'planar':'平面区域','depth':'深度投影候选','hybrid':'混合组织（推荐试验）'}[layout],'status':'candidate_not_final','positions':positions,'semantics':'z仅为认知支撑角色的参考表达，不表示严格层级、依赖、优劣或学习顺序。'})
d['macroLayouts']=layouts
cross={'AL':['macro-algorithms'],'AR':['macro-hardware'],'AI':['macro-ai'],'DM':['macro-data'],'FPL':['macro-programs'],'GIT':['macro-graphics'],'HCI':['macro-hci'],'MSF':['macro-math'],'NC':['macro-network'],'OS':['macro-os'],'PDC':['macro-parallel'],'SEC':['macro-security'],'SE':['macro-software'],'SDF':['macro-programs','macro-software'],'SPD':['macro-os','macro-software'],'SF':['macro-hardware','macro-programs','macro-os','macro-network','macro-parallel'],'SEP':[]}
d['curriculumCrosswalk']=[{'areaCode':k,'macroIds':v,'handling':'横切的伦理/职业/社会影响需后续专门审阅，不认为本轮已经覆盖，也不造技术领域节点。' if k=='SEP' else '范围对照，不从课程领域推出唯一知识归属或已完整覆盖。'} for k,v in cross.items()]
d['macroOpenQuestions']=[
 {'id':'M1','unitIds':['pgm','numerical-computation','tensor'],'issue':'概率建模与数值执行横跨数学和AI/程序，默认位置不是排他分类。'},
 {'id':'M2','unitIds':['engineering','training-execution','distributed-training'],'issue':'工具集合身份、执行过程和并行协作的边界需要B校准，不能因场景相同当作同类。'},
 {'id':'M3','unitIds':['SU064','SU065','rag-roles','rag-methods'],'issue':'保留方法/主体身份，但内部解释集合是否值得独立身份仍待准入审核；不建宏观复杂应用层。'},
 {'id':'M4','unitIds':['speech-processing','SU058','semantic-web'],'issue':'语音当前仅ASR/TTS，未来信号工程范围可能超AI；知识数据表示不限定AI。'},
 {'id':'M5','unitIds':['SU060'],'issue':'泛称Ranking待消歧，不以宏观完整强行安放。'},
 {'id':'M6','unitIds':['macro-network','macro-parallel','macro-data'],'issue':'13区及组合边界为初版候选，网络/PDC拆分和数据/IR组合需用户审核。'}]
d['stageScope']={'stage':'R4-A2','name':'宏观框架与空间组织初版','notExecuted':['R4-B','R4-C','R4-D','R5','Concept Demo'],'newMacroIdentities':13,'noNewConcreteTechnicalUnits':True,'relationFactsChanged':False}
d['priorRoundRecords']['r4aUnitChanges']=d['unitChanges'];d['unitChanges']=[{'unitId':r[0],'action':'macro_created','reason':'高尺度领域身份及范围候选','reviewStatus':'pending'}for r in rows]+[{'unitId':c['unitId'],'action':'placement_revised','reason':c['reason'],'reviewStatus':'pending'}for c in changes]
d['coverage'].append({'direction':'宏观框架','unitIds':d['roots'],'gap':'7个区域仅宏观身份，无虚构内部；其余只复用现有局部；非完整领域覆盖。','status':'initial_trial','isSpatialClassification':False})
for c in d['conflicts']:
 if c['id']=='C01':c['currentHandling']='已建立13区宏观候选及334项映射，待用户确认；并非最终计算机领域分类。'
 if c['id']=='C07':c['currentHandling']='RAG/Agent保留身份与事实，暂置AI局部；不再作为宏观独立入口，内部解释聚合身份待审。'
(BASE/'structure.json').write_text(json.dumps(d,ensure_ascii=False,indent=2)+'\n',encoding='utf-8',newline='\n')
manifest={str(p.relative_to(UNIVERSE)).replace('\\','/'):hashlib.sha256(p.read_bytes()).hexdigest() for directory in ['round-01','round-02','round-03','observation-01','round-04/r4-a'] for p in (UNIVERSE/directory).rglob('*') if p.is_file() and '__pycache__' not in str(p)}
(BASE/'historical-inputs.json').write_text(json.dumps(manifest,indent=2)+'\n',encoding='utf-8',newline='\n')
print('units',len(U),'expandable',sum('aggregation'in u for u in U.values()),'roots',len(d['roots']),'mapped',sum(x['macroId']is not None for x in d['macroMappings']),'unplaced',d['sharedUnits'],'moves',len(changes))
