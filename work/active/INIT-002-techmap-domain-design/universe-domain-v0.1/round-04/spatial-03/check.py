"""使用临时 Edge 配置检查离线页面。可传入文件名留存首屏截图。"""
from pathlib import Path
from tempfile import TemporaryDirectory
import subprocess
import sys

page = Path(__file__).with_name('space.html').read_text(encoding='utf8')
test = """
<script>
function check(v,msg){if(!v)throw Error(msg||here)}
const hit=s=>document.querySelector(s).click()
const stats=[]
check(!selected&&$('panel').textContent.includes('订单'))
for(const f of DATA.facts){
 navigate(f.view)
 check(!selected&&map.querySelector('[data-edge="'+f.id+'"]'))
 const link=map.querySelector('[data-edge="'+f.id+'"]')
 drag={edge:link.dataset.edge}
 view.onpointerup()
 check($('panel').textContent.includes(f.scope))
 hit('#whole')
 check(!selected&&activeFact===null)
 choose(f.left,false)
 check($('panel').textContent.includes(label(f.from)))
 if(f.from!==f.left){
  navigate(f.left)
  check(!map.querySelector('[data-edge="'+f.id+'"]')&&$('panel').querySelector('[data-fact="'+f.id+'"]'))
 }
}
hit('#edges');check(!map.querySelector('.edge'))
hit('#intro');hit('#whole');check(!$('panel').querySelector('.lead'))
hit('#edges');hit('#intro')
for(const path of [['data-management','dbms','relational-databases','postgresql'],['data-structures','tree','multiway-search-tree','b-tree','b-plus-tree'],['nn','SU016','inception-family','googlenet'],['ir','ir-score','probabilistic-relevance','SU048']]){
 navigate('@')
 for(const id of path){
  check(kids(here).includes(id))
  choose(id,false)
  if(kids(id).length)hit('#panel [data-go]')
  else check($('panel').textContent.includes(U[id].summary))
 }
 hit('#whole');check(!selected)
}
hit('#help');hit('#intro');hit('#edges')
navigate('data-management')
check(!map.querySelector('.edge')&&!$('panel').querySelector('.lead,.role,.fact')&&map.querySelectorAll('.node').length===11)
hit('#help');hit('#intro');hit('#edges')
for(const version of ['original','candidate']){
 hit('#'+version)
 check(frames===(version==='candidate'?DATA.frames:DATA.original))
 for(let i=0;i<4;i++){
 modes[i].click()
 let clipped=[],overlap=[],near=[]
 for(const [id,f] of Object.entries(frames)){
  navigate(id)
  for(const a of map.getAnimations({subtree:true}))a.finish()
  const nodes=[...map.querySelectorAll('.node')]
  check(nodes.length===kids(id).length)
  const boxes=nodes.map(n=>n.querySelector('text').getBoundingClientRect())
  if(version==='candidate'&&i===3){
   const badges=[...map.querySelectorAll('.edge rect')].map(r=>r.getBoundingClientRect())
   for(const [j,a] of badges.entries())for(const b of [...boxes,...badges.slice(0,j)]){
    check(!(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom),'relation label '+id+' '+j)
   }
  }
  const bounds=view.getBoundingClientRect()
  boxes.forEach((a,j)=>{
   if(a.left<bounds.left||a.right>bounds.right||a.top<bounds.top||a.bottom>bounds.bottom)clipped.push(nodes[j].dataset.id)
   const m=nodes[j].transform.baseVal.getItem(0).matrix
   boxes.slice(0,j).forEach((b,k)=>{
    if(a.left<b.right&&b.left<a.right&&a.top<b.bottom&&b.top<a.bottom)overlap.push(id)
    const n=nodes[k].transform.baseVal.getItem(0).matrix
    if(Math.hypot(m.e-n.e,m.f-n.f)<28)near.push(id)
   })
  })
 }
 stats.push({i,clipped,overlap,near});check(!clipped.length&&!overlap.length&&!near.length,'default layout '+JSON.stringify(stats))
}
}
for(const path of [['data-structures','tree','multiway-search-tree','b-tree'],['nn','SU016','inception-family'],['ir','ir-evaluation'],['data-management','dbms']]){
 navigate('@')
 for(const id of path){
  choose(id,false)
  const state=JSON.stringify(cam)
  hit('#original');hit('#candidate')
  check(selected===id&&JSON.stringify(cam)===state)
  hit('#panel [data-go]');check(here===id&&!selected)
 }
 for(const id of [...path].reverse()){hit('#back');check(selected===id)}
}
navigate('data-management')
cam.x=36;cam.zoom=1.08;draw()
const saved=JSON.stringify(cam)
navigate('dbms')
hit('#back');check(JSON.stringify(cam)===saved)

hit('#reset')
navigate('@')
for(const id of ['data-management','dbms','vector-databases']){
 choose(id,false)
 hit('#panel [data-go]')
 check(here===id)
}
hit('#back');check(selected==='vector-databases')
hit('#back');check(selected==='dbms')
hit('#help');check(!$('panel').querySelector('.callout'))
hit('#help')
const old=map.innerHTML
view.setPointerCapture=()=>{}
view.onpointerdown({button:0,clientX:0,clientY:0,target:map})
view.onpointermove({clientX:120,clientY:50})
view.onpointerup()
check(map.innerHTML!==old)
const angle=cam.yaw
for(const [q,id] of [['查询优化','dbms'],['B+ Tree','b-plus-tree'],['HNSW','SU050'],['GIN','gin']]){
 $('query').value=q
 $('query').dispatchEvent(new Event('input'))
 hit('[data-find="'+(id==='dbms'?'query-optimization':id)+'"]')
 check(selected===id&&cam.yaw===angle,q)
 if(id==='dbms')check(document.querySelector('details[open]'))
}
hit('#reset');check(cam.zoom===1)
const x=cam.x
view.onpointerdown({button:0,shiftKey:true,clientX:0,clientY:0,target:map})
view.onpointermove({clientX:30,clientY:25})
view.onpointerup()
check(cam.x===x+30)
hit('#plus');check(cam.zoom>1)
hit('[data-go="@"]');check(here==='@')
document.body.dataset.test='passed'
document.body.dataset.stats=JSON.stringify(stats)
</script>"""
with TemporaryDirectory() as temp:
    html = Path(temp) / 'check.html'
    page = page.replace('<script>', '<script>window.onerror=(m,u,l)=>document.body.dataset.error=l+" "+m</script><script>')
    html.write_text(page.replace('</html>', test+'</html>'), encoding='utf8')
    cmd = [r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
           '--headless=new', '--window-size=1440,900', '--force-device-scale-factor=1',
           '--disable-gpu', '--no-first-run', '--disable-background-networking',
           '--user-data-dir='+str(Path(temp)/'profile')]
    def run(*args):
        return subprocess.run(cmd+list(args), capture_output=True, timeout=45, check=True)
    if len(sys.argv)>1:
        demo=Path(temp)/'demo.html'
        demo.write_text(page.replace('</html>', '<script>'+ (sys.argv[2] if len(sys.argv)>2 else '')+'</script></html>'),encoding='utf8')
        run('--screenshot='+str(Path(sys.argv[1]).resolve()), demo.as_uri())
    result = run('--dump-dom', html.as_uri()).stdout.decode('utf8')
    body = result.split('<body',1)[-1].split('>',1)[0]
    print(body.replace('&quot;', '"')[:1500])
    assert 'data-test="passed"' in body and 'data-error' not in body
