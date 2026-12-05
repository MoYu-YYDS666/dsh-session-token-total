window.__ModuleLoader__.load({
  id: 'dsh-session-token-total',
  factory(require) {
    const React = require('react')
    const ReactDOM = require('react-dom')
    const h = React.createElement

    /** Thousands-separated integer token count. */
    function formatInt(n) {
      if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return '0'
      return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
    }

    /** Compact count for the headline: 54.9万 / 2040万 / 1.2亿. */
    function formatCompact(n) {
      if (typeof n !== 'number' || !Number.isFinite(n) || n < 0) return '0'
      if (n >= 1e8) return (Math.round(n / 1e6) / 100) + '亿'
      if (n >= 1e4) return (Math.round(n / 1e3) / 10) + '万'
      return formatInt(n)
    }

    const ROOT_STYLE = {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexWrap: 'wrap',
      padding: '1px 8px',
      color: 'var(--dsw-alias-label-tertiary)',
      fontSize: 'calc(var(--dsh-content-font-size-secondary, 13px) - 1px)',
      fontWeight: 'inherit',
      lineHeight: 'calc(20px + var(--dsh-content-font-delta-secondary, 0px))',
      whiteSpace: 'nowrap',
    }
    const ANCHOR_STYLE = { display: 'inline-flex', minWidth: 0 }
    const PILL_STYLE = {
      boxSizing: 'border-box',
      display: 'inline-flex',
      alignItems: 'center',
      gap: '6px',
      maxWidth: '100%',
      padding: '1px 8px',
      border: 'none',
      background: 'transparent',
      font: 'inherit',
      borderRadius: '999px',
      color: 'var(--dsw-alias-label-tertiary)',
      fontVariantNumeric: 'tabular-nums',
      whiteSpace: 'nowrap',
      cursor: 'pointer',
    }
    const PILL_ACTIVE_STYLE = {
      background: 'var(--dsw-alias-interactive-bg-hover)',
      color: 'var(--dsw-alias-label-secondary)',
    }
    const ICON_STYLE = { flex: '0 0 auto', display: 'inline-flex' }
    const LABEL_STYLE = { minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }
    const PANEL_STYLE = {
      zIndex: 1100,
      boxSizing: 'border-box',
      borderRadius: 'var(--dsw-radius-lg)',
      background: 'var(--dsw-specific-menu)',
      width: 'fit-content',
      minWidth: 'min(300px, 100vw - 24px)',
      maxWidth: 'min(460px, 100vw - 24px)',
      backdropFilter: 'var(--dsw-menu-backdrop-filter)',
      '--dsw-elevation-stroke-color': 'var(--dsw-alias-border-l1)',
      boxShadow: 'var(--dsw-elevation-prominent)',
      color: 'var(--dsw-alias-label-secondary)',
      cursor: 'default',
      border: 0,
      padding: 16,
      fontSize: 12,
      lineHeight: '18px',
      position: 'fixed',
    }
    const ANCHOR_NAME = '--dsh-session-token-total-anchor'
    const TRIGGER_ANCHOR_STYLE = { anchorName: ANCHOR_NAME }
    const PANEL_ANCHOR_STYLE = {
      positionAnchor: ANCHOR_NAME,
      bottom: 'calc(anchor(top) + 6px)',
      left: 'clamp(12px, anchor(left), calc(100vw - 12px - min(460px, 100vw - 24px)))',
    }
    const TITLE_STYLE = {
      color: 'var(--dsw-alias-label-primary)',
      justifyContent: 'space-between',
      gap: 16,
      marginBottom: 8,
      fontWeight: 500,
      display: 'flex',
    }
    const TITLE_RULE_STYLE = { borderTop: '.5px solid var(--dsw-alias-border-l2)', marginBottom: 10 }
    const DETAILS_STYLE = {
      color: 'var(--dsw-alias-label-tertiary)',
      gridTemplateColumns: 'minmax(84px,auto) minmax(0,1fr)',
      gap: '6px 16px',
      margin: 0,
      display: 'grid',
    }
    const TERM_STYLE = { minWidth: 0, margin: 0 }
    const VALUE_STYLE = {
      minWidth: 0,
      margin: 0,
      color: 'var(--dsw-alias-label-secondary)',
      fontVariantNumeric: 'tabular-nums',
      textAlign: 'right',
    }
    const NOTE_STYLE = {
      marginTop: 12,
      paddingTop: 10,
      borderTop: '.5px solid var(--dsw-alias-border-l2)',
      color: 'var(--dsw-alias-label-tertiary)',
      fontSize: 11,
      lineHeight: '17px',
      whiteSpace: 'normal',
    }
    const NOTE_ROW = { display: 'flex', gap: 6, marginBottom: 4 }

    function TokenIcon() {
      return h('svg', {
        viewBox: '0 0 16 16', width: 14, height: 14, 'aria-hidden': true,
        style: { display: 'block' },
      },
        h('path', {
          d: 'M2 4.5 8 1.5l6 3-6 3-6-3Zm0 3.5 6 3 6-3M2 11.5 8 14.5l6-3',
          fill: 'none', stroke: 'currentColor', strokeWidth: 1.2,
          strokeLinecap: 'round', strokeLinejoin: 'round',
        }),
      )
    }

    const SessionTokenTotal = React.memo(function SessionTokenTotal({ useProjection }) {
      const usage = useProjection('tokenUsage')
      const [open, setOpen] = React.useState(false)
      const [hovered, setHovered] = React.useState(false)
      const rootRef = React.useRef(null)
      const panelRef = React.useRef(null)

      React.useEffect(() => {
        if (!open) return
        const onDown = (event) => {
          const root = rootRef.current
          const panel = panelRef.current
          if (root && root.contains(event.target)) return
          if (panel && panel.contains(event.target)) return
          setOpen(false)
        }
        const onKey = (event) => { if (event.key === 'Escape') setOpen(false) }
        document.addEventListener('pointerdown', onDown)
        document.addEventListener('keydown', onKey)
        return () => {
          document.removeEventListener('pointerdown', onDown)
          document.removeEventListener('keydown', onKey)
        }
      }, [open])

      const uncached = usage?.uncachedInputTokens ?? 0
      const cacheRead = usage?.cacheReadTokens ?? 0
      const cacheWrite = usage?.cacheWriteTokens ?? 0
      const output = usage?.outputTokens ?? 0
      // 净用量：真正新产生/新处理的 token（不含重复命中的缓存读）。
      const net = uncached + cacheWrite + output
      // 含缓存累计：与统计面板「上下文 + 输出」两列之和一致。
      const all = uncached + cacheRead + cacheWrite + output
      // 统计面板口径：上下文 = 输入 + 缓存读 + 缓存写。
      const context = uncached + cacheRead + cacheWrite
      const hasData = usage !== undefined && all > 0

      const details = [
        { label: '输入（未缓存）', value: formatInt(uncached) },
        { label: '缓存读', value: formatInt(cacheRead) },
        { label: '缓存写', value: formatInt(cacheWrite) },
        { label: '输出', value: formatInt(output) },
        { label: '净用量', value: formatInt(net) + '（输入 + 缓存写 + 输出）' },
        { label: '含缓存累计', value: formatInt(all) + '（输入 + 缓存读 + 缓存写 + 输出）' },
      ]

      return h('div', { 'data-dsh-session-token-total': 'true', style: ROOT_STYLE },
        h('span', { style: ANCHOR_STYLE },
          h('button', {
            ref: rootRef,
            type: 'button',
            style: {
              ...TRIGGER_ANCHOR_STYLE,
              ...(hovered || open ? { ...PILL_STYLE, ...PILL_ACTIVE_STYLE } : PILL_STYLE),
            },
            'aria-haspopup': 'dialog',
            'aria-expanded': open,
            'aria-label': '本对话 token 用量：净 ' + formatInt(net) + '，含缓存累计 ' + formatInt(all),
            title: '本对话历史累计 token 用量（点击看口径说明）',
            onClick: () => setOpen((v) => !v),
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
          },
            h('span', { style: ICON_STYLE, 'aria-hidden': true }, h(TokenIcon)),
            h('span', { style: LABEL_STYLE }, hasData
              ? [h('span', { key: 'net' }, '净 ' + formatCompact(net)),
                 h('span', { key: 'sep', 'aria-hidden': true, style: { color: 'var(--dsw-alias-separator-primary)', margin: '0 6px' } }, '·'),
                 h('span', { key: 'all' }, '含缓存 ' + formatCompact(all))]
              : h('span', null, '— token'),
            ),
          ),
        ),
        open && ReactDOM.createPortal(
          h('div', {
            ref: panelRef,
            role: 'dialog',
            'aria-label': '本对话 token 用量明细',
            style: { ...PANEL_STYLE, ...PANEL_ANCHOR_STYLE },
          },
            h('div', { style: TITLE_STYLE }, h('span', null, '本对话 token 用量')),
            h('div', { style: TITLE_RULE_STYLE, 'aria-hidden': true }),
            h('dl', { style: DETAILS_STYLE },
              details.flatMap((item, i) => [
                h('dt', { key: 't' + i, style: TERM_STYLE }, item.label),
                h('dd', { key: 'd' + i, style: VALUE_STYLE }, item.value),
              ]),
            ),
            h('div', { style: NOTE_STYLE },
              h('div', { style: NOTE_ROW }, [
                h('span', { key: 'a', 'aria-hidden': true }, '•'),
                h('span', { key: 'b' }, '统计面板的「上下文」= 输入 + 缓存读 + 缓存写 = ' + formatInt(context) + '；「输出」= ' + formatInt(output) + '；本插件「含缓存累计」= 两者之和。'),
              ]),
              h('div', { style: NOTE_ROW }, [
                h('span', { key: 'a', 'aria-hidden': true }, '•'),
                h('span', { key: 'b' }, '缓存读会在每一轮请求里把整段上下文重复计入，所以「含缓存累计」远大于「净用量」；比较实际用量时看「净用量」更直观。'),
              ]),
              h('div', { style: NOTE_ROW }, [
                h('span', { key: 'a', 'aria-hidden': true }, '•'),
                h('span', { key: 'b' }, '实时统计插件显示的是当前步骤的输出速度/首字延迟，本插件显示整个会话的累计用量，两者统计范围不同。'),
              ]),
              h('div', { style: NOTE_ROW }, [
                h('span', { key: 'a', 'aria-hidden': true }, '•'),
                h('span', { key: 'b' }, '数据来自 DSH 官方 tokenUsage 投影（服务商上报的 usage），按会话独立统计，重启后保留。'),
              ]),
            ),
          ),
          document.body,
        ),
      )
    })

    return {
      inject: ['slots'],
      name: 'dsh-session-token-total',
      apply(ctx) {
        ctx.slots.inject('conversation.composer.dock', () => ctx.slots.register({
          name: 'conversation.composer.dock',
          id: 'dsh-session-token-total',
          order: 5,
        }, SessionTokenTotal))
      },
    }
  },
})
