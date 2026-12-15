# Universe 原型 01 交互走查

日期：2026-12-07。工作目录：`prototypes/universe-01/`。这是本会话对旧原型的未提交改动记录。

## 范围与版本边界

本轮沿用现有分支修改 universe-01，实现宏观入口、逐层展开、概念卡片、关系详情、筛选显隐与历史返回。全部样本仍为候选。

期间 Qoder 在同一分支新增了 `prototypes/universe-02/`，最新提交为 `4343e59`。用户随后说明新版表现形式可接受，当前重点转为实体准入和聚合依据。后续讨论应以 [INIT-003](../../INIT-003-universe-concept-mvp/index.md) 为准。本轮未修改 universe-02，未合并、推送或覆盖其实现。

## 验证结果

- `validate-data.mjs`：PASS，17 区域、18 实体、10 关系、4 卡片、0 已审核；两个宏观空区域的提示符合薄覆盖说明。
- `test-aggregation.mjs`：PASS，覆盖下钻、跨域关系追溯、卡片不自动造线、主位置不变、祖先审核与引用隔离。
- `node --check` 检查 main.js、scene.js 通过；`git diff --check` 无空白错误。
- Ego 浏览器实际视口 1707×909；页面无横向溢出，错误提示未出现，读取的 CDP 事件缓冲为空。
- 浏览器实际执行 AI → 机器学习 → 神经网络架构：Transformer 仅在对应局部展开。
- 搜索 BERT；隐藏连线前后节点投影位置相同。筛选运行依赖时 BERT 无边，PyTorch 保留一条运行依赖。
- 点击编码器关系读取范围；跨域访问后返回 RAG，恢复卡片与相机投影位置。
- 已审核模式为空，搜索 RAG 无候选泄露。
- YOLO、SAM 的 Canvas 示意分别显示检测框与掩码；不是模型推理结果。
- 审核页计数与数据一致。一次检查脚本写错计数选择器而超时，随后通过页面快照及实际选择器读取确认；不是页面故障。

## 截图

- [宏观概览](prototype-01-interaction-overview.png)
- [AI 局部](prototype-01-interaction-ai.png)
- [模型与架构关系](prototype-01-interaction-bert.png)
- [RAG 解释视图](prototype-01-interaction-rag.png)
- [目标检测示意](prototype-01-interaction-yolo.png)

截图记录当时页面；最后对 GPT 的固定坐标作了一次避让调整，BERT 截图为该微调之前的版本。

## 内容依据与限制

RAG 的检索材料参与生成说明参考 [RAG 原论文](https://arxiv.org/abs/2005.11401)；BERT 的上下文表示说明参考 [BERT 原论文](https://arxiv.org/abs/1810.04805)；LoRA 参数高效适配说明参考 [LoRA 原论文](https://arxiv.org/abs/2106.09685)。这些来源不等于批准原型里的分类方案。

当前关系样本只有运行依赖与具体关联，不能证明五类关系充分。AI 分类、信息检索区域与实体的双重表示、LLM 类别身份等仍待准入评审。尚无真实用户认知验证、移动端验证或性能测试。
