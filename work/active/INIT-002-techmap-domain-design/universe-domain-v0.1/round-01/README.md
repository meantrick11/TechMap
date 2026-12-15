# Universe Domain v0.1 第一轮：知识单元建设

状态：已建设，待用户审核。领域内容批次，不是软件版本发布或生产数据模型。五轮计划依据 D023；本轮只完成第一轮的首批扩充，并同步记录明确聚合与关系。

## 直接审核

打开 [离线审核页面](review.html)。支持按标准名称、别名及 ID 搜索；点击名称查看定义、范围、来源、归属状态、关系与冲突。展开/塌缩保留同一身份。页面底部可检查基础体系、覆盖缺口、下一轮输入和延期候选。它复用 local-galaxies-01 的审核逻辑，数据扩充不会改变旧试验快照。

[structure.json](structure.json) 是本批唯一可编辑领域数据；[inventory-report.json](inventory-report.json) 是本批统计与未定归属索引；[数据验证记录](validation.json)、[浏览器操作记录](browser-checks.json) 和 [BERT审核截图](review-bert.png) 是工程检查证据。

## 已建设结果

| 项目 | 数量与范围 |
|---|---|
| 知识单元 | 140，包含24个可展开整体；不能把140全称作具体算法/模型数量 |
| 复用 | local-galaxies-01的52个身份全部保留；补入Seed的37个身份，共89项继承内容 |
| 本轮新增 | 51个单元，含2个局部聚合入口；新增对象来自家族、组成、基础或工具缺口 |
| 聚合 | 24个可展开单元，7个局部入口；未构建完整AI树 |
| 语义关系 | 86条，共25条继承、61条新增；均含谓词、方向、范围和来源 |
| 归属状态 | 41项selected、14项provisional、85项unresolved；其中7个是上级未定入口，78个是默认空间未定的单元 |
| 基础体系线索 | 5组：线性代数、概率统计、微分与求导、数值优化与计算、数据结构支撑 |
| 覆盖 | 17个方向分别列出单元ID与具体缺口；不是17个空间星系 |
| 后续事项 | 10项组织冲突、9个延期候选、4组下一轮输入 |

BERT、LoRA、ResNet、VAE、GAN、DDPM、原始YOLO、DQN、PPO、PyTorch、TensorFlow、JAX、Transformers库、ONNX等已建立明确身份与范围。基础单元有梯度、Hessian、链式法则、自动微分、SVD、条件概率、KL散度以及栈、队列、堆、邻接表等。没有为凑数量枚举模型版本或API。

延期的9个身份继续复用Seed编号，放在 `deferredCandidates`，没有变成主导空间的实体：RAG、Agent、NLP、Generative AI、Multimodal AI、Reasoning Model、Hugging Face、AI Application、AI Engineering。B类边界候选可先建库，仍保留原screening与scope，不因此获正式准入。

## 数据契约与维护

继承 `units / placements / relations / roots / sharedUnits / conflicts / sources`；ID不重编号，类型不等同空间分类。`sharedUnits` 在本批兼容表示共享或默认位置未定的单元，不能据此推断它们一定跨域。所有 `reviewStatus=pending`。

新增字段：

| 字段 | 用途 |
|---|---|
| units.aliases | 标准名称之外的必要名称，搜索复用同一身份 |
| units.origin / seedRef | 继承来源及原Seed编号 |
| units.scope / cognitiveValue | 身份边界、独立认知价值与审核理由 |
| units.evidence | 来源ID与标题/章节定位，明确支持定义和范围 |
| units.coverageTags | 覆盖核查标签，非最终空间位置 |
| units.candidateMemberships | 候选归属提议；当前默认导航以placements为准 |
| recordStatus | 已建库待审核，不等于正式批准 |
| relations.evidence | 技术关系的来源定位与成立范围 |
| foundationSystems | 已发现支撑体系及单元引用，不是基础层级 |
| coverage | 覆盖方向、现有单元及缺口 |
| nextRoundInputs | 第二轮聚合审核的具体单元与问题 |
| deferredCandidates | 延期研究，不作为当前空间节点 |
| provenance / evidenceLimitations | 继承路径、来源使用与验证范围限制 |

默认归属状态与知识审核状态独立；`selected`仅表示本批已采用的导航位置，`provisional`表示临时放置，`unresolved`保留位置空值。来源支持技术陈述，不自动证明组织提案。旧结构与Seed来源按既有研究复用；本轮定向核对新论文与官方文档，部分教材网页通过同站搜索索引交叉核对。所有来源均保留URL及定位，不声称每份继承来源都重新全文审阅。

修改JSON后执行：

```powershell
python -X utf8 work/active/INIT-002-techmap-domain-design/universe-domain-v0.1/round-01/build.py
```

生成器验证身份/名称重复、引用有效性、关系端点、聚合循环、来源引用及继承身份，然后从模板生成审核快照。若改变数量或覆盖，需同步本说明与inventory-report.json；页面本身直接从JSON生成，不手改页面内数据。

## 第二轮输入与已知缺口

第二轮先审7个已有入口的成员和依据；分清模型、架构和训练目标；审共享基础与框架的组织位置；限定生成与适配家族的聚合粒度。BERT采用编码器变体，不能被当作完整原始Transformer的组成；因子图与有向/无向模型并非互斥类别；工具库和模型交换规范也不能因为用于AI就强设同类。

当前还缺：系统化的策略梯度与探索、经典规划、图表示与对比学习、语音、学习排序/重排、检索评估、量化/蒸馏、分布式计算和推理运行时。已明确记录这些缺口，本轮不为填表强行补全。

## 验证边界

数据检查与8项浏览器检查通过，涵盖新增模型/工具的来源和关系、未定上级单元的递归展开、搜索、塌缩及覆盖元数据。未进行算法性能测试或用户认知实验。所有单元、聚合、关系仍待用户审核，v0.1第五轮尚未冻结。
