# 第24章：README 与 API 文档写作

## 1. 本章目标

学完本章，你将能够：

- ✅ 撰写结构清晰、语法正确的 README 文档
- ✅ 掌握 API 文档的标准表达模式（参数描述、返回值、异常说明）
- ✅ 正确使用祈使句（imperative）、一般现在时（present simple）和被动语态撰写技术文档
- ✅ 理解 Badge、TOC、Contributing 等 README 惯用结构
- ✅ 分辨 README 与 API 文档中常见的语法错误并加以修正

---

## 2. 核心概念

### 2.1 README 的本质

README 是一个项目的"门面"。它需要在最短的时间内告诉读者三件事：**这个项目是什么**（What）、**为什么要用它**（Why）、**怎么用**（How）。

好的 README 遵循一个核心原则：**让陌生人在 5 分钟内跑起来**。

### 2.2 README 的标准结构

| 章节 | 英文名 | 作用 |
|------|--------|------|
| 项目名称 | Project Name | 一目了然地传达项目定位 |
| 简介 | Description | 1-2 句话概括项目功能 |
| 徽章 | Badges | 可视化展示构建状态、版本号、许可证等 |
| 功能列表 | Features | 列出核心特性 |
| 安装 | Installation | 告诉用户如何安装 |
| 用法 | Usage / Quick Start | 展示最基本的使用方式 |
| 配置 | Configuration | 说明可配置项 |
| API 参考 | API Reference | 详细的接口文档 |
| 贡献指南 | Contributing | 告诉开发者如何参与 |
| 许可证 | License | 声明版权与使用许可 |

### 2.3 API 文档的本质

API 文档是"契约"——它精确描述函数的**输入**（参数）、**输出**（返回值）和**副作用**（异常/错误）。API 文档的语言必须准确、无歧义。

### 2.4 三种核心语法角色

| 语法 | 用途 | 例子 |
|------|------|------|
| 祈使句 (Imperative) | 给用户下指令 | "Install the package." |
| 一般现在时 (Present Simple) | 描述功能/行为 | "This function returns a string." |
| 被动语态 (Passive Voice) | 描述设计意图/状态 | "The config is loaded automatically." |

> 💡 **记忆口诀**：指令用祈使，描述用现在时，设计用被动。

---

## 3. 技术例句精讲

### 3.1 项目描述（Description）——一般现在时 + 被动语态

**模式一："A + 形容词 + 名词 + for..."**

> ✅ **A lightweight library for building reactive user interfaces.**
>
> 一个用于构建响应式用户界面的轻量级库。

- "lightweight" 是高频形容词，表示"轻量的"
- "for + doing" 表示"用于做某事"

> ✅ **A fast and reliable tool that simplifies database migrations.**
>
> 一个快速可靠的工具，可简化数据库迁移。

- "that simplifies..." 是定语从句，用**一般现在时**描述工具的功能
- 注意 "simplifies" 带第三人称单数 -s

> ✅ **An open-source framework designed to make server-side rendering effortless.**
>
> 一个旨在让服务端渲染变得毫不费力的开源框架。

- "designed to..." 是过去分词短语作后置定语（被动含义：被设计用来……）
- "effortless" 比 "easy" 更高级，意为"毫不费力的"

**模式二：主语 + 动词（一般现在时）**

> ✅ **Fastify provides a highly performant HTTP server with minimal overhead.**
>
> Fastify 提供了一个高性能、低开销的 HTTP 服务器。

- 用一般现在时 "provides" 描述项目本身具备的能力
- "with minimal overhead" 介词短语作伴随状语

> ✅ **This CLI tool automates the deployment process and reduces human error.**
>
> 这个 CLI 工具自动化了部署流程，并减少了人为错误。

- 两个并列动词 "automates" 和 "reduces"，都用第三人称单数

---

### 3.2 安装章节（Installation）——祈使句

安装章节**全部使用祈使句**。祈使句的特点：省略主语 "You"，动词用原形。

> ✅ **Install the package via npm:**
>
> 通过 npm 安装该包：

```bash
npm install axios
`````

> ✅ **Clone the repository and install dependencies:**
>
> 克隆仓库并安装依赖：

```bash
git clone https://github.com/user/project.git
cd project
npm install
`````

