# 第28章：与 AI 和 Agent 英文对话 (Communicating with AI & Agents in English)

---

## 1. 本章目标

学完本章，你将能够：

- ✅ 理解为什么用英文和 AI 对话效果更好
- ✅ 掌握 prompt 中最常用的四大句型：祈使句、疑问句、条件句、角色设定句
- ✅ 熟练运用 Prompt Engineering 的核心句式模板（上下文 → 任务 → 约束 → 输出格式）
- ✅ 针对不同 AI 工具（ChatGPT、Claude、Copilot、Cursor）写出恰当的 prompt
- ✅ 区分好 prompt 和坏 prompt，避免模糊、低效的表达
- ✅ 积累一套可直接复制使用的实战 prompt 模板库

---

## 2. 核心概念

### 2.1 为什么用英文和 AI 对话？

| 原因 | 说明 |
|------|------|
| **训练数据更丰富** | 大模型的训练语料中英文占绝大多数，英文 prompt 通常能获得更准确、更详细的回答 |
| **减少翻译损失** | 技术术语（如 `async/await`、`middleware`、`dependency injection`）本身就是英文，中文翻译可能引入歧义 |
| **最佳英文练习场景** | AI 不会笑话你的语法错误，而且你可以反复迭代，是零压力的英文写作训练环境 |
| **与国际社区接轨** | 学会用英文 prompt，也就学会了用英文提 Issue、写文档、参与开源讨论 |

💡 **小贴士**：即使你的英文不完美，AI 也能理解你的意图。重要的是 **信息完整** 和 **结构清晰**，而不是语法完美。

### 2.2 Prompt 的四大核心句型

与 AI 对话的英文 prompt，本质上就是四种句型的组合运用：

| 句型 | 用途 | 频率 |
|------|------|------|
| 祈使句（Imperative） | 直接下达指令 | ⭐⭐⭐⭐⭐ 最常用 |
| 疑问句（Interrogative） | 提问、求解释 | ⭐⭐⭐⭐ |
| 条件句（Conditional） | 设定前提或场景 | ⭐⭐⭐ |
| 角色设定句（Role Assignment） | 指定 AI 的身份和专业领域 | ⭐⭐⭐ |

### 2.3 Prompt 的结构公式

一个高质量的 prompt 通常遵循以下结构：

```
[角色设定] + [上下文] + [任务描述] + [约束条件] + [输出格式]
```

不是每个 prompt 都需要全部五个部分，但信息越完整，AI 的回答越精准。

---

## 3. 技术例句精讲

### 3.1 祈使句（Imperative Sentences）——最常用的 Prompt 句型

祈使句以 **动词原形** 开头，直接告诉 AI 做什么。这是写 prompt 最核心的句型。

#### 常用动词分类

**创建类**：

> **Write** a function that validates email addresses using regex.
>
> 写一个用正则表达式验证邮箱地址的函数。

- 语法：`Write` 是祈使句动词原形；`that validates...` 是定语从句修饰 `function`
- `using regex` 是现在分词短语作方式状语

> **Create** a Python script to scrape product prices from a given URL.
>
> 创建一个 Python 脚本，从给定的 URL 抓取商品价格。

- `to scrape` 是不定式作目的状语

> **Generate** a unit test for the `calculateTotal` function.
>
> 为 `calculateTotal` 函数生成一个单元测试。

> **Build** a REST API with Express.js that supports CRUD operations for a `users` resource.
>
> 用 Express.js 构建一个支持对 `users` 资源进行 CRUD 操作的 REST API。

- `that supports` 是定语从句；`CRUD operations` 是技术术语：Create, Read, Update, Delete

**解释类**：

> **Explain** how JavaScript closures work with a practical example.
>
> 用一个实际例子解释 JavaScript 闭包是如何工作的。

- `how ... work` 是宾语从句；`with a practical example` 是介词短语作方式状语

> **Summarize** this code in plain English.
>
> 用通俗的英语总结这段代码。

> **Break down** this algorithm step by step.
>
> 逐步拆解这个算法。

**修改类**：

> **Refactor** this function to use async/await instead of callbacks.
>
> 重构这个函数，用 async/await 替代 callbacks。

- `instead of` 表示"代替"，是 prompt 中非常常用的短语

> **Fix** the bug in the login handler where passwords are compared in plain text.
>
> 修复登录处理函数中以明文比较密码的 bug。

- `where` 引导定语从句，说明 bug 的具体位置和性质

> **Optimize** this SQL query for better performance on large datasets.
>
> 优化这条 SQL 查询，使其在大数据集上性能更好。

