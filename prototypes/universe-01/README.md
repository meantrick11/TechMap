# Universe 交互验证原型 01

> INIT-002 的纯前端实验原型，不是产品实现。当前处于 **T2 候选样本审核**：场景与交互（T3–T6）尚未实现。
> 本目录内容不写入 `docs/domain/`，不构成正式知识基线。

## 运行

在仓库根目录执行：

```bash
python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01
```

打开：

- 审核页：`http://127.0.0.1:5173/review.html`
- 原型入口：`http://127.0.0.1:5173/`（当前只显示 T2 状态）

无构建步骤、无第三方依赖，只绑定回环地址。

## 当前可验收内容

T2 只交付：

- `data/knowledge.json`：区域、实体、关系、搜索卡片的候选样本与审核状态。
- `data/layout.json`：手工固定的 3D 坐标；运行时不做力导向重排。
- `scripts/validate-data.mjs`：结构、引用、审核边界与三条路径覆盖校验。
- `review.html`：从同一份 `knowledge.json` 渲染审核清单。
- `index.html`：T2 阶段的简短入口说明。

T3–T6 才包含 3D 场景、搜索、卡片、关系筛选、跨域跳转与三条路径走查。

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

在仓库根目录执行：

```bash
node prototypes/universe-01/scripts/validate-data.mjs
```

校验内容包括：唯一 ID、区域树无环、实体锚点存在、关系字段完整、无泛化谓词、无悬空引用、已审核模式一致性、稳定坐标齐全，以及三条路径所需对象和关系覆盖。

## 文件结构

```text
universe-01/
├─ index.html
├─ review.html
├─ styles.css
├─ js/
│  ├─ data.js          # 加载、索引、候选/已审核过滤
│  └─ review.js        # T2 审核页渲染
├─ data/
│  ├─ knowledge.json   # 候选样本唯一内容源
│  └─ layout.json      # 稳定 3D 坐标
├─ scripts/
│  └─ validate-data.mjs
└─ README.md
```

## 已知限制

- T3–T6 未实现：没有 3D 场景、搜索入口、卡片面板、关系筛选或三条路径走查。
- 样本全部为候选，尚无“已审核”数据；已审核模式为空是预期状态。
- 布局坐标是手工占位，T3 实现后如需调整必须显式修改 `layout.json`，不能在筛选时重排。
- 3D 渲染方案尚未确定；T1–T2 不依赖该选型。
