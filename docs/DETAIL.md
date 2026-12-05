# 对话累计 Token 用量 / Session Token Total

在输入框下方显示当前对话的历史累计 token 用量，每个会话独立统计，全局生效。

Displays the cumulative historical token usage of the current conversation below the composer — one counter per session, applied globally.

## 数据口径 / Accounting

数据来自 DSH 官方 `tokenUsage` 会话投影（由 `@deepseek-ai/dsh-token-meter` 提供，从会话日志折叠而来）。四个桶互不重叠：

Numbers come from DSH's official `tokenUsage` session projection (folded from the session log by `@deepseek-ai/dsh-token-meter`). The four buckets are disjoint:

- 输入 / Input — `uncachedInputTokens`
- 缓存读 / Cache read — `cacheReadTokens`
- 缓存写 / Cache write — `cacheWriteTokens`
- 输出 / Output — `outputTokens`（推理 token 已含在此项 / reasoning tokens are included here）

胶囊显示两个口径：

The pill shows two metrics:

- **净 / Net** = 输入 + 缓存写 + 输出（不含重复命中的缓存读，直觉上的实际用量）。
- **含缓存 / Incl. cache** = 输入 + 缓存读 + 缓存写 + 输出，**等于统计面板「上下文 + 输出」之和**。

缓存读每轮请求都会把整段上下文重复计入，所以长对话里「含缓存累计」远大于「净用量」，两者都对。实时统计插件显示当前步骤的速度/延迟，本插件显示整会话累计，范围不同。

Cache read is re-counted every request, so on long sessions "incl. cache" is far larger than "net"; both are correct. The live-stats plugin shows the current step's speed/latency, this plugin shows whole-session cumulative usage — different scopes.

数值来自服务商上报的 usage，重启后保留，不产生额外模型调用。
Values come from provider-reported usage, persist across restarts, and cost no extra model call.

## 使用 / Usage

安装并刷新 Web 界面后，输入框下方出现「净 X · 含缓存 Y」胶囊。点击展开明细与口径说明。

After install and a Web refresh, a "净 X · 含缓存 Y" pill appears below the composer. Click it for the breakdown and reconciliation notes.
