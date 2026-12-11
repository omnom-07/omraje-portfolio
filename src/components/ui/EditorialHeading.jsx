import clsx from 'clsx'

/**
 * Renders an art-directed editorial heading combining geometric sans typography
 * with italic serif contrast glyphs while keeping screen-reader pronunciation intact.
 */
export function EditorialHeading({
  as = 'h2',
  id,
  accessibleText,
  segments,
  className,
}) {
  const Component = as
  const fullText =
    accessibleText !== undefined
      ? accessibleText
      : segments.map((segment) => segment.text).join('')

  return (
    <Component id={id} aria-label={fullText || undefined} className={clsx('uppercase', className)}>
      <span aria-hidden="true">
        {segments.map((segment, index) =>
          segment.serif ? (
            <span
              key={`${segment.text}-${index}`}
              className={clsx(
                'px-[0.04em] font-editorial font-normal tracking-normal',
                segment.italic !== false && 'italic',
                segment.accent && 'text-terracotta',
              )}
            >
              {segment.text}
            </span>
          ) : (
            <span key={`${segment.text}-${index}`}>{segment.text}</span>
          ),
        )}
      </span>
    </Component>
  )
}
