import clsx from 'clsx'

const TONE_MAP = {
  paper: 'bg-paper text-ink',
  'paper-dark': 'bg-paper-dark text-ink',
  white: 'bg-white text-ink',
  yellow: 'bg-comic-yellow text-ink',
  red: 'bg-spider-red text-white',
  blue: 'bg-classic-blue text-white',
  ink: 'bg-ink text-paper',
}

const SHADOW_MAP = {
  default: 'comic-shadow',
  sm: 'comic-shadow-sm',
  red: 'comic-shadow-red',
  blue: 'comic-shadow-blue',
  yellow: 'comic-shadow-yellow',
  none: '',
}

const TILT_MAP = {
  none: '',
  left: 'comic-tilt-left',
  right: 'comic-tilt-right',
}

/**
 * Vintage comic-book panel container with thick ink border, hard offset shadow,
 * optional halftone texture overlay, and desktop-only subtle panel tilt.
 */
export function ComicPanel({
  as = 'div',
  tone = 'paper',
  shadow = 'default',
  tilt = 'none',
  halftone = false,
  interactive = false,
  className,
  children,
  ...props
}) {
  const Component = as

  return (
    <Component
      className={clsx(
        'relative comic-border',
        TONE_MAP[tone] ?? TONE_MAP.paper,
        SHADOW_MAP[shadow] ?? SHADOW_MAP.default,
        TILT_MAP[tilt] ?? '',
        interactive && 'comic-panel-interactive',
        className,
      )}
      {...props}
    >
      {halftone && (
        <div
          aria-hidden="true"
          className="comic-halftone pointer-events-none absolute inset-0 opacity-60"
        />
      )}
      <div className="relative z-10 h-full">{children}</div>
    </Component>
  )
}
