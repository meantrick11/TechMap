import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'),json=f=>JSON.parse(read(f))
const a=json('../r4-a2/structure.json'),c=json('../technology-focus-c/branch-c.json')
const U={},A=Object.fromEntries(a.units.map(u=>[u.id,u])),urls=Object.fromEntries(a.sources.map(s=>[s.id,s.url]))
const local=json('guides.json')
const list=s=>s.split(' ')
const override={
 '@':list('macro-ai macro-math ir data-management data-structures search'),
 'macro-ai':list('ml generation decision-system knowledge SU064 SU066 speech-processing computer-vision SU065'),
 'SU064':list('rag-2020 fid self-rag'),
 'macro-math':list('linear-algebra calculus probability opt'),
 'linear-algebra':list('vector matrix matrix-product inner-product svd norm SU049'),
 calculus:list('gradient chain-rule partial-derivative autodiff'),autodiff:['SU013','reverse-ad'],
 probability:list('conditional-probability SU040 entropy expectation kl'),
 opt:list('SU010 SU011 SU012'),
 ir:list('dense-retrieval ir-vector SU048 reranking SU046'),
 'ir-vector':list('flat ivf SU050'),reranking:['bert-reranker'],
 'data-management':['dbms'],dbms:['vector-databases'],
 'data-structures':list('graph array priority-queue'),
 graph:['adjacency-list'],array:[],'priority-queue':[],
 search:list('search-uninformed search-informed SU034 constraint-solving'),
 'computer-vision':list('vision sam'),vision:list('image-classification SU051 SU052 instance-segmentation'),
 knowledge:list('SU044 SU045 SU058'),
 'language-modeling':list('SU026 bert bart t5 roberta ngram-lm decoding-methods'),
 'SU048':[],SU046:[],SU050:[],dpr:[],SU058:[]
}
const names={'@':'技术宇宙','macro-math':'数学与优化','macro-ai':'人工智能','SU064':'检索增强生成','SU066':'自然语言处理','SU065':'智能体','SU061':'模型微调','SU062':'扩散模型','SU054':'注意力机制','SU020':'缩放点积注意力','SU021':'自注意力','SU022':'多头注意力','SU023':'位置编码','SU013':'反向传播','SU057':'嵌入表示','SU026':'自回归语言建模','SU025':'掩码语言建模','SU035':'马尔可夫决策过程','SU036':'部分可观测决策过程','SU037':'贝尔曼最优方程','SU009':'交叉熵损失','SU014':'计算图','predictive-models':'经典预测模型','rag-2020':'RAG · 2020','SU063':'人类反馈强化学习','SU010':'梯度下降','SU011':'随机梯度下降','SU024':'子词 BPE','SU007':'经验风险最小化','SU051':'目标检测','SU052':'语义分割','SU044':'一阶逻辑','SU045':'前向推理','SU040':'贝叶斯定理','SU049':'余弦相似度','SU058':'知识图谱','SU028':'自编码器','SU055':'编码器','SU056':'解码器','SU053':'层归一化','SU008':'L2 正则化'}
Object.assign(names,{'chain-rule':'链式法则','reverse-ad':'反向模式自动微分','naive-bayes':'朴素贝叶斯','gaussian-nb':'高斯朴素贝叶斯','multinomial-nb':'多项式朴素贝叶斯','gp-regression':'高斯过程回归','causal-mask':'因果掩码','batch-norm':'批归一化','positionwise-ffn':'逐位置前馈网络','knowledge-distillation':'知识蒸馏',agglomerative:'凝聚聚类','spectral-clustering':'谱聚类','contrastive-learning':'对比表示学习','td-learning':'时序差分学习','normalizing-flows':'归一化流','forward-planning':'前向规划','regression-planning':'回归规划','ngram-lm':'N 元语言模型','greedy-decoding':'贪心解码','beam-search':'束搜索','pos-tagging':'词性标注','dependency-parsing':'依存句法分析','machine-translation':'机器翻译','text-summarization':'文本摘要','image-classification':'图像分类','instance-segmentation':'实例分割','arc-consistency':'弧一致性',norm:'向量范数'})
const tree=[]
function visit(id,path){
 const old=A[id],cur=c.units[id],use=cur&&(cur.path[0]==='nn'||!old||['ir-vector','SU050','SU046','SU048','dpr','bert-reranker','ir','data-management','vector-databases','dbms'].includes(id))
 assert(!U[id]&&(cur||old||id==='@'),id)
 const raw=use?cur:old
 const members=override[id]??(use?cur.members:old?.aggregation?.memberIds||[])
 const name=raw?.name||names[id],label=names[id]||raw.label||name.replace(/^([^（]+)（([^）]+)）.*$/,(_,en,zh)=>en.length<12?en:zh)
 const refs=(raw?.sourceIds||[]).map(k=>use?c.sources[k]:urls[k]).filter(v=>/^https?:/.test(v))
 U[id]={id,name,label,path:[...path,id],members,summary:raw?.summary||'以人工智能为主体，沿实际技术联系进入必要的相邻领域。',detail:raw?.card||old?.scope||'',aliases:raw?.aliases||[],refs:[...new Set(refs)],origin:use?'C':old?'A2':'试验入口',guide:local[id]}
 tree.push('  '.repeat(path.length)+'- '+label+'  ·  '+id)
 members.forEach(i=>visit(i,U[id].path))
}
visit('@',[])
// 历史审核语句保留在原快照，读者卡片不沿用旧的项目状态。
for(const u of Object.values(U)){
 if(/复用已有|本轮|候选父|试验|待审|暂挂|本次只/.test(u.detail))u.detail=''
}
const E=[]
for(const r of a.relations){
 if(!U[r.source]||!U[r.target]||r.family==='Classification'||r.evidenceState!=='supported')continue
 E.push({id:r.id,a:r.source,b:r.target,v:r.predicate,note:r.scope,kind:r.family,refs:r.sourceIds.map(k=>urls[k]).filter(Boolean),origin:'A2 · '+r.reviewStatus})
}
for(const [a,b,v,note,kind,url] of json('links.json')){
 assert(U[a]&&U[b],a+b)
 E.push({id:'T'+(E.length+1),a,b,v,note,kind,refs:[url],origin:'本轮候选'})
}
for(const k in local)assert(U[k],k)
for(const u of Object.values(U))assert(u.summary&&u.path.at(-1)===u.id)
assert.equal(Object.values(U).filter(u=>u.path.includes('nn')).length,64)
const data={U,E}
fs.writeFileSync('tree.md','# AI 参考宇宙 · 实际默认路径（待审）\n\n'+tree.join('\n')+'\n')
fs.writeFileSync('atlas.json',JSON.stringify(data,null,2)+'\n')
fs.writeFileSync('index.html',read('shell.html').replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*JS*/',()=>['scene.js','render.js','atlas.js'].map(read).join('\n')))
console.log('entities',Object.keys(U).length-1,'facts',E.length,'without reference',Object.values(U).filter(u=>!u.refs.length).map(u=>u.id))
