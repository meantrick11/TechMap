# Decision Log

> 状态：TechMap 项目决策索引。只记录已确认、长期有效的决定；当前工作项内的取舍留在工作项记录。

| ID | 日期 | 状态 | 决策 | 影响范围 |
|---|---|---|---|---|
| ADR-001 | 2026-11-30 | 接受 | 采用 AI-Native Project Template v0.2.0（commit `d08a534`）作为 TechMap 项目执行基线 | `AGENTS.md`、`.agents/`、`docs/` 结构、`docs/standards/`、`work/` |

## ADR-001：采用 AI-Native Project Template v0.2.0

- **状态**：接受
- **日期**：2026-11-30
- **背景**：TechMap 需要一个可恢复、可验证的项目执行体系，统一 Routing、Scenario、Workflow、Template、工程标准和工作项管理，避免将项目上下文和执行方法散落在对话或个人记忆中。
- **决策**：以 AI-Native Project Template v0.2.0（Integrated Foundation，commit `d08a534`）作为 TechMap 的初始执行基线，保留其 `AGENTS.md`、`.agents/`、`docs/` 结构、通用工程标准和 `work/` 管理规则。
- **采用范围**：通用执行体系、工程基线和目录结构；TechMap 的产品、领域、架构、技术栈和项目专属标准在 TechMap 仓库内建立，不写回模板仓库。
- **未采用**：不复制模板仓库的 Git 历史、远程地址或示例内容；不为 TechMap 预先重写 Workflow、Scenario、Skill 或 Template。
- **替代方案**：从零自建执行体系（成本高、易形成第二套规则）；直接复制旧 TechMap 文档（当前已清理，且缺少新基线所需的上下文和证据）。
- **验证状态**：v0.2.0 已通过静态结构、链接和模拟路径检查，但尚未经过真实项目端到端验证；本决策不把模板状态升级为“已验证”。
- **后续动作**：通过 `project-bootstrap` Scenario 建立 TechMap 的产品、领域和架构基线；项目专属标准在 `docs/standards/` 中按实际技术栈补充并登记索引。

> 新决策继续追加到本文件或按需拆分为独立 ADR，并在本索引登记；不覆盖历史决定。
