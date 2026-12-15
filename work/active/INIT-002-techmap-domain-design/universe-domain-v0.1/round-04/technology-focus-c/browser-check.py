"""可选 Windows 实测，在临时副本尾部加入断言，沿用机器已装的 Edge。"""
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

page = Path(__file__).with_name('space.html').read_text(encoding='utf8')
test = """
<script>window.onerror=(msg,url,line)=>document.body.setAttribute('data-error',line+' '+msg)</script>
<script>
const clickUnit = id => document.querySelector('[data-unit="'+id+'"]').dispatchEvent(
    new MouseEvent('click', {bubbles:true}))
function check(ok) { if(!ok) throw Error(new Error().stack) }
function search(term,id) {
  const input=document.getElementById('q')
  input.value=term
  input.dispatchEvent(new Event('input'))
  document.querySelector('#panel [data-go="'+id+'"]').click()
  check(document.getElementById('panel').textContent.includes(U[id].summary))
}
const click=id=>document.getElementById(id).click()
function checkLayout(n) {
 const labels=Array.from(document.querySelectorAll('#sky g > text:first-of-type'),t=>t.getBoundingClientRect())
 if(labels.length!==n) throw Error([n,labels.length,selected,current,document.body.dataset.error])
 for(const [i,a] of labels.entries()){
  check(a.width>0 && a.height>0)
  for(const b of labels.slice(i+1))
   check(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom)
 }
}
checkLayout(11)
clickUnit('dbms')
clickUnit('vector-databases')
clickUnit('milvus')
click('a')
check(selected==='vector-databases')
click('b')
click('c')
check(selected==='milvus')
search('Parquet','parquet')
click('list')
check(dialog.open && dialog.querySelectorAll('article').length===143)
dialog.querySelector('[data-view="C"][data-id="third-normal-form"]').click()
check(selected==='schema-normalization'&&document.getElementById('note-third-normal-form').open)
click('a')
check(selected==='third-normal-form')
click('home')
clickUnit('data-management')
checkLayout(18)
click('b')
checkLayout(10)
clickUnit('stream-processing')
checkLayout(2)
clickUnit('flink')
click('a')
check(selected==='stream-processing'&&panel.innerText.includes('本版未收录'))
click('b')
check(selected==='flink')
click('a')
clickUnit('watermark')
click('b')
check(document.getElementById('note-watermark').open)
click('a')
check(selected==='watermark')
search('Spanner','spanner')
click('b')
check(current==='relational-databases')
click('list')
check(dialog.open&&dialog.querySelectorAll('article').length===143)
const filter=document.getElementById('action')
filter.value='内部表达'
filter.dispatchEvent(new Event('change'))
check(dialog.querySelectorAll('article').length===39)
dialog.querySelector('[data-view="C"][data-id="mvcc"]').click()
check(selected==='postgresql'&&document.getElementById('note-mvcc').open)
const input=document.getElementById('q')
input.value='水位线'
input.dispatchEvent(new Event('input'))
panel.querySelector('[data-topic="watermark"]').click()
check(document.getElementById('note-watermark').open&&selected==='flink')
input.value='2PC'
input.dispatchEvent(new Event('input'))
panel.querySelector('[data-review="two-phase-commit"]').click()
dialog.querySelector('[data-view="A"]').click()
check(selected==='two-phase-commit')
click('b')
check(panel.innerText.includes('暂缓'))
click('home')
checkLayout(4)
search('GIN','gin')
click('a')
check(selected==='gin')
search('B+ Tree','b-plus-tree')
click('b')
check(selected==='b-plus-tree')
search('HNSW','SU050')
document.body.setAttribute('data-test','passed')
</script>"""
with TemporaryDirectory() as temp:
    html = Path(temp) / 'check.html'
    page=page.replace('<script>',test.split('</script>')[0]+'</script><script>')
    html.write_text(page.replace('</html>', test+'</html>'), encoding='utf8')
    result = subprocess.run([
        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
        '--headless=new', '--window-size=1440,900', '--force-prefers-reduced-motion',
        '--disable-gpu', '--no-first-run', '--disable-background-networking',
        '--user-data-dir='+str(Path(temp)/'profile'), '--dump-dom', html.as_uri()
    ], capture_output=True, timeout=35, check=True)
    assert b'<body data-test="passed"' in result.stdout, result.stdout.split(b'<body')[-1][:550]
    print('PASS Edge: A/B/C labels, switches, migration, comparison filter, internal and deferred items, other domains')
