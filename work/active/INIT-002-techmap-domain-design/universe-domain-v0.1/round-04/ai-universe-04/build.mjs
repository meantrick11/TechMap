import fs from 'node:fs'
import {fileURLToPath} from 'node:url'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8')
const original=read('../ai-universe-03/universe.json')
const {U,E}=JSON.parse(original)
const sha256=createHash('sha256').update(original).digest('hex')
const review=JSON.parse(read('review.json'))
const world={},ledger=[],tree=[]
Object.assign(review.decisions,{
 'agent-control':'控制架构与语言模型方法的组织依据不同。现有单例不能证明是完整类别。保留候选，暂不扩展。',
 'llm-agent-methods':'ReAct 组织推理与行动，工具调用是可复用接口能力。直接并列是否协调仍待审。',
 react:'具体方法可独立比较。将推理轨迹、动作和环境反馈作为过程说明。不能由自回归目标反推 Agent 身份。',
 'tool-calling':'保留历史 ID，接口能力与独立方法的边界待审，不推导所有智能体都需要工具调用。'
})
const C=JSON.parse(read('../technology-focus-c/branch-c.json'))
for(const id of ['relational-databases','mysql','storage-engines','innodb','tree','multiway-search-tree','b-tree']){
 const u=C.units[id],parent=U[u.path.at(-2)]
 assert(!U[id]&&parent)
 parent.members.push(id)
 U[id]={id,name:u.name,label:u.label,members:[],path:['@',...u.path],summary:u.summary,detail:u.card||u.rule,aliases:u.aliases||[],origin:'数据管理 C 统一样本',refs:u.sourceIds.map(i=>C.sources[i]).filter(Boolean)}
 assert(U[id].refs.length)
 review.decisions[id]='沿用 C 版身份与本位，仅接入案例路径。'+u.rule
}
E.push({id:'X01',a:'mysql',b:'innodb',kind:'Association',v:'默认表引擎为',note:'MySQL 8.4 未修改默认设置的建表场景。可选择其他引擎。',refs:['https://dev.mysql.com/doc/refman/8.4/en/innodb-introduction.html','https://dev.mysql.com/doc/dev/mysql-server/8.4.13/classhandler.html'],origin:'04 候选'},
 {id:'X02',a:'innodb',b:'b-tree',kind:'Association',v:'普通索引采用',note:'MySQL 8.4，按手册使用 B-tree 表述，空间索引使用 R-tree。',refs:['https://dev.mysql.com/doc/refman/8.4/en/innodb-physical-structure.html'],origin:'04 候选'})
