import clsx from 'clsx'

const TRANSFORM_BY_VARIANT = {
  'corner-tl': '',
  'corner-tr': '-scale-x-100',
  'corner-bl': '-scale-y-100',
  'corner-br': '-scale-x-100 -scale-y-100',
}

/**
 * Original hand-drawn style SVG spider-web anchor for comic panels and section corners.
 */
export function SpiderWebGraphic({
  variant = 'corner-tr',
  strokeColor = 'currentColor',
  className,
}) {
  if (variant === 'radial') {
    return (
      <svg
        viewBox="0 0 240 240"
        aria-hidden="true"
        className={clsx('pointer-events-none select-none', className)}
      >
        <g fill="none" stroke={strokeColor} strokeWidth="1.25" opacity="0.45">
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180
            const x2 = 120 + Math.cos(rad) * 116
            const y2 = 120 + Math.sin(rad) * 116
            return <line key={deg} x1="120" y1="120" x2={x2.toFixed(1)} y2={y2.toFixed(1)} />
          })}
          {[28, 56, 84, 110].map((radius) => (
            <polygon
              key={radius}
              points={[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330]
                .map((deg) => {
                  const rad = (deg * Math.PI) / 180
                  return `${(120 + Math.cos(rad) * radius).toFixed(1)},${(120 + Math.sin(rad) * radius).toFixed(1)}`
                })
                .join(' ')}
            />
          ))}
        </g>
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 180 180"
      aria-hidden="true"
      className={clsx(
        'pointer-events-none select-none',
        TRANSFORM_BY_VARIANT[variant] ?? '',
        className,
      )}
    >
      <g fill="none" stroke={strokeColor} strokeWidth="1.4" strokeLinecap="round" opacity="0.58">
        {/* Radial anchor strands */}
        <line x1="0" y1="0" x2="176" y2="12" />
        <line x1="0" y1="0" x2="162" y2="66" />
        <line x1="0" y1="0" x2="126" y2="126" />
        <line x1="0" y1="0" x2="66" y2="162" />
        <line x1="0" y1="0" x2="12" y2="176" />

        {/* Organic scalloped web rings */}
        <path d="M36 2 Q28 22 33 14 Q24 30 14 33 Q22 28 2 36" />
        <path d="M76 5 Q58 28 67 28 Q50 48 53 53 Q48 50 28 67 Q28 58 5 76" />
        <path d="M120 8 Q92 42 106 44 Q82 72 85 85 Q72 82 44 106 Q42 92 8 120" />
        <path d="M164 11 Q126 56 146 60 Q114 96 116 116 Q96 114 60 146 Q56 126 11 164" />
      </g>
    </svg>
  )
}
