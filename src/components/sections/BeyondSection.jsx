import { motion } from 'motion/react'
import clsx from 'clsx'
import { BEYOND_DATA } from '../../data/capabilities.js'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { EditorialContainer, EditorialGrid, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'
import { SoundEffectBadge } from '../ui/SoundEffectBadge.jsx'
import { SpiderWebGraphic } from '../ui/SpiderWebGraphic.jsx'

const EASE_OUT = [0.23, 1, 0.32, 1]

const PANEL_LAYOUT_SPANS = {
  hockey: 'lg:col-span-7',
  football: 'lg:col-span-5',
  music: 'lg:col-span-5',
  'formula-1': 'lg:col-span-7',
}

/**
 * Chapter 04 — Outside the Suit (#beyond).
 * Balanced 4-panel vintage comic scrapbook showcasing Field Hockey (district achievement),
 * Football (match action), Music (editorial comic panel), and Formula 1 (horizontal motorsport frame).
 */
export function BeyondSection() {
  const { prefersReducedMotion } = useMediaCapabilities()
  const canObserveViewport = typeof IntersectionObserver !== 'undefined'

  return (
    <SurfaceBand
      id="beyond"
      tone="paper"
      labelledBy="beyond-heading"
      className="comic-paper-texture relative overflow-hidden border-b-4 border-ink"
    >
      <SpiderWebGraphic
        variant="corner-tl"
        strokeColor="#145A9C"
        className="pointer-events-none absolute top-0 left-0 z-0 h-32 w-32 opacity-30"
      />

      <EditorialContainer className="relative z-10 py-16 sm:py-24 lg:py-28">
        <EditorialGrid className="items-end gap-y-8 border-b-[3px] border-ink pb-8">
          <div className="lg:col-span-7">
            <CaptionBox tone="blue">{BEYOND_DATA.chapter}</CaptionBox>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <h2
                id="beyond-heading"
                className="font-comic text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.95] tracking-[0.03em] text-ink uppercase"
              >
                LIFE <span className="text-classic-blue">BEYOND THE CODE.</span>
              </h2>
              <SoundEffectBadge
                word="WHOOSH!"
                tone="red"
                rotate="5deg"
                className="hidden text-2xl sm:inline-block"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <ComicPanel tone="white" shadow="sm" className="p-4 sm:p-5">
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {BEYOND_DATA.subtitle}
              </p>
            </ComicPanel>
          </div>
        </EditorialGrid>

        <motion.div
          initial={
            prefersReducedMotion || !canObserveViewport
              ? { opacity: 0 }
              : { opacity: 0, y: 10 }
          }
          {...(canObserveViewport
            ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.12 } }
            : { animate: { opacity: 1, y: 0 } })}
          transition={{ duration: prefersReducedMotion ? 0.16 : 0.4, ease: EASE_OUT }}
          className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-12 lg:items-stretch"
        >
          {BEYOND_DATA.items.map((item) => {
            const spanClass = PANEL_LAYOUT_SPANS[item.id] ?? 'lg:col-span-6'
            const isDarkEditorial = item.accent === 'dark' || item.accent === 'f1'
            const isF1 = item.id === 'formula-1'
            const isHockey = item.id === 'hockey'

            const panelTone = isDarkEditorial ? 'ink' : 'white'
            const panelShadow = isHockey ? 'red' : item.accent === 'blue' || isF1 ? 'blue' : 'yellow'
            const captionTone = isHockey ? 'red' : isF1 ? 'yellow' : 'blue'

            return (
              <div key={item.id} className={spanClass}>
                <ComicPanel
                  as="article"
                  tone={panelTone}
                  shadow={panelShadow}
                  tilt={item.tilt}
                  halftone={item.id === 'music'}
                  interactive
                  className={clsx(
                    'flex h-full flex-col justify-between p-5 sm:p-6',
                    isF1 && 'border-spider-red ring-2 ring-comic-yellow/70',
                  )}
                >
                  <div>
                    <div
                      className={clsx(
                        'flex flex-wrap items-center justify-between gap-2 border-b-2 pb-3',
                        isDarkEditorial ? 'border-paper/25' : 'border-ink',
                      )}
                    >
                      <CaptionBox tone={captionTone}>{item.tag}</CaptionBox>
                      <span
                        className={clsx(
                          'font-annotation text-xs font-bold',
                          isDarkEditorial ? 'text-comic-yellow' : 'text-ink-muted',
                        )}
                      >
                        {item.badgeNote}
                      </span>
                    </div>

                    <div
                      className={clsx(
                        'mt-4 overflow-hidden border-2',
                        isDarkEditorial
                          ? 'border-comic-yellow bg-ink-soft'
                          : isHockey
                            ? 'border-spider-red bg-paper-dark'
                            : 'border-ink bg-paper-dark',
                      )}
                    >
                      <div className={clsx(item.aspectClass, 'w-full overflow-hidden')}>
                        <picture className="block h-full w-full">
                          {item.fallbackSrc && <source srcSet={item.imageSrc} type="image/webp" />}
                          <img
                            src={fallbackSafe(item)}
                            alt={item.imageAlt}
                            loading="lazy"
                            decoding="async"
                            className={clsx('h-full w-full', item.objectClass)}
                          />
                        </picture>
                      </div>
                    </div>

                    <h3
                      className={clsx(
                        'mt-4 font-display text-xl tracking-tight uppercase sm:text-2xl',
                        isDarkEditorial ? 'text-paper' : 'text-ink',
                      )}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={clsx(
                        'mt-1 font-mono text-xs font-bold tracking-[0.04em] uppercase',
                        isDarkEditorial
                          ? 'text-comic-yellow'
                          : isHockey
                            ? 'text-spider-red'
                            : 'text-classic-blue',
                      )}
                    >
                      {item.caption}
                    </p>
                    <p
                      className={clsx(
                        'mt-2.5 text-sm leading-relaxed',
                        isDarkEditorial ? 'text-ink-inverse-muted' : 'text-ink-muted',
                      )}
                    >
                      {item.description}
                    </p>
                  </div>
                </ComicPanel>
              </div>
            )
          })}
        </motion.div>
      </EditorialContainer>
    </SurfaceBand>
  )
}

function fallbackSafe(item) {
  return item.fallbackSrc || item.imageSrc
}
