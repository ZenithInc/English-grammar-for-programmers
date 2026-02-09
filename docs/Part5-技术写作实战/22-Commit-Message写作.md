# 第22章：Commit Message 写作

## 1. 本章目标

学完本章，你将能够：

- ✅ 掌握 Conventional Commits 规范格式
- ✅ 正确使用祈使语气（imperative mood）编写 commit message
- ✅ 区分好的和差的 commit message，并理解其中的语法原理
- ✅ 熟练运用 commit 常用动词，写出清晰、专业的提交记录
- ✅ 编写包含 body 和 breaking change 的多行 commit message

---

## 2. 核心概念

### 2.1 为什么 Commit Message 是学英语的好材料？

Commit message 是程序员每天都要写的英文短句。它有严格的格式约束和语法要求，非常适合作为英语写作的练习场景。写好 commit message，不仅能提升你的代码协作能力，也能系统训练你的英语祈使句和简洁表达能力。

### 2.2 Conventional Commits 格式

Conventional Commits 是一种被广泛采用的 commit message 规范，其基本格式为：

```
<type>(<scope>): <description>

[optional body]

[optional footer(s)]
```

**Type（类型）说明：**

| Type | 含义 | 示例场景 |
|------|------|----------|
| `feat` | 新功能 | 添加用户注册功能 |
| `fix` | 修复 Bug | 修复登录页崩溃问题 |
| `docs` | 文档变更 | 更新 README |
| `style` | 代码格式（不影响逻辑） | 调整缩进、删除多余空格 |
| `refactor` | 重构（不修复 Bug、不加功能） | 提取公共方法 |
| `test` | 添加或修改测试 | 补充单元测试 |
| `chore` | 构建过程或辅助工具变更 | 更新 .gitignore |
| `perf` | 性能优化 | 优化数据库查询 |
| `ci` | CI 配置变更 | 修改 GitHub Actions 配置 |
| `build` | 构建系统或外部依赖变更 | 升级 webpack 版本 |
| `revert` | 回滚之前的 commit | 撤销某次错误提交 |

### 2.3 祈使语气（Imperative Mood）—— 最核心的语法要求

💡 **Git 官方和 Angular 规范都推荐使用祈使语气**，即动词原形开头，就像在给代码库"下命令"。

理解方式：你的 commit message 应该能补全这个句子——

> "If applied, this commit will **___your message___**."

- ✅ If applied, this commit will **fix the login bug**.
- ✅ If applied, this commit will **add pagination support**.
- ❌ If applied, this commit will ~~**fixed the login bug**~~.（过去时，不通顺）
- ❌ If applied, this commit will ~~**fixing the login bug**~~.（进行时，不通顺）

### 2.4 Subject Line 规则

| 规则 | 说明 | 示例 |
|------|------|------|
| 50 字符以内 | 保持简洁，GitHub 超过 72 字符会截断 | ✅ `Fix null pointer in auth module` |
| 首字母大写 | type 之后 description 的首字母大写 | ✅ `feat: Add dark mode support` |
| 不加句号 | 标题行末尾不要加句号 | ✅ `Fix typo in README` ❌ `Fix typo in README.` |
| 祈使语气 | 使用动词原形开头 | ✅ `Remove deprecated API` |

### 2.5 Body 的写作原则

Body 部分用来解释 **what**（做了什么）和 **why**（为什么这样做），而不是 **how**（怎么做的，代码 diff 已经说明了）。

- 与 subject 之间空一行
- 每行不超过 72 个字符
- 可以使用 bullet points（`-` 或 `*`）

---

## 3. 技术例句精讲

### 3.1 feat 类型 —— 新功能

**例句 1：**
```
feat(auth): Add OAuth2 login support
```
- 💡 `Add` 是祈使语气动词原形，scope 是 `auth`（认证模块）
- 💡 `OAuth2 login support` 是宾语，简洁说明新增的功能

**例句 2：**
```
feat(api): Implement pagination for user list endpoint

The user list API now supports cursor-based pagination.
This reduces memory usage for large datasets and improves
response time by 40%.
```
- 💡 `Implement` = 实现（比 `Add` 更强调从零开始构建）
- 💡 Body 解释了 why：减少内存使用、提升响应速度

