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
      minWidth: 'min(260px, 100vw - 24px)',
      maxWidth: 'min(400px, 100vw - 24px)',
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
      left: 'clamp(12px, anchor(left), calc(100vw - 12px - min(400px, 100vw - 24px)))',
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
      gridTemplateColumns: 'minmax(76px,auto) minmax(0,1fr)',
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
      const total = uncached + cacheRead + cacheWrite + output
      const hasData = usage !== undefined && total > 0

      const details = [
        { label: '输入', value: formatInt(uncached) },
        { label: '缓存读', value: formatInt(cacheRead) },
        { label: '缓存写', value: formatInt(cacheWrite) },
        { label: '输出', value: formatInt(output) },
        { label: '合计', value: formatInt(total) },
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
            'aria-label': '本对话累计 token 用量 ' + formatInt(total),
            title: '本对话历史累计 token 用量',
            onClick: () => setOpen((v) => !v),
            onMouseEnter: () => setHovered(true),
            onMouseLeave: () => setHovered(false),
          },
            h('span', { style: ICON_STYLE, 'aria-hidden': true }, h(TokenIcon)),
            h('span', { style: LABEL_STYLE },
              h('span', { 'aria-hidden': true, style: { color: 'var(--dsw-alias-separator-primary)', marginRight: 6 } }, '累计'),
              h('span', null, hasData ? formatInt(total) + ' token' : '— token'),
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
