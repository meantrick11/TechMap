// 同一组虚构观测，编号、数量、分钟一一对应。
function exercise(id){
 if(id!=='visualization')return ''
 const rows=[['甲',20,12],['乙',50,21],['丙',70,15],['丁',40,27]]
 const plot=scatter=>{
  const x=i=>scatter?34+rows[i][1]*3:62+i*59
  const y=i=>145-(scatter?rows[i][2]*4:rows[i][1]*1.5)
  return '<svg viewBox="0 0 302 183" width="100%" role="img" aria-label="'+(scatter?'订单数和耗时的散点图':'按站点比较订单数的柱状图')+'" fill="#c4d5eb" font-size="11"><text x="4" y="13">'+(scatter?'耗时 / 分钟':'订单数 / 单')+'</text>'+
   [0,1,2,3,4].map(i=>'<path d="M34 '+(145-i*30)+'h245" stroke="#28415b"/><text x="26" y="'+(149-i*30)+'" text-anchor="end">'+(i*(scatter?7.5:20))+'</text>').join('')+
   (scatter?[0,20,40,60,80].map(a=>'<text x="'+(34+a*3)+'" y="160" text-anchor="middle">'+a+'</text>').join('')+'<text x="280" y="179" text-anchor="end">订单数 / 单</text>':'')+
   rows.map(([label,count,time],i)=>scatter?'<circle cx="'+x(i)+'" cy="'+y(i)+'" r="5" fill="#7df0d4"/><text x="'+(x(i)+9)+'" y="'+(y(i)+4)+'">'+label+' · '+time+'</text>':'<rect x="'+(x(i)-16)+'" y="'+y(i)+'" width="32" height="'+(145-y(i))+'" rx="2" fill="#83bef7"/><text x="'+x(i)+'" y="'+(y(i)-6)+'" text-anchor="middle">'+count+'</text><text x="'+x(i)+'" y="161" text-anchor="middle">'+label+'</text>').join('')+'</svg>'
 }
 return '<div id="lab" style="padding:10px;border:1px solid #37526a;border-radius:12px;background:#091927;margin:10px 0"><small>同一组站点 · 虚构数据</small><div class="eco-entry"><button data-chart="bar" class="on">比订单数</button><button data-chart="dots">看数量与耗时</button></div>'+
 ['哪一站订单最多？看从零开始的柱长。','订单最多的站点也耗时最长吗？'].map((q,i)=>'<div id="'+(i?'dots':'bar')+'" '+(i?'hidden':'')+'>'+q+plot(i)+'<details><summary>核对读法</summary>'+(i?'横轴最右是丙，纵轴最高是丁。丁有 40 单，耗时 27 分钟。这里无法判断因果。':'丙有 70 单。柱子是标记，长度是通道。这张图没有编码耗时。')+'</details></div>').join('')+'<details><summary>查看原始数据</summary>'+rows.map(([a,b,c])=>a+'站　'+b+' 单　'+c+' 分钟').join('<br>')+'</details></div>'
}
document.addEventListener('click',ev=>{
 const b=ev.target.closest('[data-chart]')
 if(!b)return
 for(const t of document.querySelectorAll('[data-chart]')){
  t.classList.toggle('on',t===b)
  document.getElementById(t.dataset.chart).hidden=t!==b
 }
})