**比较/转换类**：

> **Compare** React and Vue in terms of state management.
>
> 从状态管理的角度比较 React 和 Vue。

- `in terms of` = "在……方面"，非常实用的 prompt 短语

> **Convert** this JavaScript code to TypeScript with proper type annotations.
>
> 将这段 JavaScript 代码转换为带有正确类型注解的 TypeScript。

> **List** all the possible HTTP status codes for a failed authentication request.
>
> 列出认证请求失败时所有可能的 HTTP 状态码。

**否定祈使句**：

> **Don't include** any third-party libraries.
>
> 不要包含任何第三方库。

> **Do not use** `var`; use `const` or `let` instead.
>
> 不要使用 `var`；改用 `const` 或 `let`。

- 否定祈使句用 `Don't` 或 `Do not` + 动词原形

⚠️ **注意**：祈使句不需要主语（不要写 ~~"You write a function..."~~），直接以动词开头。

---

### 3.2 疑问句（Interrogative Sentences）——提问和求解释

#### What / Why / How 开头的特殊疑问句

> **What does** this error mean: `TypeError: Cannot read property 'map' of undefined`?
>
> 这个错误是什么意思：`TypeError: Cannot read property 'map' of undefined`？

- `What does X mean?` 是最常见的提问模式

> **Why is** this function returning `null` instead of the expected array?
>
> 为什么这个函数返回 `null` 而不是预期的数组？

- `instead of` 再次出现，用于对比预期和实际

> **How do I** set up a WebSocket connection in Node.js?
>
> 我该怎么在 Node.js 中建立 WebSocket 连接？

> **How can I** improve the performance of this database query?
>
> 我怎样才能提升这条数据库查询的性能？

> **How should I** structure my React project for scalability?
>
> 我应该如何组织我的 React 项目结构以实现可扩展性？

💡 `How do I` vs `How can I` vs `How should I` 的区别：
- `How do I` → 问具体操作步骤（"怎么做"）
- `How can I` → 问有什么可行方案（"有什么办法"）
- `How should I` → 问最佳实践和建议（"应该怎么做"）

> **What is the difference between** `==` and `===` in JavaScript?
>
> JavaScript 中 `==` 和 `===` 有什么区别？

- `What is the difference between A and B?` 是比较类问题的标准句型

#### Is / Can / Could 开头的一般疑问句

> **Is there a way to** run multiple async tasks in parallel in Python?
>
> 有没有办法在 Python 中并行运行多个异步任务？

- `Is there a way to...?` 是询问可行性的经典句型

> **Is it possible to** hot-reload environment variables without restarting the server?
>
> 是否可以在不重启服务器的情况下热加载环境变量？

- `without + 动名词（restarting）` 表示"在不……的情况下"

> **Can you explain** the difference between `Promise.all` and `Promise.allSettled`?
>
> 你能解释一下 `Promise.all` 和 `Promise.allSettled` 的区别吗？

> **Could you help me** understand why this test is flaky?
>
> 你能帮我理解为什么这个测试不稳定吗？

- `Could you` 比 `Can you` 语气更礼貌（但和 AI 对话时差别不大）

💡 **小贴士**：和 AI 对话不需要太客气。`Explain X` 比 `Could you please kindly explain X?` 更高效，效果也一样好。

---

### 3.3 条件句（Conditional Sentences）——设定前提和场景

> **If** the user is not logged in, redirect to the login page.
>
> 如果用户未登录，重定向到登录页面。

- `If + 一般现在时, 祈使句` 是 prompt 中最常用的条件结构

> **When** the API returns a 429 status code, **implement** exponential backoff.
>
> 当 API 返回 429 状态码时，实现指数退避。

> **Assuming** the user is already authenticated, write a middleware that checks role-based permissions.
>
> 假设用户已经通过认证，写一个检查基于角色权限的中间件。

- `Assuming` 是现在分词引导的条件状语，非常适合在 prompt 中设定前提

> **Given** a list of integers, return the top K most frequent elements.
>
> 给定一个整数列表，返回出现频率最高的 K 个元素。

- `Given` 是过去分词引导的条件状语，常见于算法题和 API 描述

> **Suppose** the database connection fails. How should the application handle this gracefully?
>
> 假设数据库连接失败了，应用应该如何优雅地处理？

---

### 3.4 角色设定句（Role Assignment）——指定 AI 的身份

> **You are** a senior backend engineer with 10 years of experience in distributed systems.
>
> 你是一名有 10 年分布式系统经验的资深后端工程师。

