import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
import {read,base,check,diff} from '../universe-v0.1/check.mjs'
import groups from './groups.mjs'
import {run} from '../../../../../../.agents/skills/techmap-knowledge/scripts/audit.mjs'
const dir=fileURLToPath(new URL('.',import.meta.url))
const local=f=>fs.readFileSync(dir+f,'utf8')
const write=(f,x)=>fs.writeFileSync(dir+f,(typeof x==='string'?x.trimEnd():JSON.stringify(x,null,2))+'\n')
const d=structuredClone(base),{U,regions:R,world:W}=d
const refs=JSON.parse(local('research.json')).sources
refs.switch='https://www.cloudflare.com/learning/network-layer/what-is-a-network-switch/'
refs.read='https://man7.org/linux/man-pages/man2/read.2.html'
function revise(id,q,summary,detail){
 Object.assign(U[id],{summary,detail,guide:[q,summary,detail]})
}
function add(p,id,label,summary,detail,source,aliases=[]){
 assert(!U[id])
 U[id]={id,label,name:label,summary,detail,aliases,refs:source.map(k=>refs[k]),origin:'09 候选',members:[]}
 U[p].members.push(id)
 W[id]={...W[p],role:'知识对象'}
}
function move(i,from,to){
 assert(U[from].members.includes(i))
 U[from].members=U[from].members.filter(j=>j!==i)
 U[to].members.push(i)
}
add('macro-os','syscall','系统调用','程序向内核请求服务的接口。','例如在 Linux 中，程序可以通过 read 请求从已打开的文件中读取字节。文件内容可能已在内存中。',['read','mit'],['system call','read'])
add('macro-os','synchronization','并发与同步','多个执行流可以交错推进，共享数据时需要协调访问。','单核也能有并发。两个线程同时更新余额时，未经协调的读写可能丢失一次更新。',['os'])
add('synchronization','mutex','互斥锁','让同一时刻只有一个持锁者进入受保护的临界区。','参与者需要遵守相同的加锁约定。',['os'])
add('synchronization','condition-variable','条件变量','让线程等待某个共享条件成立。','被唤醒后仍要在锁保护下重新检查条件。',['os'])
add('macro-os','io-devices','设备与 I/O 管理','操作系统为设备提供访问接口并协调输入输出。','应用可以请求读取文件，内核在需要时通过驱动访问存储设备。',['os'])
move('xv6','os-kernels','macro-os')
Object.assign(U.xv6,{name:'xv6 · 教学操作系统',aliases:['xv6 teaching operating system','教学操作系统']})
revise('xv6','如何用一个小系统观察内核？','xv6 是用于教学的操作系统，包含内核与用户程序。','可沿系统调用追踪用户程序怎样进入内核。')
revise('os-kernels','操作系统中谁管理特权资源？','内核负责调度、内存管理等核心服务。','Linux 内核是具体实现。完整的操作系统还提供用户空间程序。')
revise('macro-os','程序如何共享一台机器？','先看执行、内存和输入输出，再比较内核和完整的教学系统。','以读取文件为例，应用通过系统调用请求内核服务，命中缓存时可以省去设备读取。')
revise('parallel-computing','一个任务怎样同时使用多个计算单元？','多核处理器可以同时处理多批数据。多台机器也能并行执行。','跨机训练可以同时是并行计算与分布式计算。')
revise('distributed-computing','多个节点怎样协作？','独立节点通过消息协作，要处理网络延迟与节点故障。','副本协调关注状态能否一致，即使并未加快单次计算。')
add('macro-network','network-devices','网络设备','不同设备在通信路径中承担不同的转发职责。','比较同一局域网中的帧转发与跨网络的分组转发。',['net','switch'])
move('router','macro-network','network-devices')
add('network-devices','l2-switch','二层交换机','按目的 MAC 地址等信息在局域网内转发以太网帧。','路由器则依据网络层地址等信息选择下一跳。',['switch'],['交换机','Ethernet switch'])
add('macro-network','data-communication','数据通信','设备借助链路传送比特，链路协议约定怎样组织和接收帧。','从一段链路出发，再看 IP 分组怎样经过多段链路到达目的地。',['net'])
move('dns','macro-network','net-protocols')
U['net-protocols'].refs.push('https://www.rfc-editor.org/rfc/rfc1034.html')
revise('macro-network','一条消息怎样到达另一台机器？','链路传送数据，设备转发，协议约定通信双方如何理解消息。','从局域网中的二层交换机，到连接不同网络的路由器，再看 HTTP 请求如何传输。')
add('processors','special-accelerators','专用计算加速器','针对一类计算设计硬件。','比较通用指令执行和针对张量运算设计的数据通路。',['hw'])
add('special-accelerators','google-tpu','Google TPU','Google 为机器学习工作负载设计的专用集成电路系列。','TPU 是专用计算加速器的一个家族。',['hw'],['Tensor Processing Unit','TPU'])
const placements={
 'macro-math':[-1.29,-.16,.14,.21],foundations:[-.85,.36,-.2,.265],
 'macro-hardware':[-.53,.91,.17,.23],'~systems':[.24,.75,-.41,.34],
 'macro-network':[1.17,.68,-.73,.23],'~visual':[-.76,-.77,.46,.33],
 'macro-ai':[.12,-.81,-.32,.31],'~trust':[1.2,-.64,-.08,.24],
 '~data':[.94,-.02,-.23,.31]
}
Object.assign(R['~systems'],{label:'计算机系统',name:'计算机系统 · 导航区域'})
R['~visual'].label='图形与人机交互'
R['~data']={id:'~data',label:'数据管理与信息检索',name:'数据管理与信息检索 · 导航区域',aliases:['数据与检索'],scope:true,path:['@','~data'],members:['data-management','ir'],summary:'存好一篇文章和找到最相关的文章，各需要什么？',detail:'数据管理关注组织、保存与访问。检索还要判断哪些内容符合查询意图。'}
W['~data']={...W['data-management'],role:'导航区域'}
// 整组按相似变换移动，局部位置使用相对父级尺度的坐标。
function place(id,xyz,s){
 const before=W[id],ratio=s/before.scale
 for(const k of Object.keys(U)){
  if(!U[k].path?.includes(id)&&!R[id]?.members.includes(U[k].path?.[1]))continue
  const n=W[k]
  W[k]={...n,scale:n.scale*ratio,xyz:n.xyz.map((v,i)=>xyz[i]+(v-before.xyz[i])*ratio)}
 }
 W[id]={...before,xyz,scale:s}
}
function walk(id,path=[]){U[id].path=[...path,id];for(const k of U[id].members)walk(k,U[id].path)}
walk('@')
for(const [i,[x,y,z,s]] of Object.entries(placements))place(i,[x,y,z],s)
function layout(id,slots){
 const p=W[id],kids=(R[id]||U[id]).members
 assert.deepEqual(Object.keys(slots).sort(),[...kids].sort(),id)
 for(const [i,[x,y,z,s]] of Object.entries(slots)){
  place(i,p.xyz.map((v,k)=>v+p.scale*[x,y,z][k]),s*p.scale)
 }
}
layout('~data',{'data-management':[-.38,.23,.21,.44],ir:[.39,-.35,-.2,.38]})
layout('~systems',{'macro-os':[-.26,-.26,.2,.32],'parallel-computing':[-.7,.34,-.2,.21],'distributed-computing':[.55,-.24,-.38,.255],virtualization:[.04,.57,.31,.21],'container-tools':[.58,.36,.02,.19]})
layout('macro-os',{'process-management':[-.56,-.51,.08,.21],'cpu-scheduling':[-.12,-.64,.19,.14],synchronization:[-.65,.04,-.17,.19],'memory-management':[-.04,-.03,.07,.215],'file-system':[-.48,.5,.25,.15],'io-devices':[-.01,.62,-.07,.14],syscall:[.31,-.45,-.1,.105],'os-kernels':[.67,.03,-.32,.185],xv6:[.66,.47,-.27,.115]})
layout('os-kernels',{'linux-kernel':[.4,-.26,.1,.28]})
layout('synchronization',{mutex:[-.48,.23,.2,.27],'condition-variable':[.42,-.29,-.14,.28]})
layout('macro-network',{'data-communication':[-.56,.4,.14,.19],'network-devices':[.49,.26,.25,.3],'net-protocols':[-.16,-.4,-.25,.375]})
layout('network-devices',{router:[-.45,-.22,.1,.26],'l2-switch':[.45,.24,-.2,.24]})
layout('net-protocols',Object.fromEntries(U['net-protocols'].members.map((i,k)=>[i,[(k%3-1)*.62,k<3?.41:-.41,.2*(k%2?1:-1),.16]])))
layout('processors',{cpu:[-.53,.25,.15,.21],gpu:[.02,-.52,-.2,.22],'special-accelerators':[.49,.32,.01,.225]})
layout('special-accelerators',{'google-tpu':[.32,-.3,.1,.31]})
for(const i of ['os-kernels','xv6'])W[i].color='#ffbe84'
for(const i of ['network-devices','router','l2-switch'])W[i].color='#60e1c1'
function link(a,b,v,note,src){
 d.E.push({id:'09-'+a+'-'+b,a,b,v,note,refs:[refs[src]],kind:'Association',origin:'09 试放',display:'link',group:'系统与设备',why:note})
}
link('linux-kernel','syscall','提供系统调用接口','例如 read 可以读取文件描述符对应的数据。','read')
link('xv6','syscall','实现系统调用','教学系统也有用户态与内核态之间的请求接口。','mit')
refs.ipv6='https://www.rfc-editor.org/rfc/rfc8200.html'
link('router','ipv6','可转发 IPv6 分组','仅指支持 IPv6 且启用转发的路由器。','ipv6')
// 语义路径沿用原有身份。局部导航在显示层插入，不能变成事实端点。
revise('data-structures','看一种数据结构，先分清问的是哪件事。','操作约定决定能做什么，存储方式影响怎样访问，节点之间还可以有层次或连接。','栈约定后进先出。把数组实现换成链表实现，取出顺序仍然不变。')
U.adt.aliases.push('ADT')
const owner='data-structures'
const sections=d.localSections={}
function sectionAt(id,label,summary,detail,slots,[x,y,z,scale],color){
 const p=W[owner],xyz=p.xyz.map((v,k)=>v+[x,y,z][k]*p.scale)
 const radius=scale*p.scale
 sections[id]={id,label,name:label,summary,detail,aliases:[],members:Object.keys(slots),scope:true,
  path:[...U[owner].path,id],position:{xyz,scale:radius,color}}
 for(const [child,[a,b,c,s]] of Object.entries(slots)){
  place(child,xyz.map((v,k)=>v+[a,b,c][k]*radius),radius*s)
  for(const i of Object.keys(U))if(U[i].path.includes(child))W[i].color=color
 }
}
const p=W[owner]
place('adt',p.xyz.map((v,k)=>v+[-.57,-.17,.13][k]*p.scale),.27*p.scale)
sectionAt('~access','存储与访问','怎样找到一项数据？','数组按下标定位，链表沿链接前进，散列表借助散列函数按键定位。三者可以服务于不同的操作约定。',
 {array:[-.49,-.25,.16,.19],'linked-list':[.52,-.3,-.12,.2],'hash-table':[0,.49,.05,.22]},[.38,-.41,-.12,.32],'#6cdecc')