**例句 3：**
```
feat(search): Support full-text search across all document types
```
- 💡 `Support` 作动词使用，意为"支持 / 使其能够"

### 3.2 fix 类型 —— 修复

**例句 4：**
```
fix(auth): Fix null pointer exception in user authentication
```
- 💡 `Fix` + 具体问题描述，是最常见的 fix 类 commit 模式
- ⚠️ 注意 `null pointer exception` 不需要大写（除非在句首）

**例句 5：**
```
fix(db): Resolve race condition in connection pool

Multiple threads were accessing the pool without proper
synchronization, causing intermittent connection failures
under high load.
```
- 💡 `Resolve` 比 `Fix` 更正式，常用于修复复杂问题
- 💡 Body 用过去进行时（`were accessing`）描述问题的根因

**例句 6：**
```
fix(ui): Prevent dropdown from closing on outside click
```
- 💡 `Prevent ... from doing` 是一个常用句型："阻止……发生"

### 3.3 refactor 类型 —— 重构

**例句 7：**
```
refactor(utils): Extract date formatting into shared utility
```
- 💡 `Extract ... into ...` = "将……提取到……"，重构的经典动词

**例句 8：**
```
refactor(auth): Simplify token validation logic

Replace nested if-else blocks with a strategy pattern.
No functional changes.
```
- 💡 `Simplify` = 简化。Body 中 `No functional changes` 是重构类 commit 的常见附注
- 💡 Body 第一句也用祈使语气（`Replace`），这是可选但推荐的风格

### 3.4 docs / style / test 类型

**例句 9：**
```
docs(readme): Update installation instructions for v2.0
```
- 💡 `Update` = 更新，最常用的 docs 类动词

**例句 10：**
```
style(global): Apply consistent formatting with Prettier
```
- 💡 `Apply` = 应用。注意 `style` 类型表示不影响代码逻辑的格式调整

**例句 11：**
```
test(auth): Add unit tests for password reset flow
```
- 💡 `Add unit tests for ...` 是测试类 commit 的标准句式

### 3.5 perf / chore / ci / build 类型

**例句 12：**
```
perf(query): Optimize database query for dashboard loading

Add composite index on (user_id, created_at) to avoid
full table scan. Dashboard load time reduced from 3s to 200ms.
```
- 💡 `Optimize` = 优化。Body 中同时说明了 what 和 why

**例句 13：**
```
chore(deps): Upgrade React from 17.0.2 to 18.2.0
```
- 💡 `Upgrade ... from ... to ...` 是依赖升级的标准句式

**例句 14：**
```
ci(github): Add automated release workflow
```
- 💡 scope 可以是 CI 平台名称（`github`、`jenkins`、`travis`）

### 3.6 revert 和 breaking change

**例句 15：**
```
revert: Revert "feat(api): Add GraphQL endpoint"

This reverts commit 3a5c8f2.
The GraphQL endpoint introduced a security vulnerability
that needs further investigation.
```
- 💡 `revert` 类型的标准格式：`Revert "原 commit message"`
- 💡 Body 中引用原 commit hash，并解释回滚原因

**例句 16：**
```
feat(api)!: Change authentication from API key to JWT

BREAKING CHANGE: All API consumers must migrate from
API key authentication to JWT tokens. The X-API-Key
header is no longer accepted. See migration guide at
docs/migration-v3.md.
```
- 💡 type 后的 `!` 表示 breaking change
- 💡 Footer 中 `BREAKING CHANGE:` 详细说明不兼容变更的影响和迁移方式

**例句 17：**
```
fix(parser)!: Remove support for legacy XML format

BREAKING CHANGE: The parser no longer accepts XML input.
Use JSON format instead. Run `migrate --format json` to
convert existing XML files.
```
- 💡 `Remove support for ...` = "移除对……的支持"

---

## 4. 对比辨析

### 4.1 ❌ 差的 vs ✅ 好的 Commit Message

