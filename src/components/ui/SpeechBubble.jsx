import clsx from 'clsx'

const TONE_MAP = {
  white: { box: 'bg-white text-ink', fill: '#FFFFFF' },
  paper: { box: 'bg-paper text-ink', fill: '#F3E8CE' },
  yellow: { box: 'bg-comic-yellow text-ink', fill: '#F4C542' },
}

const TAIL_POSITION = {
  'bottom-left': 'left-6 -bottom-3.5',
  'bottom-right': 'right-6 -bottom-3.5 -scale-x-100',
  'top-left': 'left-6 -top-3.5 -scale-y-100',
}

/**
 * Comic-book speech or thought bubble with crisp SVG pointer and ink outline.
 */
export function SpeechBubble({
  children,
  variant = 'speech',
  tone = 'white',
  tail = 'bottom-left',
  className,
  ...props
}) {
  const palette = TONE_MAP[tone] ?? TONE_MAP.white

  return (
    <div
      className={clsx(
        'comic-border-thin comic-shadow-sm relative px-4 py-3 text-sm leading-snug',
        variant === 'thought' ? 'rounded-2xl border-dashed' : 'rounded-xl',
        palette.box,
        className,
      )}
      {...props}
    >
      {children}

      {variant === 'speech' ? (
        <svg
          viewBox="0 0 24 16"
          aria-hidden="true"
          className={clsx('pointer-events-none absolute h-4 w-6', TAIL_POSITION[tail] ?? TAIL_POSITION['bottom-left'])}
        >
          <path d="M2 0 L10 14 L20 0 Z" fill={palette.fill} />
          <path
            d="M2 0 L10 14 L20 0"
            fill="none"
            stroke="#171717"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-4 left-6 flex items-center gap-1"
        >
          <span className="h-2.5 w-2.5 rounded-full border-2 border-ink bg-white" />
          <span className="h-1.5 w-1.5 rounded-full border-2 border-ink bg-white" />
        </div>
      )}
    </div>
  )
}
