const groups=/*GROUPS*/
const titles={'macro-network':'计算机网络与通信','macro-hardware':'硬件与体系结构'}
const localHints={'macro-os':'管理机器资源','parallel-computing':'同时执行','distributed-computing':'通过消息协作','os-kernels':'核心组件',xv6:'教学系统',syscall:'请求内核服务','network-devices':'交换与路由','l2-switch':'局域网内转发',router:'跨网络转发','data-management':'存好一篇文章',ir:'找到相关的文章'}
Object.assign(localHints,{adt:'操作与行为约定','~access':'下标 · 链接 · 散列','~shape':'层次与连接'})
const atlas=[
 ['~dev','把想法写成程序，测试并交付','居中连接语言、系统和应用。软件工程与工具分开读。'],
 ['~systems','程序怎样共享资源，多台机器怎样协作','并行朝硬件，分布式朝网络。两者能在跨机训练中同时发生。'],
 ['macro-hardware','电路、处理器和存储怎样配合','处理器朝系统，部件和设计分组。比较 CPU、GPU 与专用加速器。'],
 ['macro-network','机器之间如何传送数据','设备留在网络旁，按转发职责认识。通信只展开到理解链路所需的内容。'],
 ['~data','保存一条记录，找到一篇相关的文章','检索和管理保留两个入口，共享位置不产生上下级。'],
 ['foundations','哪些问题能算，怎样组织数据与求解','算法和数据结构各有独立内容，靠近数学和语言实现。'],
 ['macro-math','描述结构、变化与不确定性','只展开计算所需的共享知识。'],
 ['macro-ai','学习、推理、感知与决策','靠近数学和检索，方法与任务分开看。'],
 ['~visual','计算机怎样生成图像，人怎样使用界面','共享画面背景，分清绘制、表达数据和人的操作。'],
 ['~trust','系统如何保护资源，数据该怎样使用','在网络和数据旁保留独立位置。安全也涉及系统和应用。']
]
function groupPanel(id){
 const rows=groups[id]
 if(!rows)return ''
 return rows.map(([title,ids])=>'<div class="cluster09"><strong>'+title+'</strong>'+regionButtons(ids)+'</div>').join('')
}
function reviewPanel(){
 return '<h2>为什么这样放？</h2><p>选择问题，比较同一区域内的不同职责。分组标题只用于导航。</p>'+prompts(GUIDE.paths)+'<h3>布局依据</h3>'+atlas.map(([i,,why])=>btn(i,dot(i)+'<b>'+(titles[i]||U[i].label)+'</b><small>'+why+'</small>','fly','atlas')).join('')+'<hr><a href="../universe-v0.1/index.html">查看 v0.1 对照 ↗</a>'
}