const macro=JSON.parse(read('../r4-a3/navigation.json')).navigation
const reserves=Object.entries({hardware:[-.28,1.74,-.23],os:[.61,1.39,.18],network:[1.62,1.12,-.14],security:[1.93,-.1,-.44],graphics:[-.97,-1.14,-.18],software:[-1.84,.23,.1],parallel:[-1.71,1.23,-.39],programs:[-1.86,-.66,-.24],hci:[.61,-1.33,.16]}).map(([k,xyz])=>{
 const id='macro-'+k,{name,summary}=macro.find(u=>u.id===id)
 return {id,name,summary,xyz}
})
// 前版局部锚位只提供成员之间的相对方向。本轮只生成一次嵌套变换。
const previous=read('../ai-universe-01/scene.js')
const section=previous.slice(previous.indexOf('const layouts='),previous.indexOf('const tours='))
const layouts=Function(section+';return layouts')()
layouts['@']={'macro-ai':[0,0,.2],'macro-math':[-4.65,3.17,-.84],ir:[4.57,-1.81,.2],'data-management':[4.04,2.24,-.36],search:[-4.56,-.98,.2],'data-structures':[-.72,3.87,-.63]}
layouts['macro-ai'].ml=[-.31,-.63,.62]
layouts['macro-ai'].SU064=[.36,1.87,-.38]
layouts['SU064']={'rag-2020':[1.5,-.3,.3],fid:[-1.45,-1,.1],'self-rag':[-.7,1.6,-.18]}
layouts.ml.dl=[-.72,-.45,.7]
layouts.dl.nn=[-.62,-.72,.6]
layouts.SU016.resnet=[.69,-.67,.35]
// 深度按局部邻域配置，Z 不标记抽象层级。
const relief={
 'macro-ai':[0,.18,-.27,.15,0,-.22,.26,-.13,.19],
 ml:[-.32,0,.23,.13,-.21,-.13],
 dl:[0,-.18,.19,-.25,.27],
 nn:[-.25,.14,-.2,.24,-.12,.15,.28,-.16,.18,-.21,.12],
 SU016:[-.24,.2,-.13,.12,-.14,.26,-.24,.09]
}
layouts['data-management']={dbms:[-1.5,-.6,.5],'storage-engines':[2,.8,-.45]}
layouts.dbms={'vector-databases':[-1.65,-1.1,.15],'relational-databases':[1.65,1.15,-.2]}
const weights={'macro-ai':.535,ml:.335,dl:.37,nn:.348,SU016:.239,'transformer-family':.23,resnet:.225,SU064:.177,SU066:.225,mechanisms:.236,'macro-math':.238,ir:.212,'data-management':.19,'data-structures':.166,search:.186}
const tint={'macro-ai':'#83ebd4',ml:'#64ebd1',dl:'#6df0d4',generation:'#ac9af9',SU064:'#f5bd70',SU066:'#86bcff','speech-processing':'#86bcff','computer-vision':'#86bcff',knowledge:'#d4a0ff','decision-system':'#d4a0ff',SU065:'#d4a0ff','macro-math':'#e3abff',ir:'#ffd392','data-management':'#ffac89','data-structures':'#87cafb',search:'#96a6ef',SU016:'#72e9ed','transformer-family':'#ffd392',SU017:'#aaa7ff',gnn:'#95bdff',mechanisms:'#8ca7ff',rl:'#ffc784'}
function offset(i,n){
 const t=2*Math.PI*i/n+.29
 const r=n===1?1.72:n===2?2.08:2.57+.24*Math.sin(3*t)
 return [r*Math.cos(t),r*.77*Math.sin(t),.58*Math.sin(t*2+.7)]
}
const hidden=new Set(['@','SU064'])
function visit(id,path,xyz,scale,color){
 const u=U[id]
 assert(!world[id]&&u)
 assert.deepEqual(u.path,[...path,id])
 const p=path.at(-1),reviewed=review.decisions[id]
 const role=hidden.has(id)?id==='@'?'导航入口':'主题索引':u.members.length?'递归整体':'独立点'
 world[id]={xyz,scale,color,role}
 ledger.push({id,role,review:reviewed||'继承上版候选，结构校验通过，未逐项重新裁决'})
 tree.push('  '.repeat(path.length)+'- '+u.label+' · '+id+(hidden.has(id)?' （'+role+'，不绘星）':''))
 u.members.forEach((k,i)=>{
  const pos=layouts[id]?.[k]||offset(i,u.members.length)
  const ratio=weights[k]??(u.members.length===1?.43:u.members.length<4?.32:u.members.length<7?.256:.197)
  visit(k,u.path,xyz.map((v,j)=>v+scale*(pos[j]/4+(j===2?(relief[id]?.[i]??0):0))),scale*ratio,tint[k]||color)
 })
}
visit('@',[],[0,0,0],1,'#c1dadf')
assert.equal(Object.keys(world).length,Object.keys(U).length)
assert.equal(new Set(Object.values(world).map(x=>x.xyz.join())).size,ledger.length)
assert.equal(new Set(E.map(e=>e.id)).size,E.length)
for(const e of E){
 assert(U[e.a]&&U[e.b]&&e.a!==e.b&&e.v&&e.note&&e.refs.length)
 e.display=review.facts[e.id]?'card':hidden.has(e.a)||hidden.has(e.b)?'topic':'link'
}
for(const ids of Object.values(review.routes))for(const i of ids)assert(E.some(e=>e.id===i&&e.display==='link'),i)
const {audit}=await import('./audit.mjs')
const relations=audit(E,U,review)
const data={sha256,U,E,world,review,reserves}
fs.writeFileSync('universe.json',JSON.stringify(data,null,2)+'\n')
fs.writeFileSync('audit.json',JSON.stringify({sha256,ledger,relations},null,2)+'\n')
fs.writeFileSync('tree.md','# 默认路径与主题索引 · 试验快照\n\n'+tree.join('\n')+'\n')
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}') 
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
const html=read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','interface.js'].map(read).join('\n'))
fs.writeFileSync('index.html',html)
console.log(ledger.length-1,'identities',ledger.length-hidden.size,'physical lights',E.length,'facts',E.filter(e=>e.display==='link').length,'eligible',sha256)
