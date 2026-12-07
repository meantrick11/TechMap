# Universe 原型 01 · T3.1 聚合 demo 证据

| 项目 | 内容 |
|---|---|
| 日期 | 2026-12-07 |
| 分支 | `feature/INIT-002-universe-prototype-01` |
| 基线 | T3 提交 `b6b4c4e`；T3.1 提交见 git log |
| 范围 | 仅补 3D demo 的层级聚合；T4 搜索/卡片/筛选/跨域返回未实现 |
| 环境 | Windows；Python 3.13.5；Node v24.22.1；Headless Edge + SwiftShader；1440×900 |

## 1. 聚合契约

本轮按用户确认的规则实现：

1. 实体按 `anchorRegionId` 折叠进区域；低尺度不显示实体。
2. 宇宙层只显示顶层区域；每个区域是一个聚类。
3. 进入区域后，只显示该区域的**直接子区域**和**直接实体**；祖先和兄弟分支不展开。
4. 面包屑展示当前路径，可返回任意上层。
5. 跨聚类关系汇总到当前可见的最近聚类/实体，保留谓词和底层关系条数。
6. 区域包含只作导航投影，不改成分类关系；聚合只改可见性和聚类体量，不改变 `layout.json` 坐标、实体身份或默认锚点。

## 2. 命令与结果

聚合逻辑测试：

```bash
node prototypes/universe-01/scripts/test-aggregation.mjs
```

结果：PASS。

数据校验：

```bash
node prototypes/universe-01/scripts/validate-data.mjs
```

结果：PASS（保留三个宏观空区域与 PyTorch 直接锚定 AI 的审核警告）。

本地服务：

```bash
python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01
```

3D demo：`http://127.0.0.1:5173/index.html`

视觉证据：Qoder in-app 浏览器处于 hidden，使用 Headless Edge + CDP 实际操作；已关闭缓存，确保加载最新模块。

## 3. 实际操作与状态

| 操作 | 焦点/面包屑 | 可见区域 | 可见实体 | 汇总关系 | 结论 |
|---|---|---|---|---|---|
| 初始宇宙 | 宇宙 | 6 顶层聚类 | 0 | 运行依赖 1 条 | 实体和子区域全部折叠 |
| 实际点击“人工智能” | 宇宙 / 人工智能 | 9 | PyTorch | 采用编码器结构、可用于实现、运行依赖 | 进入 AI 才出现 ML/NLP/CV 与 PyTorch |
| 实际点击“机器学习” | 宇宙 / 人工智能 / 机器学习 | 8 | 0 | 采用编码器结构、运行依赖 | **Transformer 尚未出现** |
| 实际点击“深度学习” | 宇宙 / 人工智能 / 机器学习 / 深度学习 | 7 | Transformer | 采用编码器结构、运行依赖 | 进入 DL 才出现 Transformer |
| 实际点击 Transformer | 同上 | 7 | Transformer | 同上 | 实体详情可读 |
| 返回 AI 后实际点击“自然语言处理” | 宇宙 / 人工智能 / 自然语言处理 | 7 | BERT、LLM | 采用编码器结构、可用于实现、运行依赖 | BERT/LLM 只在 NLP 展开后出现 |
| 实际点击 BERT | 同上 | 7 | BERT、LLM | 同上 | 实体详情与直接关系可读 |
| 选择汇总线 | 同上 | 7 | BERT、LLM | 同上 | 面板列出底层具体关系 |
| 重置宇宙 | 宇宙 | 6 | 0 | 运行依赖 1 条 | 回到聚合初始状态 |

控制台：无消息、无异常。

## 4. 截图

- [宇宙：6 个顶层聚类，0 实体](prototype-01-t31-universe.png)
- [进入人工智能：ML/NLP/CV + PyTorch](prototype-01-t31-ai.png)
- [进入机器学习：只有深度学习聚类，无 Transformer](prototype-01-t31-ml.png)
- [进入深度学习：出现 Transformer](prototype-01-t31-dl.png)
- [Transformer 实体详情](prototype-01-t31-transformer.png)
- [进入自然语言处理：BERT / LLM](prototype-01-t31-nlp.png)
- [BERT 实体详情](prototype-01-t31-bert.png)
- [汇总线：采用编码器结构（底层 BERT → Transformer）](prototype-01-t31-summary.png)

## 5. 已验证与未验证

**已验证**

- 宇宙层不出现实体；实体按默认锚点折叠。
- 点击聚类下钻；面包屑返回；重置回宇宙。
- 进入机器学习时没有 Transformer；进入深度学习后才出现 Transformer。
- 进入自然语言处理后才出现 BERT/LLM；进入目标检测/图像分割后才出现 YOLO/SAM（聚合测试覆盖）。
- 跨聚类关系汇总为带谓词和条数的线；点线可查看底层关系。
- 不改变坐标、身份和默认锚点；区域包含仍是导航。

**未验证 / 未实现**

- T4 搜索、RAG 卡片、关系家族筛选、显隐连线、跨域跳转与返回栈。
- 三条路径正式走查；真实用户认知验证。
- 已审核模式入口。
- 标签在极端视角下仍可能拥挤；当前用优先级和 UI 遮挡避让，未做完整布局避让。

## 6. 文档缺口

当前 `docs/domain/` 已表达“默认锚点、区域可递归、语义缩放展开/折叠区域”，但没有把“实体低尺度折叠、进入区域才显示直接内容、跨层关系如何汇总”写成可执行规则。本轮先在工作项和原型实现中落地；是否将这条聚合契约正式回流 `docs/domain/observation-system.md` 或 `organization-system.md`，需要用户确认后再改权威文档。
