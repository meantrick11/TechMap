import assert from 'node:assert/strict'
import {writeFileSync} from 'node:fs'
// 逐组列入，不因谓词中出现“采用”就自动推断强依赖。
const batches=[
 ['原理依据','联系具体数学对象与计算，方向按事实阅读，不能解释成调用或时间顺序。','R031 R051 R053 R056 R068 R069 R070 R219 R220 T140'],
 ['架构机制','解释信息经过哪些局部机制，原型采用不推广为所有变体必需。','R010 R011 R012 R013 R033 R034 R037 R038 R045 R054 R107 R147 R148 R156 R170 R171 R178 R203 R204 R205 R206 R207 R208 R209 T135 T137 T139'],
 ['训练选择','明确梯度计算、目标和参数更新的分工，区分可选训练方法和论文配置。','R014 R015 R016 R017 R018 R019 R020 R026 R029 R039 R040 R041 R043 R048 R058 R072 R073 R112 R161 R175 R201'],
 ['方案演进','对照具体设计变化，不推导完全替代或逆向继承。','R021 R022 R046 R102 R115 R159 R168 R221 T136 T138'],
 ['检索与存取','说明索引、数据组织或评分依据；保留替换实现的条件。','R004 R005 R063 R083 R085 R113 R114 R116 R117 R167 R227 R228 R239 T141 X01 X02'],
 ['决策方法','限定策略、状态或任务环境，避免从一种实现推出普遍依赖。','R047 R049 R050 R122 R124 R125 R127 R225 R226'],
 ['实现路径','明确实现角色、计算方式或可复用技术，保留具体成立语境。','R035 R036 R055 R059 R060 R092 R108 R109 R136 R137 R158 R160 R163 R166 R174 R180 R212']
]
export function audit(E,U,review){
 const seen=new Map()
 for(const [group,why,ids] of batches)for(const id of ids.split(' ')){
  assert(!seen.has(id)&&E.some(e=>e.id===id&&e.display==='link'),id)
  seen.set(id,{group,why})
 }
 const routes=Object.values(review.routes).flat()
 for(const [key,steps] of Object.entries(review.flows))for(const [a,b,label,note,refs] of steps){
  assert(U[a]&&U[b]&&label&&note&&review.routes[key]&&refs.every(i=>E.some(e=>e.id===i)))
 }
 const list=E.map(e=>{
  const {id,a,b,v,note,refs,kind,display}=e
  const decision=seen.get(id)||{group:display==='topic'?'主题条件':'卡片',why:review.facts[id]||(display==='topic'?'可选方案说明，不把主题设为星体端点。':null)}
  assert(decision.why&&refs.every(r=>/^https?:/.test(r)),id)
  e.group=decision.group
  e.why=decision.why
  const check=id.startsWith('X')?'新增有据候选':routes.includes(id)||id==='R138'?'重点路径复核':'语义及展示复核，沿用原来源'
  return {id,a,b,v,kind,display,...decision,note,refs,check}
 })
 writeFileSync('relations.md',['# 关系逐项复核 · 04','','link 为按需可绘制，card 为说明，topic 为主题条件。均待审。','','| ID | 原端点与谓词 | 处置 | 用途及边界 | 依据 |','|---|---|---|---|---|',...list.map(e=>'| '+e.id+' | '+U[e.a].label+' · '+e.v+' · '+U[e.b].label+' | '+e.display+' / '+e.group+' | '+e.note+' '+e.why+' | '+e.refs.map((r,i)=>'['+(i+1)+']('+r+')').join(' ')+' |')].join('\n')+'\n')
 return list
}
