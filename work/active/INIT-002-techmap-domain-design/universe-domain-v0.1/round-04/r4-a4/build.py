"""仅抽取 R4-A3 的候选子集，保留原 ID 和来源。"""
from pathlib import Path
import json

base = Path(__file__).resolve().parent


def read(path):
    return (base / path).read_text(encoding='utf8')


def save(file, content):
    (base / file).write_text(content+'\n', encoding='utf8', newline='\n')


def build():
    pool = json.loads(read('../r4-a3/navigation.json'))['navigation']
    by_id = {u['id']: u for u in pool}
    # 坐标只在全景使用。y 表示支撑范围假设，z 仅用于取景。
    positions = {
        'ir': [-3, 2, -.55], 'ml': [0, 2.45, .85], 'computer-vision': [3, 2, -.25],
        'data-structures': [-3.2, .05, .7], 'search': [-.65, -.12, -.7],
        'opt': [2.35, .1, .55], 'macro-math': [0, -2, .15],
    }
    label = dict(SU016='CNN', SU017='RNN', SU018='LSTM', SU019='Transformer 原型',
                 SU050='HNSW', SU029='BFS', SU030='DFS', SU031='UCS', SU011='SGD',
                 SU010='梯度下降', SU051='目标检测', SU052='语义分割', SU046='倒排索引',
                 SU040='贝叶斯定理', svd='SVD', eigendecomposition='特征分解',
                 gaussian='高斯分布', bernoulli='伯努利分布', categorical='类别分布',
                 mrr='MRR', gcn='GCN', agglomerative='凝聚聚类')
    label.update({'macro-math':'数学与统计基础','linear-algebra':'线性代数','probability':'概率论',
                  'calculus':'微分学','binary-search-tree':'二叉搜索树','image-classification':'图像分类',
                  'instance-segmentation':'实例分割','mean-average-precision':'mAP',
                  'encoder-transformer':'仅编码器','decoder-transformer':'仅解码器',
                  'spectral-clustering':'谱聚类','greedy-search':'贪心最佳优先搜索',
                  'conditional-probability':'条件概率','random-variable':'随机变量'})
    label.update({'computer-vision':'计算机视觉','query-likelihood':'查询似然评分',
                  'stack':'栈','queue':'队列','priority-queue':'优先队列','binary-heap':'二叉堆',
                  'hash-table':'哈希表','vector':'向量','matrix':'矩阵','inner-product':'内积',
                  'matrix-product':'矩阵乘法','matrix-rank':'矩阵秩','expectation':'期望',
                  'variance':'方差','gradient':'梯度','jacobian':'雅可比矩阵','hessian':'海森矩阵',
                  'chain-rule':'链式法则','partial-derivative':'偏导数','quasi-newton':'拟牛顿方法'})
    parents, groups, rules = {}, {}, {}
    for line in read('groups.txt').splitlines():
        if not line or line.startswith('#'):
            continue
        i, members, why = line.split('|')
        assert i not in groups and why and len(members.split()) >= 2
        groups[i], rules[i] = members.split(), why
        for j in groups[i]:
            assert j not in parents and j not in positions, j
            parents[j] = i
    ids = list(positions) + list(parents)
    assert set(groups) <= set(ids)
    units = {}
    for i in ids:
        u = by_id[i]
        assert u['proposedPath'] and u['sourceIds']
        path = [i]
        while path[0] in parents:
            p = parents[path[0]]
            assert p not in path
            path.insert(0,p)
        assert path[0] in positions
        units[i] = dict(id=i, name=u['name'], label=label.get(i,u['name'].split('（')[0]),
                        aliases=u['aliases'] or [], summary=u['summary'], sourceIds=u['sourceIds'],
                        path=path, previousPath=u['proposedPath'], members=groups.get(i,[]),
                        rule=rules.get(i), status='试放待审')
    sources = json.loads(read('../r4-a2/structure.json'))['sources']
    used = {k for u in units.values() for k in u['sourceIds']}
    refs = {s['id']:s['url'] for s in sources if s['id'] in used}
    assert set(refs) == used
    obj = dict(positions=positions, units=units, sources=refs)
    save('structure.json', json.dumps(obj, ensure_ascii=False, indent=2))
    page = read('space.template.html').replace('__DATA__',json.dumps(obj,ensure_ascii=False).replace('<',r'\u003c'))
    save('space.html',page)
    print(len(units),len(groups),len(positions),len(pool)-len(units))
    print([i for i,u in units.items() if u['path'][-2:-1] != u['previousPath'][-2:-1]])


if __name__ == '__main__':
    build()