> **Act as** a code reviewer who is strict about security best practices.
>
> 扮演一个对安全最佳实践要求严格的代码审查者。

- `Act as` = "扮演"，是角色设定最常用的短语

> **Pretend you are** a tech lead explaining microservices to a junior developer.
>
> 假装你是一个技术主管，正在向初级开发者解释微服务。

> **Imagine you are** reviewing a pull request for a production deployment.
>
> 想象你正在审查一个要部署到生产环境的 pull request。

💡 **角色设定的作用**：通过给 AI 一个具体身份，你可以引导它的回答风格、深度和关注点。比如设定为"安全专家"，AI 会更关注安全漏洞；设定为"初学者导师"，AI 会解释得更详细。

---

## 4. 对比辨析

### 4.1 好 Prompt vs 坏 Prompt——关键对比 ⭐

这是本章最重要的部分。坏 prompt 和好 prompt 的区别，本质上就是 **信息量** 和 **具体程度** 的区别。

---

**对比 1：修复代码**

❌ **坏 prompt**：
```
fix code
```

✅ **好 prompt**：
```
Fix the TypeError on line 15 where `user.name` is accessed but `user` might 
be undefined. Add a null check and return a default value of "Anonymous" 
if user is null.
```

📝 语法分析：好 prompt 使用了 `where` 定语从句说明问题位置，`but` 转折说明冲突，祈使句 `Add` 和 `return` 给出具体操作。

---

**对比 2：改进代码**

❌ **坏 prompt**：
```
make it better
```

✅ **好 prompt**：
```
Refactor this function to reduce cyclomatic complexity. Extract the validation 
logic into a separate helper function and replace the nested if-else blocks 
with early returns.
```

📝 语法分析：`to reduce` 不定式说明目的；`Extract...and replace...` 两个祈使句并列，给出具体操作步骤。

---

**对比 3：创建 API**

❌ **坏 prompt**：
```
write api
```

✅ **好 prompt**：
```
Write a REST API endpoint in Express.js that accepts a POST request with a 
JSON body containing `name` (string, required) and `email` (string, required), 
validates the input, and saves it to a PostgreSQL database. Return 201 on 
success and 400 on validation failure with a descriptive error message.
```

📝 语法分析：`that accepts...validates...and saves...` 是一个包含三个并列动词的定语从句，清晰描述了 API 的完整行为链。

---

**对比 4：报告问题**

❌ **坏 prompt**：
```
not working
```

✅ **好 prompt**：
```
This function is supposed to return filtered results, but it returns an empty 
array. The input is [1, 2, 3, 4, 5] and the filter condition is x > 3. 
Expected output: [4, 5]. Actual output: []. Here's the code:

function filterArray(arr, threshold) {
  return arr.filter(x => x > threshold);
}
console.log(filterArray([1,2,3,4,5], "3")); // returns []
```

📝 语法分析：`is supposed to` 表示"本应该"（实际没有），对比 expected vs actual 的结构让 AI 能快速定位问题（这里是字符串 `"3"` 和数字比较的问题）。

---

**对比 5：请求解释**

❌ **坏 prompt**：
```
explain
```

✅ **好 prompt**：
```
Explain this regular expression step by step: 
/^(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/
What does each part match? Give an example of a string that matches 
and one that doesn't.
```

📝 语法分析：`step by step` 指定解释方式；`What does each part match?` 追加具体问题；`Give an example of... and one that doesn't` 要求正反例对比。

---

**对比 6：代码审查**

❌ **坏 prompt**：
```
review this
```

✅ **好 prompt**：
```
Review this Python function for potential bugs, security issues, and 
performance problems. Pay special attention to SQL injection risks and 
error handling. Suggest specific improvements with code examples.
```

📝 `Pay special attention to` = "特别关注"，用于引导 AI 的重点关注方向。

---

**对比 7：学习概念**

❌ **坏 prompt**：
```
tell me about docker
```

✅ **好 prompt**：
```
Explain Docker containers vs virtual machines for a developer who 
understands Linux but has never used containerization. Focus on practical 
differences in resource usage, startup time, and isolation level. 
Use analogies if helpful.
```

📝 `for a developer who...` 定语从句设定了读者水平；`Focus on` 指定重点；`Use analogies if helpful` 条件句引导解释方式。

---

**对比 8：架构设计**

❌ **坏 prompt**：
```
how to build app
```

✅ **好 prompt**：
```
I'm building a real-time chat application that needs to support 10,000 
concurrent users. The tech stack is Node.js + React + MongoDB. Suggest 
an architecture that handles WebSocket connections efficiently. Consider 
message persistence, user presence, and horizontal scaling.
```

