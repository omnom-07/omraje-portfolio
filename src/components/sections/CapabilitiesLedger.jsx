import { useState } from 'react'
import { CAPABILITY_GROUPS } from '../../data/capabilities.js'
import { EditorialContainer, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'
import { SoundEffectBadge } from '../ui/SoundEffectBadge.jsx'
import { SpiderWebGraphic } from '../ui/SpiderWebGraphic.jsx'

const SPOKE_COORDS = [
  { x2: 180, y2: 70 },
  { x2: 500, y2: 45 },
  { x2: 820, y2: 70 },
  { x2: 180, y2: 370 },
  { x2: 500, y2: 395 },
  { x2: 820, y2: 370 },
]

const PANEL_TONES = ['white', 'paper', 'yellow', 'paper', 'white', 'paper']

/**
 * Chapter 03 — My Web of Technologies (#web).
 * Interconnected comic-book spider-web topology linking the six verified capability domains
 * without proficiency bars or fabricated experience numbers.
 */
export function CapabilitiesLedger() {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <SurfaceBand
      id="web"
      tone="charcoal"
      labelledBy="web-heading"
      className="relative overflow-hidden border-b-4 border-ink"
    >
      <SpiderWebGraphic
        variant="radial"
        strokeColor="rgba(243, 232, 206, 0.22)"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
      />

      <EditorialContainer className="relative z-10 py-16 sm:py-24 lg:py-28">
        <div className="mb-10 flex flex-col gap-5 border-b-2 border-[var(--surface-border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <CaptionBox tone="yellow">CHAPTER 03 — THE WEB</CaptionBox>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <h2
                id="web-heading"
                className="font-comic text-[clamp(2.5rem,5.4vw,4.5rem)] leading-[0.95] tracking-[0.03em] text-paper uppercase"
              >
                MY WEB OF <span className="text-comic-yellow">TECHNOLOGIES.</span>
              </h2>
              <SoundEffectBadge
                word="ZAP!"
                tone="yellow"
                rotate="6deg"
                className="hidden text-2xl sm:inline-block"
              />
            </div>
          </div>

          <p className="max-w-md border-2 border-paper bg-charcoal-elevated px-4 py-3 font-mono text-xs leading-relaxed text-paper">
            Organized across six interconnected layers spanning languages, UI motion, backend
            services, computer vision, storage, and build tooling.
          </p>
        </div>

        {/* Interconnected Web Stage */}
        <div className="relative">
          {/* Desktop SVG Web Threads connecting hub to six nodes */}
          <svg
            viewBox="0 0 1000 440"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-0 hidden h-full w-full lg:block"
          >
            {/* Outer silk polygon */}
            <polygon
              points="180,70 500,45 820,70 820,370 500,395 180,370"
              fill="none"
              stroke="rgba(243, 232, 206, 0.28)"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            {/* Radial silk threads from center */}
            {SPOKE_COORDS.map((coord, index) => {
              const isHighlighted = activeIndex === index
              return (
                <line
                  key={`${coord.x2}-${coord.y2}`}
                  x1="500"
                  y1="220"
                  x2={coord.x2}
                  y2={coord.y2}
                  stroke={isHighlighted ? '#F4C542' : 'rgba(243, 232, 206, 0.42)'}
                  strokeWidth={isHighlighted ? '4' : '2'}
                  style={{ transition: 'stroke 180ms ease, stroke-width 180ms ease' }}
                />
              )
            })}
            <circle cx="500" cy="220" r="28" fill="#C62828" stroke="#F4C542" strokeWidth="3" />
          </svg>

          <dl className="relative z-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {CAPABILITY_GROUPS.map((group, index) => {
              const isHighlighted = activeIndex === index
              return (
                <div
                  key={group.category}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseLeave={() => setActiveIndex(null)}
                  onFocus={() => setActiveIndex(index)}
                  onBlur={() => setActiveIndex(null)}
                >
                  <ComicPanel
                    tone={PANEL_TONES[index % PANEL_TONES.length]}
                    shadow={isHighlighted ? 'yellow' : index % 2 === 0 ? 'red' : 'blue'}
                    interactive
                    className="flex h-full flex-col justify-between p-5"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b-2 border-ink pb-3">
                        <dt className="font-display text-lg tracking-tight text-ink uppercase">
                          {group.category}
                        </dt>
                        <CaptionBox tone={index % 2 === 0 ? 'red' : 'blue'}>
                          {`0${index + 1}`}
                        </CaptionBox>
                      </div>

                      <dd className="mt-4">
                        <ul className="flex flex-wrap gap-2">
                          {group.items.map((item) => (
                            <li
                              key={item}
                              className="border-2 border-ink bg-white px-2.5 py-1 font-mono text-xs font-semibold text-ink"
                            >
                              {item}
                            </li>
                          ))}
                        </ul>
                      </dd>
                    </div>
                  </ComicPanel>
                </div>
              )
            })}
          </dl>
        </div>
      </EditorialContainer>
    </SurfaceBand>
  )
}
