import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {diff,digest} from '../universe-v0.1/check.mjs'
import {run} from '../../../../../../.agents/skills/techmap-knowledge/scripts/audit.mjs'
import prior from '../computing-universe-09/groups.mjs'
import {samples,smaller,tones} from './samples.mjs'
const dir=fileURLToPath(new URL('.',import.meta.url))
const read=name=>fs.readFileSync(dir+name,'utf8')
const save=(name,data)=>fs.writeFileSync(dir+name,typeof data==='string'?data:JSON.stringify(data,null,2)+'\n')
const old='../computing-universe-09/'
const raw=read(old+'universe.json'),before=JSON.parse(raw),d=structuredClone(before)
const {U,world:W}=d,review=JSON.parse(read('review.json'))
const {sources}=JSON.parse(read('research.json'))
d.localSections={}
d.sha256=digest(raw)
const groups={...prior,...smaller}
delete groups['~access']
delete groups['~shape']
const parents=Object.keys(U).filter(i=>!['@','SU064'].includes(i)&&U[i].members.length)
assert.deepEqual(Object.keys(review).sort(),parents.sort())
assert.deepEqual(Object.keys(review).filter(i=>review[i][0]==='试调').sort(),Object.keys({...samples,...smaller}).sort())
function add(parent,id,label,summary,detail,src){
 assert(!U[id])
 U[id]={id,label,name:label,summary,detail,path:[...U[parent].path,id],members:[],aliases:[],origin:'10 候选',refs:[sources[src]]}
 U[parent].members.push(id)
 W[id]={...W[parent],role:'技术对象'}
}
add('ir','ir-evaluation','检索评价','返回的结果有多少相关？全部相关文档中找到了多少？','已找到部分相关文档时，如果只增加无关文档，就会降低查准率，查全率不变。','eval')
W['ir-evaluation'].role='递归整体'
add('ir-evaluation','ir-precision','查准率','返回的文档中，相关文档所占的比例。','已知有 10 篇相关文档，返回 5 篇，其中 4 篇相关。查准率为 4/5，即 80%。','eval')
add('ir-evaluation','ir-recall','查全率','所有相关文档中，被检索到的比例。','已知有 10 篇相关文档，返回 5 篇，其中 4 篇相关。查全率为 4/10，即 40%。','eval')
add('dbms','transaction-isolation','事务隔离','规定并发事务之间能看到哪些修改。','例如两次读取之间，另一个事务提交了更新。前一个事务能否看到新值，取决于隔离级别和实现。','txn')
add('dbms','crash-recovery','故障恢复','数据库异常停止后，怎样恢复到一致状态？','例如数据库重启后可以利用日志重放需要恢复的修改。事务隔离关注并发时的可见性。','db')
// 保留子树相对位置，移动整个家族。
function place(parent,id,[x,y,s],row){
 const p=W[parent],o=W[id],k=p.scale*s/o.scale
 const xyz=p.xyz.map((v,i)=>v+p.scale*[x,y,(row-1)*.08][i])
 for(const n of Object.values(U))if(n.path.includes(id)){
  const w=W[n.id]
  W[n.id]={...w,color:tones[row],scale:w.scale*k,xyz:w.xyz.map((v,i)=>xyz[i]+(v-o.xyz[i])*k)}
 }
}
for(const [id,a] of Object.entries(samples)){
 groups[id]=a.rows
 U[id].guide=[a.question,a.intro,a.reason]
 U[id].detail=a.intro
 d.review.decisions[id]=a.reason
 a.rows.forEach(([,ids],r)=>ids.forEach((i,j)=>place(id,i,a.slots[r][j],r)))
}
U['ir-evaluation'].members.forEach((id,i)=>place('ir-evaluation',id,[i ? .45 : -.45,0,.2],2))
for(const [id,rows] of Object.entries(groups)){
 assert.deepEqual(rows.flatMap(r=>r[1]).sort(),[...(U[id]||d.regions[id]).members].sort(),id)
}
const answers=[
 ['ds','data-structures',['array','linked-list','tree'],'结构入口同屏，树的变体继续在家族内展开。'],
 ['adt','data-structures','都能实现','栈的行为与实现可分开检查。'],
 ['ir','ir',['SU046','SU048','reranking'],'候选定位、打分与重排按职责说明。'],
 ['eval','ir-evaluation','降低查准率','用增加无关文档检验两个分母。'],
 ['os','macro-os',['os-kernels','xv6','cpu-scheduling'],'独立的实例区与执行机制分开。'],
 ['lang','macro-programs','可复用的组件','编译器与编译基础设施分别定位。'],
 ['db','data-management',['dbms','storage-engines'],'系统与存储引擎是独立入口。'],
 ['txn','dbms',['transaction-isolation','crash-recovery'],'区分并发可见性与重启恢复。']
].map(([id,i,v,reason])=>({id,status:'covered',reason,evidence:[typeof v==='string'?{type:'card',id:i,quote:v}:{type:'group',id:i,children:v}]}))
save('answers.json',answers)
save('universe.json',d)
const {counts,questions,todo}=run(dir)
// 用内存副本验证遗漏研究项与缺失成员都会触发失败。
const {audit}=await import('../../../../../../.agents/skills/techmap-knowledge/scripts/audit.mjs')
const research=JSON.parse(read('research.json'))
assert.throws(()=>audit(research,answers.slice(1),d),/覆盖清单不一致/)
const missing=structuredClone(answers)
missing[0].evidence[0].children.push('stack')
assert.throws(()=>audit(research,missing,d),/聚合 data-structures/)
console.log({counts,questions,todo})
save('delta.json',diff(before,d))
// 沿用 09 的离线渲染器，遇到源模板变化立即报错。
let page=read(old+'index.html')
function swap(a,b){assert(page.includes(a),a);page=page.replace(a,()=>b)}
function section(a,b,v){
 const start=page.lastIndexOf(a),end=page.indexOf(b,start)
 assert(start>0&&end>start,a)
 page=page.slice(0,start)+v+'\n'+page.slice(end)
}
const js=v=>JSON.stringify(v).replaceAll('<','\\u003c')
section('const DATA=','const {E,review,localSections}',`const DATA=${js(d)};`)
section('const U={...DATA.U',', $=id=>','const U={...DATA.U,...regions}')
section('const groups=','const titles=',`const groups=${js(groups)},samples=${js(samples)},colors10=${js(tones)};`)
section('Object.assign(localHints,',')\n',`Object.assign(localHints,{SU046:'由词项找文档',SU048:'相关性评分',llvm:'编译基础设施','ir-vector':'按距离找近邻'}`)
section('function groupPanel(id){','function reviewPanel()',read('panel.js'))
swap('boxes=[];drawConnections(t)','boxes=[];drawSections();drawConnections(t)')
swap('const name=panorama',`const shortName=W<650&&(focus==='dbms'?({'relational-databases':'关系型','document-db':'文档型','graph-db':'图数据库','vector-databases':'向量数据库','kv-db':'键值型'})[id]:focus==='macro-os'?({'memory-management':'内存管理',syscall:'系统调用','io-devices':'设备与 I/O','file-system':'文件系统'})[id]:null)
  const name=shortName|| (panorama`)
