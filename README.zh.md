# DSH · 对话累计 Token 用量

[English](README.md) | 中文

![Session Token Total 图标](assets/icon-180.png)

一个轻量的 [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) 插件，在输入框下方显示**当前对话的历史累计 token 用量**。

- 每个会话独立统计，互不干扰。
- 全局生效：安装后所有对话框下方都会显示。
- 纯插件、零依赖、无需构建，不修改 DSH 源码。
- 数据来自官方 `tokenUsage` 会话投影，与 DSH 自带统计面板口径一致，重启后依然保留。

## 效果

输入框下方会出现一个胶囊：

```
◇ 累计 · 128,432 token
```

点击胶囊展开明细，列出四个互不重叠的桶与合计：

| 名称 | 含义 |
| --- | --- |
| 输入 | 未命中缓存的输入 token |
| 缓存读 | 提示词中命中缓存的 token |
| 缓存写 | 写入缓存的提示词 token |
| 输出 | 模型生成的输出 token |
| 合计 | 以上四项之和 |

文案跟随 DSH 界面语言（内置简体中文 / 英文字典），样式使用宿主主题变量，自动适配深浅色与字号设置。

## 安装

使用 DSH 命令行从 GitHub 安装：

```powershell
dsh plugin --profile web add github:MoYu-YYDS666/dsh-session-token-total
```

或（发布到 npm 后）从 npm 安装：

```powershell
dsh plugin --profile web add dsh-session-token-total
```

也可以在 **设置 → 插件** 页面粘贴仓库地址一键安装。安装后刷新或重启 DSH Web 界面即可，无需任何配置。

> 如果你用的不是 `web` 配置（例如 `desktop`），把命令里的 `web` 换成你的配置名。

## 卸载

```powershell
dsh plugin --profile web remove dsh-session-token-total
```

## 原理

- 主机半身（`index.js`）为空：`tokenUsage` 投影由 DSH 自带的 `@deepseek-ai/dsh-token-meter` 注册，开箱即用。
- 浏览器半身（`client.js`）向 `conversation.composer.dock` 槽位注册一个组件，通过槽位标准 prop `useProjection('tokenUsage')` 读取当前会话的 `{ uncachedInputTokens, outputTokens, cacheReadTokens, cacheWriteTokens }`。
- `tokenUsage` 是从会话日志折叠出的持久化投影，数值来自服务商上报的 usage，精确、可持久、不产生额外模型调用。

四个桶互不重叠（推理 token 已计入输出），因此 `合计 = 输入 + 缓存读 + 缓存写 + 输出` 就是该会话完整的历史 token 用量。

## 兼容性

- 需要挂载 `@deepseek-ai/dsh-token-meter` 的 DeepSeek Harness（标准 Web 配置默认启用）。
- 需要 `conversation.composer.dock` 浏览器槽位（当前版本均提供）。

## 许可

[MIT](LICENSE) © MoYu-YYDS666
