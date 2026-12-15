"""可选 Windows 实测，在临时副本尾部加入断言，沿用机器已装的 Edge。"""
import subprocess
from pathlib import Path
from tempfile import TemporaryDirectory

page = Path(__file__).with_name('space.html').read_text(encoding='utf8')
test = """
<script>
const clickUnit = id => document.querySelector('[data-unit="'+id+'"]').dispatchEvent(
    new MouseEvent('click', {bubbles:true}))
function check(ok) { if(!ok) throw Error('检查失败') }
function search(term,id) {
  const input=document.getElementById('q')
  input.value=term
  input.dispatchEvent(new Event('input'))
  document.querySelector('#panel [data-go="'+id+'"]').click()
  check(document.getElementById('panel').textContent.includes(U[id].summary))
}
check(document.querySelectorAll('[data-unit]').length===4)
clickUnit('data-management')
check(document.querySelectorAll('[data-unit]').length===U['data-management'].members.length)
const labels=Array.from(document.querySelectorAll('#sky text'),t=>t.getBoundingClientRect())
for(const [i,a] of labels.entries()) {
  check(a.width>0 && a.height>0)
  for(const b of labels.slice(i+1))
    check(a.right<=b.left||a.left>=b.right||a.bottom<=b.top||a.top>=b.bottom)
}
for(const id of ['dbms','vector-databases','qdrant']) clickUnit(id)
check(document.querySelector('#panel').textContent.includes('HNSW'))
search('GIN','gin')
search('GIN','pg-gin')
search('B+ Tree','b-plus-tree')
search('MVCC','mvcc')
search('SCD','scd')
document.getElementById('home').click()
for(const id of ['ir','ir-score','probabilistic-relevance','SU048','bm25f']) clickUnit(id)
check(document.querySelector('#panel').textContent.includes('字段'))
document.getElementById('back').click()
check(document.querySelector('[data-unit="binary-independence"]'))
search('MaxSim','colbert')
search('Trie','trie')
search('仅编码器型','encoder-transformer')
search('HNSW','SU050')
document.getElementById('home').click()
check(document.querySelectorAll('[data-unit]').length===4)
document.body.setAttribute('data-test','passed')
</script>"""
with TemporaryDirectory() as temp:
    html = Path(temp) / 'check.html'
    html.write_text(page.replace('</html>', test+'</html>'), encoding='utf8')
    result = subprocess.run([
        r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
        '--headless=new', '--window-size=1440,900', '--force-prefers-reduced-motion',
        '--disable-gpu', '--no-first-run', '--disable-background-networking',
        '--user-data-dir='+str(Path(temp)/'profile'), '--dump-dom', html.as_uri()
    ], capture_output=True, timeout=35, check=True)
    assert b'<body data-test="passed"' in result.stdout, result.stderr[-500:]
    print('PASS Edge: home, Qdrant, BM25F, back, nine searches, return')