> ✅ **Add the following line to your `Cargo.toml`:**
>
> 将以下行添加到你的 `Cargo.toml` 中：

```toml
[dependencies]
serde = "1.0"
`````

> ⚠️ **常见错误对比**：
>
> - ❌ ~~You should install the package by running npm install.~~（啰嗦，不符合技术文档风格）
> - ❌ ~~Installing the package with npm.~~（动名词短语不是完整句子，也不是祈使句）
> - ✅ **Install the package with npm.**（简洁的祈使句 ✔️）

---

### 3.3 用法章节（Usage）——祈使句 + 一般现在时混合

用法章节通常先用祈使句给出操作步骤，再用现在时解释代码行为。

> ✅ **Import the module and call the `connect` function:**
>
> 导入模块并调用 `connect` 函数：

```javascript
import { connect } from 'my-db';

const db = connect({ host: 'localhost', port: 5432 });
`````

> ✅ **The `connect` function returns a database client instance.**
>
> `connect` 函数返回一个数据库客户端实例。

- 第一句是祈使句："Import... and call..."
- 第二句是一般现在时："returns"，描述函数的行为

> ✅ **Pass a configuration object to customize the behavior:**
>
> 传入一个配置对象来自定义行为：

```javascript
const app = createApp({
  debug: true,
  port: 3000,
});
```

---

### 3.4 API 参考（API Reference）——最严谨的技术语言

#### 参数描述

> ✅ **`options` (Object) — Accepts an object with the following properties:**
>
> `options`（对象）—— 接受一个包含以下属性的对象：

| Property | Type | Required | Description |
|----------|------|----------|-------------|
| `host` | `string` | Yes | The hostname of the database server. |
| `port` | `number` | No | The port number. Defaults to 5432. |
| `ssl` | `boolean` | No | Whether to use SSL. Defaults to `false`. |

- "Defaults to..." 是 API 文档的固定表达，表示"默认值为……"
- "Whether to..." 表示"是否……"

#### 返回值描述

> ✅ **Returns a `Promise` that resolves to a `User` object.**
>
> 返回一个 Promise，解析为一个 User 对象。

> ✅ **Returns `null` if no matching record is found.**
>
> 如果找不到匹配的记录，返回 `null`。

- "resolves to" 是描述 Promise 返回值的标准用法
- 注意被动语态 "is found"，因为主语 "record" 是被找到的

#### 异常/错误描述

> ✅ **Throws an `AuthenticationError` if the provided credentials are invalid.**
>
> 如果提供的凭据无效，则抛出 `AuthenticationError`。

> ✅ **Throws a `TypeError` if the first argument is not a string.**
>
> 如果第一个参数不是字符串，则抛出 `TypeError`。

- "Throws... if..." 是 API 文档描述异常的标准句式
- "provided" 是过去分词作定语，修饰 "credentials"

#### 完整的 API 文档示例

```
### `createUser(data)`

Creates a new user in the database.

**Parameters:**

- `data` (Object) — An object with the following properties:
  - `name` (string, required) — The display name of the user.
  - `email` (string, required) — A valid email address.
  - `role` (string, optional) — The user's role. Defaults to "viewer".

**Returns:**

A `Promise` that resolves to the created `User` object.

**Throws:**

- `ValidationError` — If required fields are missing or invalid.
- `ConflictError` — If a user with the same email already exists.

**Example:**

const user = await createUser({
  name: 'Alice',
  email: 'alice@example.com',
  role: 'admin',
});
console.log(user.id); // => "usr_abc123"
`````

---

### 3.5 其他常用章节的表达

#### Features（功能列表）——一般现在时 / 无动词短语

> ✅ **Supports both REST and GraphQL endpoints.**
>
> 支持 REST 和 GraphQL 端点。

> ✅ **Zero dependencies — works out of the box.**
>
> 零依赖——开箱即用。

> ✅ **Built-in support for TypeScript.**
>
> 内建 TypeScript 支持。

- 功能列表可以用完整句（带动词），也可以用名词短语（如 "Built-in support..."）
- 但要**保持风格统一**：要么全用句子，要么全用短语

#### Prerequisites（前置条件）

