import clsx from 'clsx'

const TONE_CLASSES = {
  neutral: 'border-[var(--surface-border-strong)] text-[var(--surface-ink-muted)] bg-transparent',
  oat: 'border-transparent bg-surface text-ink-muted',
  terracotta: 'border-terracotta/25 bg-terracotta/10 text-terracotta',
  sage: 'border-sage/30 bg-sage/12 text-sage',
  ochre: 'border-ochre/35 bg-ochre/14 text-ink',
  charcoal: 'border-ink-inverse/20 bg-charcoal-elevated text-ink-inverse-muted',
}

/**
 * Restrained pill tag for project categories, status indicators, and metadata.
 */
export function Tag({ children, tone = 'neutral', className, dot = false }) {
  return (
    <span
      className={clsx(
        'inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] tracking-[0.06em] uppercase',
        TONE_CLASSES[tone] ?? TONE_CLASSES.neutral,
        className,
      )}
    >
      {dot && <span className="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />}
      {children}
    </span>
  )
}
