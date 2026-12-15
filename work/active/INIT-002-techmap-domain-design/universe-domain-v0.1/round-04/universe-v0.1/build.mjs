import fs from 'node:fs'
import assert from 'node:assert/strict'
import {dir,read,base as d,hash,digest,check,diff} from './check.mjs'
import {review,regions,paths,software} from './review.mjs'
const old='../computing-universe-07/'
const write=(name,s)=>fs.writeFileSync(dir+name,s.trimEnd()+'\n')
const counts=check(d),roots=d.U['@'].members
assert.deepEqual(Object.keys(review).sort(),[...roots].sort())
assert.deepEqual(Object.keys(regions).sort(),Object.keys(d.regions).sort())
for(const item of [...paths,...software])for(const id of item.at(-1))assert(d.U[id],id)
const records=roots.map(id=>{
 const list=Object.values(d.U).filter(n=>n.id!=='SU064'&&n.path[1]===id)
 const ids=new Set(list.map(n=>n.id))
 const facts=d.E.filter(e=>ids.has(e.a)||ids.has(e.b))
 const cross=facts.filter(e=>!ids.has(e.a)||!ids.has(e.b))
 const [question,boundary,expression,gap]=review[id]
 return {id,name:d.U[id].label,entities:list.length,relations:facts.length,cross:cross.length,question,boundary,expression,gap}
})
assert.equal(records.reduce((n,r)=>n+r.entities,0),counts.entities)
const report={hash,counts,records,regions,paths,software}
write('coverage.json',JSON.stringify(report,null,2))
write('coverage.md','# 全域复核 · v0.1 试用参照\n\n每个入口下含其自身，排除根与 RAG 观察索引。关系按任一端属于该入口计，同一条跨域关系会在两边出现。零记录只说明当前样本无端点。建议表达与缺口是本轮判断，尚无人测。\n\n|入口|实体|涉及关系|其中跨入口|应能回答|建议表达|缺口与下次复核|\n|---|---:|---:|---:|---|---|---|\n'+records.map(t=>'|'+[t.name,t.entities,t.relations,t.cross,t.question,t.expression,t.gap].join('|')+'|').join('\n')+'\n\n## 四个导航区域\n\n'+Object.entries(regions).map(([i,[q,why]])=>'### 〔'+d.regions[i].label+'〕\n\n'+q+why+'\n\n'+d.regions[i].members.map(j=>d.U[j].label).join(' · ')).join('\n\n'))
// 从已验证的离线包继承渲染器，检查输入快照，只有阅读层发生变化。
let page=read(old+'index.html')
const embedded=JSON.stringify(d).replaceAll('<','\\u003c')
assert(page.includes('const DATA='+embedded+';'),'07 页面与数据不一致')
function change(from,to){
 assert(page.includes(from),from)
 page=page.replace(from,()=>to)
}
change('技术全景 07','计算机知识地图 v0.1')
change('Universe　/　07','Universe　/　v0.1')
change('SOFTWARE　/　07','SOFTWARE　/　v0.1')
change('function overview(){',`const GUIDE=${JSON.stringify(report)}
function prompts(items){
 return items.map(row=>'<details class="prompt"><summary>'+row[0]+'</summary>'+(row.length===3?'<p>'+row[1]+'</p>':'')+regionButtons(row.at(-1))+'</details>').join('')
}
function reading(id){
 const r=GUIDE.records.find(t=>t.id===id)
 if(!r)return ''
 return '<div class="readmap"><b>'+r.question+'</b>'+r.boundary+'</div>'
}
function overview(){`)
change("['audit','对照']","['audit','对照'],['review','复核']")
change(" if(tab==='audit')",` if(tab==='review')return tabs+'<h2>全域复核 · 试用版</h2><p>25 个入口，550 个实体。数量表示当前收录范围。展开查看需要补足的认知。</p>'+GUIDE.records.map(r=>'<details class="prompt"><summary>'+dot(r.id)+r.name+' · '+r.entities+'</summary><p>'+r.question+'</p><small>涉及 '+r.relations+' 条关系，其中 '+r.cross+' 条跨入口</small><p>'+r.gap+'</p>'+btn(r.id,'定位 ↗')+'</details>').join('')
 if(tab==='audit')`)
change("'<h2>计算机技术全景</h2>'+mapGuide(false)",`'<h2>计算机世界 · v0.1</h2>'+mapGuide(false)+'<h3>沿着问题探索</h3>'+prompts(GUIDE.paths)+'<h3>全域入口</h3>'`)
change("devEntries.map",`'<h3>软件如何建成</h3>'+prompts(GUIDE.software)+'<p><small>这些问题可以交叉。测试目前以框架为主，交付与维护仍待补充。</small></p>'+devEntries.map`)
change("if(!route)html+=ecoEntry(selected)","if(!route)html+=reading(selected)+ecoEntry(selected)")
change("'<span class=\"tag\">导航区域 · 无实体归属</span>","reading(selected)+'<span class=\"tag\">导航区域 · 无实体归属</span>")
change("'<h3>区域内的独立体系</h3>'","'<div class=\"readmap\">'+GUIDE.regions[selected].join(' ')+'</div><h3>区域内的独立体系</h3>'")
change('</style>',`.prompt{border-bottom:1px solid #24394c;padding:8px 0}.prompt summary{color:#b1e4f7;font-size:14px;cursor:pointer}.prompt p{margin:6px 0}.switch button{padding:5px 8px}#panel h3{color:#99eddb}</style>`)
page=page.replaceAll('href="tree.md"','href="'+old+'tree.md"').replaceAll('href="boundaries.md"','href="'+old+'boundaries.md"').replaceAll('../computing-universe-06/index.html',old+'index.html').replaceAll('Universe 06 ↗','Universe 07 ↗').replaceAll('对照 06 ↗','对照 07 ↗')
write('index.html',page)
write('manifest.json',JSON.stringify({version:'0.1-review',source:old,sha256:hash,sourcePage:digest(read(old+'index.html')),page:digest(read('index.html')),coverage:digest(read('coverage.json')),counts,delta:diff(JSON.parse(read(old+'universe.json')),d)},null,2))
console.log(counts,records.filter(r=>!r.relations).length,'个入口无关系记录')
