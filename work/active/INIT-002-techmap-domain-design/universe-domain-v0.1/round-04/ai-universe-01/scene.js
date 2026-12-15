const {U,E}=DATA,$=id=>document.getElementById(id),map=$('map')
const label=id=>U[id].label, kids=id=>U[id].members, parent=id=>U[id].path.at(-2)
const esc=s=>String(s??'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const palette=['#73ebcf','#91baff','#c09bff','#ffca87','#f1a3c5','#82d9ff']
const groups={
 '@':[['智能技术','macro-ai'],['数学基础','macro-math'],['数据与检索','ir data-management'],['结构与求解','search data-structures']],
 'macro-ai':[['学习与生成','ml generation'],['语言与感知','SU066 speech-processing computer-vision'],['推理与行动','knowledge decision-system SU065'],['检索与生成','SU064']],
 ml:[['学习表示','dl representation'],['发现结构','unsupervised density-estimation'],['预测与决策','predictive-models rl']],
 dl:[['模型设计','nn mechanisms'],['学习约束','objectives regularization'],['任务适配','SU061']],
 nn:[['特征变换','SU015 SU016 rbf-network'],['上下文交互','transformer-family gnn'],['状态演化','SU017 neural-ssm neural-ode spiking-nets'],['联想与能量','hopfield-family boltzmann-machine']],
 SU016:[['卷积主干','alexnet vgg inception-family mobilenet-family'],['跨层通路','resnet densenet unet'],['时间卷积','tcn-bai']],
 mechanisms:[['信息混合','SU054 convolution pooling positionwise-ffn'],['位置表示','SU023 rope'],['计算与传递','SU014 residual SU055 SU056'],['信号变换','activation normalization']],
 ir:[['找候选','dense-retrieval ir-vector'],['词项访问','SU048 SU046'],['再排序','reranking']]
}
// 锚点按局部对象指定。子点继承所在空间的色彩线索，不继承轴语义。
const layouts={
 '@':{'macro-ai':[0,-.45,.48],'macro-math':[-2.8,.78,-1.2],ir:[2.46,-1.46,.3],'data-management':[3.05,.92,0],'data-structures':[-.3,1.82,-.8],search:[-2.85,-1.42,.15]},
 'macro-ai':{ml:[-.64,-.28,.73],generation:[-1.45,1.11,.45],SU066:[-2.63,-1.54,.32],'speech-processing':[-3.38,-.18,-.43],'computer-vision':[-3,1.51,-.32],knowledge:[2.59,-1.4,.26],'decision-system':[3.19,.35,.05],SU065:[2.2,1.85,-.12],SU064:[.48,1.54,-.55]},
 ml:{dl:[-.69,-.23,.76],representation:[-2.6,-1.22,.42],unsupervised:[2.36,-1.47,0],'density-estimation':[3,.28,0],'predictive-models':[-2.63,1.33,-.32],rl:[.57,1.67,-.28]},
 dl:{nn:[-.72,-.62,.55],mechanisms:[-2.68,.66,-.6],SU061:[.12,1.64,0],objectives:[2.34,-1.1,0],regularization:[2.64,.97,.13]},
 nn:{SU015:[-3.2,-1.36,.18],SU016:[-1.65,-.72,.63],'rbf-network':[-3.16,.15,-.24],'transformer-family':[.35,-1.72,.36],gnn:[.23,-.17,.22],SU017:[2.39,-1.21,.28],'neural-ssm':[3.14,.13,.13],'neural-ode':[1.5,.9,-.34],'spiking-nets':[3.06,1.86,-.26],'hopfield-family':[-2.13,1.72,-.15],'boltzmann-machine':[-.45,1.66,-.34]},
 SU016:{alexnet:[-3.16,-.83,0],vgg:[-1.72,-1.75,0],'inception-family':[-1.5,-.05,.37],'mobilenet-family':[-2.53,1.54,0],resnet:[1.2,-1.26,.51],densenet:[3,-.28,.14],unet:[1.52,.96,-.18],'tcn-bai':[-.06,2.04,-.38]},
 'transformer-family':{'encoder-transformer':[-2.68,.4,0],'encoder-decoder-transformer':[0,-.72,.35],'decoder-transformer':[2.68,.4,0]},
 mechanisms:{SU054:[-2.87,-1.5,.28],convolution:[-1.14,-1.57,.34],pooling:[-3.13,.01,.18],'positionwise-ffn':[-1.52,.02,.08],SU023:[-2.5,1.64,-.2],rope:[-.74,1.62,-.17],SU014:[1.08,-1.58,0],residual:[2.92,-1.42,.14],SU055:[1,.1,0],SU056:[2.89,.13,0],activation:[1.03,1.78,0],normalization:[2.92,1.7,0]},
 ir:{'dense-retrieval':[-2.63,-.78,0],'ir-vector':[-2.1,1.15,0],SU048:[2.42,-.85,0],SU046:[2.29,1.11,0],reranking:[0,-.25,.65]}
}
const tours={
 architecture:['架构巡览','macro-ai ml dl nn SU016 resnet residual inception-resnet'],
 attention:['注意力','nn transformer-family SU019 SU022 SU020 matrix-product'],
 training:['训练基础','SU016 SU013 chain-rule SU010'],
 rag:['RAG','SU064 rag-2020 dpr bart fid'],
 index:['向量检索','ir ir-vector SU050 adjacency-list qdrant']
}
const captions={
 architecture:['从学习进入架构','从样本归纳规律','区分模型和训练','比较信息传递方式','观察跨层通路','为什么需要捷径？','分清机制与网络','多分支也能用捷径'],
 attention:['选择上下文交互','比较三种构型','读原始双栈结构','并行形成多组表示','查询如何选中值？','追溯实际矩阵运算'],
 training:['训练如何获得梯度？','从损失反向求导','微分规则提供基础','再看梯度如何更新参数'],
 rag:['哪些材料可以帮助回答？','2020 年的原始方案','查找候选段落','结合材料生成回答','对照另一条生成路线'],
 index:['先找候选','比较近邻查找策略','从图上导航到近邻','一种图的存法','另看支持此索引的数据库']
}
const resetCam=()=>({yaw:-.09,pitch:.34,z:1,x:0,y:0})
let S={place:'macro-ai',pick:null,rel:null,cam:resetCam(),filter:'all',bg:true,flat:false,tour:null,step:0,topic:false},historyStack=[],drag,prev=new Map(),flying=0
const kind=e=>e.kind==='Foundation'||[e.a,e.b].some(k=>U[k].path.includes('macro-math'))?'base':e.kind==='Composition'?'part':'use'
const relevant=(e,k)=>e.a===k||e.b===k
const other=(e,k)=>e.a===k?e.b:e.a
const source=()=>S.pick||S.place
const filtered=()=>E.filter(e=>relevant(e,source())&&(S.filter==='all'||kind(e)===S.filter))
const ragEdges=['R147','R148','R112','R114','R136','R138']
const ragPos={'rag-2020':[0,-1.86,.46],dpr:[-1.71,.05,.4],bart:[1.6,.08,.4],bert:[-3.12,1.83,0],'ir-vector':[-.92,1.82,-.28],'transformer-family':[2.49,1.82,0]}
function spot(i,n){
 if(n===1)return [0,0,0]
 if(n===2)return [i?1.6:-1.6,0,0]
 const cols=n<7?n:Math.ceil(n/2)
 if(n>6)return [(i%cols-(Math.min(cols,n-Math.floor(i/cols)*cols)-1)/2)*6.55/(cols-1),i<cols?-1.16:1.16,Math.sin(i)*.43]
 const a=2*Math.PI*i/n-Math.PI/2
 return [Math.cos(a)*(n===3?2.48:2.83),Math.sin(a)*1.73,Math.sin(2*a)*.46]
}
function scene(){
 const nodes=[],lines=[],key=source(),focus=S.pick||S.rel
 const add=(id,pos,col,role='main')=>{if(!nodes.some(n=>n.id===id))nodes.push({id,pos,col,role})}
 if(S.pair){
  // 两个聚合分别展开，保留少量未展开的同级对象作为定向参照。
  S.pair.forEach((key,j)=>{
   const ids=kids(key),cx=j?2.04:-2.04,cols=ids.length>1?2:1,rows=Math.ceil(ids.length/cols)
   ids.forEach((id,i)=>{
    const row=Math.floor(i/cols),n=Math.min(cols,ids.length-row*cols)
    add(id,[cx+(i%cols-(n-1)/2)*1.68,(row-(rows-1)/2)*Math.min(1.32,3.9/Math.max(1,rows-1)),j?.23:-.23],palette[j])
   })
  })
  const seen=new Set(nodes.map(n=>n.id))
  if(S.bg)kids(S.place).filter(id=>!S.pair.includes(id)).slice(0,4).forEach((id,i)=>add(id,[-3.3+2.2*i,-2.99,-1],'#97accc','context'))
  if(S.filter!=='off')lines.push(...E.filter(e=>seen.has(e.a)&&seen.has(e.b)&&(S.filter==='all'||S.filter===kind(e))).slice(0,3))
  return {nodes,lines}
 }else if(S.topic){
  for(const [id,pos] of Object.entries(ragPos))add(id,pos,palette[id==='rag-2020'?3:U[id].path[1]==='ir'?1:0])
  if(S.filter!=='off')lines.push(...ragEdges.map(id=>E.find(e=>e.id===id)).filter(e=>S.filter==='all'||kind(e)===S.filter))
 }else if(focus){
  add(key,[0,0,.38],palette[0])
  const facts=filtered().sort((a,b)=>Number(b.id===S.rel)-Number(a.id===S.rel))
  for(const e of facts){
   const peer=other(e,key)
   if(lines.length>=5||nodes.some(n=>n.id===peer))continue
   lines.push(e);add(peer,spot(lines.length-1,Math.max(2,Math.min(5,new Set(facts.map(x=>other(x,key))).size))),palette[{part:1,base:2,use:3}[kind(e)]],'external')
  }
  if(!lines.length&&kids(key).length)kids(key).slice(0,5).forEach((i,j)=>add(i,spot(j,Math.max(2,Math.min(kids(key).length,5))),palette[1],'preview'))
 }else{
  const ids=kids(key)
  ids.forEach((id,i)=>{
   const group=groups[key]?.findIndex(g=>g[1].split(' ').includes(id))??0
   add(id,layouts[key]?.[id]||spot(i,ids.length),palette[Math.max(0,group)])
  })
  if(S.filter!=='off')lines.push(...E.filter(e=>ids.includes(e.a)&&ids.includes(e.b)&&(S.filter==='all'||kind(e)===S.filter)).slice(0,3))
 }
 if(S.bg){
  const base=S.topic?'SU064':S.pick||S.place
  const siblings=kids(parent(base)||'@').filter(i=>i!==base&&!nodes.some(n=>n.id===i))
  const context=S.topic?['computer-vision','speech-processing','generation','SU065']:siblings
  context.slice(0,4).forEach((i,j)=>add(i,[-3.45+j*2.29,-2.99,-1.15],'#97accc','context'))
 }
 return {nodes,lines}
}
