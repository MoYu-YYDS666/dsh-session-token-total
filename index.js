/**
 * Host half of the session token total bundle.
 *
 * The cumulative per-session usage projection (`tokenUsage`) is already
 * registered by @deepseek-ai/dsh-token-meter in the shipped configuration,
 * so this half has nothing to mount. The Client half reads that projection
 * through the composer-dock slot's `useProjection` prop.
 */
export function apply() {}