📝 好 prompt 的公式 = **具体名词** + **描述性从句** + **上下文信息** + **明确约束**。

---

### 4.2 常见混淆短语

| 你想表达的意思 | ❌ 容易误用 | ✅ 正确表达 |
|--------------|-----------|-----------|
| "代替" | ~~replace to~~ | replace **with** / instead of |
| "兼容" | ~~compatible to~~ | compatible **with** |
| "取决于" | ~~depend of~~ | depend **on** / depending on |
| "由……组成" | ~~consist in~~ | consist **of** |
| "负责" | ~~responsible of~~ | responsible **for** |
| "类似于" | ~~similar with~~ | similar **to** |
| "不同于" | ~~different with~~ | different **from** |
| "基于" | ~~base on~~ | **based on** (注意用过去分词) |

---

## 5. 技术文档实战

### 5.1 Prompt Engineering 句式模板

#### 上下文设定（Context Setting）

为 AI 提供背景信息，让它理解你的环境：

```
I'm working on a [项目类型] using [技术栈].
```

> I'm working on an **e-commerce platform** using **Next.js, TypeScript, and Prisma**.
>
> 我正在用 Next.js、TypeScript 和 Prisma 开发一个电商平台。

```
I have a [语言] codebase that [现状描述].
```

> I have a **Python** codebase that **uses Flask and SQLAlchemy for a REST API**.
>
> 我有一个 Python 代码库，用 Flask 和 SQLAlchemy 做 REST API。

```
The current behavior is [X], but I expect [Y].
```

> The current behavior is **the page refreshes on form submit**, but I expect **it to stay on the same page and show a success message**.
>
> 当前行为是表单提交时页面刷新，但我期望它停留在当前页面并显示成功消息。

```
Here is the relevant code: ...
```

> Here is the relevant code:
> ```js
> app.post('/api/users', async (req, res) => { ... });
> ```

#### 任务描述（Task Description）

明确告诉 AI 你需要什么：

| 句型 | 语气 | 适用场景 |
|------|------|---------|
| `I need you to...` | 直接 | 明确的需求 |
| `I want you to...` | 直接 | 个人偏好 |
| `Please help me...` | 礼貌 | 复杂任务 |
| `Your task is to...` | 正式 | 结构化 prompt |
| `The goal is to...` | 客观 | 说明目标 |

> **Your task is to** refactor the authentication module to support OAuth 2.0 in addition to the existing JWT-based auth.

> **I need you to** write a migration script that adds a `created_at` column to the `orders` table.

#### 约束条件（Constraints）

用约束条件缩小 AI 的输出范围：

```
Use only [X]. / Do not use [Y].
```

> **Use only** the standard library. **Do not use** any external dependencies.

```
Keep it under [N] lines. / Make it [quality].
```

> **Keep it under** 50 lines. **Make it** production-ready with proper error handling.

```
Follow [standard/style]. / The solution should be compatible with [X].
```

> **Follow** the Airbnb JavaScript style guide.
>
> **The solution should be compatible with** Python 3.8 and above.

```
Prioritize [X] over [Y].
```

> **Prioritize** readability **over** performance.
>
> 优先考虑可读性而非性能。

#### 输出格式要求（Output Format）

告诉 AI 你想要什么格式的回答：

| 你需要的格式 | 英文表达 |
|------------|---------|
| JSON 格式 | Return the result **as JSON** |
| Markdown 格式 | Output **in markdown format** |
| 带注释 | **Include comments** explaining each step |
| 带示例 | **Provide examples** for each case |
| 前后对比 | **Show the before and after** |
| 分步骤 | **Give me a step-by-step breakdown** |
| 表格形式 | **Present the comparison in a table** |
| 简短回答 | **Be brief** / **Keep it concise** |

#### 追问与迭代（Follow-up & Iteration）

第一次回答不满意？用这些句型迭代：

> **Can you modify this to also handle** edge cases like empty arrays and null values?
>
> 你能修改一下让它也处理空数组和 null 值这些边界情况吗？

> **What if** the input is null?
>
> 如果输入是 null 怎么办？

> **That's close, but** I also need it to support pagination.
>
> 差不多了，但我还需要它支持分页。

> **Can you simplify this?** The current implementation is too verbose.
>
> 能简化一下吗？当前实现太啰嗦了。