> ✅ **Ensure that Node.js (v18 or later) is installed on your machine.**
>
> 确保你的机器上已安装 Node.js（v18 或更高版本）。

> ✅ **You will need Docker and Docker Compose to run the development environment.**
>
> 你需要 Docker 和 Docker Compose 来运行开发环境。

#### Contributing（贡献指南）

> ✅ **Fork the repository and create a new branch for your feature.**
>
> Fork 仓库并为你的功能创建一个新分支。

> ✅ **Make sure all tests pass before submitting a pull request.**
>
> 在提交 PR 之前，确保所有测试通过。

---

## 4. 对比辨析

### 4.1 祈使句 vs. 陈述句：什么时候用哪个？

| 场景 | 正确写法 | 错误写法 | 原因 |
|------|----------|----------|------|
| 安装指令 | ✅ Run `npm install`. | ❌ You can run `npm install`. | 指令要直接，不需要 "You can" |
| 描述行为 | ✅ The function returns a string. | ❌ Return a string. | 描述行为不是下命令 |
| 配置说明 | ✅ Set `DEBUG=true` to enable logging. | ❌ `DEBUG=true` enables logging to be set. | 混淆了主动与被动 |

### 4.2 "Returns" vs. "Return"

> ❌ **Return a Promise that resolves to a User object.**
>
> （这是祈使句，意思变成"你去返回一个 Promise"——不对！）

> ✅ **Returns a Promise that resolves to a User object.**
>
> （第三人称单数，主语是函数本身——描述函数的行为）

💡 **规则**：API 文档描述函数行为时，**永远用第三人称单数**（Returns / Throws / Accepts），因为隐含主语是 "This function"。

### 4.3 "a" vs. "the" 在文档中的区别

| 表达 | 含义 | 适用场景 |
|------|------|----------|
| Returns **a** User object. | 返回某一个 User 对象（泛指） | 首次提到、不确定具体哪一个 |
| Returns **the** created User object. | 返回那个已创建的 User 对象（特指） | 上下文中已提到或有限定词 |

> ✅ **`createUser` returns a `User` object. The object contains an auto-generated `id` field.**
>
> 第一句用 "a"（首次提到），第二句用 "The"（回指上文的 object）。

### 4.4 被动语态 vs. 主动语态

| 被动 | 主动 | 哪个更好？ |
|------|------|-----------|
| The config file is loaded automatically. | The system loads the config file automatically. | 都可以，但被动更常见于描述"被设计的行为" |
| Errors are logged to stderr. | The logger writes errors to stderr. | 被动更简洁，隐藏了实现细节 |
| This feature was deprecated in v2.0. | We deprecated this feature in v2.0. | 被动更正式，避免使用 "we" |

💡 **技术文档偏好**：描述系统行为时多用被动，给用户下指令时用主动（祈使句）。

### 4.5 常见的 README 语法陷阱

| ❌ 错误 | ✅ 正确 | 问题分析 |
|---------|---------|----------|
| This library helping you build... | This library **helps** you build... | 缺谓语动词，用了现在分词 |
| To install, running `npm install`. | To install, **run** `npm install`. | "To + 动词原形" 后面应接祈使句 |
| It is fast, lightweight, and easy to using. | It is fast, lightweight, and easy **to use**. | "easy to + 动词原形"，不是 "to + doing" |
| The function receive a callback. | The function **receives** a callback. | 第三人称单数忘加 -s |
| Documentations for the API... | **Documentation** for the API... | "documentation" 是不可数名词 |

---

## 5. 技术文档实战

### 实战一：为一个项目写完整 README

假设你写了一个名为 `quick-cache` 的 Node.js 内存缓存库，请按以下模板撰写 README：

