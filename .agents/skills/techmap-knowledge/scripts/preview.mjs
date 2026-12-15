// v0.1 局部增量的离线预览。复用主地图，拒绝把全局结构变化悄悄套在旧导航上。
import fs from 'node:fs'
import path from 'node:path'
import assert from 'node:assert/strict'
import {run} from './audit.mjs'
import {base,dir,read,digest} from '../../../../work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/universe-v0.1/check.mjs'
const folder=path.resolve(process.argv[2]||'.')
assert.notEqual(fs.realpathSync(folder),fs.realpathSync(dir))
const {counts}=run(folder)
const data=JSON.parse(fs.readFileSync(path.join(folder,'universe.json'),'utf8'))
assert.deepEqual(data.U['@'].members,base.U['@'].members)
assert.deepEqual(data.regions,base.regions)
const start=process.argv[3]
assert(data.U[start]&&start!=='@'&&start!=='SU064','提供可定位的目标 ID')
const guide=JSON.parse(read('coverage.json'))
guide.hash=digest(JSON.stringify(data))
guide.counts=counts
const entry=guide.records.find(t=>t.id===data.U[start].path[1])
entry.question=data.U[entry.id].summary
entry.boundary=data.U[entry.id].detail
entry.gap='本轮为候选。覆盖处置及待审范围见同目录 README。'
for(const t of guide.records){
 const own=i=>i!=='SU064'&&data.U[i]?.path[1]===t.id
 t.entities=Object.keys(data.U).filter(own).length
 t.relations=data.E.filter(e=>own(e.a)||own(e.b)).length
 t.cross=data.E.filter(e=>own(e.a)!==own(e.b)).length
}
const inline=obj=>JSON.stringify(obj).replaceAll('<','\\u003c')
let html=read('index.html')
function swap(a,b){assert(html.includes(a),a.slice(0,45));html=html.replace(a,()=>b)}
swap('const DATA='+inline(base),'const DATA='+inline(data))
swap('const GUIDE='+JSON.stringify(JSON.parse(read('coverage.json'))),'const GUIDE='+inline(guide))
swap('550 个实体',counts.entities+' 个实体')
swap('if(!route)html+=reading(selected)+ecoEntry(selected)',"if(!route)html+=(selected==="+inline(entry.id)+"?'':reading(selected))+ecoEntry(selected)")
swap('计算机知识地图 v0.1','Universe · '+data.U[start].label+' 候选')
swap('resize();updateLayout();ui()', 'resize();updateLayout();ui();fly('+inline(start)+');stack=[];ui()')
const custom=path.join(folder,'exercise.js')
if(fs.existsSync(custom)){
 swap('function ui(){',fs.readFileSync(custom,'utf8')+'\nfunction ui(){')
 swap('html+=graphic(selected)','html+=exercise(selected)+graphic(selected)')
}
fs.writeFileSync(path.join(folder,'index.html'),html)
console.log('已生成',folder,counts)
