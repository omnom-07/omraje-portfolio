import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ABOUT_DATA } from '../../data/capabilities.js'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { EditorialContainer, EditorialGrid, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'
import { SpeechBubble } from '../ui/SpeechBubble.jsx'
import { AboutPortraitPlate } from './AboutPortraitPlate.jsx'

gsap.registerPlugin(useGSAP, ScrollTrigger)

/**
 * Chapter 01 — Origin Story (#origin).
 * Multi-panel comic biography introducing Omraje Dawale's academics, engineering focus,
 * hockey captaincy, zonal football background, and music interests.
 */
export function AboutSection() {
  const sectionRef = useRef(null)
  const { prefersReducedMotion } = useMediaCapabilities()

  useGSAP(
    () => {
      if (prefersReducedMotion || !sectionRef.current) return

      const parallaxTarget = sectionRef.current.querySelector('.js-portrait-parallax')
      if (parallaxTarget) {
        gsap.fromTo(
          parallaxTarget,
          { yPercent: -4 },
          {
            yPercent: 4,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true,
            },
          },
        )
      }

      const revealItems = sectionRef.current.querySelectorAll('.js-about-reveal')
      if (revealItems.length > 0) {
        gsap.from(revealItems, {
          y: 12,
          opacity: 0,
          duration: 0.48,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 78%',
            once: true,
          },
        })
      }
    },
    { scope: sectionRef, dependencies: [prefersReducedMotion] },
  )

  return (
    <SurfaceBand
      id="origin"
      tone="paper-dark"
      labelledBy="about-heading"
      className="comic-paper-texture border-b-4 border-ink"
    >
      <div ref={sectionRef}>
        <EditorialContainer className="py-16 sm:py-24 lg:py-28">
          <div className="mb-10 flex flex-col gap-4 border-b-[3px] border-ink pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <CaptionBox tone="red">CHAPTER 01 — ORIGIN STORY</CaptionBox>
              <h2
                id="about-heading"
                className="mt-4 font-comic text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.95] tracking-[0.03em] text-ink uppercase"
              >
                THE HUMAN <span className="text-spider-red">BEHIND THE MASK.</span>
              </h2>
            </div>

            <SpeechBubble tone="white" tail="bottom-left" className="max-w-md lg:mb-1">
              <p className="font-display text-sm leading-snug text-ink sm:text-base">
                {ABOUT_DATA.headline}
              </p>
            </SpeechBubble>
          </div>

          <EditorialGrid className="items-start gap-y-10">
            {/* Left 5-column comic portrait panel */}
            <div className="lg:col-span-5">
              <AboutPortraitPlate
                imageSrc={ABOUT_DATA.portrait.imageSrc}
                fallbackSrc={ABOUT_DATA.portrait.fallbackSrc}
                imageAlt={ABOUT_DATA.portrait.imageAlt}
                caption={ABOUT_DATA.portrait.caption}
                edition={ABOUT_DATA.portrait.edition}
              />
            </div>

            {/* Right 7-column multi-panel story strip */}
            <div className="flex flex-col gap-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-5">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <ComicPanel
                    key={paragraph}
                    tone={idx === 1 ? 'paper' : 'white'}
                    shadow={idx === 0 ? 'red' : 'sm'}
                    className="js-about-reveal p-5 sm:p-6"
                  >
                    <CaptionBox
                      tone={idx === 0 ? 'yellow' : idx === 1 ? 'blue' : 'ink'}
                      className="mb-3"
                    >
                      {`NARRATIVE 0${idx + 1}`}
                    </CaptionBox>
                    <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                      {paragraph}
                    </p>
                  </ComicPanel>
                ))}
              </div>

              <dl className="js-about-reveal grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_DATA.backgroundHighlights.map((entry, idx) => (
                  <ComicPanel
                    key={entry.label}
                    tone="white"
                    shadow={idx % 2 === 0 ? 'sm' : 'blue'}
                    className="p-4"
                  >
                    <dt className="font-mono text-[11px] font-bold tracking-[0.06em] text-classic-blue uppercase">
                      {entry.label}
                    </dt>
                    <dd className="mt-1.5 text-sm font-medium leading-snug text-ink">
                      {entry.value}
                    </dd>
                  </ComicPanel>
                ))}
              </dl>
            </div>
          </EditorialGrid>
        </EditorialContainer>
      </div>
    </SurfaceBand>
  )
}
