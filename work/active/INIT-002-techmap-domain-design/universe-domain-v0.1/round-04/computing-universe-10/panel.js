function sampleMenu(){
 return '<div class="samples"><span class="tag">10　/　分区试读</span>'+regionButtons(Object.keys(samples))+'<a href="review.html" target="_blank">查看划分理由和全部复核记录 ↗</a></div>'
}
function groupPanel(id){
 const rows=groups[id],sample=samples[id]
 if(!rows)return ''
 const body=rows.map(([title,ids],r)=>{
  if(!sample&&ids.length===1)return '<div class="role10"><small>'+title+'</small>'+regionButtons(ids)+'</div>'
  return '<div class="cluster09" style="border-color:'+(sample?colors10[r]:'#528db5')+'"><strong>'+title+'</strong>'+regionButtons(ids)+'</div>'
 }).join('')
 return body+(sample?'<details class="why"><summary>为什么这样分？</summary><p>'+sample.reason+'</p><p>'+sample.alternative+'</p><a href="review.html#'+id+'" target="_blank">对照 09 和其他方案 ↗</a></details>':'')
}
function treeChildren(id){
 if(!groups[id])return U[id].members.map(treeView).join('')
 return groups[id].map(([title,ids])=>'<div class="branch10"><small>'+title+'</small>'+ids.map(treeView).join('')+'</div>').join('')
}
function drawSections(){
 const a=samples[focus],n=nodes[focus]
 if(!a||mode!=='off'||eco||route||comparison||!labels||Math.abs(view.y)>.16||Math.abs(view.p)>.16||Math.abs(n.scale/view.s-.847)>.04)return
 const tight=n.r<230
 if(n.r<132)return
 g.save()
 g.globalAlpha=1
 g.font='500 13px "Microsoft YaHei",sans-serif'
 g.textAlign='center'
 a.rows.forEach(([title,ids],r)=>{
  const ys=ids.map(i=>nodes[i].y),x=n.x,w=Math.min(W-12,n.r*2.35),y=Math.min(...ys)-(tight?36:56)
  g.fillStyle=colors10[r]+'0a'
  g.beginPath();g.roundRect(x-w/2,y,w,Math.max(...ys)-y+(tight?35:54),14);g.fill()
  g.fillStyle=colors10[r];g.fillText(title,x,y+(tight?14:18))
 })
 g.restore()
}
