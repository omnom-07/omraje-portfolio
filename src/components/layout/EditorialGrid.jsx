import clsx from 'clsx'

/**
 * Centered editorial container with fluid horizontal breathing room.
 */
export function EditorialContainer({ children, className }) {
  return (
    <div className={clsx('mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-16', className)}>
      {children}
    </div>
  )
}

/**
 * Full-bleed section band supporting hybrid warm cream, oat, and deep charcoal surfaces.
 */
export function SurfaceBand({
  children,
  tone = 'cream',
  id,
  as = 'section',
  className,
  labelledBy,
}) {
  const Component = as

  return (
    <Component
      id={id}
      data-surface={tone}
      aria-labelledby={labelledBy}
      className={clsx(
        'w-full bg-[var(--surface-bg)] text-[var(--surface-ink)] transition-colors duration-300',
        className,
      )}
    >
      {children}
    </Component>
  )
}

/**
 * Asymmetric 12-column editorial grid with generous horizontal and vertical spacing.
 */
export function EditorialGrid({ children, className }) {
  return (
    <div className={clsx('grid grid-cols-1 gap-x-8 gap-y-10 lg:grid-cols-12 lg:gap-x-12', className)}>
      {children}
    </div>
  )
}
