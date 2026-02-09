# 第25章：Writing Issues & PR Descriptions

## 1. 本章目标

学完本章，你将能够：

- ✅ 用规范的英语撰写 Bug Report、Feature Request 和 PR Description
- ✅ 掌握 Issue/PR 各部分的固定格式和常用句式
- ✅ 正确运用时态（过去时描述问题、现在时描述状态、条件句提需求）
- ✅ 在 Code Review 中使用礼貌、专业的评论语言
- ✅ 理解 LGTM、PTAL、Nit 等社区常用缩写

---

## 2. 核心概念

### 什么是 Issue？

Issue 是项目中用来追踪 Bug、功能请求、讨论等内容的条目。一个好的 Issue 要让任何人都能快速理解问题或需求，而不需要反复追问。

### 什么是 PR（Pull Request）？

PR 是将代码变更合并到主分支的请求。PR 描述要清晰说明「改了什么」「为什么改」「怎么改的」，方便 Reviewer 高效审查。

### 核心语法原则

| 场景 | 时态/语气 | 原因 |
|------|----------|------|
| 描述已发生的 Bug | **过去时** (past tense) | 事件已经发生 |
| 描述当前状态 | **现在时** (present tense) | 现在仍然存在的状况 |
| 提功能请求 | **条件句 / 情态动词** (conditional / modal) | 表达建议和期望 |
| 描述 PR 做了什么 | **现在时** (present tense) | PR 作为"当前动作"的载体 |
| 描述 PR 解决的旧问题 | **过去时** (past tense) | 问题属于之前的状态 |
| Code Review 评论 | **委婉语气** (polite tone) | 尊重协作关系 |

---

## 3. 技术例句精讲

### 3.1 Bug Report — 标题 (Title)

> 标题要简洁，格式通常是：`[组件/模块] 简短描述问题`

**例句 1：**
```
[Auth] Login fails with "invalid token" error after session timeout
```
💡 标题用**现在时**（fails），因为这是一个当前可复现的问题。

**例句 2：**
```
[API] GET /users returns 500 when query parameter is empty
```
💡 用 **returns** 而不是 returned——强调这是一个持续存在的 Bug。

---

### 3.2 Bug Report — 描述 (Description)

**例句 3：**
```
When I clicked the "Submit" button on the payment page, the app crashed
and displayed a blank white screen. No error message was shown to the user.
```
✅ 用**过去时** (clicked, crashed, displayed, was shown) 描述已经发生的事件。

**例句 4：**
```
The "Save" button is not visible on the settings page when the screen
width is below 768px. The button appears to be hidden behind the sidebar.
`````
✅ 用**现在时** (is not visible, appears) 描述当前仍然存在的状态。

---

### 3.3 Bug Report — Steps to Reproduce

**例句 5：**
```markdown
## Steps to Reproduce

1. Log in with a valid user account.
2. Navigate to **Settings > Profile**.
3. Upload an image larger than 5MB.
4. Click the "Save" button.
5. Observe that the page freezes and no feedback is provided.
`````
✅ 用**祈使句**（动词原形开头），这是标准的步骤描述格式。

💡 常见动词：Log in / Navigate to / Click / Enter / Select / Observe / Wait for

---

### 3.4 Bug Report — Expected vs. Actual Behavior

**例句 6：**
```markdown
**Expected behavior:**
The image should be validated on the client side, and an error message
should be displayed if the file exceeds the size limit.

**Actual behavior:**
The page freezes for approximately 10 seconds, and then a generic
"Something went wrong" error is shown.
`````
✅ Expected 用 **should + 动词原形**（表示"本应如此"）。

✅ Actual 用**现在时**（描述当前实际发生的情况）。

---

### 3.5 Bug Report — Environment

**例句 7：**
```markdown
## Environment

- **OS:** macOS 14.2
- **Browser:** Chrome 120.0.6099.129
- **Node.js:** v20.10.0
- **App version:** 2.3.1
`````
💡 环境信息用列表格式，简洁明了，不需要完整句子。

---

### 3.6 Feature Request — 关联问题

