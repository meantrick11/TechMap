# TechMap 旧版设计基线归并 — Discovery Record

**文档信息**

| 项目 | 内容 |
|---|---|
| Discovery / Work Item | INIT-001-techmap-baseline-adoption |
| 探索主题 | 旧版 TechMap 设计基线（V0.1）的接收、核对与归并 |
| 参与者 | 用户 / Agent |
| 状态 | Ready for Product Definition |
| Related Docs | `docs/product/vision.md`、`docs/domain/`、`docs/discovery/`、`docs/decisions/decision-log.md` |
| Last Updated | 2026-11-30 |

---

## 1. 探索目标与背景

### 1.1 初始想法/问题

用户提供 TechMap 旧版设计基线 V0.1（2026-11-29，11 个 Markdown 文件），需要在保留已有认知的前提下，与 ADR-001 建立的 AI-Native 执行基线适配。

### 1.2 动机与背景

- TechMap 仓库于 2026-11-30 采用 AI-Native Project Template v0.2.0（ADR-001），当时产品、领域、架构均为空。
- 旧基线已包含产品愿景、领域概念模型、待决问题、验证计划和 12 项设计决定，是当前唯一已形成的项目认知。
- ADR-001 曾将“直接复制旧 TechMap 文档”列为未采用替代方案；本次只归并内容，不改变执行体系（ADR-002）。

### 1.3 本次探索目标

- 核对旧基线内容、状态与证据强度。
- 按 `docs/` 归属归并长期认知，保留“共识/暂定/待决”原始状态。
- 确定项目当前阶段与 Product Definition 入口。

### 1.4 非目标/暂不探索

- 不选定技术栈、系统架构或数据库。
- 不重写旧基线的产品/领域结论。
- 不把未经验证的设计判断升级为已验证事实。

---

## 2. 问题框定与范围

### 2.1 问题框定

如何把旧基线的长期认知低成本、可追溯地并入新执行体系，并明确下一步工作起点。

### 2.2 目标用户/场景（暂定）

| 用户/角色 | 场景 | 当前需求/痛点 | 证据状态 |
|---|---|---|---|
| 技术学习者/开发者 | 仅听说 Agent、RAG 等名词，缺少技术全局位置感 | 需要多尺度、可探索的技术认知地图 | 推断（来自 `vision.md`） |

### 2.3 替代方向与跨领域参考

旧基线已选择“宇宙式空间组织”方向；未开展竞品或替代方案研究。

---

## 3. 事实、假设与来源

### 3.1 事实与假设

| ID | 类型 | 内容 | 来源/依据 | 证据状态 | 适用范围/限制 |
|---|---|---|---|---|---|
| F-001 | 事实 | 旧基线共 11 个 Markdown 文件，无代码、架构或技术选型 | S-001 | 已确认 | 文件清单与哈希见 3.2 |
| F-002 | 事实 | 旧基线自述阶段为 Idea Discovery / 领域概念设计，文档基线 V0.1 | S-001 | 已确认 | 旧语境；新体系判定见 `index.md` |
| H-001 | 假设 | 三维宇宙式探索相对二维有认知收益 | `vision.md`、`observation-system.md` | 未验证 | 需 2D/3D 对照任务（V07） |
| H-002 | 假设 | “全局认知优先”可区别于教程站或单一路线图 | `vision.md` | 未验证 | 需用户认知任务验证 |

### 3.2 来源索引

| Source ID | 来源/链接 | 类型 | 访问日期 | 关键结论 | 可信度/限制 |
|---|---|---|---|---|---|
| S-001 | `C:\Users\lenovo\Downloads\TechMap-initial-docs\TechMap`（11 文件） | 用户提供的既有设计文档 | 2026-11-30 | 愿景、领域概念、待决、验证、决定 | 设计判断，无用户或市场证据 |

**文件哈希（SHA256）**

