import clsx from 'clsx'

const TONE_MAP = {
  yellow: 'text-comic-yellow',
  red: 'text-spider-red',
  blue: 'text-classic-blue',
  white: 'text-white',
}

/**
 * Sparing vintage comic sound-effect burst (THWIP!, BAM!, WHOOSH!, ZAP!).
 */
export function SoundEffectBadge({
  word = 'THWIP!',
  tone = 'yellow',
  rotate = '-6deg',
  decorative = true,
  className,
}) {
  return (
    <span
      aria-hidden={decorative ? 'true' : undefined}
      style={{ transform: `rotate(${rotate})` }}
      className={clsx(
        'font-comic comic-sfx-outline inline-block select-none leading-none tracking-[0.06em] uppercase',
        TONE_MAP[tone] ?? TONE_MAP.yellow,
        className,
      )}
    >
      {word}
    </span>
  )
}
