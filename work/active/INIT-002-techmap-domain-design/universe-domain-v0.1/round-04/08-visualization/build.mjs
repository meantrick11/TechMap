import fs from 'node:fs'
import {base} from '../universe-v0.1/check.mjs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const d=structuredClone(base),{U,world,E}=d
const {sources:S}=JSON.parse(fs.readFileSync('research.json'))
const origin='08 · 数据可视化试放'
function place(id,parent,label,summary,detail,ref,xyz,scale,aliases=[]){
 const p=world[parent],n=U[id]??={id,name:label,label,aliases,members:[]}
 assert(!base.U[id]||['scatter-plot','node-link'].includes(id))
 Object.assign(n,{path:[...U[parent].path,id],summary,detail,origin,refs:ref.map(k=>S[k])})
 U[parent].members.push(id)
 world[id]={xyz:p.xyz.map((x,i)=>x+p.scale*xyz[i]),color:parent==='visualization'?['#8fc7ff','#63e2c8','#ffc179'][U[parent].members.length-1]:p.color,scale:p.scale*scale,role:'知识单元'}
 if(parent!=='visualization')p.role='递归整体'
}
const root='visualization'
Object.assign(U[root],{members:[],guide:null,summary:'同一份数据，换一个问题，为什么要换图？',detail:'先认清数据和任务，再选择视觉编码。比较数量可以看柱长，观察两个量的关联可以看点的位置。',origin})
place('vis-task',root,'可视分析任务','先问读者要比较什么。','一行代表一个站点，站名是类别，订单数和耗时是数值。比较各站数量只需一个数值字段，观察关联要配对读取两个数值字段。',['M'],[-.52,-.27,.16],.23,['分析任务'])
place('vis-encoding',root,'视觉编码','把数据字段映射到标记的视觉属性。','点、线、面是图形标记。位置、长度、颜色是视觉通道。同样的点，改变横轴字段就改变了问题。',['M','V'],[.44,-.29,-.15],.36,['visual encoding'])
place('vis-mark','vis-encoding','图形标记','用来表示数据对象的基本图形。','在本例中，一个圆点或一根柱子都代表一个站点。标记回答画了什么。',['M','V'],[-.47,-.16,.16],.31)
place('vis-channel','vis-encoding','视觉通道','标记上可以随数据变化的属性。','位置、长度和色相都是通道。不要只用颜色区分类别，直接标出站名可保留辨认线索。',['M','V','C'],[.47,.16,-.16],.31)
place('vis-chart',root,'图表形式','用不同的图形组织方式回答问题。','从类别比较、成对数值和明确连接中各取一个例子。散点图上的点靠近，不能据此断言对象之间存在连接。',['M','A','B'],[0,.45,.04],.4)
place('bar-chart','vis-chart','柱状图','以共同基线上的柱长比较各类别的数量。','比较绝对数量时从零开始。若截断纵轴，柱长之比就无法代表数值之比。',['A'],[-.57,-.18,.1],.25,['条形图','bar chart'])
place('scatter-plot','vis-chart','散点图','每个点用两个位置表示一对数值。','看整体方向、聚集和异常点。两个量一起变化不能证明因果关系。',['B','V'],[.52,-.22,-.19],.25)
place('node-link','vis-chart','节点链接图','节点代表对象，连接线表示明确的关系。','站点之间有运输记录时可以画出连接。仅有订单数和耗时，不能推出谁向谁运输。',['M'],[0,.56,.12],.25)
function edge(a,b,v,note,src,kind='Association'){
 const id='08-'+a+'-'+b
 E.push({id,a,b,v,note,why:note,refs:[S[src]],kind,origin,display:'link',group:'读图'})
 d.review.facts[id]=note
}
edge('bar-chart','vis-channel','用柱长作为','比较类别数量时采用共同的零基线。','A')
edge('scatter-plot','vis-channel','用横纵位置作为','本例把两个数值字段分别映射到横轴和纵轴。','B')
edge('node-link','graph','可表示','当对象和连接对应图中的顶点和边时，画面距离本身不定义边。','M')
edge('vis-task','usability-testing','可提供读图任务用于','例如观察读者能否在图上找出订单数最多的站点。','M')
const answers=[]
function record(id,reason,evidence=[],status='covered'){answers.push({id,reason,evidence,status})}
const card=(id,quote)=>({type:'card',id,quote})
const group=(id,...children)=>({type:'group',id,children})
const fact=i=>{const {a,b,v,id}=E.at(i);return {type:'edge',id,a,b,v}}
record('data','数据抽象先在任务卡说明，避免强制增设分支。',[card('vis-task','一行代表一个站点')])
record('task','同表切换任务，比较所需字段。',[card('vis-task','配对读取两个数值字段')])
record('encoding','区分画什么和属性怎样变化。',[group('vis-encoding','vis-mark','vis-channel'),card('vis-encoding','位置、长度、颜色')])
record('amount','数量比较与零基线例。',[card('bar-chart','从零开始'),fact(-4)])
record('association','两轴对照原表，复用散点图。',[card('scatter-plot','一对数值'),fact(-3)])
record('color','示例直接标注站名。',[card('vis-channel','不要只用颜色')])
record('network','复用图结构与节点链接图，树布局待专题。',[fact(-2)],'partial')
record('interaction','本轮只切换任务，联动筛选待多视图问题出现后再建。',[],'deferred')
record('scope','小表不验证空间坐标、聚合与大量重叠，另用地图及密集点样本复查。',[],'deferred')
record('validation','复用人机交互的可用性测试；本轮无真实用户结果。',[fact(-1)],'partial')
for(const [name,data] of Object.entries({universe:d,answers}))fs.writeFileSync(name+'.json',JSON.stringify(data,null,2)+'\n')