```markdown
# quick-cache

![npm version](https://img.shields.io/npm/v/quick-cache)
![build status](https://img.shields.io/github/actions/workflow/status/user/quick-cache/ci.yml)
![license](https://img.shields.io/npm/l/quick-cache)

A lightweight, zero-dependency in-memory cache for Node.js applications.
It supports TTL-based expiration and LRU eviction out of the box.

## Features

- ⚡ Fast get/set operations with O(1) time complexity
- 🕐 Built-in TTL (time-to-live) support
- 🔄 LRU (Least Recently Used) eviction policy
- 📦 Zero dependencies
- 🔒 Thread-safe for worker threads

## Installation

Install with npm:

npm install quick-cache

Or with Yarn:

yarn add quick-cache

## Quick Start

Import the library and create a cache instance:

const { Cache } = require('quick-cache');

const cache = new Cache({ maxSize: 1000, ttl: 60000 });

cache.set('user:1', { name: 'Alice' });
console.log(cache.get('user:1')); // => { name: 'Alice' }

The `Cache` constructor accepts an options object. The `get` method
returns the cached value, or `undefined` if the key has expired or
does not exist.

## Configuration

| Option | Type | Default | Description |
|--------|------|---------|-------------|
| `maxSize` | `number` | `Infinity` | The maximum number of entries. |
| `ttl` | `number` | `0` | Time-to-live in milliseconds. Set to `0` to disable. |
| `onEvict` | `function` | `undefined` | A callback invoked when an entry is evicted. |

## API Reference

### `new Cache(options?)`

Creates a new cache instance.

**Parameters:**

- `options` (Object, optional) — See the Configuration section above.

**Returns:** A `Cache` instance.

### `cache.set(key, value, ttl?)`

Stores a value in the cache.

**Parameters:**

- `key` (string) — The cache key.
- `value` (any) — The value to store.
- `ttl` (number, optional) — Overrides the default TTL for this entry.

**Returns:** The `Cache` instance (for method chaining).

### `cache.get(key)`

Retrieves a value from the cache.

**Parameters:**

- `key` (string) — The cache key to look up.

**Returns:** The cached value, or `undefined` if the key does not
exist or has expired.

### `cache.delete(key)`

Removes an entry from the cache.

**Parameters:**

- `key` (string) — The key to remove.

**Returns:** `true` if the entry was found and removed, `false`
otherwise.

**Throws:**

- `TypeError` — If `key` is not a string.

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository.
2. Create a new branch (`git checkout -b feature/my-feature`).
3. Commit your changes (`git commit -m 'Add my feature'`).
4. Push to the branch (`git push origin feature/my-feature`).
5. Open a pull request.

Make sure all tests pass before submitting:

npm test

## License

This project is licensed under the MIT License. See the LICENSE file
for details.
`````

#### 语法点逐段分析

| 章节 | 语法特征 | 举例 |
|------|----------|------|
| Description | 一般现在时 + 被动含义短语 | "supports TTL-based expiration" |
| Features | 名词短语（无动词） | "Built-in TTL support" |
| Installation | 祈使句 | "Install with npm" |
| Quick Start | 祈使句 + 现在时交替 | "Import..." → "returns the cached value" |
| Configuration | 现在时 + 被动 | "invoked when an entry is evicted" |
| API Reference | 第三人称现在时 | "Creates / Stores / Retrieves / Removes" |
| Contributing | 祈使句 | "Fork the repository" |

---

### 实战二：Badge（徽章）解读

README 顶部常见的 Badge 用于可视化展示项目状态：

