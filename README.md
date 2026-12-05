# DSH · Session Token Total

English | [中文](README.zh.md)

![Session Token Total icon](assets/icon-180.png)

A tiny [DeepSeek Harness](https://github.com/deepseek-ai/deepseek-harness) plugin that shows the **cumulative historical token usage of the current conversation** right below the message composer.

- Scoped **per session** — every conversation has its own counter.
- Applied **globally** — once installed, every session shows the readout.
- **Self-contained** — no dependencies, no build step, no changes to the DSH source.
- Reads the official `tokenUsage` session projection, so the numbers match DSH's own Statistics panel and survive restarts.

## What it looks like

A pill sits below the composer next to the other status readouts:

```
◇ 累计 · 128,432 token
```

Click the pill to open a detail panel with the four disjoint buckets and the sum:

| Label | Meaning |
| --- | --- |
| 输入 (Input) | Uncached input tokens |
| 缓存读 (Cache read) | Prompt tokens served from cache |
| 缓存写 (Cache write) | Prompt tokens written to cache |
| 输出 (Output) | Generated output tokens |
| 合计 (Total) | The four buckets added together |

The label language follows the DSH UI locale (Simplified Chinese / English dictionaries are bundled). The pill uses the host theme tokens, so it inherits your light/dark appearance and font size.

## Install

From GitHub, using the DSH CLI:

```powershell
dsh plugin --profile web add github:MoYu-YYDS666/dsh-session-token-total
```

Or install from npm (once published):

```powershell
dsh plugin --profile web add dsh-session-token-total
```

You can also install it from the **Plugins** settings page by pasting the repository URL. Restart or refresh the DSH Web GUI after installing; no configuration is required.

> Replace `web` with your profile name (for example `desktop`) if you use another profile.

## Uninstall

```powershell
dsh plugin --profile web remove dsh-session-token-total
```

## How it works

- The Host half (`index.js`) is intentionally empty: the `tokenUsage` projection is already registered by DSH's shipped `@deepseek-ai/dsh-token-meter`.
- The Client half (`client.js`) injects one component into the `conversation.composer.dock` slot and calls the slot standard prop `useProjection('tokenUsage')`, which returns `{ uncachedInputTokens, outputTokens, cacheReadTokens, cacheWriteTokens }` for the current session.
- `tokenUsage` is a durable projection folded from the session log, so it is exact per provider-reported usage, persists across restarts, and never costs a model call.

Because the four buckets are disjoint (reasoning tokens are already counted inside output), `total = input + cacheRead + cacheWrite + output` is the full historical token count for the session.

## Compatibility

- DeepSeek Harness with `@deepseek-ai/dsh-token-meter` mounted (enabled by default in the standard Web profile).
- The `conversation.composer.dock` client slot (present in current releases).

## License

[MIT](LICENSE) © MoYu-YYDS666
