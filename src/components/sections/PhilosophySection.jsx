import { motion } from 'motion/react'
import { PHILOSOPHY_DATA } from '../../data/capabilities.js'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { EditorialContainer, EditorialGrid, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'

const EASE_OUT = [0.23, 1, 0.32, 1]

const CARD_STYLES = [
  { shadow: 'red', caption: 'yellow', numberColor: 'text-spider-red' },
  { shadow: 'blue', caption: 'red', numberColor: 'text-classic-blue' },
  { shadow: 'yellow', caption: 'blue', numberColor: 'text-classic-blue' },
  { shadow: 'red', caption: 'yellow', numberColor: 'text-spider-red' },
]

/**
 * Personal Engineering Philosophy comic manifesto section.
 * Presents Curiosity, Experimentation, Systems Thinking, and Continuous Improvement
 * with explicit principle number, category label, personal heading, and description.
 */
export function PhilosophySection() {
  const { prefersReducedMotion } = useMediaCapabilities()
  const canObserveViewport = typeof IntersectionObserver !== 'undefined'

  return (
    <SurfaceBand
      id="philosophy"
      tone="oat"
      labelledBy="philosophy-heading"
      className="comic-paper-texture border-b-4 border-ink"
    >
      <EditorialContainer className="py-16 sm:py-24 lg:py-28">
        <EditorialGrid className="items-end gap-y-8 border-b-[3px] border-ink pb-8">
          <div className="lg:col-span-6">
            <CaptionBox tone="blue">{PHILOSOPHY_DATA.eyebrow}</CaptionBox>
            <h2
              id="philosophy-heading"
              className="mt-4 font-comic text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.95] tracking-[0.03em] text-ink uppercase"
            >
              ENGINEERING <span className="text-spider-red">PHILOSOPHY.</span>
            </h2>
          </div>

          <div className="lg:col-span-6">
            <ComicPanel tone="white" shadow="sm" className="p-5">
              <p className="font-display text-base leading-snug text-ink sm:text-lg">
                {PHILOSOPHY_DATA.statementLead}{' '}
                <span className="font-sans font-normal text-ink-muted">
                  {PHILOSOPHY_DATA.statementMuted}
                </span>
              </p>
            </ComicPanel>
          </div>
        </EditorialGrid>

        <motion.ol
          initial={
            prefersReducedMotion || !canObserveViewport
              ? { opacity: 0 }
              : { opacity: 0, y: 10 }
          }
          {...(canObserveViewport
            ? { whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.15 } }
            : { animate: { opacity: 1, y: 0 } })}
          transition={{ duration: prefersReducedMotion ? 0.16 : 0.42, ease: EASE_OUT }}
          className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          {PHILOSOPHY_DATA.pillars.map((pillar, index) => {
            const style = CARD_STYLES[index % CARD_STYLES.length]
            return (
              <li key={pillar.index} className="flex">
                <ComicPanel
                  tone="white"
                  shadow={style.shadow}
                  interactive
                  className="flex w-full flex-col justify-between p-5 sm:p-6"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <CaptionBox tone={style.caption}>{`PRINCIPLE ${pillar.index}`}</CaptionBox>
                        <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-classic-blue uppercase">
                          {pillar.category}
                        </span>
                      </div>
                      <span className={`font-comic text-2xl leading-none ${style.numberColor}`}>
                        {pillar.index}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl leading-snug tracking-tight text-ink sm:text-2xl">
                      {pillar.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-[15px]">
                      {pillar.summary}
                    </p>
                  </div>
                </ComicPanel>
              </li>
            )
          })}
        </motion.ol>
      </EditorialContainer>
    </SurfaceBand>
  )
}
