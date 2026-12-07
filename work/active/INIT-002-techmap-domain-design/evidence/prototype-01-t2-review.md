# Universe 原型 01 · T2 样本与审核页证据

| 项目 | 内容 |
|---|---|
| 日期 | 2026-12-07 |
| 分支 | `feature/INIT-002-universe-prototype-01` |
| 基线 | `develop` `ef45121`；T1 提交 `317cda4` |
| 环境 | Windows；Python 3.13.5；browser-use（Chromium） |
| 阶段 | T2 DONE；T3–T6 未开始；样本尚未获用户审核 |

## 1. 数据校验

命令（仓库根目录）：

```bash
node prototypes/universe-01/scripts/validate-data.mjs
```

结果：

```text
Universe 原型 01 数据校验
{
  "regions": 12,
  "entities": 8,
  "relations": 3,
  "cards": 1,
  "approved": {
    "regions": 0,
    "entities": 0,
    "relations": 0,
    "cards": 0
  }
}

警告：
- 区域 region-systems 当前没有子区域或实体；如为宏观定位点请保留说明
- 区域 region-software-engineering 当前没有子区域或实体；如为宏观定位点请保留说明
- 区域 region-infrastructure 当前没有子区域或实体；如为宏观定位点请保留说明
- 实体 entity-pytorch 直接锚定在仍有子区域的 region-ai；请确认这是有意的外部入口

结果：PASS
```

警告解释：

- 三个空区域是任务单要求的宏观定位点，本轮不展开；不是结构错误。
- PyTorch 直接锚定在 AI 区域是候选判断：它是框架，不是能力问题域；需要用户审核是否另设 AI 工程问题域。

## 2. 本地服务与浏览器检查

启动命令：

```bash
python -m http.server 5173 --bind 127.0.0.1 --directory prototypes/universe-01
```

审核页：

```text
http://127.0.0.1:5173/review.html
```

实际检查（使用浏览器打开 `review.html?t=1` 避免旧页面缓存）：

| 检查项 | 结果 |
|---|---|
| 页面标题 | `Universe 原型 01 · 候选样本审核` |
| 数据加载完成 | `data-testid="review-ready"` 存在 |
| 顶部计数 | 区域 12、实体 8、关系 3、卡片 1、已审核模式可见 0 |
| 表格行数 | 区域 12、实体 8、关系 3、卡片 1 |
| 状态徽标 | 24 个候选、0 个已审核 |
| 控制台消息 | 无 |
| 页面错误 | 无 |
| `getVisibleGraph('candidate')` | 12 区域 / 8 实体 / 3 关系 / 1 卡片 |
| `getVisibleGraph('approved')` | 0 / 0 / 0 / 0（预期：尚无样本获批） |

截图：

![T2 审核页](prototype-01-t2-review.png)

## 3. 结论与未验证范围

已验证：

- 候选样本结构与引用完整，校验脚本通过。
- 审核页能从 `knowledge.json` 读取并渲染全部对象。
- 候选/已审核过滤函数在浏览器中可运行；已审核模式为空，符合当前无获批样本的状态。
- 页面只读，不提供编辑；审核意见需在对话中按 ID 反馈。

未验证（留给 T3–T6）：

- 3D 场景、点选、聚焦、关系连线、筛选、显隐、跨域跳转与返回。
- 三条路径的实际浏览器走查与视觉证据。
- 真实用户能否建立认知；本轮功能走查不等于用户验证。
- 渲染方案尚未确定。

## 4. 样本审核入口

请在对话中按 ID 反馈 `approved` 或 `rejected`。重点对象：

- `entity-pytorch`：AI 区域直接实体是否可接受。
- `relation-bert-uses-transformer`：`Association / 采用编码器结构` 是否足够（Q05）。
- `relation-pytorch-implements-bert`：必须保留“可选实现框架”的成立范围。
- `card-rag`：RAG 只做卡片，不建区域/实体，不产生关系线。
- `region-systems`、`region-software-engineering`、`region-infrastructure`：本轮只作宏观定位点。