> **I got an error**: `ModuleNotFoundError: No module named 'redis'`. **How do I fix it?**
>
> 我遇到一个错误：`ModuleNotFoundError: No module named 'redis'`。怎么修？

> **This doesn't work because** the API requires authentication. **Can you try a different approach?**
>
> 这行不通因为 API 需要认证。你能试试不同的方法吗？

- `That's close, but...` 是非常自然的迭代表达，表示"差不多了但还差一点"

---

### 5.2 与不同 AI 工具对话的场景

#### ChatGPT / Claude（通用对话型 AI）

**代码生成 prompt**：

```
Write a TypeScript function that debounces any given function. It should:
- Accept a function and a delay in milliseconds as parameters
- Return a new function that delays invoking the original function
- Cancel the previous timer if called again within the delay period
- Use generics to preserve the original function's type signature
```

**代码解释 prompt**：

```
Explain this code line by line. I'm particularly confused about the 
reduce function and what the accumulator represents:

const result = data.reduce((acc, item) => ({
  ...acc,
  [item.category]: [...(acc[item.category] || []), item]
}), {});
```

**调试 prompt**：

```
I'm getting a "Maximum call stack size exceeded" error in this recursive 
function. The input is a deeply nested JSON object (~500 levels deep). 
The code works for shallow objects. How can I rewrite this to avoid 
stack overflow? Here's the function: ...
```

**架构讨论 prompt**：

```
I'm deciding between a monolithic and microservices architecture for a 
B2B SaaS application with 3 developers. We need user management, billing, 
notifications, and a dashboard. The expected user base is ~1000 in the 
first year. What would you recommend and why?
```

#### GitHub Copilot（代码补全 / Chat）

**行内注释作为 prompt**（在代码文件中直接写注释）：

```javascript
// Function that validates email format and returns true/false
function validateEmail(email) {
  // Copilot will auto-complete based on this comment
}

// Sort an array of objects by the 'createdAt' field in descending order

// Convert a Unix timestamp to a human-readable date string in ISO 8601 format
```

💡 写在代码注释里的 prompt 要 **简洁、具体**，Copilot 会根据注释和上下文自动补全。

**Copilot Chat 常用指令**：

| 指令 | 用途 | 示例 |
|------|------|------|
| `Explain this code` | 解释选中的代码 | 选中一段复杂逻辑后使用 |
| `Fix this` | 修复错误 | 光标放在报错行使用 |
| `Write tests for this` | 生成测试 | 选中函数后使用 |
| `/doc` | 生成文档注释 | 在函数定义上方使用 |
| `@workspace` | 搜索整个项目 | `@workspace how does auth work?` |

> `@workspace` How does the authentication flow work in this project? Which files are involved?
>
> 这个项目的认证流程是怎么运行的？涉及哪些文件？

#### Cursor / AI IDE

Cursor 等 AI IDE 支持对整个文件甚至项目级别的操作：

```
Refactor this file to use async/await instead of callbacks. 
Preserve all existing functionality and error handling.
```

```
Add error handling to all database queries in this file. Use try-catch 
blocks and log errors with the query context.
```

```
Generate TypeScript types for this API response based on the sample 
JSON data below: ...
```

#### AI Code Review

```
Review this PR for potential bugs and security issues. Focus on:
1. Input validation and sanitization
2. Error handling completeness
3. Race conditions in async code
4. SQL injection or XSS vulnerabilities
Suggest specific fixes with code examples.
```

```
Check if this code follows SOLID principles. Point out any violations 
and suggest how to fix them.
```

---

## 6. 常用词汇和短语速查

### 6.1 动作动词速查表

| 类别 | 动词 | 含义 | 例句 |
|------|------|------|------|
| **创建** | generate | 生成 | Generate a random UUID |
| | create | 创建 | Create a new database table |
| | write | 编写 | Write a unit test |
| | build | 构建 | Build a CI/CD pipeline |
| | implement | 实现 | Implement the Observer pattern |
| **解释** | explain | 解释 | Explain how event loop works |
| | describe | 描述 | Describe the data flow |
| | summarize | 总结 | Summarize this PR |
| | break down | 拆解 | Break down this algorithm |
| | walk me through | 带我过一遍 | Walk me through this code |
| **改进** | refactor | 重构 | Refactor for readability |
| | optimize | 优化 | Optimize for performance |
| | simplify | 简化 | Simplify this logic |
| | improve | 改进 | Improve error handling |
| | clean up | 清理 | Clean up unused imports |
| **调试** | debug | 调试 | Debug this memory leak |
| | fix | 修复 | Fix the null pointer exception |
| | troubleshoot | 排查 | Troubleshoot the connection issue |
| | diagnose | 诊断 | Diagnose why tests fail on CI |
| **比较** | compare | 比较 | Compare REST and GraphQL |
| | contrast | 对比 | Contrast SQL and NoSQL |
| | distinguish between | 区分 | Distinguish between `let` and `const` |
| **转换** | convert | 转换 | Convert callback to Promise |
| | transform | 变换 | Transform XML to JSON |
| | translate | 翻译/转换 | Translate this pseudocode to Python |
| | migrate | 迁移 | Migrate from MySQL to PostgreSQL |