| ❌ 差的 | 问题分析 | ✅ 好的 |
|---------|----------|---------|
| `fixed stuff` | 过去时 + 含糊不清 | `Fix memory leak in WebSocket handler` |
| `update` | 没有说明更新了什么 | `Update error messages for form validation` |
| `WIP` | 不应该提交 WIP 到主分支 | `Add initial scaffolding for payment module` |
| `bug fix` | 名词短语，不是祈使句 | `Fix off-by-one error in pagination logic` |
| `Changed the way we handle errors` | 过去时 + 太口语化 | `Refactor error handling to use Result type` |
| `asdfasdf` | 无意义 | `Fix typo in configuration file` |
| `Fix bug.` | 末尾有句号 + 描述太笼统 | `Fix race condition in cache invalidation` |
| `Added new feature for users` | 过去时 + 描述模糊 | `Add email notification preferences to user settings` |
| `fixes #123` | 仅引用 issue 号，缺少描述 | `Fix login timeout on slow networks (#123)` |

### 4.2 祈使语气 vs 其他时态

| 时态 | 示例 | 是否推荐 |
|------|------|----------|
| ✅ 祈使语气（Imperative） | `Add user avatar upload` | **推荐** |
| ❌ 过去时（Past tense） | `Added user avatar upload` | 不推荐 |
| ❌ 第三人称单数（Present） | `Adds user avatar upload` | 不推荐 |
| ❌ 现在进行时（Present continuous） | `Adding user avatar upload` | 不推荐 |

⚠️ **注意：** 有些项目（如 Linux kernel 早期的一些 commit）使用过去时。但当今主流规范（Git 官方、Angular、Conventional Commits）统一推荐祈使语气。选择一种风格后，在项目中保持一致最重要。

### 4.3 常用动词辨析

| 动词 | 含义 | 适用场景 | 示例 |
|------|------|----------|------|
| `Fix` | 修复 | Bug 修复 | `Fix crash on empty input` |
| `Resolve` | 解决 | 更复杂的问题 | `Resolve deadlock in worker pool` |
| `Add` | 添加 | 新增功能/文件 | `Add dark mode toggle` |
| `Implement` | 实现 | 从零构建功能 | `Implement OAuth2 authorization flow` |
| `Remove` | 移除 | 删除代码/功能 | `Remove deprecated v1 endpoints` |
| `Delete` | 删除 | 删除文件 | `Delete unused test fixtures` |
| `Update` | 更新 | 修改现有内容 | `Update README with new API docs` |
| `Refactor` | 重构 | 改善代码结构 | `Refactor user service into smaller modules` |
| `Rename` | 重命名 | 改名 | `Rename UserDTO to UserResponse` |
| `Move` | 移动 | 移动文件/代码 | `Move auth middleware to shared package` |
| `Extract` | 提取 | 拆分代码 | `Extract validation logic into separate class` |
| `Simplify` | 简化 | 降低复杂度 | `Simplify config parsing logic` |
| `Optimize` | 优化 | 性能提升 | `Optimize image compression pipeline` |
| `Improve` | 改进 | 通用改善 | `Improve error messages for CLI` |
| `Handle` | 处理 | 边界情况/异常 | `Handle timeout errors in API client` |
| `Support` | 支持 | 新增兼容性 | `Support multi-language in dashboard` |
| `Migrate` | 迁移 | 数据/技术栈迁移 | `Migrate database from MySQL to PostgreSQL` |

### 4.4 Squash Merge vs Regular Commit Message

| 策略 | 说明 | Message 风格 |
|------|------|-------------|
| **Regular commits** | 每个 commit 独立保留 | 每条 message 描述一个小改动 |
| **Squash merge** | 多个 commit 合并为一条 | message 需总结整个 PR 的变更 |

💡 **Squash merge message 示例：**
```
feat(checkout): Add coupon code support (#347)

- Add coupon input field to checkout form
- Implement server-side coupon validation
- Add unit tests for discount calculation
- Update API docs for coupon endpoints
`````
Body 用 bullet points 列出原 PR 中各 commit 的关键内容，每条仍用祈使语气。

---

## 5. 技术文档实战

### 5.1 场景一：日常功能开发

你在开发一个用户管理模块，依次完成了以下工作。请写出对应的 commit message：

**参考答案：**

```bash
# 1. 创建用户模型
git commit -m "feat(user): Add User model with email and role fields"

# 2. 添加注册 API
git commit -m "feat(user): Implement user registration endpoint"

# 3. 添加输入验证
git commit -m "feat(user): Add input validation for registration form"

# 4. 修复邮箱格式校验 bug
git commit -m "fix(user): Fix email validation rejecting valid plus-sign addresses"

# 5. 补充单元测试
git commit -m "test(user): Add unit tests for registration validation"

# 6. 更新 API 文档
git commit -m "docs(api): Document user registration endpoint"
`````

