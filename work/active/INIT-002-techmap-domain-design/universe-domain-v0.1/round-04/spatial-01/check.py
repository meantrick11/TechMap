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
for(let i=0;i<4;i++){
 modes[i].click()
 let clipped=[],overlap=[],near=[]
 for(const [id,f] of Object.entries(frames)){
  navigate(id)
  const nodes=[...map.querySelectorAll('.node')]
  check(nodes.length===kids(id).length)
  const boxes=nodes.map(n=>n.querySelector('text').getBoundingClientRect())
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
navigate('data-management')
const audit=[]
for(const [i,angle,tilt] of [[0,0,0],[1,0,0],[2,0,.62],[3,-.15,.62],[3,1.57,.62],[3,0,1.4]]){
 modes[i].click();cam.yaw=angle;cam.tilt=tilt;draw()
 const nodes=[...map.querySelectorAll('.node')],bad=[],close=[]
 for(const a of nodes){
  const pos=a.transform.baseVal.getItem(0).matrix
  const neighbors=nodes.filter(b=>b!==a).map(b=>{
   const m=b.transform.baseVal.getItem(0).matrix
   return [Math.hypot(pos.e-m.e,pos.f-m.f),b.dataset.id]
  }).sort((a,b)=>a[0]-b[0])
  const [dist,id]=neighbors[0],points=frames[here].points
  if(points[id].zone!==points[a.dataset.id].zone)bad.push(a.dataset.id)
  if(dist<28)close.push(a.dataset.id)
 }
 audit.push([i,angle,tilt,bad.length,close.length])
}
stats.push(audit)
hit('#reset')
navigate('@')
for(const id of ['data-management','dbms','vector-databases']){
 choose(id,false)
 hit('#panel [data-go]')
 check(here===id)
}
const before=JSON.stringify(frames)
const poses=()=>[...map.querySelectorAll('.node')].filter(n=>n.dataset.id!=='weaviate').map(n=>n.getAttribute('transform')).sort().join()
const oldPoses=poses()
hit('[data-grow]')
check(grown&&kids(here).length===3&&U.weaviate&&poses()===oldPoses)
hit('[data-grow]')
check(!grown&&JSON.stringify(frames)===before)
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
        run('--screenshot='+str(Path(sys.argv[1]).resolve()), Path(__file__).with_name('space.html').resolve().as_uri())
    result = run('--dump-dom', html.as_uri()).stdout.decode('utf8')
    body = result.split('<body',1)[-1].split('>',1)[0]
    print(body.replace('&quot;', '"')[:1500])
    assert 'data-test="passed"' in body and 'data-error' not in body
