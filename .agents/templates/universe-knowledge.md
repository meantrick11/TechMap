# Universe 局部建设批次 · 候选

为[建设 Workflow](../workflows/universe-knowledge/WORKFLOW.md)提供交付约定。研究与决定分开，不把下列字段当成产品数据库。完整 L3 候选在工作项新目录生成；仅调研按授权裁剪。

组织试验附一条从整体到局部的路径。记录“本层问题 / 预期区分与误答 /  选用表达及备选损失 / 暂缓内容 / 下一层为何改变或沿用 / 复验结果”。注明是否见过样板，分别记录程序检查、Agent 走查和用户判断。

## README.md
涉及分区和跨域归属时，用下表替代重复的逐组说明。补一句说明继续向外扩展为何无助于本轮任务。

| 上级问题与同级依据 | 名称来源、成员与反例 | 替代方案、去标题和去点击层的损失 | 实体或阅读标题、空间朝向 | 扩充试验、验证范围与待审决定 |
|---|---|---|---|---|


- 目标、范围、独立问题、资料支持与未知、是否受到原库存提示、相邻反例、停止条件。
- 逐组依据与另一种组织方式，复用、新增、迁移及暂缓，关系条件、空间与回退。记录至少一个可复验误读。
- 复验路径、保留题结果、失败修正、C1–C5 证据、人测状态、要用户判断的少量取舍。

## 可执行最小契约

先写 research.json。source 引用 sources 的键。另在研究笔记记录资料的具体支持位置。
```json
{"domain":"对象","depth":"L3","goal":"可检验任务","contrast":"相邻反例","sources":{"S":"出处"},"findings":[{"id":"q1","topic":"研究发现","source":"S","question":"用户要区分什么？","required":true}]}
```

后写 answers.json。同 ID 一次处置。covered 与 partial 需证据。deferred、gap、partial 仅限非必要项，理由写清重审条件。
```json
[{"id":"q1","status":"covered","reason":"为什么足以支持任务","evidence":[{"type":"card","id":"对象ID","quote":"可在候选卡片核对的原文"}]}]
```
其他证据类型有 entity（id）、group（id 与直接 children 数组）、edge（id、a、b、v）、observation（已有路线或语言 id）。引用核对无法证明解释充分。保留候选生成脚本、universe.json、可复验记录及 index.html。不要修改参照。

## 从仓库根目录运行（PowerShell）

```powershell
$batch = 'work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-04/本批目录'
$tools = '.agents/skills/techmap-knowledge/scripts'
node "$tools/audit.mjs" $batch --seal
# 在新目录写入候选和处置。基准为同级 universe-v0.1/universe.json
node "$tools/audit.mjs" $batch
node "$tools/preview.mjs" $batch 目标实体ID
```

seal 只写一次。preview 复用当前 v0.1 及其 25 个根和区域，适合局部内容增量，若修改导航、主题或旧导览引用须同步适配。可选 exercise.js 为经审阅的本地脚本，定义 exercise(id) 返回卡片附加 HTML，不接入外部代码。页面打开后验目标、上下层、搜索、关系、返回、旧入口和窄屏。工具只生成候选，禁止原地覆盖基准。
