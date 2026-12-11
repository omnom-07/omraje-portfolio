import clsx from 'clsx'

const TONE_MAP = {
  yellow: 'bg-comic-yellow text-ink',
  paper: 'bg-paper text-ink',
  white: 'bg-white text-ink',
  red: 'bg-spider-red text-white',
  blue: 'bg-classic-blue text-white',
  ink: 'bg-ink text-comic-yellow',
}

/**
 * Vintage comic narrator caption box with ink border and crisp offset shadow.
 */
export function CaptionBox({
  children,
  tone = 'yellow',
  variant = 'mono',
  className,
  ...props
}) {
  return (
    <div
      className={clsx(
        'comic-border-thin comic-shadow-sm inline-block px-3 py-1.5',
        variant === 'annotation'
          ? 'font-annotation text-xs tracking-wide'
          : 'font-mono text-[11px] font-bold tracking-[0.08em] uppercase',
        TONE_MAP[tone] ?? TONE_MAP.yellow,
        className,
      )}
      {...props}
    >
      {children}
    </div>
  )
}
