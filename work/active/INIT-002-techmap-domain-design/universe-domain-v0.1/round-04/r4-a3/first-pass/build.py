from pathlib import Path
import json
from hashlib import sha256

HERE = Path(__file__).resolve().parent
snapshot = (HERE.parent.parent / 'r4-a2/structure.json').read_bytes()
data = json.loads(snapshot)
units = {u['id']: u for u in data['units']}
roots = data['roots']
assert len(units) == len(data['units']) == 347
old = {}
for i, u in units.items():
    for child in (u.get('aggregation') or {}).get('memberIds', []):
        assert child in units and child not in old
        old[child] = i
assert set(units) - old.keys() == set(roots + data['sharedUnits'])

# 仅覆盖默认导航，原始成员陈述与事实留在快照，不能把旧 memberIds 当成新位置。
boundaries = {
    'math': '共享基础入口。数值方法及其工具可进入，调用矩阵运算的框架不直接纳入。复核数值计算是否应独立。',
    'algorithms': '暂保留组合导航。以抽象求解、复杂度和数据组织为主，不吸收所有使用算法的系统。',
    'hardware': '以物理计算组织为界，使用 GPU 的训练过程不属于处理器架构。',
    'programs': '收窄至语言定义、编译解释及语言运行时。以编译器为正例，排除仅执行领域模型的框架。待建代表成员，允许空入口。',
    'os': '按系统资源管理和隔离审查。语言运行时不能仅因管理内存而纳入，平台一词待收窄。',
    'network': '协议通信与互联。跨机协调训练不因传输数据成为通信协议。',
    'parallel': '协同计算与状态协调。分布式训练的专用机制与通用并行原语需拆开复核，暂留原路径。',
    'data': '数据管理与信息检索暂作组合导航。检索不从属于数据库。知识图谱与语义网需比较知识表示视角。',
    'software': '软件构建、演进与质量。不能因为可安装或用于开发就接收全部工具库。',
    'ai': '学习、推理等技术体系与专用方法。排除通用数组库。RAG、Agent 的永久聚合资格仍待审。',
    'graphics': '图形生成与可视表达。目标检测以理解图像为主，不靠输入图像判归属。',
    'hci': '人与系统交互的设计与评价。拥有用户界面不足以归入。',
    'security': '保护与隐私机制。使用身份验证的普通应用不整体纳入。',
}
macro = {'macro-' + k: v for k, v in boundaries.items()}
assert set(macro) == set(roots)
names = {i: u['name'] for i, u in units.items()}
names['macro-programs'] = '编程语言与语言实现'
new = 'ml-frameworks'
names[new] = '机器学习框架'
# 每个判断分别给出默认直系上级、成员依据及相邻反例。None 不生成新的宇宙入口。
changes = {
    'engineering': (None, '撤出默认导航，保留历史身份及协作观察候选', '共同参与模型计算不足以让 NumPy 与模型交换格式获得共同技术身份。'),
    new: ('ml', '新增类别候选，比较提供模型构建、求导及训练执行能力的通用学习框架', '纯数组库和只负责执行的运行时不凭某一能力纳入。'),
    'tensorflow': (new, '按框架职责比较模型构建、训练和执行；保留平台范围', '提供 Python 接口不等于语言实现。接口说明待端点与来源齐备再连线。'),
    'pytorch': (new, '以张量、求导与模型训练组件构成学习框架', '使用编译后端不等于通用编译器。'),
    'jax': (None, '保留独立身份，比较数值计算与数组程序变换', '自动微分不足以判作完整训练框架，也不凭编译能力进入语言实现。'),
    'numpy': ('numerical-computation', '多维数组及数值运算的实现工具，暂沿共享数值计算体系定位', '不是数值算法本身。服务模型训练不意味着是学习框架。'),
    'hf-transformers': ('ml', '以预训练模型加载、使用与适配工具角色直接挂靠，暂不造单成员类别', '模型库区别于 Transformer 架构及通用训练框架。'),
    'onnx': ('ml', '模型表示与交换规范，暂按学习模型的技术体系角色定位', '不执行模型，不归入运行时。'),
    'onnx-runtime': ('ml', '模型计算图执行引擎，暂按专用工具定位', '执行引擎和推理过程不是同一身份，不作为 ONNX 的组成。'),
    'training-execution': ('ml', '限定为模型训练和推理两类过程，可比较参数是否更新', '排除框架及优化目录；不声称穷尽机器学习过程。'),
    'training-loop': ('training-execution', '保留参数更新过程，与推理对照', '前向计算本身不代表训练。'),
    'inference-execution': ('training-execution', '沿用给定参数进行预测或生成的原身份', '不再增设同义的模型推理父级，也不含规则推理。'),
    'kv-cache': ('inference-execution', '保留自回归注意力推理中的可选复用机制', '不是所有推理必有，不涵盖一般键值缓存。'),
    'execution-optimizations': (None, '训练精度与程序编译暂作比较视角，撤出默认导航', '共同改善效率不能证明成员属于同一处理环节。'),
    'mixed-precision': ('training-loop', '按训练计算的精度策略定位，保留数值计算联系', '可选策略，不能推断所有训练均依赖混合精度。'),
    'torch-compile': (None, '暂作 PyTorch 内部能力候选，保留原 ID 等待独立准入复核', '单个 API 不直接代表模型编译体系。'),
}
def path(i, parents):
    chain = []
    while i is not None:
        assert i in names and i not in chain, i
        chain.append(i)
        i = parents.get(i)
    return chain[::-1]

