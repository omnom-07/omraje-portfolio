/**
 * Editorial static studio plate rendered on compact mobile viewports,
 * reduced-motion environments, Suspense loading, or WebGL fallback.
 */
export function HeroVisualFallback({ mode = 'fallback' }) {
  return (
    <div
      data-testid="hero-visual-fallback"
      data-fallback-mode={mode}
      aria-hidden="true"
      className="relative flex h-full w-full items-center justify-center overflow-hidden bg-surface"
    >
      <svg
        viewBox="0 0 400 500"
        className="h-full w-full select-none"
        role="presentation"
      >
        <defs>
          <radialGradient id="travertine-stone" cx="42%" cy="36%" r="62%">
            <stop offset="0%" stopColor="#FBF9F5" />
            <stop offset="55%" stopColor="#E6DDD0" />
            <stop offset="100%" stopColor="#D3C6B4" />
          </radialGradient>
          <linearGradient id="terracotta-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#C97A63" />
            <stop offset="100%" stopColor="#9E4B35" />
          </linearGradient>
        </defs>

        {/* Subtle editorial grid hairlines */}
        <line x1="64" y1="36" x2="64" y2="464" stroke="rgba(28,26,23,0.08)" strokeWidth="1" />
        <line x1="336" y1="36" x2="336" y2="464" stroke="rgba(28,26,23,0.08)" strokeWidth="1" />
        <line x1="36" y1="250" x2="364" y2="250" stroke="rgba(28,26,23,0.07)" strokeWidth="1" />

        {/* Outer raw ochre orbital hairline */}
        <ellipse
          cx="200"
          cy="245"
          rx="132"
          ry="84"
          transform="rotate(-24 200 245)"
          fill="none"
          stroke="#C49A6C"
          strokeWidth="1.25"
          opacity="0.72"
        />

        {/* Soft ground shadow */}
        <ellipse cx="200" cy="362" rx="76" ry="12" fill="rgba(28,26,23,0.11)" />

        {/* Organic travertine sculptural silhouette */}
        <path
          d="M200 144 C252 144, 294 182, 292 238 C290 296, 248 338, 196 336 C142 334, 108 294, 110 236 C112 180, 148 144, 200 144 Z"
          fill="url(#travertine-stone)"
          stroke="rgba(28,26,23,0.09)"
          strokeWidth="1"
        />

        {/* Inner terracotta architectural ring */}
        <ellipse
          cx="200"
          cy="245"
          rx="108"
          ry="58"
          transform="rotate(28 200 245)"
          fill="none"
          stroke="url(#terracotta-arc)"
          strokeWidth="2.4"
        />

        {/* Charcoal counterbalance satellite */}
        <circle cx="292" cy="184" r="6.5" fill="#1C1A17" />
        <circle cx="114" cy="296" r="4" fill="#6E7F6B" />
      </svg>
    </div>
  )
}