swap("2020 模型':U[id].label,size=panorama","2020 模型':U[id].label),size=panorama")
swap('n.members.map(treeView).join(\'\')','treeChildren(id)')
swap("if(u.guide?.[2])","if(u.guide?.[2]&&!samples[selected])")
swap("return tabs+'<h2>计算机世界","return tabs+sampleMenu()+'<h2>计算机世界")
swap("return '<h2>为什么这样放","return sampleMenu()+'<h2>为什么这样放")
swap("(selected==='data-structures'?' 个阅读方向':' 个入口')","' 个入口'")
swap("if(location.hash==='#data-structures')fly('data-structures')","if(nodes[location.hash.slice(1)])fly(location.hash.slice(1))")
swap('地图 09','地图 10')
swap('09 评审说明','10 评审说明')
page=page.replaceAll('　/　09','　/　10')
swap('<header>',`<style>.samples,.why{padding:13px;background:#12223a;border:1px solid #2a4460;border-radius:12px;margin:14px 0}.why summary{cursor:pointer;color:#81ebdb}.branch10{margin:9px 0 9px 8px;border-left:1px solid #446080;padding-left:8px}.role10{display:flex;align-items:center;gap:10px;justify-content:space-between}.role10 .sibling{margin:5px 0}.samples a,.why a{color:#a6c8e6;font-size:12px}</style><header>`)
save('index.html',page)
const link=i=>`<a href="index.html#${i}">${U[i].label} ↗</a>`
const names=ids=>ids.map(i=>U[i].label).join('、')
const sections=Object.entries(samples).map(([id,a])=>`<section id="${id}"><h2>${link(id)}</h2><p>${a.question}</p>
<small>09　${prior[id]?.map(r=>r[0]).join(' / ')||names(before.U[id].members)}</small>
${a.rows.map(([t,ids],r)=>`<p><b style="color:${tones[r]}">${t}</b>　${names(ids)}</p>`).join('')}
<p>${a.reason}</p><small>${a.alternative}</small></section>`).join('')
const table=Object.entries(review).map(([i,[status,why]])=>`<tr><td>${link(i)}</td><td>${status}</td><td>${names(before.U[i].members)}</td><td>${why}${smaller[i]?'<br>'+smaller[i].map(r=>r[0]).join(' / '):''}</td></tr>`).join('')
save('review.html',`<!doctype html><html lang="zh"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Universe 10 · 聚合复核</title>
<style>body{margin:5% auto;padding:0 18px;max-width:960px;background:#081323;color:#dfebfc;font:15px/1.8 system-ui}a{color:#82e5d8}section{margin:26px 0;padding:16px 24px;background:#101f34;border-radius:16px}small{font-size:14px;color:#abc1dc}td,th{padding:10px;border-bottom:1px solid #32465b;text-align:left;min-width:3em}button{background:#1a314b;color:white;border:0;padding:10px;margin:3px;cursor:pointer}button.active{background:#81e1d0;color:#102032}</style>
<a href="index.html">← 地图 10</a>　<a href="../computing-universe-09/index.html">原版 09</a>　<a href="#list">逐组复核 ↓</a>
<h1>上层名称能帮助判断什么？</h1>标题用于阅读。点击实体直接进入原位置。五处试放均待审核。
${sections}<h2 id="list">09 的 157 个整体</h2><p>133 个多成员，24 个单成员。保留指本轮无须调整，待研表示判断尚缺依据。成员列取自 09。</p>
${['全部','试调','待研','保留'].map(v=>`<button onclick="filterRows(this)">${v}</button>`).join('')} <span id="count"></span>
<div style="overflow:auto"><table><thead><tr><th>入口</th><th>建议</th><th>原成员</th><th>判断依据与试调标题</th></tr></thead><tbody>${table}</tbody></table></div>
<script>function filterRows(b){let n=0;for(const t of document.querySelectorAll('button'))t.classList.toggle('active',t===b);for(const r of document.querySelectorAll('tbody tr')){r.hidden=b.textContent!=='全部'&&r.cells[1].textContent!==b.textContent;if(!r.hidden)n++}document.getElementById('count').textContent=n+' 组'}filterRows(document.querySelector('button'))</script></html>`)
