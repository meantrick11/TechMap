const reader12=$('reader12')
let history12=[]
const current12=()=>history12.at(-1)
function show12(){
 const i=current12(),n=U[i],rows=i==='@'?[['全域入口',atlas.map(v=>v[0])]]:localRows12(i)||[['直接成员',n.members]]
 const hints={
  'macro-os':'一次读取　·　进程通过系统调用请求内核服务，文件系统定位数据，必要时访问设备。',
  'data-structures':'依次压入 A、B、C，最先取出 C。数组和链表都能实现这种操作约定。',
  tree:'比较不同约束　·　二叉树看子节点位置，多路搜索树看区间，前缀树看共享路径。',
  ir:'候选查找可以同时打分。评价用于检查检索结果，单独选择评价指标。',
  'ir-evaluation':'已知相关文档有 10 篇，返回 5 篇，其中相关 4 篇。查准率为 80%，查全率为 40%。',
  '~dev':'语言表达计算，应用框架提供构建能力，工程实践与工具可以跨应用复用。',
  SU046:'① 数据 结构　② 数据 检索　③ 信息 检索<br>试查　'+['数据','检索','数据 AND 检索'].map((t,j)=>'<button data-term="'+j+'">'+t+'</button>').join('')+'<p id="answer12">选择查询词，查看倒排表中的文档号。</p>'
 }
 const edges=E.filter(e=>e.a===i||e.b===i)
 $('readBack12').disabled=history12.length===1
 $('readFly12').disabled=i==='@'
 $('paper12').innerHTML='<h2>'+(i==='@'?'计算机世界':n.label)+'</h2><p>'+(n.guide?.[1]||n.summary||'')+'</p>'+
 (hints[i]?'<div class="try">'+hints[i]+'</div>':'')+
 (!n.members.length?'<p>'+(n.detail||'')+'</p>':'')+
 rows.filter(r=>r[1].length).map(([t,list],j)=>'<div style="--accent:'+colors10[j%3]+'"><h3>'+t+'</h3><div class="grid">'+list.map(k=>'<button data-read="'+k+'"><b>'+U[k].label+' ↗</b><small>'+(U[k].summary||'')+'</small></button>').join('')+'</div></div>').join('')+
 (edges.length?'<details><summary>已有关系 · '+edges.length+'</summary>'+edges.map(e=>'<p>'+sentence(e)+'<small>'+(e.note||'')+'</small></p>').join('')+'</details>':'')
 reader12.scrollTop=0
}
$('read12').onclick=()=>{history12=[selected||focus];show12();reader12.showModal()}
$('readBack12').onclick=()=>{history12.pop();show12()}
$('readClose12').onclick=()=>reader12.close()
$('readFly12').onclick=()=>{reader12.close();if(route)restore(prior);fly(current12())}
reader12.onclick=e=>{
 e.stopPropagation()
 const b=e.target.closest('button')
 if(b?.dataset.read){history12.push(b.dataset.read);show12()}
 if(b?.dataset.term!==undefined)$('answer12').textContent=['数据 → ① ②','检索 → ② ③','① ② 与 ② ③ 的交集 → ②'][b.dataset.term]
}
$('look').onchange=()=>drawSoon()