### 6.2 修饰短语速查表

| 英文 | 含义 | 用法示例 |
|------|------|---------|
| step by step | 逐步地 | Explain step by step |
| line by line | 逐行地 | Go through line by line |
| in detail | 详细地 | Describe in detail |
| briefly | 简要地 | Briefly explain the difference |
| assuming / given that | 假设 | Assuming the user is logged in... |
| suppose that | 假如 | Suppose that the server is down... |
| considering | 考虑到 | Considering we have limited memory... |
| instead of | 代替 | Use `map` instead of `forEach` |
| rather than | 而不是 | Return a Promise rather than using callbacks |
| as opposed to | 而非 | Use composition as opposed to inheritance |
| make sure / ensure | 确保 | Make sure to handle edge cases |
| verify / confirm | 验证 | Verify the output matches expected |
| based on | 基于 | Based on the requirements... |
| according to | 根据 | According to the documentation... |
| in the context of | 在……的上下文中 | In the context of React hooks... |

---

## 7. 实用对话模板（可直接复制使用）

以下模板中 `[方括号]` 部分替换为你的具体内容即可：

### 模板 1：代码生成 🔨

```
Write a [language] function called [name] that takes [input parameters with types] 
and returns [output with type]. 

Requirements:
- [requirement 1]
- [requirement 2]

Handle edge cases including [edge cases].
Include JSDoc/docstring comments.
```

**使用示例**：
```
Write a TypeScript function called `parseCSV` that takes a string (CSV content) 
and returns an array of objects where keys are column headers.

Requirements:
- Support quoted fields that contain commas
- Handle newlines within quoted fields

Handle edge cases including empty input, missing headers, and inconsistent 
column counts. Include JSDoc comments.
```

---

### 模板 2：Bug 修复 🐛

```
I'm getting [error message] when I [action/trigger].

Environment: [language/framework/OS/version]
Here's the code:
[paste code]

The expected behavior is [expected], but instead [actual behavior].
I've already tried [what you've tried].
```

**使用示例**：
```
I'm getting `CORS error: No 'Access-Control-Allow-Origin' header` when I 
make a fetch request from localhost:3000 to my API on localhost:8080.

Environment: React 18 frontend, Express.js backend, Chrome browser
Here's the backend code:
app.get('/api/data', (req, res) => { res.json({ data: 'test' }); });

The expected behavior is the frontend receiving the JSON response, but instead 
the browser blocks the request. I've already tried adding 
`res.setHeader('Access-Control-Allow-Origin', '*')` but it didn't help.
```

---

### 模板 3：代码审查 🔍

```
Review the following [language] code for [aspects].
Suggest specific improvements with code examples.

Focus areas:
- [focus 1]
- [focus 2]

[paste code]
```

**审查方面可选项**：bugs / performance / security / readability / maintainability / error handling / test coverage

---

### 模板 4：概念解释 📖

```
Explain [concept] as if I'm a [level] developer who understands [prerequisites] 
but has never worked with [topic].

Use [language/framework] examples.
Compare it to [something familiar] if that helps.
```

**使用示例**：
```
Explain dependency injection as if I'm a junior developer who understands 
JavaScript classes but has never worked with IoC containers.

Use TypeScript examples.
Compare it to passing arguments to functions if that helps.
```

---

### 模板 5：代码重构 🔧

```
Refactor this [language] code to [goal].
Keep the same external behavior (inputs and outputs must not change).

Specific improvements I'm looking for:
- [improvement 1]
- [improvement 2]

[paste code]
```

**重构目标可选项**：improve readability / reduce duplication / follow SOLID principles / improve testability / reduce complexity / extract reusable components

---

### 模板 6：架构设计 🏗️

```
I'm building a [type] application that needs to [key requirements].

Tech stack: [technologies]
Team size: [number] developers
Expected scale: [users/requests/data volume]

Suggest an architecture that [quality goals].
Consider [specific constraints or concerns].
```

