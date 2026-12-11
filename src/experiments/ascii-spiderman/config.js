/**
 * Feature flag & configuration for the experimental Canvas ASCII Spider-Man Easter egg.
 * Set ENABLE_ASCII_SPIDERMAN = false to disable the entire feature cleanly without layout gaps.
 */
export const ENABLE_ASCII_SPIDERMAN = true

export const ASCII_SPIDERMAN_CONFIG = {
  sourceSrc: '/assets/experimental/spiderman-hanging.webp',
  fallbackSrc: '/assets/experimental/spiderman-hanging.png',
  cols: 54,
  asciiRamp: '.:=+*#%@MW&',
  glitchChars: ['@', '#', '%', '&', '*', '/', '\\', '+', '$'],
  assembleDurationMs: 1150,
}