| Badge 示例 | 含义 | 英文说明 |
|------------|------|----------|
| ![build: passing](https://img.shields.io/badge/build-passing-brightgreen) | CI 构建通过 | The latest build is passing. |
| ![coverage: 95%](https://img.shields.io/badge/coverage-95%25-green) | 测试覆盖率 | 95% of the code is covered by tests. |
| ![npm: v2.1.0](https://img.shields.io/badge/npm-v2.1.0-blue) | 当前版本 | The latest published version is 2.1.0. |
| ![license: MIT](https://img.shields.io/badge/license-MIT-yellow) | 开源许可证 | This project is licensed under the MIT License. |
| ![downloads: 10k/week](https://img.shields.io/badge/downloads-10k%2Fweek-brightgreen) | 周下载量 | The package is downloaded 10,000 times per week. |

💡 Badge 使用被动语态或一般现在时来描述状态。

---

### 实战三：分析优秀 README 的语言模式

以下摘取几个知名项目的 README 开头，分析其语法选择：

**Express.js:**
> "Fast, unopinionated, minimalist web framework for Node.js."

- 纯名词短语，无动词 → 简洁有力
- 三个形容词并列："Fast, unopinionated, minimalist"

**React:**
> "A JavaScript library for building user interfaces."

- "A + 名词 + for doing" 经典模式
- 一句话定位：是什么（library）+ 用来做什么（building user interfaces）

**Axios:**
> "Promise based HTTP client for the browser and node.js."

- 省略了冠词 "A" → 更像标语
- "Promise based" 作前置定语修饰 "HTTP client"

💡 **共同特点**：项目描述通常是**一个名词短语**或**一句简短的陈述句**，不超过两行。

---

## 6. 小练习

### 练习 1：修正语法错误

以下 README 片段包含语法错误，请找出并改正：

```
## Introduce

This library help you to building fast API servers.
Installing the dependencies by running npm install.
The function receive two arguments and return a result.
For more documentations, see the wiki.
```

::: details 💡 点击查看答案

```
## Introduction

This library helps you build fast API servers.
Install the dependencies by running npm install.
The function receives two arguments and returns a result.
For more documentation, see the wiki.
```

**改正点：**

| 原文 | 改正 | 原因 |
|------|------|------|
| Introduce | **Introduction** | 章节标题应该用名词 |
| help | **helps** | 第三人称单数 |
| to building | **build** | "help sb (to) do sth"，不用 doing |
| Installing... by running | **Install**... by running | 指令应该用祈使句 |
| receive / return | **receives / returns** | 第三人称单数 |
| documentations | **documentation** | 不可数名词，无复数形式 |

:::

---

### 练习 2：将中文需求翻译为 API 文档

将以下中文描述翻译为标准 API 文档格式：

> `fetchUser(id)` 函数：根据 ID 获取用户。参数 `id` 是字符串类型，必填。返回一个 Promise，解析为 User 对象。如果用户不存在，抛出 NotFoundError。

::: details 💡 点击查看答案

```
### `fetchUser(id)`

Fetches a user by their ID.

**Parameters:**

- `id` (string, required) — The unique identifier of the user.

**Returns:**

A `Promise` that resolves to a `User` object.

**Throws:**

- `NotFoundError` — If no user with the given ID exists.
`````

**语法要点：**
- "Fetches" 用第三人称单数（隐含主语 "This function"）
- "by their ID" 用介词 "by" 表示"通过/根据"
- "resolves to" 是 Promise 返回值的标准搭配
- "If no user... exists" 用一般现在时

:::

---

### 练习 3：选择正确的语态

为以下场景选择正确的写法（A 或 B）：

**场景 1：** 告诉用户如何启动开发服务器

- A) The development server is started by running `npm run dev`.
- B) Run `npm run dev` to start the development server.

**场景 2：** 描述一个函数的返回值

- A) Returns an array of matching results.
- B) Return an array of matching results.

**场景 3：** 说明某个配置项的默认值

- A) The `timeout` option defaults to 30 seconds.
- B) Default the `timeout` option to 30 seconds.

::: details 💡 点击查看答案

1. ✅ **B**）`Run npm run dev to start the development server.`
   - 用户指令 → 祈使句。A 虽然语法正确，但过于被动，不符合技术文档给指令的风格。

2. ✅ **A**）`Returns an array of matching results.`
   - 描述函数行为 → 第三人称单数。B 是祈使句，意思变成"你去返回"。

3. ✅ **A**）`The timeout option defaults to 30 seconds.`
   - 描述默认行为 → 一般现在时。B 是祈使句，意思变成"你去把它默认为"，不通。

:::

---

### 练习 4：补全 README 章节

为以下项目补写 **Description** 和 **Features** 章节：

> 项目名称：`json-validator`
> 功能：一个 JSON Schema 验证库，支持 Draft-07 标准，速度快，错误信息友好，支持自定义关键字。

::: details 💡 点击查看答案

```markdown
# json-validator

A fast and developer-friendly JSON Schema validation library
that fully supports the Draft-07 specification.

## Features

- 🚀 High-performance validation engine
- 📋 Full compliance with JSON Schema Draft-07
- 💬 Clear, human-readable error messages
- 🔧 Extensible with custom keywords
- 📦 Zero configuration required
`````

**语法分析：**
- Description 用了 "A + adj + adj + 名词 + that + 动词" 经典模式
- Features 全部使用名词短语，风格一致
- "fully supports" → 副词 + 动词（一般现在时）
- "Extensible with..." → 形容词短语，简洁地表达"可以通过…扩展"

