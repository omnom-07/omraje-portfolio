import clsx from 'clsx'

const VARIANT_CLASSES = {
  primary:
    'bg-spider-red text-white border-2 border-ink comic-shadow-sm hover:bg-ink hover:text-comic-yellow',
  secondary:
    'bg-classic-blue text-white border-2 border-ink comic-shadow-sm hover:bg-comic-yellow hover:text-ink',
  paper:
    'bg-paper text-ink border-2 border-ink comic-shadow-sm hover:bg-comic-yellow',
  ghost:
    'bg-transparent text-[var(--surface-ink)] border-2 border-transparent hover:border-ink hover:bg-comic-yellow hover:text-ink',
  earthy:
    'bg-spider-red text-white border-2 border-ink comic-shadow-sm hover:bg-ink hover:text-paper',
}

const SIZE_CLASSES = {
  sm: 'px-3.5 py-1.5 text-xs tracking-[0.08em]',
  md: 'px-5 py-2.5 text-xs tracking-[0.08em]',
  lg: 'px-6 py-3 text-sm tracking-[0.08em]',
}

/**
 * Tactile comic-styled pressable button or anchor with offset ink shadow.
 */
export function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className,
  type = 'button',
  ...props
}) {
  const classes = clsx(
    'comic-panel-interactive inline-flex items-center justify-center gap-2 font-mono font-bold uppercase cursor-pointer select-none',
    VARIANT_CLASSES[variant] ?? VARIANT_CLASSES.primary,
    SIZE_CLASSES[size] ?? SIZE_CLASSES.md,
    className,
  )

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    )
  }

  return (
    <button type={type} className={classes} {...props}>
      {children}
    </button>
  )
}