sectionAt('~shape','树与图','节点之间是什么关系？','树突出父子层次，图描述更一般的连接。这里看逻辑结构，同一张图可以用不同方式存储。',
 {tree:[-.45,.03,.09,.38],graph:[.49,-.09,-.12,.31]},[.24,.51,.1,.36],'#ffc18d')
const navigation={...U,...R,...sections,[owner]:{...U[owner],members:['adt',...Object.keys(sections)]}}
assert.deepEqual(navigation[owner].members.flatMap(i=>sections[i]?.members||[i]).sort(),[...U[owner].members].sort())
const delta=diff(base,d)
for(const i of [...delta.objects.added,...delta.objects.changed]){
 d.review.decisions[i]='09 待审 · '+(delta.moved.includes(i)?'调整默认路径，身份沿用。':delta.objects.added.includes(i)?'新收录的局部样本。':'调整说明或直接成员。')
}
const counts=check(d)
write('universe.json',d)
const audit=run(dir)
write('delta.json',audit)
console.log(counts)

// 复用已验证的离线三维相机与观察工具。模板变动时指出未匹配的片段。
let page=read('index.html')
const inline=x=>JSON.stringify(x).replaceAll('<','\\u003c')
function swap(a,b){assert(page.includes(a),a.slice(0,70));page=page.replace(a,()=>b)}
function section(a,b,value){
 const start=page.lastIndexOf(a),end=page.indexOf(b,start+1)
 assert(start>=0&&end>start,a)
 page=page.slice(0,start)+value+'\n'+page.slice(end)
}
const guide=JSON.parse(read('coverage.json'))
guide.paths=[
 ['程序如何读取文件？','进程发起读请求，内核通过文件系统查找数据。命中缓存时可以跳过设备读取。',['process','syscall','os-kernels','file-system','io-devices']],
 ['多核与多机能同时出现吗？','多台计算机可以同时训练一个模型。并行描述同时执行，分布式还要处理节点间的消息与故障。',['cpu','parallel-computing','distributed-computing','macro-network']],
 ['文章保存后怎样被找到？','先保存可查询的记录，再建立检索表示并根据查询排序。',['dbms','ir','reranking']]
]
swap('const DATA='+inline(base),'const DATA='+inline(d))
swap('const {E,world,review,regions}=DATA,U={...DATA.U,...regions}',`const {E,review,localSections}=DATA
const world={...DATA.world},regions={...DATA.regions,...localSections}
for(const s of Object.values(localSections))world[s.id]=s.position
const U={...DATA.U,...regions,'data-structures':{...DATA.U['data-structures'],members:${JSON.stringify(navigation[owner].members)}}}`)
swap('return region?[region.id,...path]:path',`for(const s of Object.values(localSections)){
  const index=path.findIndex(i=>s.members.includes(i))
  if(index>0)path.splice(index,0,s.id)
 }
 return region?[region.id,...path]:path`)
