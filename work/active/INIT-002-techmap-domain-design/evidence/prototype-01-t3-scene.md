# Universe 原型 01 · T3 3D 场景 demo 证据

> 后续 T3.1 已补层级聚合；当前可见性行为以 [T3.1 证据](prototype-01-t31-aggregation.md) 为准。本文保留 T3 场景内核的走查记录。

| 项目 | 内容 |
|---|---|
| 日期 | 2026-12-07 |
| 分支 | `feature/INIT-002-universe-prototype-01` |
| 基线 | `develop` `ef45121`；T1 `317cda4`；T2 `a10239a` |
| 阶段 | T3 DONE（仅 demo）；T4–T6 未开始；样本仍全部为 `candidate` |
| 环境 | Windows；Python 3.13.5；Node v24.22.1；Headless Edge + SwiftShader；1440×900 |

## 1. 依赖

| 项目 | 内容 |
|---|---|
| Package | `three@0.187.0` |
| License | MIT（`vendor/three/LICENSE`） |
| Tarball SHA-256 | `ff540832ded0cfe919764d24a3d88f3e2a05f23303f876423e4f893841e90728` |
| 本地文件 | `three.module.js`（644 KB）、`three.core.js`（1.5 MB）、`OrbitControls.js`（40 KB） |
| 来源 | npm registry tarball；未使用 CDN |
| 记录 | `prototypes/universe-01/vendor/three/VERSION.md` |

## 2. 命令

数据校验：

```bash
node prototypes/universe-01/scripts/validate-data.mjs
```

结果：PASS；12 区域 / 8 实体 / 3 关系 / 1 卡片；0 个已审核对象。警告仍为三个宏观空区域与 `entity-pytorch` 直接锚定 AI，属于待审核项。

本地服务：

```bash
python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01
```

3D demo：`http://127.0.0.1:5173/index.html`

视觉证据说明：Qoder in-app 浏览器当时 `visibilityState=hidden`，截图不可用；改用本地 Headless Edge（SwiftShader WebGL）+ CDP 实际操作和截图。页面本身仍是同一套静态代码。

## 3. 实际检查结果

| 状态 | 结果 |
|---|---|
| 页面加载 | `window.__universeDemo` 出现；场景 canvas 存在；loading 隐藏；无页面错误 |
| 控制台 | 无消息、无异常 |
| 概览尺度 | `宇宙`；相机距离 1049.3；23 个标签中显示 6 个（仅顶层区域） |
| 放大尺度 | `区域`；相机距离 577.1；显示 6 个子区域标签 |
| 实际鼠标点击 BERT | 通过 CDP 在 BERT 投影坐标点击；选中 `entity-bert`；相机聚焦；详情面板出现 |
| 实体详情 | BERT：模型性质、锚点 NLP、定义、两条直接关系（Transformer 架构采用、PyTorch 可选实现） |
| 关系详情 | `采用编码器结构`：Association、BERT → Transformer、成立范围、必要性、说明、Q05 审核备注 |
| 区域详情 | 计算机视觉：核心问题、父区域、维度、纳入/排除边界、子区域 |
| 语义尺度 | 概览→宇宙；放大→区域；选中实体/关系→实体；选中区域→区域 |

### 状态摘要

```json
{
  "overview": { "scale": "宇宙", "cameraDistance": 1049.3, "visibleLabels": 6, "selected": null },
  "clickBert": { "scale": "实体", "cameraDistance": 645.8, "visibleLabels": 11, "selected": { "kind": "entity", "id": "entity-bert" } },
  "zoom": { "scale": "区域", "cameraDistance": 577.1, "visibleLabels": 6, "selected": null },
  "relation": { "scale": "实体", "cameraDistance": 670.7, "visibleLabels": 9, "selected": { "kind": "relation", "id": "relation-bert-uses-transformer" } },
  "region": { "scale": "区域", "cameraDistance": 520, "visibleLabels": 3, "selected": { "kind": "region", "id": "region-cv" } }
}
```

## 4. 截图

- [3D 概览](prototype-01-t3-overview-cdp.png)
- [实际点击 BERT](prototype-01-t3-click-bert.png)
- [放大到区域尺度](prototype-01-t3-zoomed.png)
- [BERT 实体详情](prototype-01-t3-entity-bert.png)
- [BERT → Transformer 关系详情](prototype-01-t3-relation.png)
- [计算机视觉区域详情](prototype-01-t3-region-cv.png)

## 5. 已验证与未验证

**已验证（T3 demo）**

- 固定 `layout.json` 坐标；筛选/选中不重排。
- Three.js 轨道相机：旋转、缩放、平移。
- 区域层级虚线、实体形状（模型/架构/框架/语言）、关系箭头与谓词标签。
- 语义尺度：宇宙（顶层区域）→ 区域（子区域）→ 实体（实体/关系）。
- 实际鼠标点选实体并聚焦；详情面板显示实体、关系、区域语义与审核备注。
- 候选预览边界：页面明确标注全部为 candidate。

**未验证 / 未实现（T4–T6）**

- 搜索、RAG 卡片、关系家族筛选、显隐连线、跨域跳转与返回栈。
- 三条路径的正式浏览器验收；V01–V07 用户测试。
- 已审核模式入口（当前无 approved 样本）。
- 3D 相对 2D 的认知收益（V07）；生产性能、可维护性、正式技术栈。

## 6. 已知限制

- 样本只有 20 个节点，画面稀疏；这是为了验证交互而非展示知识规模。
- AI 簇较密，标签在部分视角仍可能重叠；后续可做标签避让或按需展开。
- 区域聚焦时相机可能靠近其他节点，导致个别节点视觉偏大；已用固定距离和标签缩放缓解，但未做碰撞规避。
- 当前只支持候选预览；T4 才加入搜索、卡片、筛选和返回。
