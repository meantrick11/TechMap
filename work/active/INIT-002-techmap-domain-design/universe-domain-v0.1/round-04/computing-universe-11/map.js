const $=i=>document.getElementById(i), canvas=document.querySelector('canvas'),g=canvas.getContext('2d')
const modes=['方框分区','收缩星群','自然星群','平面展开'],colors=['#bda7ff','#65e2d8','#ffc487']
const info={
 'macro-os':['职责与实例','程序读文件时，哪些工作由操作系统完成？','进程发出请求，通过系统调用进入内核。文件系统定位数据，需要访问设备时再由 I/O 机制处理。','上方两组分别看执行与资源，下面对照内核和教学系统。系统调用是请求服务的接口，放在资源组靠近执行的一侧。分区没有规定调用顺序。'],
 'data-structures':['行为与家族','栈改用链表实现，取出顺序会变吗？','栈规定后进先出，数组与链表都可以实现它。选择树，继续比较不同结构的约束。','抽象数据类型单独标明操作约定。数组到图可以直接点选。树有独立定义，继续展开家族。进入树后不再人为分组。'],
 ir:['检索与评价','找得到、排得好、效果好，分别怎么看？','先看哪些文档成为候选，再看排序依据。检索评价用已知相关文档检查结果。点开倒排索引，试着查两个词。','查找和评分可以同时发生。评价用于检查整个方案，单独放在侧面，避免被读成每次请求必经的步骤。'],
 '~dev':['用途与协作','写一个应用，需要哪些不同的技术？','语言表达程序，框架和接口支撑应用。开发工具与软件工程贯穿日常构建和协作。','按技术承担的工作相邻摆放。工程与工具在多种开发方向中都能复用。进入开发工具后可以继续查看包管理的不同角色。']
}
const esc=s=>String(s||'').replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const label=i=>esc(U[i].label),btn=(cmd,t,c='')=>'<button class="'+c+'" data-act="'+cmd+'">'+t+'</button>'
const initial=()=>({yaw:0,tilt:0,z:1,x:0,y:0})
let root='macro-os',path=[],mode=2,pick='',fold=-1,titles=true,cam=initial(),term=0,stack=[]
const id=()=>path.at(-1),groups=()=>rows[id()]||[['',U[id()].members]]
function reset(i){root=i;path=[i];pick='';fold=-1;cam=initial();stack=[];term=0}
function open(i){
 if(!U[i])return
 stack.push({path:[...path],pick,cam:{...cam},fold,term,mode})
 path.push(i);pick='';fold=-1;cam=initial();term=0
 if(!U[i].members.length)mode=3
}
function back(){
 if(!stack.length)return
 const a=stack.pop()
 ;({path,pick,cam,fold,term,mode}=a)
}
function render(){
 const k=id(),n=U[k],a=info[k],list=groups(),selected=U[pick]
 $('domains').innerHTML=roots.map(i=>btn('root:'+i,label(i),i===root?'on':'')).join('')
 $('modes').innerHTML=modes.map((s,j)=>btn('mode:'+j,'ABCD'[j]+'　'+s,j===mode?'on':'')).join('')
 $('crumb').innerHTML=(stack.length?btn('back','← 返回'):'')+path.map((i,j)=>j===path.length-1?'<b>'+label(i)+'</b>':btn('level:'+j,label(i))).join('　/　')
 $('crumb').scrollLeft=9999
 $('space').hidden=mode===3;$('plane').hidden=mode!==3
 $('kind').textContent=['A  /  分区','B  /  视觉聚合','C  /  三维空间'][mode]||''
 $('heading').textContent=n.label+(mode===1&&fold>=0?' · '+list[fold][0]:'')
 $('tools').innerHTML=(mode===1&&fold>=0?btn('fold:-1','收起星群'):mode!==1?btn('titles',titles?'隐藏分区名':'显示分区名'):'')
 $('zoom').innerHTML=mode===2?btn('minus','−')+btn('plus','＋')+btn('reset','复位'):''
 $('hint').textContent=['选择星体查看卡片 · 双击展开','虚线圈显示成员数 · 点选展开','拖动旋转 · 滚轮缩放 · 双击展开'][mode]||''
 const note=a?.[3]||'保留原有直接成员。没有明确的区分需要时，直接比较同类对象。'
 const desc=a?.[2]||n.summary||n.detail
 const link=i=>btn('pick:'+i,label(i),'item '+(i===pick?'active':''))
 $('side').innerHTML='<span class="tag">'+(selected?'选中实体':a?.[0]||'局部阅读')+'</span><h2>'+(selected?label(pick):a?.[1]||label(k))+'</h2><p>'+esc(selected?.summary||desc)+'</p>'+
 (selected?btn('open:'+pick,selected.members.length?'进入 '+label(pick)+' →':'展开详情 →','primary')+btn('clear','清除选择 ×'):'')+
 '<hr><h3>直接成员　<small>'+n.members.length+'</small></h3>'+list.map(([t,ids],r)=>'<div class="row" style="--c:'+colors[r]+'"><small>'+t+'</small>'+ids.map(link).join('')+'</div>').join('')+
 (!n.members.length?btn('back','← 返回上层','primary'):'')+'<details><summary>为什么这样组织？</summary><p>'+note+'</p><p>阅读标题和虚线圈只用于导航。实心星体代表知识对象，带环表示有下层成员。</p></details><a target="_blank" href="../computing-universe-10/index.html#'+k+'"><small>在 10 中查看原位置 ↗</small></a>'
 $('side').scrollTop=0
 if(mode===3)plane()
 else draw()
}
function plane(){
 const k=id(),n=U[k],a=info[k],list=groups()
 const card=i=>btn('open:'+i,'<b>'+label(i)+' ↗</b><small>'+esc(U[i].summary)+'</small>',pick===i?'active':'')
 let extra=''
 if(k==='SU046'){
  extra='<div class="example">示例文档<br>① 数据 结构　② 数据 检索　③ 信息 检索<hr>选择查询词　'+['数据','检索','数据 AND 检索'].map((t,j)=>btn('term:'+j,t,term===j?'on':'')).join('')+'<p>数据 → ① ②　　检索 → ② ③</p><b>命中文档　'+['① ②','② ③','②　两张倒排表的交集'][term]+'</b></div>'
 }
 if(k==='ir-evaluation')extra='<div class="example">共有 10 篇相关文档，返回 5 篇，其中 4 篇相关。<br>查准率　4 / 5 = 80%　　 查全率　4 / 10 = 40%</div>'
 if(k==='tree')extra='<div class="example">比较分支约束、查找依据与共享路径。这三种观察角度可以交叉。</div>'
 if(k==='macro-os')extra='<div class="example">一次读文件请求　 ·　进程 → 系统调用 → 文件系统 → 按需读取设备</div>'
 if(k==='data-structures')extra='<div class="example">依次压入 A、B、C　 →　 栈顶先取出 C　 ·　 改用链表，顺序不变</div>'
 if(k==='~dev')extra='<div class="example">以 Web 开发为例　 ·　 语言表达逻辑，框架组织请求，工具支持构建和调试。</div>'
 const edges=E.filter(e=>e.a===k||e.b===k)
 $('plane').innerHTML='<span class="tag">D　/　'+(a?.[0]||'局部阅读')+'</span><h1>'+label(k)+'</h1><p>'+esc(a?.[2]||n.summary)+'</p>'+extra+
 (a?'':'<p>'+esc(n.detail)+'</p>')+list.map(([t,ids],r)=>'<div class="topic" style="--c:'+colors[r]+'"><h3>'+(k==='ir'?['找候选','比较相关性','独立评价'][r]:t)+'</h3><div class="cards">'+ids.map(card).join('')+'</div></div>').join('')+
 (edges.length?'<details><summary>已有关系 · '+edges.length+'</summary>'+edges.map(e=>'<p>'+label(e.a)+'　'+esc(e.v)+'　'+label(e.b)+'<br><small>'+esc(e.note)+'</small></p>').join('')+'</details>':'')
 $('plane').scrollTop=0
}
function act(cmd){
 const [op,v]=cmd.split(':')
 if(op==='root')reset(v)
 if(op==='mode'){
  if(+v!==3&&!U[id()].members.length){const i=id();back();pick=i}
  mode=+v
  if(mode===1&&pick)fold=groups().findIndex(r=>r[1].length>1&&r[1].includes(pick))
 }
 if(op==='level')while(stack.length>+v)back()
 if(op==='back')back()
 if(op==='pick'){
  pick=pick===v?'':v
  if(mode===1&&pick)fold=groups().findIndex(r=>r[1].length>1&&r[1].includes(pick))
 }
 if(op==='clear')pick=''
 if(op==='open')open(v)
 if(op==='term')term=+v
 if(op==='titles')titles=!titles
 if(op==='fold'){fold=+v;pick=''}
 if(op==='reset')cam=initial()
 if(op==='plus'||op==='minus')scale(op==='plus'?1.18:.85)
 render()
 if(matchMedia('(max-width:780px)').matches&&['open','level','back'].includes(op))window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-act]')
 if(b)act(b.dataset.act)
})
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')act(pick?'clear':mode===1&&fold>=0?'fold:-1':'back')
})
