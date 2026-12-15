# 08 · 数据可视化 L3 候选

[打开地图](index.html) · [参照](../universe-v0.1/index.html) · [研究问题](research.json) · [处置与证据](answers.json) · [实际变化与复验](verification.json)

本次试跑 [Universe Knowledge](../../../../../../.agents/workflows/universe-knowledge/WORKFLOW.md)。沿用 INIT-002 的 v0.1 数据，未改参照。覆盖目标限定为“小表的比较与关联”，未经人工采纳。上文已出现过原库存和同数据异图建议，本轮非盲。研究问题先写入文件，脚本完成后才固定摘要。下轮在查看库存前固定。

## 读者怎么试

1. 从[柱状图](start.png)找最多订单。丙站 70 单。柱子是标记，长度是通道。只看这张图，能知道哪站最慢吗？
2. 换到[看数量与耗时](compare.png)，横轴最右是丙，纵轴最高是丁站 27 分钟。两者不同。展开原始数据核对。不依赖颜色辨认站点。
3. 展开图表形式 → 散点图 → 技术联系，聚焦横纵位置与视觉通道。退出后找节点链接图，试问“订单和耗时能推断谁向谁运输吗？”不能，缺少站点之间的连接记录。此题为走查反例，答案已写入卡片，不能当独立人测。

## 研究、组织和审核

- **C1** [Munzner 目录](https://www.cs.ubc.ca/~tmm/vadbook/)第 2–5、7–14 章提供数据、任务、验证、标记与通道、网络、视图操作和规模等范围线索，仅据目录不推断实验效果。[Vega-Lite 编码说明](https://vega.github.io/vega-lite/docs/encoding.html)核对标记属性映射。[Wilke 数量比较](https://clauswilke.com/dataviz/visualizing-amounts.html)、[双变量关联](https://clauswilke.com/dataviz/visualizing-associations.html)及[颜色风险](https://clauswilke.com/dataviz/color-pitfalls.html)用于核对本例选择。四个站点是虚构数据。图表形式、空间布局及任务顺序为本轮建议。
- **C2** 原数据仅有散点图和节点链接图。原根卡片已提任务和通道，但用户无法对照标记与属性。10 项研究发现里 6 项必要问题有可核对证据，2 项部分承载，2 项暂缓。分布、时间序列、无障碍及多视图仍需补查。不会因完成这一问而宣称领域完整。
- **C3** 上层按“要判断什么、怎样编码、用哪种图”分成三个互补入口。若仅按图表类型扩列，无法解释同一字段可用不同通道。去掉图表形式又会把具体图例和设计概念并列。争议在于可视分析任务是否值得单独定位，可对照仅保留根卡片的版本。图形学的绘制、交互领域的测试保留原位。新增 6 项，原两图移入图表形式，保留 ID。四条事实区分编码、结构表示与测试场景。非本域的图与可用性测试复用。无其他坐标变更。
- **C4** 在本目录依次运行 `node build.mjs`、`node ../../../../../../.agents/skills/techmap-knowledge/scripts/preview.mjs . visualization`、`node verify.cjs <playwright-core绝对目录>`。preview 自动执行 audit。测试在副本上遗漏处置、暂缓必要项、抹掉卡片证据、反转关系方向、伪造直接成员，逐一验证失败。参照散列及实际差异见验证工具与记录。
- **C5** 地图可完成上述路径，自动检查两种图形、标签、跨区域联系、返回、检索、窄屏及原地图回归。初稿根卡片与读图说明重复，已去重。交互由本轮手写 exercise.js 提供，通用生成器仅负责装入地图。读者能否迁移到新问题仍待观察。回退直接切回 v0.1。