**例句 8：**
```markdown
## Is your feature request related to a problem?

Yes. I'm frequently frustrated by the lack of keyboard shortcuts in the
editor. Every time I want to format code, I have to use the mouse to click
through multiple menus, which significantly slows down my workflow.
`````
✅ 用**现在时** (I'm frustrated) 描述持续的痛点。

✅ 用 **every time** 强调问题的频繁程度。

---

### 3.7 Feature Request — 描述方案

**例句 9：**
```markdown
## Describe the solution you'd like

It would be great if the editor supported customizable keyboard shortcuts.
Users should be able to define their own key bindings in the settings panel.
This feature could also include a set of default shortcuts that follow
common IDE conventions.
`````
✅ **It would be great if...** — 条件句，礼貌地表达期望。

✅ **should be able to** — 情态动词，表示"应当能够"。

✅ **could also include** — 用 could 表示可选的补充建议。

---

### 3.8 Feature Request — 替代方案与上下文

**例句 10：**
```markdown
## Describe alternatives you've considered

I have considered using a browser extension to remap keys, but this approach
does not work well across different browsers and requires additional setup
for each user.

## Additional context

This has been requested by several users in the community forum.
See discussion: https://forum.example.com/t/keyboard-shortcuts/1234
`````
✅ **I have considered** — 现在完成时，表示"我已经考虑过"。

✅ **This has been requested** — 被动语态 + 现在完成时，强调"已有人提过"。

---

### 3.9 PR Description — What & Why

**例句 11：**
```markdown
## What does this PR do?

This PR adds input validation to the user registration form. It validates
email format, password strength, and username length before submitting the
form to the backend.

## Why?

Previously, the API accepted any input and returned vague error messages.
Users were confused by the lack of client-side feedback, which led to a
poor signup experience. This change addresses #234.
`````
✅ **This PR adds...** — 用**现在时**描述 PR 当前做的事情。

✅ **Previously, the API accepted...** — 用**过去时**描述之前的问题。

✅ **This change addresses #234** — 用 `addresses` 关联 Issue。

---

### 3.10 PR Description — How & Breaking Changes

**例句 12：**
```markdown
## How?

- Added a `validateInput()` utility function in `src/utils/validation.ts`.
- Integrated the validation logic into the `RegistrationForm` component.
- Added unit tests for all validation rules.

## Breaking changes

None. This change is backward-compatible.
`````
✅ How 部分用**过去时** (Added, Integrated)，因为描述的是"已经做了的修改"。

💡 Breaking changes 部分如果没有，简单写 **None** 即可。

---

### 3.11 PR Description — Testing & Screenshots

**例句 13：**
```markdown
## Testing

- All existing tests pass.
- Added 12 new unit tests for the validation utility.
- Manually tested on Chrome, Firefox, and Safari.

## Screenshots

| Before | After |
|--------|-------|
| ![before](url) | ![after](url) |
`````
✅ 简洁的列表格式，每一项说明测试了什么。

💡 截图用 Before/After 对比表格是常见的最佳实践。

---

### 3.12 PR 关联语法

**例句 14：**
```
This PR addresses #123.
Closes #456.
Fixes #789.
Related to #101.
```

| 关键词 | 效果 | 用法 |
|--------|------|------|
| `Fixes #N` | 合并后**自动关闭** Issue | 用于 Bug fix |
| `Closes #N` | 合并后**自动关闭** Issue | 通用关闭 |
| `Addresses #N` | **不自动关闭**，仅关联 | 部分解决 |
| `Related to #N` | **不自动关闭**，仅关联 | 相关但不直接解决 |

---

### 3.13 Code Review 评论

**例句 15：**
```
Consider using a Map instead of an Object here for better performance
with frequent lookups.
```
✅ **Consider using...** — 委婉建议，不是命令。

**例句 16：**
```
Nit: This variable name could be more descriptive. Maybe `userEmailList`
instead of `list`?
```
💡 **Nit:** 前缀表示"小问题，不影响合并"，是一种常见的评论约定。

**例句 17：**
```
Could you add a test case for the edge case where the input array is empty?
```
✅ **Could you...?** — 用疑问句提出请求，比 "Add a test case" 更礼貌。

**例句 18：**
```
This might cause a memory leak if the event listener is not removed
in the cleanup function. What if the component unmounts before the
async call resolves?
`````
✅ **This might cause...** — 用 might 表达潜在风险，而不是断言。

✅ **What if...?** — 引导对方思考边界情况。

---

## 4. 对比辨析

### 4.1 时态选择：过去时 vs. 现在时

| ❌ 错误 | ✅ 正确 | 说明 |
|---------|---------|------|
| The app **crashes** when I clicked the button. | The app **crashed** when I **clicked** the button. | 描述过去发生的事件，两个动词都用过去时 |
| The button **was** not visible on mobile. | The button **is** not visible on mobile. | 如果问题现在仍然存在，用现在时 |
| This PR **added** validation. | This PR **adds** validation. | PR 描述用现在时（PR 是活跃的） |
| Previously, the API **returns** 500. | Previously, the API **returned** 500. | "Previously" 明确指过去，用过去时 |

### 4.2 语气选择：命令式 vs. 建议式

| ❌ 太生硬 | ✅ 更礼貌 | 说明 |
|-----------|----------|------|
| Change this to a `const`. | **Consider** changing this to a `const`. | 用 consider 给对方选择空间 |
| This is wrong. Fix it. | This **might** not handle the edge case. **Could you** take a look? | 用 might + could you 委婉表达 |
| You should use TypeScript. | **It might be worth** using TypeScript here. | 避免 you should 的说教感 |
| Don't use `any` type. | **Would it be possible to** use a more specific type here? | 用疑问句替代否定命令 |

### 4.3 常见缩写

| 缩写 | 全称 | 含义 |
|------|------|------|
| **LGTM** | Looks Good To Me | 代码没问题，可以合并 |
| **PTAL** | Please Take A Look | 请审查一下 |
| **WIP** | Work In Progress | 尚未完成 |
| **AFAIK** | As Far As I Know | 据我所知 |
| **TL;DR** | Too Long; Didn't Read | 简要总结 |
| **IMO / IMHO** | In My (Humble) Opinion | 我（个人）认为 |
| **FYI** | For Your Information | 供参考 |
| **Nit** | Nitpick | 小瑕疵，不影响功能 |
| **RFC** | Request For Comments | 征求意见 |
| **CC** | Carbon Copy（@某人） | 抄送 / 通知相关人 |

### 4.4 Suggestions vs. Demands（建议 vs. 要求）

在 Code Review 中，**建议**和**要求**的区别很重要：

| 类型 | 语气 | 示例 |
|------|------|------|
| 🟢 **建议 (Suggestion)** | 可选的，对方可以拒绝 | "Consider...", "It might be worth...", "One option would be..." |
| 🟡 **温和要求 (Soft request)** | 希望对方做，但不强制 | "Could you...?", "Would you mind...?", "It would be better if..." |
| 🔴 **必须修改 (Must fix)** | 不改就不能合并 | "This will cause a bug...", "This breaks the API contract." |

⚠️ 大多数 Review 评论应该是建议或温和要求。只有在涉及正确性、安全性时才使用强硬语气。

---

## 5. 技术文档实战

### 实战 1：写一个完整的 Bug Report

```markdown
# [Dashboard] Chart data does not update after changing the date range

## Description

After selecting a new date range in the analytics dashboard, the chart
continues to display data from the previous range. The issue occurs
consistently on both Chrome and Firefox.

## Steps to Reproduce

1. Log in and navigate to **Dashboard > Analytics**.
2. Note the current chart data for the default date range (Last 7 days).
3. Change the date range to "Last 30 days" using the dropdown.
4. Observe that the chart does not update.

## Expected behavior

The chart should refresh and display data for the newly selected date range.

## Actual behavior

The chart remains unchanged. The date range label updates correctly,
but the chart data still reflects the previous selection.

## Environment

- **OS:** Windows 11
- **Browser:** Chrome 120, Firefox 121
- **App version:** 3.1.0

## Screenshots

![screenshot](https://example.com/bug-screenshot.png)

## Additional context

This regression was introduced in v3.1.0. The feature worked correctly
in v3.0.2.
`````

---

### 实战 2：写一个 Feature Request

```markdown
# Add dark mode support for the code editor

## Is your feature request related to a problem?

Yes. When working late at night, the bright white background of the code
editor causes significant eye strain. I'm constantly switching between
our editor (light) and my terminal (dark), and the contrast is jarring.

## Describe the solution you'd like

It would be great if the editor supported a dark mode theme. Ideally,
users should be able to toggle between light and dark modes via a button
in the toolbar. The preference should be persisted across sessions.

## Describe alternatives you've considered

I have tried using browser extensions like "Dark Reader," but they
interfere with syntax highlighting and make some UI elements unreadable.

## Additional context

Most modern editors (VS Code, GitHub, GitLab) support dark mode.
According to our latest user survey, 67% of respondents requested
this feature.
`````

---

### 实战 3：写一个 PR Description

```markdown
# Add dark mode support to the code editor

## What does this PR do?

This PR implements dark mode for the code editor component. It adds a
theme toggle button to the toolbar and persists the user's preference
in localStorage.

## Why?

Users have frequently requested dark mode support (see #342). The bright
editor theme caused eye strain during extended coding sessions, and
there was no built-in way to switch themes.

## How?

- Created a `ThemeProvider` context in `src/contexts/ThemeContext.tsx`.
- Added a `ThemeToggle` component to the editor toolbar.
- Defined dark mode color tokens in `src/styles/themes/dark.ts`.
- Updated all editor components to consume theme tokens via CSS variables.

## Breaking changes

None. The default theme remains "light." Dark mode is opt-in.

## Testing

- Added unit tests for `ThemeProvider` and `ThemeToggle`.
- Added integration tests for theme switching.
- Manually tested on Chrome, Firefox, and Safari.
- Verified that syntax highlighting works correctly in both themes.

## Screenshots

| Light mode | Dark mode |
|-----------|-----------|
| ![light](url) | ![dark](url) |

Closes #342
`````

---

## 6. 小练习

### 练习 1：修正 Bug Report 中的时态错误

以下 Bug Report 有时态问题，请找出并修正：

```
When I click the delete button yesterday, the item was not removed.
The error message says "Permission denied." The console was showing
a 403 error.
```

::: details 💡 查看答案

```
When I clicked the delete button yesterday, the item was not removed.
The error message says "Permission denied." The console showed a 403 error.
`````

**解析：**
- ❌ `click` → ✅ `clicked`：有 "yesterday"，必须用过去时
- ✅ `says` 保持现在时：错误信息现在仍然显示（当前状态）
- ❌ `was showing` → ✅ `showed`：描述当时发生的事，用一般过去时更简洁；过去进行时（was showing）用于强调"正在进行中"的动作，此处不必要

:::

---

### 练习 2：将"命令式"Review 评论改为"建议式"

将以下生硬的评论改写为更礼貌的表达：

1. `Use async/await instead of callbacks.`
2. `This function is too long. Split it.`
3. `You forgot to handle the error case.`

::: details 💡 查看答案

1. ✅ `Consider using async/await instead of callbacks for better readability.`
2. ✅ `This function might be easier to maintain if we split it into smaller helpers. What do you think?`
3. ✅ `It looks like the error case might not be handled here. Could you take a look?`

**解析：**
- 用 **Consider...** 替代直接命令
- 用 **might be easier** + **What do you think?** 让对方参与讨论
- 用 **It looks like... might not** + **Could you...?** 委婉指出遗漏

:::

---

### 练习 3：补全 PR Description

根据提示补全以下 PR 描述中的空白：

```markdown
## What does this PR do?

This PR _______ (add) rate limiting to the /api/login endpoint.

## Why?

_______ (previous), the endpoint _______ (have) no rate limiting,
which _______ (allow) brute-force attacks.

## How?

- _______ (implement) a sliding window rate limiter using Redis.
- _______ (add) configuration options for max attempts and window size.

_______ (fix) #567
`````

::: details 💡 查看答案

```markdown
## What does this PR do?

This PR **adds** rate limiting to the /api/login endpoint.

## Why?

**Previously**, the endpoint **had** no rate limiting,
which **allowed** brute-force attacks.

## How?

- **Implemented** a sliding window rate limiter using Redis.
- **Added** configuration options for max attempts and window size.

**Fixes** #567
```

**解析：**
- **adds**：PR 描述用现在时
- **had / allowed**：Previously 引导过去时
- **Implemented / Added**：How 部分描述已完成的修改，用过去时
- **Fixes**：关键词用现在时，合并后自动关闭 Issue

:::

---

### 练习 4：根据场景选择正确的关联关键词

你的 PR 修复了 Issue #100 中报告的 Bug，同时与 Issue #101 相关但没有完全解决它。请写出正确的关联语句。

::: details 💡 查看答案

```
Fixes #100
Related to #101
```

**解析：**
- 用 **Fixes** 是因为 Bug 被完全修复，合并后应自动关闭 #100
- 用 **Related to** 是因为 #101 只是相关，并未完全解决，不应自动关闭

:::

---

### 练习 5：判断以下表达是否合适

判断以下 Code Review 评论是否得体，如不得体请改写：

| # | 评论 | 是否得体？ |
|---|------|-----------|
| A | "This code is terrible. Rewrite it." | ? |
| B | "Nit: Maybe rename `data` to `userData` for clarity?" | ? |
| C | "You always make this mistake." | ? |
| D | "This approach works, but have you considered using a hash map for O(1) lookups?" | ? |

::: details 💡 查看答案

| # | 是否得体？ | 改写建议 |
|---|-----------|---------|
| A | ❌ 不得体 | ✅ "I think this section could be simplified. Would you be open to refactoring it?" |
| B | ✅ 得体 | Nit 前缀 + Maybe + 疑问句，非常标准的写法 |
| C | ❌ 不得体 | ✅ "It looks like this pattern might lead to issues. Could we add a lint rule to catch it?" — 对事不对人，避免 "you always" |
| D | ✅ 得体 | 先肯定再建议，用 "have you considered" 引导思考，非常专业 |

:::

---

## 7. 本章小结 + Cheat Sheet

### 小结

- Bug Report 的核心是**可复现性**：清晰的步骤、明确的预期与实际差异
- Feature Request 的核心是**说服力**：说明痛点、给出方案、考虑替代
- PR Description 的核心是**上下文**：让 Reviewer 快速理解改了什么、为什么改
- Code Review 的核心是**尊重与协作**：用建议代替命令，对事不对人

### Cheat Sheet

```
┌─────────────────────────────────────────────────────────────────┐
│                  Issue & PR Description Cheat Sheet             │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  📝 BUG REPORT                                                  │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Title:     [Module] Short description (present tense)      │ │
│  │ Describe:  What happened (past tense)                      │ │
│  │ Steps:     1. Log in  2. Click  3. Observe (imperative)    │ │
│  │ Expected:  "X should happen" (should + verb)               │ │
│  │ Actual:    "X happens instead" (present tense)             │ │
│  │ Env:       OS / Browser / Version (list format)            │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  💡 FEATURE REQUEST                                              │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Problem:    "I'm frustrated by..." (present tense)         │ │
│  │ Solution:   "It would be great if..." (conditional)        │ │
│  │ Should:     "Users should be able to..." (modal verb)      │ │
│  │ Could:      "This could also include..." (suggestion)      │ │
│  │ Considered: "I have considered..." (present perfect)       │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  🔀 PR DESCRIPTION                                               │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ What:      "This PR adds/fixes/updates..." (present)       │ │
│  │ Why:       "Previously, X was..." (past tense)             │ │
│  │ How:       "Added..., Implemented..." (past tense list)    │ │
│  │ Breaking:  "None" or describe impact                       │ │
│  │ Testing:   "Added N tests, manually tested on..."          │ │
│  │ Link:      "Fixes #N" / "Closes #N" / "Related to #N"     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  💬 CODE REVIEW PHRASES                                          │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │ Suggest:   "Consider using..."                             │ │
│  │ Ask:       "Could you...?" / "Would you mind...?"          │ │
│  │ Risk:      "This might cause..." / "What if...?"           │ │
│  │ Minor:     "Nit: ..."                                      │ │
│  │ Approve:   "LGTM" / "Looks good!"                         │ │
│  │ Request:   "PTAL" (Please Take A Look)                     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  ⚠️  POLITENESS SCALE                                            │
│  ┌────────────────────────────────────────────────────────────┐ │
│  │  Demanding ◄──────────────────────────────► Suggesting     │ │
│  │  "Fix this." → "Could you fix?" → "Consider fixing..."    │ │
│  │                                                            │ │
│  │  ❌ "You should..."    ✅ "It might be worth..."            │ │
│  │  ❌ "This is wrong."   ✅ "This might not handle..."        │ │
│  │  ❌ "Don't do X."      ✅ "Would it be possible to...?"     │ │
│  └────────────────────────────────────────────────────────────┘ │
│                                                                 │
│  🔤 COMMON ABBREVIATIONS                                        │
│  LGTM = Looks Good To Me    WIP  = Work In Progress            │
│  PTAL = Please Take A Look  AFAIK = As Far As I Know           │
│  Nit  = Nitpick (minor)     IMO  = In My Opinion               │
│  RFC  = Request For Comments FYI  = For Your Information        │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```
