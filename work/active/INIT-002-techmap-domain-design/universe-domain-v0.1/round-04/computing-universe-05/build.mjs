import fs from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const read=f=>fs.readFileSync(f,'utf8').replaceAll('\r\n','\n')
const prev='../computing-universe-04/'
const data=JSON.parse(read(prev+'universe.json'))
const {U,world:W,regions,E,areas}=data
const ds=JSON.parse(read('../r4-a8-data-structures/structure.json'))
const os='https://pages.cs.wisc.edu/~remzi/OSTEP/'
const mm='https://docs.kernel.org/mm/page_tables.html'
const chips='https://aws.amazon.com/compare/the-difference-between-gpus-and-cpus/'
const stacks='https://algs4.cs.princeton.edu/13stacks/'
const additions=[]
function add(id,label,alias,summary,detail,refs){
 assert(!U[id]&&refs.length&&refs.every(Boolean),id)
 U[id]={id,label,name:label,aliases:[alias],summary,detail,refs,members:[],origin:'05 · 待审'}
 additions.push(id)
}
for(const [id,alias,detail] of [
 ['linked-list','Linked list','数组按位置访问，链表要沿链接寻找下一个节点。两者都可以实现栈。'],
 ['hash-table','Hash table','不同键可能落在同一个桶里，需要继续辨别键。'],
 ['binary-tree','Binary tree','左右分支规定形状，查找时能否排除半边还要看键的次序。'],
 ['binary-search-tree','BST','搜索次序让查找可以只进入一侧，树的高度仍可能很大。'],
 ['balanced-bst','Balanced binary search tree','比较 AVL 树的高度约束与红黑树的颜色约束。'],
 ['avl-tree','AVL Tree','在搜索路径上检查高度差，更新后可能需要调整局部结构。'],
 ['red-black-tree','Red-black tree','红黑规则允许深度有差异，同时限制最长路径。'],
 ['trie','Trie','例如 car 和 cat 可以共享 c、a 两步，再走向不同的末尾。'],
 ['b-plus-tree','B+ Tree','从分隔键找到起始叶，再顺着叶层读出一个范围内的记录。']
]){
 const n=ds.units[id]
 add(id,n.label,alias,n.summary,detail,n.sourceIds.map(k=>ds.sources[k]).filter(Boolean))
}
add('processors','处理器','Processors','执行指令、对数据进行运算的硬件。','比较通用计算与大量相似任务的并行处理。两种处理器都能并行工作。',[chips])
add('cpu','中央处理器 CPU','CPU','执行通用程序指令，处理运算、分支和控制。','同一颗处理器可以轮流执行多个任务。操作系统决定可运行任务何时获得处理器时间。',[chips,os])
add('gpu','图形处理器 GPU','GPU','用大量并行执行单元处理相似的计算。','渲染像素和训练神经网络都能利用这种并行能力。',[chips])
add('main-memory','主存','Main memory','存放正在执行的程序需要的指令和数据，常见实现是 DRAM。','处理器缓存保存其中部分内容的副本。虚拟地址如何对应到物理内存，由系统和硬件共同处理。',[os+'vm-intro.pdf',...U['computer-architecture'].refs])
U['main-memory'].aliases.push('内存','RAM','主存储器')
add('mmu','内存管理单元 MMU','Memory management unit','处理器访问内存时，硬件根据映射把虚拟地址转换为物理地址。','在典型分页系统里，操作系统维护页表，MMU 使用地址映射并检查权限。',[mm])
add('memory-management','内存管理','Memory management','分配、映射和回收内存，让程序拥有可用且受保护的地址空间。','虚拟内存解释程序看到的地址，页面置换决定内存紧张时让哪些页腾出空间。',[os,mm])
add('page-replacement','页面置换算法','Page replacement','物理内存不足时，选择可以被替换的页。','可以比较先进入内存的页和最近较少使用的页。不同访问模式下，选择的代价不同。',[os+'vm-beyondphys-policy.pdf'])
add('process','进程','Process','正在运行的程序实例，拥有地址空间等执行资源。','同一份程序可以启动多个进程，进程内可以有多个线程。',[os+'cpu-intro.pdf'])
add('thread','线程','Thread','进程内的一条执行路径，有自己的栈和执行状态。','同一进程的线程共享地址空间，访问共享数据时需要协调。',[os+'threads-intro.pdf'])
add('process-management','进程管理','Process management','管理进程的创建、运行状态与退出。可从资源边界与执行流两个角度理解正在运行的程序。','进程提供资源边界，线程表示其中的执行流。',[os])
const change={
 'macro-hardware':['digital-logic','computer-architecture','processors','main-memory'],
 'computer-architecture':[...U['computer-architecture'].members,'mmu'],
 processors:['cpu','gpu'],
 'macro-os':['process-management','cpu-scheduling','memory-management','file-system','os-kernels'],
 'process-management':['process','thread'],
 'memory-management':['virtual-memory','page-replacement'],
 'data-structures':['adt','array','linked-list','hash-table','tree','graph'],
 tree:['binary-tree','multiway-search-tree','trie'],
 'binary-tree':['binary-search-tree'],'binary-search-tree':['balanced-bst'],
 'balanced-bst':['avl-tree','red-black-tree'],'b-tree':['b-plus-tree']
}
for(const [id,members] of Object.entries(change))U[id].members=members
function describe(id,q,summary,detail){
 const n=U[id]
 Object.assign(n,{summary,detail,guide:[q,summary,detail]})
 if(areas[id])Object.assign(areas[id],{q,why:summary,contrast:detail})
}
describe('macro-hardware','机器怎样执行一条指令？','数字逻辑构成电路，体系结构约定指令与执行方式。处理器执行指令，主存保存正在使用的指令和数据。','处理器提供执行能力，操作系统分配运行时间。两者在同一台机器上承担不同职责。')
describe('macro-os','多个程序如何共享一台机器？','操作系统管理程序执行、内存和文件。进程与线程描述运行中的程序，调度决定谁能获得处理器时间。','硬件执行指令并支持地址转换，内核管理资源分配。可以分别进入资源管理机制与具体内核。')
describe('data-structures','数据怎样组织，操作又怎样约定？','数组和链表组织序列，散列表按键定位，树和图表达节点间的结构。抽象数据类型约定可用操作。','栈规定后进先出。用数组还是链表存放元素，是实现时的选择。')
describe('tree','沿树查找时，下一步往哪里走？','树用父子分支组织节点。二叉树限制左右位置，多路搜索树按分隔键选择子树，前缀树共享键的前缀。','这三个入口分别突出形状、搜索次序和键的组织。前缀树也可以只有两个分支。')
describe('macro-ai','机器如何学习、推理、感知和行动？','机器学习提供方法，视觉、语言和语音提供问题背景。规划与决策研究如何选择行动。','同一架构可以跨越多个任务。沿机器学习进入深度学习，或从计算机视觉认识检测与分类。')
U['b-tree'].label='B 树家族'
U['b-tree'].aliases.push('B-tree','B 树')
U['process-management'].aliases.push('进程与线程')
U['mmu'].aliases.push('MMU')
U['virtual-memory'].detail='同一虚拟地址在不同进程中可以指向不同物理位置。沿技术联系可查看硬件如何参与转换。'
U['cpu-scheduling'].detail='当有多个线程可以运行时，调度策略影响等待时间与响应速度。'
U['computer-architecture'].detail='指令集约定可见行为。流水线组织指令执行，缓存缩短访问时间，MMU 转换地址。'
const seen=new Set()
function walk(id,path=[]){
 assert(!seen.has(id),id);seen.add(id)
 const n=U[id];n.path=[...path,id]
 n.members.forEach(k=>walk(k,n.path))
}
walk('@')
assert.equal(seen.size,Object.keys(U).length)
for(const [a,v,b,note,ref] of [
 ['array','可实现','stack','用数组的一端作为栈顶，维护下一个可写位置。',stacks],
 ['linked-list','可实现','stack','把表头作为栈顶，入栈和出栈都在表头完成。',stacks],
 ['virtual-memory','可借助','mmu','在采用硬件地址转换的分页系统中，内核维护映射，MMU 执行转换。',mm],
 ['cpu-scheduling','分配处理器时间，涉及','cpu','调度器为可运行任务安排 CPU 时间。',os+'cpu-sched.pdf']
])E.push({id:'05-'+a,a,b,v,note,refs:[ref],kind:'Association',display:'link',group:'机制与实现',why:'区分职责与具体实现。',origin:'05 · 待审'})
// 04 的区域只影响取景，移动整个分支时保留内部三维相对位置。
function place(id,xyz,scale,color){
 const old=W[id]
 if(old){
  for(const [key,n] of Object.entries(U))if(n.path.includes(id)&&key!==id&&W[key]){
   const p=W[key]
   p.xyz=p.xyz.map((x,j)=>xyz[j]+(x-old.xyz[j])*scale/old.scale)
   p.scale*=scale/old.scale
  }
 }
 W[id]={xyz,scale,color,role:old?.role||(U[id].members.length?'递归整体':'知识单元')}
}
function local(id,entries){
 const p=W[id]
 for(const [child,x,y,z,s] of entries){
  assert(U[id].members.includes(child))
  place(child,p.xyz.map((v,j)=>v+p.scale*[x,y,z][j]),p.scale*s,p.color)
 }
}
local('macro-hardware',[['digital-logic',-.52,-.25,0,.28],['computer-architecture',.33,-.44,.1,.34],['processors',-.26,.42,.1,.31],['main-memory',.54,.33,-.06,.19]])
local('computer-architecture',[['instruction-set-architecture',-.48,-.32,0,.22],['cpu-pipeline',.36,-.42,.04,.23],['cpu-cache',-.32,.36,.03,.22],['mmu',.46,.34,-.06,.22]])
local('processors',[['cpu',-.46,-.14,.05,.25],['gpu',.46,.14,0,.25]])
local('macro-os',[['process-management',-.51,-.31,.06,.26],['cpu-scheduling',.24,-.55,-.05,.19],['memory-management',.57,.06,.08,.27],['file-system',.04,.58,0,.21],['os-kernels',-.53,.32,-.12,.26]])
local('process-management',[['process',-.39,-.21,0,.22],['thread',.41,.21,0,.22]])
local('memory-management',[['virtual-memory',-.4,-.18,.08,.27],['page-replacement',.38,.18,-.05,.22]])
local('data-structures',[['adt',-.56,-.24,.05,.28],['array',-.14,-.56,-.09,.17],['linked-list',.38,-.48,0,.17],['hash-table',.6,.04,.1,.19],['tree',.13,.49,.07,.34],['graph',-.51,.39,-.04,.2]])
local('tree',[['binary-tree',-.42,-.24,0,.36],['multiway-search-tree',.44,-.18,.08,.32],['trie',0,.51,-.06,.23]])
for(const id of ['binary-tree','binary-search-tree','b-tree'])local(id,[[U[id].members[0],.02,-.04,.02,.38]])
local('balanced-bst',[['avl-tree',-.43,-.17,.08,.23],['red-black-tree',.43,.17,-.06,.23]])
// 两个可直接感知的远景邻域。它们仅作取景，不进入成员路径。
const clusters=[
 ['~visual','图形与交互',[-.02,-.86,-.03],.418,'#f3b58a',['computer-graphics','visualization','macro-hci'],'生成图像、用图表达数据、设计人与系统之间的交互。','同一张可交互图表可以从三个角度研究。图形学关注成像，可视化关注数据编码，人机交互关注使用体验。'],
 ['~trust','安全与隐私',[1.08,-.76,-.075],.29,'#fb94af',['computer-security','information-privacy'],'哪些人能访问系统？已经获准处理的数据又该如何使用？','安全控制可以限制访问。即使访问合法，仍需考虑是否有必要收集和保留这些数据。']
]
for(const [id,label,xyz,scale,color,members,summary,detail] of clusters){
 regions[id]={id,label,name:label+' · 导航区域',aliases:[],summary,detail,members,scope:true,path:['@',id]}
 W[id]={xyz,scale,color,role:'导航区域'}
}
W['~dev'].color='#64dfbe'
W['~systems'].color='#85bdff'
place('computer-graphics',[-.29,-.97,-.1],.14,'#fac693')
place('visualization',[-.04,-.68,.025],.136,'#ffc284')
place('macro-hci',[.25,-.96,-.04],.14,'#f69e91')
place('macro-network',[1.25,-.10,.04],.204,'#71d8ed')
place('macro-ai',[-.99,-.93,.065],.268,'#f398cb')
place('macro-math',[-1.07,.9,-.11],.228,'#c4a2ff')
place('foundations',[-.49,.64,.08],.285,'#aba6ff')
place('ir',[-1.3,-.35,.075],.17,'#53d6d7')
place('data-management',[-.83,.02,.11],.247,'#62e4cc')
place('macro-hardware',[.92,.93,.08],.218,'#89b6fc')
for(const [id,n] of Object.entries(U)){
 assert(W[id]&&W[id].scale>0,id)
 if(n.path.length>2)W[id].color=W[n.path[1]].color
}
for(const i of Object.keys(change))data.review.decisions[i]=U[i].detail
for(const e of E)assert(U[e.a]&&U[e.b]&&!regions[e.a]&&!regions[e.b],e.id)
assert.equal(new Set(E.map(e=>e.id)).size,E.length)
const path=id=>U[id].path.slice(1).map(i=>U[i].label).join(' › ')
const write=(name,s)=>fs.writeFileSync(name,s.trimEnd()+'\n')
const entries=[...seen].filter(k=>k!=='@'&&k!=='SU064')
for(const [file,depth] of [['tree',Infinity],['macro-tree',3]]){
 write(file+'.md','# Universe 05 · '+(depth===3?'宏观入口与直接成员':'知识路径')+'\n\n〔〕区域不计入路径。RAG 仅为观察索引。\n\n~~~text\n'+entries.filter(i=>U[i].path.length<=depth).map(i=>'  '.repeat(U[i].path.length-2)+U[i].label+'  ['+i+']').join('\n')+'\n~~~')
}
write('boundaries.md','# Universe 05 · 局部复核\n\n'+[...Object.keys(change),...additions].filter((v,i,a)=>a.indexOf(v)===i).map(i=>'## '+path(i)+'\n\n'+U[i].summary+' '+U[i].detail+'\n\n'+U[i].refs.map((r,k)=>'[依据 '+(k+1)+']('+r+')').join(' · ')).join('\n\n'))
write('universe.json',JSON.stringify(data,null,2))
const vendor='../../../../../../prototypes/universe-02/vendor/three/'
const core=read(vendor+'three.core.js').replace(/^export \{.*$/m,'return {Scene,PerspectiveCamera,Vector3,Object3D,Quaternion,Euler}')
const lib='/* '+read(vendor+'LICENSE')+' */\nconst THREE=(()=>{'+core+'\n})();'
write('index.html',read('template.html').replace('/*CORE*/',()=>lib).replace('/*DATA*/',()=>JSON.stringify(data).replaceAll('<','\\u003c')).replace('/*APP*/',()=>['space.js','relations.js','overview.js','interface.js'].map(read).join('\n')))
console.log({entities:entries.length,roots:U['@'].members.length,areas:Object.keys(regions).length,additions,relations:E.length})
