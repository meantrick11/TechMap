import fs from 'node:fs'
import assert from 'node:assert/strict'
import {base,check,diff,digest} from '../universe-v0.1/check.mjs'
const read=f=>fs.readFileSync(new URL(f,import.meta.url),'utf8')
const write=(f,obj)=>fs.writeFileSync(new URL(f,import.meta.url),JSON.stringify(obj,null,2)+'\n')
const research=JSON.parse(read('research.json'))
const urls=Object.fromEntries(Object.entries(research.sources).map(([k,s])=>[k,s.match(/https:\/\/\S+/)[0]]))
Object.assign(urls,{
 S:'https://arxiv.org/abs/2107.05720',K:'https://arxiv.org/abs/2004.12832',
 R:'https://www.microsoft.com/en-us/research/publication/learning-to-rank-using-gradient-descent/',
 X:'https://lucene.apache.org/core/9_9_1/core/org/apache/lucene/search/similarities/BM25Similarity.html'
})
const refs=keys=>[...keys].map(k=>{assert(urls[k]);return urls[k]})
const data=structuredClone(base),{U,E,world}=data
const history=Object.values(JSON.parse(read('../entity-aggregation-ir/branch.json')).units)
const old=Object.values(U).filter(n=>n.path.includes('ir'))
const used=new Set()
const unique=list=>[...new Set(list)]
for(const row of read('cards.txt').trim().split(/\r?\n/)){
 const [head,summary,detail,names]=row.split('|')
 const [id,parent,keys,...words]=head.split(' '),label=words.join(' ')
 const original=base.U[id],prev=history.find(x=>x.id===id)
 assert(!used.has(id)&&(!original||old.some(x=>x.id===id))&&summary&&detail&&label,id)
 used.add(id)
 const aliases=unique([...(original?.aliases||[]),...(prev?.aliases||[]),...(names?.split(',')||[]),original?.label].filter(x=>x&&x!==label))
 U[id]={...original,id,name:label,label,path:[...U[parent].path,id],members:[],summary,detail,aliases,
  refs:unique([...(original?.refs||[]),...refs(keys)]),origin:original?.origin||'IR L3 · 候选'}
 if(parent!=='@')U[parent].members.push(id)
}
U['ir-vector'].members=['flat','ivf','SU050']
U.ir.guide=[U.ir.summary,U.ir.detail,'查词与学语义可以配合。索引让查找更快，排序决定先看哪篇，评估检验结果是否有用。']
U.dpr.detail+=' 原始 RAG 用检索材料辅助生成，找到正确材料仍需另查回答是否忠实。'
U.dpr.refs.push(urls.G)
for(const n of old)assert(U[n.id].path.includes('ir'))
// 仅重排信息检索内部。外圈保持上下间隔，子簇按直接成员数缩小。
function place(id){
 const {members}=U[id],p=world[id],count=members.length
 members.forEach((key,i)=>{
  const angle=2*Math.PI*i/count-Math.PI/2
  const radius=id==='ir'?.79:count===1?.46:.64
  const scale=p.scale*(count===1?.39:count<=3?.31:count<=5?.26:.192)
  const xyz=[Math.cos(angle)*radius,Math.sin(angle)*radius,(i%3-1)*.085].map((v,j)=>p.xyz[j]+p.scale*v)
  world[key]={xyz,scale,color:p.color,role:U[key].members.length?'递归整体':'技术对象'}
  place(key)
 })
}
place('ir')
// 新卡片不能沿用原页面对未复核对象的兜底提示。
for(const n of Object.values(U).filter(n=>n.path.includes('ir')&&n.id!=='ir')){
 const status=base.U[n.id]?'保留参照身份':history.some(h=>h.id===n.id)?'沿用历史试放身份':'本批新增身份'
 data.review.decisions[n.id]=status+'。在「'+U[n.path.at(-2)].label+'」下观察，默认位置待审。'
}
U.ndcg.refs.push('https://nlp.stanford.edu/IR-book/pdf/irbookonlinereading.pdf#page=200')
function edge(id,a,v,b,note,keys,why){
 E.push({id,a,b,v,note,refs:refs(keys),why,kind:'Association',origin:'IR L3 · 候选',display:'link',group:'检索与存取'})
}
edge('IR01','lucene','可选用','SU048','Lucene 9.9.1 提供 BM25Similarity。','X','区分检索库与评分方法。')
edge('IR02','vector-space-model','可用来比较词项向量','SU049','向量非零时可用余弦比较方向。','I','区分数学运算与检索模型。')
edge('IR03','ir-index','处理文本时可采用','tokenization','按词建立索引时需要相容的切分方式，未限定具体子词算法。','I','解释语言处理与索引间的分工。')
edge('IR04','multimedia-ir','图文匹配时可采用','clip','仅限可用共同表示比较图文的方案。','V','表征模型不等于完整检索系统。')
edge('IR05','learned-sparse','可通过倒排表查找','SU046','以 SPLADE 稀疏词项表示为例。','S','神经检索也可以利用词项索引。')
edge('IR06','rrf','可融合其结果','SU048','以词项榜和向量榜混合为例，使用名次。','F','说明混合检索的一种输入。')
edge('IR07','rrf','可融合其结果','dense-retrieval','稠密向量榜是可选输入，不要求分数可比。','FD','说明融合不依赖特定模型。')
const answers=read('coverage.txt').trim().split(/\r?\n/).map((line,i)=>{
 const [ids,reason]=line.split('|')
 const evidence=ids?ids.split(' ').map(id=>({type:'card',id,quote:U[id].detail})):[]
 return {id:research.findings[i].id,status:!ids?'deferred':i===19?'partial':'covered',reason,evidence}
})
const delta=diff(base,data)
assert.deepEqual(delta.objects.removed,[])
assert.deepEqual(delta.other,['review'])
assert(delta.objects.changed.every(id=>base.U[id].path.includes('ir')))
assert(delta.coordinates.changed.every(id=>base.U[id].path.includes('ir')&&id!=='ir'))
write('universe.json',data)
write('answers.json',answers)
const ids=Object.keys(U).filter(k=>U[k].path.includes('ir'))
const paths=ids.map(k=>({id:k,from:base.U[k]?.path||history.find(n=>n.id===k)?.path||null,to:U[k].path,label:U[k].label}))
write('delta.json',{hash:digest(read('universe.json')),counts:check(data),delta,paths})
console.log(check(data),ids.length,delta.objects.added.filter(k=>!history.find(n=>n.id===k)),delta.moved)

