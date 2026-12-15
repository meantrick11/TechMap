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
const {sha256,frames:original}=JSON.parse(read('../spatial-01/mapping.json'))
assert.equal(createHash('sha256').update(input).digest('hex'),sha256)
const local=JSON.parse(read('local.json'))
const frames=structuredClone(original)
function offset(shape,i,n){
 const a=i*2*Math.PI/n-Math.PI/2
 const middle=i-(n-1)/2
 switch(shape){
  case 'row':return [middle*1.42,0]
  case 'column':return [0,middle*1.25]
  case 'wide':return [middle*2.65,0]
  case 'fan':return [[0,-.62],[-.73,.57],[.73,.57]][i]
  case 'oval':return [3.02*Math.cos(a),1.92*Math.sin(a)]
  case 'core':return [[-.81,-.9],[.81,-.9],[-.81,.24],[.81,.24]][i]
  case 'block2':
  case 'block3':{
   const cols=Number(shape.at(-1)),row=Math.floor(i/cols)
   return [(i%cols-(Math.min(n-row*cols,cols)-1)/2)*1.22,(row-(Math.ceil(n/cols)-1)/2)*1.16]
  }
  default:throw Error(shape)
 }
}
// 只有指定局部覆盖旧图。简单家族用一个紧凑的比较面，无需继承父区。
for(const key of ['queue-family','balanced-bst','inception-family','mobilenet-family','neural-ir','ir-score','ir-index','storage-engines','analytics-architecture','db-languages']){
 const u=units[key]
 local[key]=[u.label+'内部有哪些可比较的设计？','沿用共同身份，取消外层区隔。',[[u.label,u.rule||u.summary,[0,0],u.members.length===4?'block2':'fan',u.members.join(' ')]]]
}
for(const [key,[question,transition,groups]] of Object.entries(local)){
 const f=frames[key]={question,transition,reviewed:true,zones:[],points:{}}
 groups.forEach(([title,why,[x,y,z=0],shape,list],zone)=>{
  const ids=list.split(' ')
  f.zones.push({title,why,shape})
  ids.forEach((id,slot)=>{
   assert(!f.points[id],id)
   const [a,b]=offset(shape,slot,ids.length)
   f.points[id]={zone,slot,xyz:[x+a,y+b,z].map(v=>+v.toFixed(3)),reason:z?why:null}
  })
 })
}
const seen=new Set()
function verify(k,path){
 const ids=k==='@'?roots:units[k].members
 if(!ids.length)return
 for(const source of [frames,original])assert.deepEqual(Object.keys(source[k].points).sort(),[...ids].sort())
 for(const id of ids){
  assert(!seen.has(id),id)
  seen.add(id)
  assert.deepEqual(units[id].path,[...path,id])
  verify(id,units[id].path)
 }
}
verify('@',[])
assert.equal(seen.size,Object.keys(units).length)
fs.writeFileSync('mapping.json',JSON.stringify({sha256,frames},null,2)+'\n')
const payload=JSON.stringify({frames,original,units,roots,sources,notes}).replaceAll('<','\\u003c')
fs.writeFileSync('space.html',read('template.html').replace('/*DATA*/',()=>payload).replace('/*APP*/',()=>read('app.js')))
console.log('Identities',seen.size,'frames',Object.keys(frames).length,'local',Object.keys(local).length)
