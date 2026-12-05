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

合计 = 四项之和。数值来自服务商上报的 usage，重启后保留，不产生额外模型调用。

Total = sum of the four buckets. Values come from provider-reported usage, persist across restarts, and cost no extra model call.

## 使用 / Usage

安装并刷新 Web 界面后，输入框下方出现「累计 N token」胶囊。点击展开明细。

After install and a Web refresh, a "累计 N token" pill appears below the composer. Click it for the breakdown.