assert {i for i in units if 'engineering' in path(i, old)} == changes.keys() - {new}
parent = dict(old)
for i, (p, _, _) in changes.items():
    if p is None:
        parent.pop(i)
    else:
        parent[i] = p
paths = {i: path(i, parent) for i in names}
deferred = {i for i, (p, _, _) in changes.items() if p is None} | set(data['sharedUnits'])
assert {i for i, v in paths.items() if v[0] not in roots} == deferred
assert all(i not in parent for i in roots)
assert paths['tensorflow'] == ['macro-ai', 'ml', new, 'tensorflow']
assert paths['numpy'] == ['macro-math', 'numerical-computation', 'numpy']
assert paths['kv-cache'][-3:] == ['training-execution','inference-execution','kv-cache']
assert not any(p == 'macro-programs' for p in parent.values())
assert len({f['id'] for f in data['relations']}) == 269
assert all(f['source'] in units and f['target'] in units for f in data['relations'])
sources = {s['id']: s['url'] for s in data['sources']}
rows = []
for i, name in names.items():
    ids = units[i]['sourceIds'] if i in units else ['PTAD','TFAD']
    rows.append(dict(id=i, name=name, oldPath=path(i, old) if i in units else [],
                     proposedPath=[] if i in deferred else paths[i],
                     review='待用户审核' if i in changes or i in macro else '沿用未复核',
                     basis=changes[i][1] if i in changes else macro.get(i),
                     counterexample=changes[i][2] if i in changes else None,
                     sourceIds=ids))
assert len(set(names) - set(units)) == 1
assert all(set(row['sourceIds']) <= sources.keys() for row in rows)
assert all(paths[node] == chain[:k+1] for chain in paths.values()
           for k, node in enumerate(chain))
output = dict(status='proposal', source='../../r4-a2/structure.json', sha256=sha256(snapshot).hexdigest(),
              navigation=rows, deferred=sorted(deferred), macroChecks=macro,
              frameworkEvidence=['https://www.tensorflow.org/', 'https://pytorch.org/'])
(HERE / 'navigation.json').write_text(json.dumps(output, ensure_ascii=False, indent=2)+'\n',
                                     encoding='utf8', newline='\n')

lines = ['# R4-A3 · 默认位置重构首批审核', '',
         'D031 已确认流程。以下所有位置与准入均待审核。覆盖 13 个入口的边界初筛、原工具分支 15 个身份和一个新类别提案。其余路径仅作结构检查。',
         '', '以 [A2](../../r4-a2/structure.json) 为身份及 269 条事实来源。[导航提案](navigation.json)按 ID 引用。空路径表示未定位，根仅有自身。运行 python build.py 从只读快照重新生成。', '',
         '## 优先审核', '',
         '1. 是否将原“程序语言与程序执行”收窄为“编程语言与语言实现”，暂不填入示例成员？',
         '2. 是否撤出两个宽泛目录，保留训练与推理的过程对照？工具、规范和过程在机器学习下承担不同角色，关闭连线时仍需显示角色。',
         '3. 是否接受机器学习框架类别？[TensorFlow](https://www.tensorflow.org/) 与 [PyTorch](https://pytorch.org/) 的技术能力提供依据。该类别用于比较两者，平台完整边界及位置由项目审核。',
         '', '## 逐项复核', '',
         '旧路径共同前缀为“程序语言与程序执行”。技术定义与来源沿用快照。宏观选择是提案，来源不直接裁决位置。', '',
         '| 身份 | 旧直接上级 | 拟定完整路径 | 准入与角色 | 备选或排除依据 | 技术证据 |',
         '|---|---|---|---|---|---|']
for i, (_, why, exclude) in changes.items():
    prev = units[old[i]]['name'] if i in old else '新增'
    route = ' → '.join(names[j] for j in paths[i]) if i not in deferred else '暂不定位'
    refs = units[i]['sourceIds'] if i in units else ['PTAD','TFAD']
    links = ' '.join(f'[{s}]({sources[s]})' for s in refs)
    lines.append(f'| {names[i]} | {prev} | {route} | {why} | {exclude} | {links} |')
lines += ['', '## 宏观边界初筛', '']
for i in roots:
    lines.append(f"- **{names[i]}**　{macro[i]}")
lines += ['', '## 回归与后续', '',
          '已检查身份、原分支覆盖、根、引用、默认路径唯一无环、未定位集合及代表路径。A2 保留 Ranking 未定，本批新增四个暂不定位对象。旧事实仍从 A2 引用，例 R065 与 R190 仍指向自动微分和训练循环。无 Python 端点，不新增接口边。',
          '', '下批先查分布式训练、概率图模型、知识图谱与语义网，再核查 RAG 角色集合、Agent、数值计算的宏观上级。重点比较专用技术与通用机制，避免将临时直挂永久化。审核通过前不替换 A2 空间页。']
(HERE / 'README.md').write_text('\n'.join(lines)+'\n', encoding='utf8', newline='\n')
print(len(rows), len(changes), len(deferred), 'pending review')