**使用示例**：
```
I'm building a real-time collaborative document editor that needs to 
support concurrent editing by up to 50 users per document.

Tech stack: Node.js, React, PostgreSQL
Team size: 4 developers
Expected scale: 10,000 documents, 5,000 daily active users

Suggest an architecture that ensures consistency and low latency.
Consider conflict resolution strategies and offline support.
```

---

### 模板 7：测试编写 🧪

```
Write [test type] tests for [function/component/module] using [testing framework].

Cover the following scenarios:
1. [happy path]
2. [edge case 1]
3. [edge case 2]
4. [error case]

Use [mocking strategy] for [external dependencies].
```

**使用示例**：
```
Write unit tests for the `UserService.register` method using Jest.

Cover the following scenarios:
1. Successful registration with valid email and password
2. Duplicate email returns appropriate error
3. Password shorter than 8 characters is rejected
4. Database connection failure is handled gracefully

Use mock functions for the UserRepository and EmailService dependencies.
```

---

### 模板 8：学习对比 📚

```
What is the difference between [A] and [B] in [context]?

Specifically:
- When should I use each?
- What are the trade-offs?
- Give a practical example where [A] is better and one where [B] is better.
```

**使用示例**：
```
What is the difference between `useEffect` and `useLayoutEffect` in React?

Specifically:
- When should I use each?
- What are the trade-offs in terms of performance and user experience?
- Give a practical example where `useLayoutEffect` is better and one where 
  `useEffect` is sufficient.
```

---

### 模板 9：错误排查 🔥

```
I'm trying to [goal] but running into an issue.

Error message: [full error]
Stack trace: [relevant parts]
This started happening after [recent change].
It works fine when [working condition] but fails when [failing condition].

Environment: [versions, OS, etc.]
```

---

### 模板 10：迁移/升级 🚀

```
I need to migrate [project/module] from [old tech/version] to [new tech/version].

Current setup:
- [current state description]

Requirements:
- [requirement 1: e.g., zero downtime]
- [requirement 2: e.g., backward compatibility]

Give me a step-by-step migration plan with code examples for each step.
```

---

## 8. 小练习

### 练习 1：改写坏 Prompt

将以下模糊的 prompt 改写为高质量的 prompt：

**a)** `help with database`

**b)** `code not working, fix please`

**c)** `how to test`

---

### 练习 2：选择正确的句型

根据场景选择最合适的 prompt 句型（祈使句 / 疑问句 / 条件句 / 角色设定句）：

**a)** 你想让 AI 帮你写一个排序函数 → 用______句

**b)** 你想知道两个库的区别 → 用______句

**c)** 你想让 AI 在假设某个条件下分析代码 → 用______句

**d)** 你想让 AI 以安全专家的角度审查代码 → 用______句 + ______句

---

### 练习 3：完成 Prompt 模板

用合适的英文填入空白处：

**a)** `_______ a React component that displays a paginated list of users.`

**b)** `What is the _______ between Redux and Context API?`

**c)** `_______ the user has already logged in, write a function that fetches their profile data.`

**d)** `I'm getting a "404 Not Found" error _______ I send a GET request to /api/users.`

**e)** `Can you _______ this to also handle the case where the input array is empty?`

---

### 练习 4：Prompt 改错

找出以下 prompt 中的语法错误并改正：

**a)** `You explain me how Promise works.`

**b)** `Write a function who validates the input.`

**c)** `Make a code compatible to Python 2.`

**d)** `I want you refactor this code.`

---

### 练习 5：实战——写一个完整 Prompt

场景：你正在开发一个 Node.js + Express 后端项目，需要写一个接口，接受用户上传的 CSV 文件，解析内容，存入 MongoDB 数据库。请写一个完整的英文 prompt 发给 AI，包含上下文、任务、约束和输出格式要求。

---

### 参考答案

<details>
<summary>点击展开答案</summary>

**练习 1 参考答案**：

**a)**
```
I'm using PostgreSQL 15 for a web application. I need to design a database 
schema for a blog system that supports posts, comments, tags, and user 
accounts. Each post can have multiple tags (many-to-many). Generate the 
CREATE TABLE statements with appropriate indexes and foreign keys.
```

**b)**
```
My Express.js route handler throws "Cannot set headers after they are sent 
to the client" when processing this POST request. The function calls 
res.json() inside a forEach loop. Here's the code: [paste code]. 
How do I fix this so it only sends one response?
```

**c)**
```
Write unit tests for this React login form component using React Testing 
Library and Jest. Cover the following scenarios:
1. Renders email and password fields
2. Shows validation error for invalid email
3. Calls onSubmit with credentials when form is valid
4. Disables submit button while loading
```