```text
8748dacbfbb68e67898a6a9fc8c580cbb2bdb130310e5e9a827904ba841be0e7  README.md
4bbb0350a5e19ca4f334564bf9a6be9f4dad3c78d19c7ce87609bb85bdf23e60  AGENTS.md
ad1ed8c9b2a036feaa55dc134f795ef610c417a9922d42552e027627db683cf2  docs/README.md
e4c0daf2697e66c36335cb2be8b1bbb67dd17f20aecf02f6a442a5da6a941659  docs/product/vision.md
3f540066be2ed5831a769c803b94ec4da3c4bd81d5d619e40e938018d59b764c  docs/domain/universe-model.md
2c86f23a9c01bc5d9edc14eb71259123dda64072884b71f25c1f6626ffedc80f  docs/domain/entity-system.md
eab13398397bdb186bd079ff19db974e02e0582582716312f2244e63ef5eb12e  docs/domain/organization-system.md
ae97de3e969ec298739bbd6a92d89e67c8e0576e3370a4fa74a9f95b05caf0d0  docs/domain/observation-system.md
5cf40ef9f030c7c96836c94f9a40a663d79223459e0b15f92b250075f84718df  docs/discovery/open-questions.md
9530a85a7ab7e77c0ecac75c7041a2780731b700a2c8c344e4f7f9569a7d3ac5  docs/discovery/validation-plan.md
0ddecc8834a7055f9a4dfabd412a5096e06157ce2bc6c7f2bff5cc210eb78fc1  docs/decisions/decision-log.md
```

### 3.3 反证与不支持当前方向的信息

- 旧基线未提供反证材料；3D 认知收益、实体准入与关系分类均缺少证据。

---

## 4. 用户 / 市场 / 竞品 / 现有方案（按需）

- 未开展真实用户访谈、市场或竞品研究。
- 旧基线中的典型用户描述为设计判断，不构成研究证据。

---

## 5. 机会与候选方向

### 5.1 用户任务/机会

- 建立技术全局认知；定位技术；理解技术间关系；找到深入学习入口（来自 `vision.md` 的认知目标）。

### 5.2 候选方向

| ID | 方向 | 目标用户/场景 | 价值假设（H ID） | 差异化/风险 | 用户确认 | 方向决策 | 证据支持 |
|---|---|---|---|---|---|---|---|
| D-001 | 可探索、多尺度、跨领域的技术认知宇宙 | 技术学习者/开发者 | H-002 | 3D 认知收益未验证；知识组织成本高 | 已确认（旧基线） | 选择 | 未验证 |

### 5.3 取舍与建议

建议以现有方向进入 Product Definition；把 3D 收益、实体准入、关系分类保留为待验证假设。

---

## 6. 验证记录与认知缺口

### 6.1 假设验证

| H ID | 验证方式 | 证据（S ID） | 支持/反证 | 结论 | 认知更新 |
|---|---|---|---|---|---|
| H-001 | 2D/3D 对照任务 | 无 | 未执行 | — | 见 `validation-plan.md` V07 |
| H-002 | 用户认知任务 | 无 | 未执行 | — | 见 `validation-plan.md` V01–V05 |

### 6.2 认知缺口

跨工作项问题已归并至 `docs/discovery/open-questions.md`（Q01–Q10），不在此重复；验证计划见 `docs/discovery/validation-plan.md`。

---

## 7. 已确认认知与交接

### 7.1 已确认项目认知

| 认知 | 状态/依据 | 应归并到 |
|---|---|---|
| 产品定位与边界 | 共识（旧基线） | `docs/product/vision.md` |
| 三系统概念模型 | 共识/暂定混合 | `docs/domain/` |
| 待决问题 Q01–Q10 | 待决 | `docs/discovery/open-questions.md` |
| 验证计划 | 未执行 | `docs/discovery/validation-plan.md` |
| 设计决定 D001–D012 | 接受/提议 | `docs/decisions/decision-log.md` |

### 7.2 未确认/待决

- 产品定义完整结构（战略定位、能力地图、IA、旅程、MVP、指标）尚未形成。
- 领域概念规则、五类关系、3D 收益均未验证。

### 7.3 Product Definition 交接

- 已具备的输入：愿景、边界、目标用户描述、认知目标、待决问题、验证计划。
- 仍缺少的输入：战略定位、目标用户证据、能力地图、功能架构、信息架构、用户旅程、MVP、成功指标。
- 建议下一步：进入 Product Definition 补全至 Baseline；用户已授权（2026-11-30）。