swap("if(independent&&regions[i])","if(independent&&DATA.regions[i])")
swap("title=dot(id)+n.label","title=dot(id)+(localSections[id]?'〔'+n.label+'〕':n.label)")
swap("id===theme?'观察主题':'进入整体 ↗'","id===theme?'观察主题':localSections[id]?'进入分区 ↗':'进入整体 ↗'")
swap("if(eco||i==='~dev')","if(eco||i==='~dev'||localSections[i])")
swap('ui();revealPicked()\n}\nfunction start(key)',`ui();revealPicked()
 if(W<620&&!route&&!eco)window.scrollTo(0,0)
}
function start(key)`)
swap("U[focus].path.slice(1).map","viewPath(focus).map")
swap("u.path.slice(1,-1).filter","viewPath(selected).slice(0,-1).filter")
swap("u.members.length+' 个入口'","u.members.length+(selected==='data-structures'?' 个阅读方向':' 个入口')")
section('const GUIDE=', 'function prompts(', 'const GUIDE='+inline({paths:guide.paths,software:guide.software})+';')
section('const atlas=[','let independent=',local('atlas.js'))
section('function reading(', 'function overview()', 'function reading(id){return groupPanel(id)}')
section(" if(tab==='review')"," if(tab==='audit')"," if(tab==='review')return tabs+reviewPanel()")
section(" return tabs+btn('panorama','查看", 'function comparePanel()', ` return tabs+'<h2>计算机世界</h2><p class="intro">九个技术区域与数学基础。选择一个方向，靠近后看它的组成。</p>'+btn('panorama','切换为 25 个独立入口 →','op','action')+atlas.map(([i,t])=>btn(i,dot(i)+'<b>'+U[i].label+'</b><small>'+t+'</small>','fly','atlas')).join('')+'<h3>跨域探索</h3>'+prompts(GUIDE.paths)+mapGuide(false)
}`)
swap("if(u.members.length)html+='<h3>继续探索", "if(u.members.length&&!groups[selected]||route&&u.members.length)html+='<h3>继续探索")
section("  html+=reading(selected)+'<span class=\"tag\">导航区域", "+observations(selected)+'<hr>'",`  if(localSections[selected])html+='<div class="path">'+viewPath(selected).slice(0,-1).map(k=>btn(k,U[k].label)).join(' › ')+'</div>'
  html+='<span class="tag">空间分区</span><h2>'+r.label+'</h2><p class="lead">'+r.summary+'</p><p>'+r.detail+'</p>'+groupPanel(selected)`)
