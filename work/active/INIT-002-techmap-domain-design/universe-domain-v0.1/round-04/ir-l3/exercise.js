// 三份材料和等级均为教学假设，非模型预测。
function irTrial(wide,sort,swap=false){
 const titles=['果园电池广告','手机维修价目表','苹果手机换电池步骤']
 const pool=wide?[1,0,2]:[1,0]
 const top=(sort?pool.sort((a,b)=>b-a):pool).slice(0,2)
 if(swap)top.reverse()
 const dcg=([a,b])=>(2**a-1)+(2**b-1)/Math.log2(3)
 const hits=top.filter(Boolean).length
 const toggle=(key,on,text)=>'<button data-trial="'+key+'" aria-pressed="'+on+'" class="'+(on?'on':'')+'">'+(on?'✓ ':'')+text+'</button>'
 return '<p>要找苹果手机换电池的步骤。库中只有三篇，人工给步骤 2 分、价目表 1 分、广告 0 分。初选把步骤排在第三。</p>'+
 toggle('wide',wide,'纳入第三篇')+' '+toggle('sort',sort,'按等级重排')+' '+toggle('swap',swap,'交换前两名')+
 '<div aria-live="polite"><p>前两条 · 模拟结果</p>'+top.map((v,i)=>'<div style="margin:5px 0;padding:6px;border-left:3px solid '+['#8591ab','#eeb967','#53d6d7'][v]+'">'+(i+1)+'　'+titles[v]+'　'+v+' 分</div>').join('')+
 '<p>查全率@2　'+hits+'/2　 ·　 nDCG@2　'+(dcg(top)/dcg([2,1])).toFixed(2)+'</p><small>至少 1 分算相关。按教材式 8.9，0、1、2 分的收益为 0、1、3。第二位收益除以 log₂(3)，总和再与理想次序比较。</small><p>'+
 (swap?'交换位置没有改变查全率，但更有用的材料后移，排名得分降低。':!wide?'步骤还在候选之外，重排看不到它。':!sort?'步骤已入选，但仍在第三。试试重排。':'两篇相关材料都进入前二，步骤排第一。实际模型可能判断错误。')+'</p></div>'
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-trial]')
 if(!b)return
 const box=b.closest('.ir-demo')
 const active=k=>box.querySelector('[data-trial="'+k+'"]').getAttribute('aria-pressed')==='true'
 const key=b.dataset.trial
 const next=k=>active(k)!==(key===k)
 box.innerHTML=irTrial(next('wide'),next('sort'),next('swap'))
 box.querySelector('[data-trial="'+key+'"]').focus({preventScroll:true})
})
function exercise(id){
 if(route||!U[id]?.path.includes('ir'))return ''
 const links={
  ir:['按问题探索 · 路线可组合','SU046','SU048','dpr','rank-fusion','reranking','ir-evaluation'],
  'ir-index':['查到后如何打分？','SU048','vector-space-model'],
  'neural-ir':['对照三种匹配方式','dpr','late-interaction','bert-reranker'],
  'ir-vector':['向量从哪里来？','dpr','clip'],
  'ir-ranking':['怎样知道排得好？','ndcg','precision-recall'],
  'dense-retrieval':['怎样找向量？','ir-vector','SU050'],
  'web-retrieval':['抓到网页之后','ir-index','ir-ranking'],
  'query-processing':['改写之后','lexical-models','neural-ir'],
  'lexical-models':['对照','SU048','dense-retrieval'],
  'dpr':['对照','bert-reranker','rag-2020'],
  'rank-fusion':['两路候选','SU048','dense-retrieval'],
  'multimedia-ir':['看表示方法','clip']
 }[id]
 const hints={SU046:'按词定位',SU048:'按词打分',dpr:'按语义找', 'rank-fusion':'合并结果',reranking:'再排一次','ir-evaluation':'衡量效果'}
 let out=links?'<p>'+links[0]+'</p>'+links.slice(1).map(i=>btn(i,id==='ir'?hints[i]:U[i].label)).join(' '):''
 if(['ir','reranking','ir-evaluation','ndcg','precision-recall'].includes(id))
  out+='<details '+(id==='ir-evaluation'?'open':'')+'><summary>动手试 · 为什么重排救不回漏掉的材料？</summary><div class="ir-demo">'+irTrial(false,false)+'</div></details>'
 return out
}