:::

---

### 练习 5：改写为更地道的表达

将以下"中式英语" README 片段改写为地道的技术英语：

```
This is a tool for help developer to manage their project
dependency. You can use it to check if your dependency is
latest version. It is very easy to use and have no dependency.
```

::: details 💡 点击查看答案

```
A command-line tool that helps developers manage project
dependencies. It checks whether your dependencies are up to
date. Lightweight and dependency-free.
```

**改写要点：**

| 原文问题 | 改写 | 原因 |
|----------|------|------|
| "This is a tool for help" | "A tool that helps" | "for + doing" 或 "that + 动词" |
| "help developer" | "helps developers" | 第三人称 -s；developer 用复数泛指 |
| "to manage their" | "manage" | 简洁直接 |
| "is latest version" | "are up to date" | 固定搭配 "up to date"；复数主语 |
| "easy to use and have" | — | 重写为短语更简洁 |
| "have no dependency" | "dependency-free" | 复合形容词，更地道 |

:::

---

## 7. 本章小结 + Cheat Sheet

### 小结

1. **README 结构有规范**：Name → Description → Badges → Features → Installation → Usage → Configuration → API Reference → Contributing → License
2. **三种语法各司其职**：祈使句给指令、现在时描述功能、被动语态描述设计
3. **API 文档是契约**：参数用 "Accepts"、返回值用 "Returns...resolves to"、异常用 "Throws...if"
4. **保持风格统一**：Features 全用短语或全用句子；不要混搭
5. **注意第三人称单数**：描述函数行为时 Returns / Accepts / Throws 都要加 -s

---

### Cheat Sheet

```
┌─────────────────────────────────────────────────────────────┐
│              README & API 文档写作速查表                       │
├─────────────────────────────────────────────────────────────┤
│                                                             │
│  📌 项目描述 (Description)                                    │
│  ─────────────────────────                                  │
│  • "A lightweight library for ..."                          │
│  • "A fast and reliable tool that ..."                      │
│  • "An open-source framework designed to ..."               │
│  → 一般现在时 / 名词短语                                      │
│                                                             │
│  📌 安装 (Installation)                                      │
│  ─────────────────────                                      │
│  • "Install with npm: ..."                                  │
│  • "Clone the repository and install dependencies."         │
│  • "Add the following to your config file:"                 │
│  → 全部祈使句（动词原形开头）                                   │
│                                                             │
│  📌 用法 (Usage)                                             │
│  ────────────                                               │
│  • "Import the module and call ..."       (祈使句)           │
│  • "The function returns ..."             (一般现在时)        │
│  • "Pass an options object to customize." (祈使句)           │
│                                                             │
│  📌 API 参考 (API Reference)                                 │
│  ──────────────────────────                                 │
│  参数:   "Accepts an object with the following properties:"  │
│  返回值: "Returns a Promise that resolves to ..."            │
│  默认值: "Defaults to 5432."                                 │
│  异常:   "Throws a TypeError if ..."                         │
│  可选:   "(optional) — Description. Defaults to ..."         │
│  → 第三人称单数（隐含主语 This function）                      │
│                                                             │
│  📌 功能列表 (Features)                                      │
│  ──────────────────────                                     │
│  • "Supports REST and GraphQL."     (完整句)                 │
│  • "Built-in TypeScript support."   (名词短语)               │
│  → 选一种风格并保持统一                                       │
│                                                             │
│  📌 常用章节标题                                              │
│  ────────────────                                           │
│  Getting Started │ Prerequisites  │ Quick Start              │
│  Table of Contents│ Built With    │ Acknowledgments          │
│  Configuration   │ Contributing  │ Changelog                │
│                                                             │
│  ⚠️  常见错误                                                │
│  ────────────                                               │
│  ❌ documentations  → ✅ documentation (不可数)               │
│  ❌ The function receive → ✅ receives (三单 -s)              │
│  ❌ help you to building → ✅ help you build                  │
│  ❌ Return a string. (API描述) → ✅ Returns a string.         │
│  ❌ easy to using → ✅ easy to use                            │
│                                                             │
└─────────────────────────────────────────────────────────────┘
```