swap("const first=[[-w/2,below],[-w/2,-h-above]]",`const first=[[-w/2,below],[-w/2,-h-above]]
   if(panorama&&!expanded&&W<600){
    const dx=clamp(x-w/2,6,W-w-6)-x
    first.push(...[12,-h-12,36,-h-36,58,-h-58].map(dy=>[dx,dy]))
   }`)
swap("size=clamp((n.parent?12:14)", "size=panorama&&W<600?12:clamp((n.parent?12:14)")
swap("if(areas[selected])","if(areas[selected]&&!groups[selected])")
swap("if(reset){independent=false;", "$('query').value='';if(reset){independent=false;")
swap("[u.id,u.name,u.label,...(u.aliases||[])]","[u.id,u.name,u.label,titles[u.id]||u.label,...(u.aliases||[])]")
swap("const briefs={","const briefs={'~data':'保存记录 · 按相关性查找',")
swap("ir:'索引 · 匹配 · 排序',","")
swap("'data-management':'数据库 · 存储 · 处理',","")
swap("id]:languageHint(id))","id]:localHints[id]||languageHint(id))")
swap("const name=regions[id]?", "const name=panorama&&!expanded&&titles[id]?titles[id]:regions[id]?")
swap("'<hr><a href=\"../computing-universe-07/tree.md\" target=\"_blank\">完整树 ↗</a>　<a href=\"../computing-universe-07/boundaries.md\" target=\"_blank\">局部审核依据 ↗</a>'","'<hr><a href=\"README.md\" target=\"_blank\">09 评审说明 ↗</a>'")
swap("$('routes').innerHTML=btn('~dev'", "$('routes').innerHTML=btn('~systems','计算机系统')+btn('~data','数据与检索')+btn('~dev'")
swap("const contrasts=[","const contrasts=[['xv6','linux-kernel','教学系统与内核怎么区分？'],['router','l2-switch','跨网络与局域网内转发有何区别？'],")
swap("const note={","const note={xv6:'xv6 包含教学内核与用户程序。Linux 内核是完整系统中的核心组件。',router:'二层交换机按 MAC 地址转发帧，路由器根据网络层地址选择下一跳。',")
swap('<header>', '<style>'+local('atlas.css')+'</style><header>')
page=page.replaceAll('系统与计算关注','计算机系统关注').replaceAll('v0.1</','09</').replaceAll('v0.1　','09　')
for(const [id,rows] of Object.entries(groups)){
 assert.deepEqual(rows.flatMap(row=>row[1]).sort(),[...navigation[id].members].sort(),id)
}
page=page.replace('/*GROUPS*/',inline(groups))
swap("atlas.map(([i,t])=>btn(i,dot(i)+'<b>'+U[i].label","atlas.map(([i,t])=>btn(i,dot(i)+'<b>'+(titles[i]||U[i].label)")
swap("resize();updateLayout();ui()\n</script>",`resize();updateLayout();ui()
if(location.hash==='#data-structures')fly('data-structures')
</script>`)
write('index.html',page)
