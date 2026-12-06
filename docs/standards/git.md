# Git Standards

> TechMap 当前适用的提交与版本约定，采用 Conventional Commits 1.0.0 的格式和语义。分支来源、合并、测试部署和发布流程见 [分支管理规范](git-branches.md)；其中部分分支和运行环境尚未建立。

## 1. 适用范围与项目适配

- 适用于代码、测试、配置、文档和模板变更。
- 本文件负责提交、通用历史保护和版本格式；项目分支模型、合并门禁与发布分支流向由 [分支管理规范](git-branches.md) 负责。
- 审查与检查按变更风险及实际工具能力实施；不得把尚未配置的远端规则或 CI 描述为已生效。

## 2. 提交格式

采用 Conventional Commits 1.0.0：

```text
<type>[optional scope]: <description>

[optional body]

[optional footer(s)]
```

- `type` 使用小写；`scope` 可选，用于说明影响范围。
- `description` 简洁、清楚，准确描述变更；不设固定字符数，但避免冗长。
- body 与 header 之间空一行，说明“为什么”和必要的行为/实现对比。
- footer 用于 `BREAKING CHANGE`、issue 引用等。
- 破坏性变更使用 `!`（如 `feat(api)!: ...`）或在 footer 写 `BREAKING CHANGE: ...`。

## 3. 常用类型

| 类型 | 用于 |
|---|---|
| `feat` | 新增功能 |
| `fix` | 修复缺陷 |
| `docs` | 文档变更 |
| `refactor` | 不改变外部行为的重构 |
| `test` | 测试新增或调整 |
| `chore` | 维护性工作 |
| `build` | 构建系统或依赖变更 |
| `ci` | CI/CD 配置变更 |
| `perf` | 性能改进 |
| `revert` | 回滚已有提交 |
| `style` | 格式化或非语义样式变更 |

TechMap 调整提交类型时，应在本规范中说明。

## 4. 提交信息质量

- 标题准确描述变更，不使用“update”“fix bug”“changes”等模糊表述。
- 标题使用祈使或简洁陈述表达；不以句号结尾。
- 正文说明动机、行为差异、风险和必要背景；简单变更可以省略正文。
- 一次提交只表达一个逻辑意图；不把无关格式化、重构和功能混在一起。

### 示例

| 场景 | 推荐 | 不推荐 |
|---|---|---|
| 新增导出功能 | `feat(export): add CSV export` | `update export` |
| 修复过期令牌 | `fix(auth): reject expired tokens` | `fix bug` |
| 更新文档 | `docs: update deployment guide` | `docs update` |
| 重构验证逻辑 | `refactor(api): extract validation service` | `refactor: changes` |
| 补充回归测试 | `test(auth): cover expired token path` | `test` |
| 破坏性 API 变更 | `feat(api)!: remove legacy endpoint` + `BREAKING CHANGE: ...` | `feat: remove endpoint` |

## 5. 原子提交

- 一个提交应是一个可理解、可审查、可回退的完整逻辑变更。
- 相关测试、文档和配置应与对应变更一起提交。
- 不把未完成的调试代码、临时输出或无关文件混入提交。
- 本地 WIP 提交可以存在，但合并到共享分支前应整理为清晰历史，或按项目策略 squash。

## 6. 分支与协作

创建、切换、合并、回流或删除分支时，按 [TechMap Git 分支管理规范](git-branches.md) 判断分支来源、目标和门禁；不要套用“所有工作分支均从默认分支创建”的通用规则。具体部署与发布执行由 Delivery Workflow 负责。

## 7. 历史保护

- 不对共享或受保护分支强制推送。
- 不重写已发布历史；需要撤销共享变更时优先使用 `revert`。
- 本地整理历史可以使用 rebase，但不得影响他人已基于其工作的提交。
- 各类分支的 merge、squash 与修复回流策略见 [分支管理规范](git-branches.md#6-合并保护与异常)。

## 8. 版本与标签

- 有版本化发布时采用 Semantic Versioning 2.0.0：
  - `MAJOR`：不兼容变更；
  - `MINOR`：向后兼容的新功能；
  - `PATCH`：向后兼容的修复；
  - `0.y.z` 表示初始开发，公共 API 可能不稳定。
- 正式版本推荐使用 annotated tag。
- 标签应指向已验证的提交；不移动或重写已发布标签。
- 版本号、标签和发布产物应一致；具体发布流程由 Delivery 负责。
- TechMap 的 `release/*`、`hotfix/*` 与 Tag 创建时机见 [分支管理规范](git-branches.md#4-正常版本流程)；首次版本化发布前不把示例 Tag 当作已发布事实。

## 9. 密钥与历史事故

- 不提交密钥、令牌、私钥、真实凭据或敏感配置。
- 发现敏感信息已进入历史时，先轮换/撤销凭据，再按项目规则清理历史；清理前不得继续公开扩散。
- 不把 `.env`、本地配置或私密路径写入提交。

## 10. 自动化（按需）

- commitlint、Git hooks、CI 检查属于按需工具；未实际配置前不视为已生效。
- 使用 commitlint 时，推荐 `@commitlint/config-conventional`；其类型、长度等规则由项目调整。
- 工具失败不应被绕过；如无法执行，说明原因和替代验证。
- 工具配置和依赖应纳入版本控制；工具本身不改变本标准的要求。

## 11. 参考标准

| 标准/资料 | 版本 | 来源 | 许可/使用方式 |
|---|---|---|---|
| Conventional Commits | 1.0.0 | https://www.conventionalcommits.org/en/v1.0.0/ | CC BY 3.0；参考并改写为项目规则，不复制全文 |
| Semantic Versioning | 2.0.0 | https://semver.org/ | CC BY 3.0；参考并改写，不复制全文 |
| GitFlow | Atlassian Git Tutorials | https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow | 参考分支职责；具体规则由 TechMap 自定，不复制全文 |
| Git commit message guidance | Pro Git / git-scm docs | https://git-scm.com/book/en/v2/Distributed-Git-Contributing-to-a-Project | 参考提交信息实践，不复制全文 |
| commitlint | 当前项目按需版本 | https://commitlint.js.org/ | MIT；按需工具，保留许可 |

正文为项目自有表述；引用外部标准时保留名称、版本和来源。
