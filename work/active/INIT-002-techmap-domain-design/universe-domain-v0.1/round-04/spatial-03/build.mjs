import fs from 'node:fs'
import assert from 'node:assert/strict'
import {createHash} from 'node:crypto'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8')
const input=read('../technology-focus-c/branch-c.json')
const {units,roots,sources}=JSON.parse(input)
const prior=JSON.parse(read('../entity-aggregation-dm/branch.json')).units
const notes=Object.fromEntries(Object.values(units).flatMap(u=>u.topics).filter(t=>prior[t.id]).map(t=>[t.id,prior[t.id].summary+' '+prior[t.id].card]))
const {sha256,frames:original}=JSON.parse(read('../spatial-02/mapping.json'))
assert.equal(createHash('sha256').update(input).digest('hex'),sha256)
const frames=structuredClone(original)
const stories=JSON.parse(read('stories.json'))
// 仅重排需要并置比较的局部，原直接成员和默认路径独立校验。
function place(key,sections){
 const f=frames[key]
 f.zones=[]
 for(const [title,why,items] of sections){
  const zone=f.zones.push({title,why})-1
  for(const [slot,[id,x,y,z=0]] of items.entries()){
   assert(f.points[id])
   f.points[id]={slot,zone,xyz:[x,y,z],reason:z?why:null}
  }
 }
 assert.deepEqual(sections.flatMap(s=>s[2].map(p=>p[0])).sort(),Object.keys(f.points).sort())
}
place('data-management',[
 ['描述与存取','模型约定表示方式，语言表达请求，系统管理记录，引擎落实读写。',[['data-modeling',-3.5,-1.72],['db-languages',-1.56,-1.72],['dbms',-2.65,-.26],['storage-engines',-2.65,1.26,-.83]]],
 ['汇集与计算','集成接入多个来源，处理引擎承担计算。',[['data-integration',.18,-1.52],['distributed-processing',2.56,-1.52]]],
 ['分析与共享','分析架构组织消费环境。表和文件提供两种不同粒度的共享载体。',[['analytics-architecture',.78,.03],['open-table-formats',-.28,1.5,-.56],['columnar-formats',1.75,1.5,-.56]]],
 ['发现与检验','目录让人找到资产，规则验证检查数据是否符合预期。',[['data-catalog',3.54,-.02],['data-validation',3.54,1.35]]]
])
place('ir',[
 ['构造查询','把需求与材料表示成可比较的形式。',[['query-processing',-3.41,-1.85],['ir-representation',-1.57,-1.85]]],
 ['条件与访问','查询条件、索引和执行方法共同决定如何找出匹配文档。',[['boolean-retrieval',-2.54,-.22],['ir-index',-3.54,1.52],['query-evaluation',-1.45,1.52]]],
 ['相关性与排序','评分给候选排序，重排再作比较，学习排序和融合提供其他选择。',[['ir-score',.13,-1.67],['reranking',2.52,-1.67],['learning-to-rank',.16,-.24],['rank-fusion',2.43,-.24]]],
 ['表示与近邻','向量查找可以服务神经检索，两者也可以独立使用。',[['ir-vector',.2,1.48],['neural-ir',1.74,1.48]]],
 ['评测与场景','评估关心效果，网页带来链接证据。两者都不能读作执行步骤。',[['ir-evaluation',3.73,.65],['web-retrieval',3.73,2.06]]]
])
// 数据结构中让契约、顺序存储、堆占据相邻位置；其余保留上一轮区域。
const ds=frames['data-structures'].points
for(const [id,xyz] of Object.entries({adt:[-3.48,-.15,.7],array:[-2.05,-1.8,0],'heap-family':[-2.46,1.33,0],tree:[-.88,1.39,0],graph:[.33,1.42,0],dsu:[.36,.13,0],'hash-table':[-.63,.33,0],'linked-list':[-.47,-1.78,0],'skip-list':[.77,-1.28,0],'buffer-structures':[-.46,-.75,0]}))ds[id].xyz=xyz

const nn=frames.nn.points
nn.SU016.xyz=[-2.05,-1.25,0]
nn.SU015.xyz=[-3.35,.06,0]
nn['rbf-network'].xyz=[-1.72,.28,0]
nn['transformer-family'].xyz=[0,-1.9,0]
nn.gnn.xyz=[.2,-.25,0]
const cnn=frames.SU016.points
cnn['inception-family'].xyz=[-1.45,-1.32,0]
cnn.alexnet.xyz=[-3.12,-1.32,0]
cnn.vgg.xyz=[-3.12,.38,0]
cnn['mobilenet-family'].xyz=[-1.45,.38,0]
cnn.resnet.xyz=[.9,-1.32,0]
cnn.densenet.xyz=[3.08,-1.32,0]
cnn.unet.xyz=[1.67,.32,0]
const seen=new Set()
for(const [key,f] of Object.entries(frames)){
 const ids=key==='@'?roots:units[key].members
 assert.deepEqual(Object.keys(f.points).sort(),[...ids].sort())
 for(const id of ids){
  assert(!seen.has(id));seen.add(id)
  assert.deepEqual(units[id].path,[...(key==='@'?[]:units[key].path),id])
 }
}
assert.equal(seen.size,Object.keys(units).length)
for(const k in stories)assert(frames[k])
// 事实只存一次。上卷到两端首次分开的局部，投影不产生类别级事实。
const facts=JSON.parse(read('facts.json')).map(([from,to,verb,scope,reference,url],id)=>{
 const a=units[from].path,b=units[to].path
 const n=a.findIndex((v,i)=>v!==b[i])
 assert(n>0&&b[n]&&scope&&reference&&url.startsWith('https://'))
 const view=a[n-1]
 assert(frames[view].points[a[n]]&&frames[view].points[b[n]])
 return {id,from,to,verb,scope,reference,url,view,left:a[n],right:b[n],status:'技术实例 · 待审'}
})
const data={sha256,frames,facts,stories}
fs.writeFileSync('mapping.json',JSON.stringify(data,null,2)+'\n')
const payload=JSON.stringify({...data,original,units,roots,sources,notes}).replaceAll('<','\\u003c')
fs.writeFileSync('space.html',read('template.html').replace('/*DATA*/',()=>payload).replace('/*APP*/',()=>read('app.js')))
console.log(seen.size,Object.keys(frames).length,facts.length)