---

**练习 2 参考答案**：

a) 祈使句：`Write a sorting function that...`

b) 疑问句：`What is the difference between X and Y?`

c) 条件句：`Assuming/Given that [condition], analyze...`

d) 角色设定句 + 祈使句：`Act as a security expert. Review this code for...`

---

**练习 3 参考答案**：

a) **Create** / **Write** / **Build**

b) **difference**

c) **Assuming** / **Given that**

d) **when** / **whenever**

e) **modify**

---

**练习 4 参考答案**：

a) ❌ `You explain me how Promise works.`
   ✅ `Explain (to me) how Promises work.`（用祈使句；Promise 复数加 s；explain 不能双宾语直接接人，要用 `explain to me`）

b) ❌ `Write a function who validates the input.`
   ✅ `Write a function **that** validates the input.`（修饰事物用 `that`，不用 `who`；`who` 只用于人）

c) ❌ `Make a code compatible to Python 2.`
   ✅ `Make **the** code compatible **with** Python 2.`（`the code` 特指这段代码；`compatible with` 是固定搭配）

d) ❌ `I want you refactor this code.`
   ✅ `I want you **to** refactor this code.`（`want someone to do` 是固定结构，必须有 `to`）

---

**练习 5 参考答案**：

```
I'm working on a Node.js + Express.js backend project with MongoDB (using 
Mongoose). I need to create an API endpoint for CSV file uploads.

Your task is to:
1. Create a POST endpoint at `/api/upload/csv` that accepts a CSV file
2. Parse the CSV content and validate each row
3. Save the parsed data to a MongoDB collection called `imports`

Requirements:
- Use multer for file upload handling
- Use csv-parser or papaparse for CSV parsing
- Validate that required columns (name, email, phone) exist
- Skip rows with invalid email formats and log them
- Return a summary: { total, imported, skipped, errors }

Constraints:
- Handle files up to 10MB
- Use streaming to avoid loading the entire file into memory
- Add proper error handling for malformed CSV files
- Return 400 if the file is not CSV format

Please include the route handler, Mongoose schema, and a sample test 
using Jest + supertest.
```

</details>

---

## 9. 本章小结

### 关键要点回顾

1. **英文 prompt 效果更好**——训练数据丰富 + 术语零损耗 + 练英文不丢人
2. **四大句型**——祈使句（最核心）、疑问句、条件句、角色设定句
3. **好 prompt 的公式**——角色 + 上下文 + 任务 + 约束 + 输出格式
4. **好 vs 坏的本质区别**——具体 vs 模糊，信息完整 vs 信息缺失
5. **迭代很正常**——第一次不满意就追问，用 `That's close, but...` / `Can you modify...` / `What if...`

### Prompt 写作 Cheat Sheet

```
┌─────────────────────────────────────────────────────────────┐
│                    Prompt 结构速查                           │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  1. [角色] Act as a senior engineer who specializes in...   │
│                                                             │
│  2. [上下文] I'm working on... using... The current         │
│     behavior is... but I expect...                          │
│                                                             │
│  3. [任务] Write / Create / Explain / Fix / Refactor...     │
│                                                             │
│  4. [约束] Use only... / Do not... / Keep it under...       │
│     Prioritize X over Y / Compatible with...                │
│                                                             │
│  5. [输出] Return as JSON / Step by step / Include          │
│     comments / Show before and after                        │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                    常用句型速查                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  祈使句:  Write a function that...                          │
│  疑问句:  What is the difference between A and B?           │
│  条件句:  Given/Assuming [condition], do [task]             │
│  角色句:  Act as a [role] who [expertise]                   │
│  追问句:  Can you modify this to also handle...?            │
│  否定句:  Do not use... / Don't include...                  │
│                                                             │
├─────────────────────────────────────────────────────────────┤
│                    迭代追问速查                               │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  差一点:  That's close, but I also need...                  │
│  加需求:  Can you modify this to also handle...?            │
│  假设:    What if the input is null/empty/invalid?          │
│  简化:    Can you simplify/make this more concise?          │
│  报错:    I got an error: [msg]. How do I fix it?           │
│  换方案:  This doesn't work because... Try another approach │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```

---

> 📌 **记住**：写 prompt 和写代码一样——**越具体，bug 越少**。模糊的 prompt 就像模糊的需求文档，只会得到模糊的回答。花 30 秒多写几个约束条件，能省下 10 分钟的来回迭代。
