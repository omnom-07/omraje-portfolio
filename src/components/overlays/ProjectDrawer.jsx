import { useEffect } from 'react'
import { Dialog } from '@base-ui/react/dialog'
import { ArrowUpRight, X } from 'lucide-react'
import { useSmoothScroll } from '../../hooks/useSmoothScroll.js'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { Tag } from '../ui/Tag.jsx'
import { ComicCardStack } from './ComicCardStack.jsx'

function renderParagraphs(value) {
  if (Array.isArray(value)) {
    return (
      <div className="mt-2 space-y-2.5">
        {value.map((paragraph) => (
          <p key={paragraph} className="text-sm leading-relaxed text-ink-muted">
            {paragraph}
          </p>
        ))}
      </div>
    )
  }

  return <p className="mt-2 text-sm leading-relaxed text-ink-muted">{value}</p>
}

/**
 * Reusable two-column vintage comic-issue Case Study Viewer built on Base UI Dialog.
 * Left column: interactive overlapping swipeable screenshot cards, verified scope metrics, Tech Stack & Links.
 * Right column: aligned Project Title, Description & naturally scrolling Case-Study documentation.
 */
export function ProjectDrawer({ project, onClose }) {
  const { lock, unlock } = useSmoothScroll()

  useEffect(() => {
    if (!project) return undefined
    lock()

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'

    return () => {
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      unlock()
    }
  }, [project, lock, unlock])

  const caseStudy = project?.caseStudy

  return (
    <Dialog.Root
      open={Boolean(project)}
      onOpenChange={(nextOpen) => {
        if (!nextOpen) onClose()
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop className="fixed inset-0 z-50 bg-ink/55 backdrop-blur-[2px] transition-opacity duration-250 ease-[var(--ease-out)] data-[ending-style]:opacity-0 data-[starting-style]:opacity-0 motion-reduce:duration-100" />

        <Dialog.Popup
          aria-label={project ? `${project.title} case study` : 'Case study'}
          className="fixed inset-x-0 bottom-0 z-50 flex max-h-[92svh] flex-col overflow-hidden border-t-4 border-ink bg-paper text-ink shadow-[-8px_0_0_0_#171717] transition-[transform,opacity] duration-300 ease-[var(--ease-drawer)] data-[ending-style]:translate-y-full data-[starting-style]:translate-y-full sm:inset-y-0 sm:right-0 sm:left-auto sm:h-full sm:max-h-none sm:w-full sm:max-w-3xl lg:max-w-5xl sm:border-t-0 sm:border-l-4 sm:data-[ending-style]:translate-x-full sm:data-[ending-style]:translate-y-0 sm:data-[starting-style]:translate-x-full sm:data-[starting-style]:translate-y-0 motion-reduce:duration-120 motion-reduce:data-[ending-style]:translate-x-0 motion-reduce:data-[ending-style]:translate-y-0 motion-reduce:data-[starting-style]:translate-x-0 motion-reduce:data-[starting-style]:translate-y-0"
        >
          {project && (
            <>
              {/* Sticky Comic Issue Bar */}
              <div className="sticky top-0 z-20 flex shrink-0 items-center justify-between border-b-[3px] border-ink bg-comic-yellow px-5 py-3.5 sm:px-8">
                <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                  <CaptionBox tone="red">{`ISSUE #${project.index}`}</CaptionBox>
                  <Tag tone={project.accentTone}>{project.category}</Tag>
                </div>

                <Dialog.Close
                  aria-label="Close case study"
                  className="comic-panel-interactive comic-border-thin comic-shadow-sm inline-flex h-9 w-9 cursor-pointer items-center justify-center bg-white text-ink hover:bg-spider-red hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </Dialog.Close>
              </div>

              {/* Overall Project Detail Viewer Vertical Scroll */}
              <div
                data-lenis-prevent
                data-testid="project-drawer-scroll"
                tabIndex={0}
                className="min-h-0 flex-1 overflow-y-auto overscroll-contain px-5 py-6 focus-visible:outline-none sm:px-8 sm:py-7"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
                  {/* Left Column: Overlapping Swipeable Screenshot Cards + Metrics + Stack/Links */}
                  <div className="space-y-4 lg:sticky lg:top-0 lg:col-span-6">
                    <ComicCardStack key={project.id} project={project} />

                    {Array.isArray(caseStudy.metrics) && caseStudy.metrics.length > 0 && (
                      <div
                        data-testid="project-scope-metrics"
                        className="grid grid-cols-2 gap-2.5"
                      >
                        {caseStudy.metrics.map((metric) => (
                          <div
                            key={metric.label}
                            className="comic-border-thin bg-paper-dark p-3"
                          >
                            <div className="flex items-center justify-between gap-1">
                              <span className="font-display text-lg leading-none text-ink">
                                {metric.value}
                              </span>
                              <span className="border border-ink bg-comic-yellow px-1.5 py-0.5 font-mono text-[9px] font-bold text-ink uppercase">
                                {metric.badge}
                              </span>
                            </div>
                            <p className="mt-1.5 font-mono text-[10px] font-medium leading-snug text-ink-muted">
                              {metric.label}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-ink uppercase">
                        Technology Stack
                      </h3>
                      {Array.isArray(caseStudy.stackGroups) && caseStudy.stackGroups.length > 0 ? (
                        <div className="mt-3 space-y-2.5">
                          {caseStudy.stackGroups.map((group) => (
                            <div key={group.label}>
                              <span className="block font-mono text-[10px] font-bold tracking-[0.06em] text-classic-blue uppercase">
                                {group.label}
                              </span>
                              <div className="mt-1 flex flex-wrap gap-1.5">
                                {group.items.map((item) => (
                                  <span
                                    key={item}
                                    className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[11px] font-bold text-ink"
                                  >
                                    {item}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="mt-3 flex flex-wrap gap-2">
                          {caseStudy.technologyStack.map((item) => (
                            <span
                              key={item}
                              className="border-2 border-ink bg-paper px-2.5 py-1 font-mono text-xs font-bold text-ink"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      )}
                    </section>

                    <section className="comic-border-thin bg-paper-dark p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-ink uppercase">
                        Project Links
                      </h3>
                      <div className="mt-3 flex flex-wrap items-center gap-3">
                        {caseStudy.links.githubUrl ? (
                          <a
                            href={caseStudy.links.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="comic-panel-interactive comic-border-thin comic-shadow-sm inline-flex items-center gap-1.5 bg-white px-3.5 py-1.5 font-mono text-xs font-bold text-ink uppercase hover:bg-comic-yellow"
                          >
                            <span>Repository</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="border-2 border-ink bg-white px-3 py-1.5 font-mono text-xs font-bold text-ink-muted">
                            [Repository URL placeholder]
                          </span>
                        )}

                        {caseStudy.links.liveDemoUrl ? (
                          <a
                            href={caseStudy.links.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="comic-panel-interactive comic-border-thin comic-shadow-sm inline-flex items-center gap-1.5 bg-classic-blue px-3.5 py-1.5 font-mono text-xs font-bold text-white uppercase hover:bg-spider-red"
                          >
                            <span>Live Demo</span>
                            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                          </a>
                        ) : (
                          <span className="border-2 border-ink bg-white px-3 py-1.5 font-mono text-xs font-bold text-ink-muted">
                            [Live Demo URL placeholder]
                          </span>
                        )}
                      </div>
                    </section>
                  </div>

                  {/* Right Column: Aligned Header & Scrollable Case-Study Sections */}
                  <div className="space-y-4 lg:col-span-6">
                    <header className="comic-border-thin bg-white p-5">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
                        <CaptionBox tone="red">{`ISSUE #${project.index}`}</CaptionBox>
                        <span className="font-mono text-[10px] font-bold tracking-[0.05em] text-classic-blue uppercase sm:text-[11px]">
                          {project.domainLabel || project.category}
                        </span>
                      </div>

                      <Dialog.Title className="mt-4 font-display text-2xl leading-tight tracking-tight text-ink uppercase sm:text-3xl">
                        {project.title}
                      </Dialog.Title>
                      <Dialog.Description className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
                        {project.subtitle}
                      </Dialog.Description>
                      {caseStudy.tagline && (
                        <p className="mt-3 border-l-4 border-spider-red bg-paper px-3 py-2 font-mono text-xs font-bold text-ink">
                          {caseStudy.tagline}
                        </p>
                      )}
                    </header>

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-classic-blue uppercase">
                        Overview
                      </h3>
                      {renderParagraphs(caseStudy.overview)}
                    </section>

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-spider-red uppercase">
                        Problem Statement
                      </h3>
                      {renderParagraphs(caseStudy.problemStatement)}
                    </section>

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-classic-blue uppercase">
                        Our Approach
                      </h3>
                      {renderParagraphs(caseStudy.ourApproach)}

                      {Array.isArray(caseStudy.approachModules) && (
                        <div className="mt-3 space-y-2.5 border-t-2 border-ink pt-3">
                          {caseStudy.approachModules.map((mod) => (
                            <div
                              key={mod.num}
                              className="border-2 border-ink bg-paper p-3"
                            >
                              <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="font-mono text-xs font-bold text-ink uppercase">
                                  {`${mod.num} — ${mod.name}`}
                                </span>
                                <span className="border border-ink bg-comic-yellow px-1.5 py-0.5 font-mono text-[10px] font-bold text-ink uppercase">
                                  {mod.status}
                                </span>
                              </div>
                              <p className="mt-1.5 text-sm leading-relaxed text-ink-muted">
                                {mod.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      )}

                      {caseStudy.approachClosing && (
                        <p className="mt-3 font-mono text-xs font-bold text-ink">
                          {caseStudy.approachClosing}
                        </p>
                      )}
                    </section>

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-spider-red uppercase">
                        Key Features
                      </h3>
                      <ul className="mt-2.5 space-y-2">
                        {caseStudy.keyFeatures.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-2.5 text-sm leading-relaxed text-ink"
                          >
                            <span
                              className="mt-2 h-2 w-2 shrink-0 border border-ink bg-comic-yellow"
                              aria-hidden="true"
                            />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </section>

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-ink uppercase">
                        Architecture
                      </h3>
                      {renderParagraphs(caseStudy.systemArchitecture)}

                      {Array.isArray(caseStudy.architectureLayers) && (
                        <dl className="mt-3 divide-y divide-ink/20 border-t-2 border-ink pt-2">
                          {caseStudy.architectureLayers.map((layer) => (
                            <div key={layer.layer} className="py-2">
                              <dt className="font-mono text-[11px] font-bold text-classic-blue uppercase">
                                {layer.layer}
                              </dt>
                              <dd className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                                {layer.details}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </section>

                    <section className="comic-border-thin bg-white p-4">
                      <h3 className="font-mono text-[11px] font-bold tracking-[0.08em] text-classic-blue uppercase">
                        Challenges and Learnings
                      </h3>
                      {renderParagraphs(caseStudy.challengesAndLearnings)}

                      {Array.isArray(caseStudy.challengeItems) && (
                        <dl className="mt-3 space-y-2.5 border-t-2 border-ink pt-3">
                          {caseStudy.challengeItems.map((item) => (
                            <div key={item.title} className="border-l-2 border-spider-red pl-3">
                              <dt className="font-mono text-xs font-bold text-ink uppercase">
                                {item.title}
                              </dt>
                              <dd className="mt-0.5 text-sm leading-relaxed text-ink-muted">
                                {item.details}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      )}

                      {caseStudy.challengesClosing && (
                        <p className="mt-3 border-t-2 border-ink pt-2.5 text-sm font-medium leading-relaxed text-ink">
                          {caseStudy.challengesClosing}
                        </p>
                      )}
                    </section>

                    {Array.isArray(caseStudy.accuracyNotes) && (
                      <div className="comic-border-thin bg-comic-yellow/45 p-4">
                        <p className="font-mono text-[11px] font-bold tracking-[0.06em] text-ink uppercase">
                          Implementation Scope &amp; Verification Notes
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {caseStudy.accuracyNotes.map((note) => (
                            <li
                              key={note}
                              className="flex items-start gap-2 text-xs leading-relaxed text-ink"
                            >
                              <span aria-hidden="true" className="font-mono font-bold">
                                &bull;
                              </span>
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </>
          )}
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