### 5.2 场景二：编写多行 Commit Message

你对数据库连接池做了一次重大重构，需要写一个详细的 commit message：

```
refactor(db): Replace custom connection pool with HikariCP

The custom connection pool had several issues:
- No support for connection health checks
- Memory leaks under high concurrency
- Difficult to configure and monitor

HikariCP provides better performance, built-in health checks,
and JMX monitoring support. Benchmarks show a 30% improvement
in connection acquisition time.

Closes #892
```

💡 **结构分析：**
- **第一行（Subject）：** 祈使语气，说明 what
- **空一行**
- **Body 段落一：** 解释 why（原有实现的问题），用过去时描述问题
- **Body 段落二：** 解释替代方案的优势
- **Footer：** 关联 issue 号（`Closes #892`）

### 5.3 场景三：开源项目真实 Commit Message 赏析

以下是知名开源项目中的真实 commit message 风格（改编自实际提交）：

**React 风格：**
```
fix: Fix stale closure in useEffect cleanup (#25238)
```

**Vue.js 风格：**
```
fix(reactivity): Ensure computed dirty flag is synced with deps
```

**Angular 风格：**
```
feat(router): Add support for lazy-loaded standalone components
```

**Node.js 风格：**
```
lib: Refactor internal buffer handling for performance
```

**Rust / Cargo 风格：**
```
Fix deadlock when resolving dependencies with cyclic features
```

💡 不同项目的格式略有差异，但核心原则一致：**祈使语气 + 简洁清晰 + 说明上下文**。

---

## 6. 小练习

### 练习 1：修正语法错误

以下 commit message 都有语法或格式问题，请修正：

**A.** `Fixed the login page crash when password is empty.`

**B.** `adding support for dark mode`

**C.** `Removes unused imports from the utils module`

**D.** `feat(auth) Implement SSO login`

**E.** `Updated docs`

---

::: details 💡 点击查看答案

**A.** ❌ 过去时 + 句末有句号
✅ `Fix login page crash when password is empty`

**B.** ❌ 现在进行时 + 首字母未大写
✅ `Add support for dark mode` 或 `feat(ui): Add dark mode support`

**C.** ❌ 第三人称单数（Removes），应该用原形
✅ `Remove unused imports from utils module`

**D.** ❌ scope 后缺少冒号
✅ `feat(auth): Implement SSO login`

**E.** ❌ 过去时 + 描述太模糊
✅ `docs(readme): Update API usage examples`

:::

---

### 练习 2：根据场景写 Commit Message

为以下场景写出符合 Conventional Commits 规范的 commit message：

**A.** 你把 React 从 17 升级到了 18。

**B.** 你修复了一个 API 在并发请求时返回 500 错误的 Bug。

**C.** 你删除了项目中不再使用的 `legacy-utils.js` 文件。

**D.** 你优化了首页加载速度，将 LCP 从 4 秒降低到 1.5 秒。

---

::: details 💡 点击查看答案

**A.** `chore(deps): Upgrade React from 17.0.2 to 18.2.0`

**B.** `fix(api): Fix 500 error on concurrent requests to /users endpoint`

或带 body 的版本：
```
fix(api): Fix 500 error on concurrent requests

Add mutex lock to prevent race condition when multiple
requests access the shared cache simultaneously.

Closes #456
```

**C.** `chore: Remove unused legacy-utils.js`

**D.** `perf(home): Optimize homepage loading performance`

或带 body 的版本：
```
perf(home): Optimize homepage loading performance

- Lazy load below-the-fold images
- Preload critical CSS
- Reduce JavaScript bundle size by 40%

LCP improved from 4s to 1.5s.
```

:::

---

### 练习 3：判断正误

判断以下 commit message 是否符合规范，并说明原因：

**A.** `feat(search): Add fuzzy search to product catalog`

**B.** `fix: Fixes memory leak in event listener`

**C.** `refactor(auth): Simplify JWT token refresh logic`

**D.** `feat(payment)!: Migrate from Stripe v2 to v3 API`

