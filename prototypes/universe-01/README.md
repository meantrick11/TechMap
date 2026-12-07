# Universe 交互验证原型 01

> INIT-002 的纯前端实验原型，不是产品实现。当前完成 **T3/T3.1 聚合 demo**：固定布局、轨道相机、层级聚合、语义尺度、点选与详情面板。
> T4–T6（搜索、RAG 卡片、筛选、跨域返回、三条路径走查）尚未实现。本目录不写入 `docs/domain/`。

## 运行

在仓库根目录执行：

```bash
python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01
```

打开：

- 3D demo：`http://127.0.0.1:5173/`
- 样本审核：`http://127.0.0.1:5173/review.html`

无构建步骤；只绑定回环地址。Three.js 已本地内置，不使用 CDN。

## 当前可用：层级聚合

- 宇宙层只显示 6 个顶层聚类；实体和子区域全部折叠。
- 点击聚类进入内部：只显示该区域的直接子区域和直接实体。
- 面包屑返回任意上层；`重置视角` 回到宇宙。
- 聚合树按当前样本：
  - 人工智能 → 机器学习 / 自然语言处理 / 计算机视觉 + PyTorch；
  - 机器学习 → 深度学习 → Transformer；
  - 自然语言处理 → BERT / 大语言模型；
  - 计算机视觉 → 目标检测 → YOLO，图像分割 → SAM；
  - 数据技术 → 信息检索；编程语言 → Python。
- 跨聚类关系汇总为带谓词和条数的线，点线查看底层具体关系。
- 区域包含只作导航投影，不是分类或组成关系；聚合不改变坐标、身份或默认锚点。
- 暗色 3D 空间与轨道相机：左拖旋转、滚轮缩放、右拖平移。
- 实体形状区分：球=模型/概念、八面体=架构、方块=框架、环=语言。
- 全部对象标为 `candidate`；已审核模式尚未接入。

## 依赖

Three.js `0.187.0`，MIT，本地内置：

- `vendor/three/three.module.js`
- `vendor/three/three.core.js`
- `vendor/three/OrbitControls.js`
- `vendor/three/LICENSE`

版本、tarball SHA-256、文件大小和校验值见 [`vendor/three/VERSION.md`](vendor/three/VERSION.md)。

## 数据与审核

所有对象当前均为 `candidate`。审核时请在对话中按 ID 回复 `approved` 或 `rejected`；页面本身不提供编辑。

重点审核项：

| 对象 | 待确认内容 |
|---|---|
| `entity-pytorch` | 框架直接锚定在 AI 区域，是否应另设 AI 工程问题域 |
| `relation-bert-uses-transformer` | `Association / 采用编码器结构` 是否足以表达架构采用（Q05） |
| `relation-pytorch-implements-bert` | “可用于实现”必须保持“可选框架”，不能变成必需依赖 |
| `card-rag` | RAG 只做卡片入口，不建区域/实体；不得因卡片而画关系线 |
| `region-systems`、`region-software-engineering`、`region-infrastructure` | 本轮只作宏观定位点，暂不展开 |

数据边界：

- `candidate` 可进入候选预览；`approved` 才可进入面向目标用户的测试入口。
- 已审核模式会过滤未审区域/实体/关系/卡片；已审核关系两端必须已审核，已审核卡片入口必须已审核。
- RAG 不是区域或实体；具体向量数据库产品未进入本轮样本。

## 校验

```bash
node prototypes/universe-01/scripts/validate-data.mjs
node prototypes/universe-01/scripts/test-aggregation.mjs
```

`validate-data.mjs` 检查唯一 ID、区域树无环、实体锚点存在、关系字段完整、无泛化谓词、无悬空引用、已审核模式一致性、稳定坐标齐全，以及三条路径所需对象和关系覆盖。

`test-aggregation.mjs` 检查聚合可见性：宇宙层 6 聚类 / 0 实体；进入 AI 才有 PyTorch 和 ML/NLP/CV；进入机器学习没有 Transformer；进入深度学习才出现 Transformer；进入 NLP 才有 BERT/LLM；跨聚类关系按谓词汇总。

## 文件结构

```text
universe-01/
├─ index.html           # T3.1 聚合 demo
├─ review.html          # T2 候选样本审核
├─ demo.css             # 3D demo 样式
├─ styles.css           # 审核页样式
├─ js/
│  ├─ data.js           # 加载、索引、候选/已审核过滤
│  ├─ aggregation.js    # 区域树、聚合可见性、跨层关系汇总
│  ├─ review.js         # T2 审核页
│  ├─ scene.js          # Three.js 场景、相机、聚合、标签、拾取
│  └─ main.js           # 数据加载、面包屑、详情面板、尺度状态
├─ data/
│  ├─ knowledge.json    # 候选样本唯一内容源
│  └─ layout.json       # 稳定 3D 坐标
├─ vendor/three/        # 本地内置 Three.js 0.187.0
├─ scripts/
│  ├─ validate-data.mjs
│  └─ test-aggregation.mjs
└─ README.md
```

## 已知限制

- T4–T6 未实现：没有搜索、RAG 卡片、关系家族筛选、显隐连线、跨域跳转/返回栈。
- 样本全部为候选，尚无“已审核”数据；已审核模式为空是预期状态。
- 布局坐标是手工固定值；如需调整必须显式修改 `layout.json`，聚合只改可见性，不能在筛选时重排。
- 聚合只展开“当前区域的直接子区域/直接实体”，不展开兄弟分支；跨分支关系通过汇总线表达。
- 样本只有 20 个节点，画面较稀疏；标签用优先级和 UI 遮挡避让，极端视角仍可能拥挤。
- 功能走查通过不等于用户认知验证；真实用户测试尚未执行。
