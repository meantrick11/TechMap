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
const intent=JSON.parse(read('intent.json'))
const growth={id:'weaviate',label:'Weaviate',name:'Weaviate',aliases:[],kind:'向量数据库 · 试放',summary:'以集合组织对象、属性及向量，支持向量相似性查询。',card:'可以保存外部生成的向量。这里比较持久化对象和检索接口，不展开向量化模型或索引算法。',members:[],topics:[],sourceIds:['WEAVIATE'],path:[...units['vector-databases'].path,'weaviate']}
assert(!input.toLowerCase().includes('weaviate'))
sources.WEAVIATE='https://docs.weaviate.io/weaviate'
const anchors={W:[-2.94,0],E:[2.94,0],N:[0,-1.82],S:[0,1.82],NW:[-2.65,-1.45],NE:[2.65,-1.45],SW:[-2.65,1.45],SE:[2.65,1.45],C:[0,0]}
const roles={
 'storage-engines':'相对数据库系统，承担记录读写。',
 'columnar-formats':'相对分析架构，提供文件内的物理表示。',
 'open-table-formats':'相对分析架构，管理跨文件的表状态。'
}
// 槽序继承快照；增量在末尾追加。首次选择的模板随快照保留。
function slots(n){
 if(n===1)return [[0,0]]
 if(n===2)return [[-1,0],[1,0],[0,1]]
 if(n===3)return [[0,-.65],[-1,.55],[1,.55]]
 if(n===4)return [[-1,-.6],[1,-.6],[-1,.6],[1,.6]]
 return [[-1,-.58],[0,-.58],[1,-.58],[-.65,.58],[.65,.58],[0,1.55]]
}
const frames={},seen=new Set()
function visit(parent,members,path){
 if(!members.length)return
 const groups=intent[parent]||[['同一整体',units[parent].rule||'仅继承共同归属。更细邻近与方向待审。','C',members.join(' ')]]
 const frame=frames[parent]={reviewed:!!intent[parent],zones:[],points:{}}
 groups.forEach(([title,why,key,list],zone)=>{
  const ids=list.split(' '),[x,y]=anchors[key]
  frame.zones.push({title,why,key})
  const template=slots(ids.length)
  ids.forEach((id,i)=>{
   const col=i%3,row=Math.floor(i/3)
   const [dx,dy]=template[i] && ids.length<=5 ? template[i]:[(col-1)*1.15,(row-1)*1.2]
   const sx=key==='C'?2.1:key==='N'||key==='S'? .68: .66
   const sy=key==='C'?1.68: .82
   const gap=parent==='ir'&&/[WE]$/.test(key)?(key.length===1?-.36:.36):0
   const reason=roles[id]||null
   frame.points[id]={zone,slot:i,xyz:[x+dx*sx,y+dy*sy+gap,reason?-.94:0].map(v=>+v.toFixed(3)),reason}
   assert(!seen.has(id),id)
   seen.add(id)
   assert.deepEqual(units[id].path,[...path,id])
   visit(id,units[id].members,units[id].path)
  })
 })
 assert.deepEqual(Object.keys(frame.points).sort(),[...members].sort())
 assert.equal(new Set(Object.values(frame.points).map(p=>p.xyz.slice(0,2).join())).size,members.length)
}
visit('@',roots,[])
assert.equal(seen.size,Object.keys(units).length)
const target=growth.path.at(-2),next=structuredClone(frames)
const [x,y]=slots(2)[2]
next[target].points[growth.id]={zone:0,slot:2,xyz:[x*2.1,y*1.68,0],reason:null}
const changed=Object.keys(next).filter(k=>JSON.stringify(next[k])!==JSON.stringify(frames[k]))
assert.deepEqual(changed,[target])
for(const [k,f] of Object.entries(frames)) for(const [id,p] of Object.entries(f.points))assert.deepEqual(p,next[k].points[id])
const data={sha256:createHash('sha256').update(input).digest('hex'),frames,growth,addition:next[target].points[growth.id]}
fs.writeFileSync('mapping.json',JSON.stringify(data,null,2)+'\n')
const payload=JSON.stringify({...data,units,roots,sources,notes}).replaceAll('<','\\u003c')
fs.writeFileSync('space.html',read('template.html').replace('/*DATA*/',()=>payload).replace('/*APP*/',()=>read('app.js')))
console.log(data.sha256,seen.size,Object.keys(frames).length,changed,'old points unchanged')
