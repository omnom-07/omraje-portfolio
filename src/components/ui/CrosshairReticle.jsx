import clsx from 'clsx'

/**
 * Subtle technical crosshair reticle motif enclosed by hairline corner brackets.
 * Used sparingly as an editorial section anchor.
 */
export function CrosshairReticle({ className }) {
  return (
    <svg
      viewBox="0 0 88 88"
      aria-hidden="true"
      className={clsx('h-16 w-16 text-[var(--surface-ink-subtle)] select-none', className)}
    >
      {/* Corner brackets */}
      <path
        d="M2 14 V2 H14 M74 2 H86 V14 M2 74 V86 H14 M74 86 H86 V74"
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        opacity="0.55"
      />
      {/* Sparse 2x2 subtle crosshair ticks */}
      {[28, 60].map((y) =>
        [28, 60].map((x) => (
          <g key={`${x}-${y}`} stroke="currentColor" strokeWidth="1" opacity="0.72">
            <line x1={x - 3.5} y1={y} x2={x + 3.5} y2={y} />
            <line x1={x} y1={y - 3.5} x2={x} y2={y + 3.5} />
          </g>
        )),
      )}
    </svg>
  )
}
