"""用增量目录替换 A4 的数据结构分支，不改变其他默认位置。"""
from pathlib import Path
import json

here = Path(__file__).resolve().parent
a4 = here.parent / 'r4-a4'


def read(path):
    return path.read_text(encoding='utf8')


def save(name, s):
    (here / name).write_text(s + '\n', encoding='utf8', newline='\n')


def build():
    space = json.loads(read(a4 / 'structure.json'))
    units = space['units']
    old = {u['id']: u for u in json.loads(read(here.parent / 'r4-a3/navigation.json'))['navigation']}
    refs = json.loads(read(here / 'sources.json'))
    root = 'data-structures'
    branch = {}
    aliases = {'binary-search-tree':['BST','二叉查找树'], 'hash-table':['哈希表'],
               'dictionary-adt':['Map','映射'], 'trie':['字典树'], 'adt':['ADT'],
               'b-plus-tree':['B+ tree','B+树'], 'red-black-tree':['RB Tree'],
               'heap-family':['堆','heap'], 'balanced-bst':['平衡BST']}
    for line in read(here / 'units.txt').splitlines():
        i, parent, label, key, kind, summary, rule = line.split('|')
        assert i not in branch and (i not in units or units[i]['path'][0] == root)
        assert (parent == '-' and i == root) or parent in branch
        previous = old.get(i, {})
        path = [i] if i == root else branch[parent]['path'] + [i]
        if i != root:
            branch[parent]['members'].append(i)
        ids = ['NIST · '+key]
        if i == 'singly-linked-list':
            ids.append('ODS §3.1')
        if i == 'graph-representation':
            ids.append('NIST · adjacency-matrix representation')
        if i in (root,'adt','heap-family','linked-list'):
            ids.append('ODS 目录')
        assert all(k in refs for k in ids)
        item = dict(id=i, name=previous.get('name',label), label=label,
                    aliases=list(dict.fromkeys([key,*previous.get('aliases',[]),*aliases.get(i,[])])),
                    path=path, members=[], kind=kind, summary=summary, rule=rule or None,
                    previousPath=previous.get('proposedPath', []), sourceIds=ids,
                    origin='复用' if i in old else '新增', status='候选待审')
        branch[i]=item
    assert all(i in branch for i,u in units.items() if u['path'][0]==root)
    assert all((len(u['members']) >= (1 if u['id']=='multiway-search-tree' else 2) if u['rule'] else not u['members']) for u in branch.values())
    units.update(branch)
    space['sources'].update(refs)
    stats = dict(count=len(branch), reused=len(old.keys() & branch.keys()),
                 groups=sum(bool(u['members']) for u in branch.values()), total=len(units))
    save('branch.json',json.dumps(dict(stats=stats,units=branch,sources=refs),ensure_ascii=False,indent=2))
    save('structure.json',json.dumps(space,ensure_ascii=False,indent=2))
    html = read(a4 / 'space.template.html')
    assert html.count('R4-A4') == 1 and html.rstrip().endswith('enter(null);\n</script></html>')
    html = html.replace('x=Math.cos(a)*.30;y=Math.sin(a)*.305;', 'if(n>1){x=Math.cos(a)*.30;y=Math.sin(a)*.305}else{x=0;y=0}')
    html = html.replace('基础空间 01','数据结构 · 01').replace('R4-A4','R4-A5')

    html = html.replace("'<hr><b>'+(u.members", """(u.kind?'<p class="muted">'+esc(u.kind)+' · '+esc(u.origin)+' · 待审</p>':'')+
 '<hr><b>'+(u.members""")
    html = html.replace('esc(u.name)', "esc(u.name.includes(u.label)?u.name:u.label+' · '+u.name)")
    html = html.replace("if(isGroup)el('text'", "if(isGroup||U[i].kind)el('text'").replace(
        "textContent=kids(i).length+' 个成员'", "textContent=isGroup?kids(i).length+' 个成员':U[i].kind")
    html = html.replace('resize();enter(null);',"resize();enter('data-structures');")
    html = html.replace("kids(i).length+' 项 ›':'定位'", "kids(i).length+' 项 ›':U[i].kind||'定位'")
    save('space.html',html.replace('__DATA__',json.dumps(space,ensure_ascii=False).replace('<',r'\u003c')))
    print(stats)


if __name__ == '__main__':
    build()
