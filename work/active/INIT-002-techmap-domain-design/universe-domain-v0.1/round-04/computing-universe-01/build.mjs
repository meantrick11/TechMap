import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {createHash} from 'node:crypto'
import {regions,sorting} from './regions.mjs'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8'), json=f=>JSON.parse(read(f))
const base=read('../ai-universe-04/universe.json'),sha256=createHash('sha256').update(base).digest('hex')
const {U,E,world,review,reserves}=JSON.parse(base),src=json('sources.json')
const A=json('../r4-a2/structure.json'),B=json('../r4-a3/navigation.json')
const old=structuredClone(U),roots=regions.map(r=>r[1]),areas={},moves=[]
const palette=['#f6b680','#f7ad93','#ffd299','#72ecd3','#84e6ed','#bda1fa','#a6bafa','#e0abee','#eaacd4','#75d5f4','#78aaf6','#78c8fd','#68dfd2','#9abdfd','#ffce83','#8eaeec','#efaeed','#fad393','#ffb275']
const original=new Map(B.navigation.map(n=>[n.id,n]))
function add(id,label,en,summary,detail,refs,parent){
 assert(!U[id]&&!world[id],id)
 const name=label+' · '+en
 U[id]={id,label,name,summary,detail,refs,aliases:[en],members:[],origin:original.has(id)?'A3 宏观候选':'宏观第一轮候选'}
 if(parent)U[parent].members.push(id)
}
Object.assign(U['@'],{members:roots,label:'计算宇宙',name:'Computing Universe',summary:'按技术问题探索不同知识整体。入口仅作导航。',guide:['哪些问题属于不同的技术体系？','对照相邻领域，从具体对象返回其本位。','位置和收录密度均不表示重要性。']})
// 收窄本轮可访问范围，避免沿用完整样板中的导航承诺。
U.ir.detail='本轮从索引、相关性评分和候选排序观察检索。评估方法留在历史样板。'
U['data-management'].detail='本轮只接入数据库管理系统与存储引擎。建模、集成、质量等仍在本次观察范围之外。'
for(const [i,[from,id,label,en,[x,y,z,scale],codes,q,why,peer,contrast,samples]] of regions.entries()){
 const refs=codes.split(' ').map(c=>src[c])
 assert(refs.every(r=>r?.startsWith('https://'))&&roots.includes(peer)&&A.roots.includes(from))
 const color=palette[i]
 areas[id]={from,peer,q,why,contrast,refs,color,background:original.get(from).name,wasReserved:reserves.some(r=>r.id===from)}
 if(!U[id])add(id,label,en,q,why,refs)
 Object.assign(U[id],{label,guide:[q,why,contrast],refs:[...new Set([...refs,...U[id].refs])]})
 if(id==='algorithms')U[id].members.push('search')
 for(const [k,title,alias,explain] of samples)add(k,title,alias,explain,'在「'+label+'」中观察。'+why,refs,id)
 if(id==='algorithms')for(const [k,title,alias,explain] of sorting)add(k,title,alias,explain,'对照适用输入、比较方式与额外空间。',refs,'sorting-algorithms')
 review.decisions[id]=contrast+' 来源入口为「'+areas[id].background+'」，本轮按可解释的局部试放。'
 // 复用 04 的整个子树，只做统一的平移与等比缩放。
 if(world[id]&&id!=='algorithms'){
  const pivot=world[id].xyz,factor=scale/world[id].scale
  for(const u of Object.values(old).filter(u=>u.path[1]===id)){
   const n=world[u.id]
   n.xyz=n.xyz.map((v,j)=>[x,y,z][j]+factor*(v-pivot[j]))
   n.scale*=factor
  }
 }
 world[id]={xyz:[x,y,z],scale,color,role:id==='macro-math'?'共享基础 · 切片':'领域候选'}
 if(!old[id]){
  const list=U[id].members
  for(const [j,k] of list.entries()){
   const offsets=list.length===2?[[-.49,-.19,.14],[.49,.19,-.13]]:[[-.54,-.23,.13],[.47,-.32,-.12],[.05,.44,.05]]
   const pos=offsets[j].map((v,t)=>[x,y,z][t]+v*scale)
   if(k==='search'){
    const center=world.search.xyz,factor=scale*.365/world.search.scale
    for(const u of Object.values(old).filter(u=>u.path[1]==='search')){
     const n=world[u.id];n.xyz=n.xyz.map((v,t)=>pos[t]+factor*(v-center[t]));n.scale*=factor
    }
   }else{
    world[k]={xyz:pos,scale:scale*.28,color,role:U[k].members.length?'递归整体':'代表对象'}
    review.decisions[k]='用于辨别「'+label+'」的具体对象。'+contrast
    U[k].members.forEach((child,t)=>{world[child]={xyz:pos.map((v,n)=>v+scale*(t?1:-1)*[.15,-.07,.045][n]),scale:scale*.09,color,role:'代表对象'}})
   }
  }
 }
}
const seen=new Set(),tree=['# Computing Universe · 第一轮实际导航与聚合树','','范围根不计入知识身份。第一层为观察入口，括号记录试放角色；成员关系不一律解释为分类。SU064 仅为可检索主题，不绘制星体。','']
function walk(i,path){
 const n=U[i]
 assert(n&&world[i]&&!seen.has(i),i)
 seen.add(i);n.path=[...path,i]
 if(old[i]&&n.path.join('/')!==old[i].path.join('/'))moves.push({id:i,from:old[i].path,to:n.path})
 tree.push('  '.repeat(path.length)+'- '+n.label+' · `'+i+'`'+(areas[i]?' （'+world[i].role+'）':i==='SU064'?' （主题索引）':''))
 n.members.forEach(k=>walk(k,n.path))
}
walk('@',[])
assert.equal(seen.size,Object.keys(U).length)
assert.equal(new Set(Object.values(world).map(x=>x.xyz.join())).size,seen.size)
assert(E.every(e=>seen.has(e.a)&&seen.has(e.b)))
assert(moves.every(m=>m.from[1]==='search'))
const mapping=A.roots.map(id=>{
 const before=A.units.find(u=>u.id===id),b=original.get(id),ids=roots.filter(k=>areas[k].from===id)
 assert(before&&b&&ids.length)
 return {id,A2:before.name,A3:b.name,members:b.memberIds,wasReserved:reserves.some(r=>r.id===id),ids}
})
assert.equal(mapping.filter(m=>m.wasReserved).length,reserves.length)
const trace=[...new Set([...A.units.map(u=>u.id),...B.navigation.map(u=>u.id),...Object.keys(U)])].map(i=>{
 const a3=original.get(i),n=U[i],map=mapping.find(m=>m.id===i)
 return {id:i,a2:A.units.some(u=>u.id===i),a3:a3?.proposedPath??null,prev:old[i]?.path??null,now:n?.path??null,role:map?'历史入口见 mapping':old[i]?'继承 04 局部，非逐项通过':n?'本轮候选':'历史保留，未接入本切片'}
})
const data={sha256,U,E,world,review,areas,mapping}
const save=(f,d)=>fs.writeFileSync(f,JSON.stringify(d,null,2)+'\n')
save('universe.json',data);save('audit.json',{sha256,mapping,moves,trace})
fs.writeFileSync('tree.md',tree.join('\n')+'\n')
fs.writeFileSync('boundaries.md',['# 领域边界与研究依据','','## A2 / A3 / 04 逐项对照','','| 原 ID | A2 | A3 | 04 | 本次可见入口 |','|---|---|---|---|---|',...mapping.map(m=>'| '+[m.id,m.A2,m.A3,m.wasReserved?'预留':'已接入部分',m.ids.map(i=>U[i].label).join('、')].join(' | ')+' |'),'','## 本轮入口依据','',...roots.map(i=>{
 const a=areas[i]
 return '### '+U[i].label+' · '+i+'\n\n'+a.q+' '+a.why+'\n\n与「'+U[a.peer].label+'」对照。'+a.contrast+'\n\n已接入：'+U[i].members.map(k=>U[k].label).join('、')+'。\n\n'+a.refs.map((r,j)=>'[依据 '+(j+1)+']('+r+')').join(' · ')+'\n'
})].join('\n'))
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}') 
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
const html=read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','interface.js'].map(read).join('\n'))
fs.writeFileSync('index.html',html)
console.log(roots.length,'roots',seen.size-1,'identities',moves.length,'changed paths',E.length,'inherited records')