**E.** `chore: Update dependencies.`

---

::: details 💡 点击查看答案

**A.** ✅ 正确。祈使语气，格式完整，描述清晰。

**B.** ❌ 错误。`Fixes` 是第三人称单数，应改为 `Fix`。
✅ `fix: Fix memory leak in event listener`

**C.** ✅ 正确。祈使语气，scope 明确，描述具体。

**D.** ✅ 正确。`!` 标记 breaking change，描述说明了迁移内容。如果加上 `BREAKING CHANGE:` footer 说明迁移步骤会更好。

**E.** ❌ 错误。末尾有句号，应去掉。
✅ `chore: Update dependencies`

:::

---

## 7. 本章小结 + Cheat Sheet

### 本章小结

| 要点 | 内容 |
|------|------|
| 格式 | `type(scope): description` |
| 语气 | ✅ 祈使语气（动词原形）：`Fix`、`Add`、`Remove` |
| Subject | 50 字符以内，首字母大写，不加句号 |
| Body | 解释 what & why，每行 72 字符以内 |
| Breaking Change | type 后加 `!`，footer 写 `BREAKING CHANGE:` |
| 验证方法 | 补全 "If applied, this commit will ___" |

### 📋 Commit Message Cheat Sheet

```
┌─────────────────────────────────────────────────────────┐
│                  COMMIT MESSAGE FORMAT                  │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  type(scope): Subject line (≤50 chars)                  │
│  │     │      │                                         │
│  │     │      └─ ✅ Imperative mood: "Add", "Fix"      │
│  │     │         ✅ Capitalize first letter              │
│  │     │         ❌ No period at end                     │
│  │     │                                                │
│  │     └─ Optional: auth, api, ui, db, deps...         │
│  │                                                      │
│  └─ feat | fix | docs | style | refactor               │
│     test | chore | perf | ci | build | revert           │
│                                                         │
│  <blank line>                                           │
│                                                         │
│  Optional body (wrap at 72 chars)                       │
│  - Explain WHAT and WHY, not HOW                        │
│  - Use bullet points for multiple items                 │
│                                                         │
│  <blank line>                                           │
│                                                         │
│  Optional footer                                        │
│  - BREAKING CHANGE: description                         │
│  - Closes #123                                          │
│  - Co-authored-by: Name <email>                         │
│                                                         │
├─────────────────────────────────────────────────────────┤
│               COMMON VERBS QUICK REFERENCE              │
├──────────┬──────────────────────────────────────────────┤
│ Add      │ New feature / file / dependency              │
│ Fix      │ Bug fix                                      │
│ Remove   │ Delete code / feature / file                 │
│ Update   │ Modify existing content                      │
│ Refactor │ Restructure without behavior change          │
│ Rename   │ Change name of file / variable / class       │
│ Move     │ Relocate file / code to new location         │
│ Extract  │ Pull code into separate unit                 │
│ Simplify │ Reduce complexity                            │
│ Optimize │ Improve performance                          │
│ Improve  │ General enhancement                          │
│ Implement│ Build feature from scratch                   │
│ Handle   │ Deal with edge case / error                  │
│ Support  │ Add compatibility for something              │
│ Migrate  │ Move to new system / format                  │
├──────────┴──────────────────────────────────────────────┤
│               ⚠️  COMMON MISTAKES                      │
├─────────────────────────────────────────────────────────┤
│ ❌ Fixed / Added / Removed  (past tense)               │
│ ❌ Fixes / Adds / Removes   (3rd person singular)      │
│ ❌ Fixing / Adding           (present continuous)       │
│ ❌ "update" / "fix bug"      (too vague)               │
│ ❌ Period at end of subject                             │
│ ❌ Subject over 50 characters                           │
│ ❌ Explaining HOW in the body (use WHY instead)         │
├─────────────────────────────────────────────────────────┤
│               💡 VALIDATION TRICK                       │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  "If applied, this commit will ___your message___"      │
│                                                         │
│  ✅ ...will Fix null pointer in auth module             │
│  ✅ ...will Add pagination to list endpoint             │
│  ❌ ...will Fixed the bug  (grammatically wrong)        │
│  ❌ ...will Adding feature (grammatically wrong)        │
│                                                         │
└─────────────────────────────────────────────────────────┘
```
