import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import clsx from 'clsx'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { EditorialGrid } from '../layout/EditorialGrid.jsx'
import { ComicCardStack } from '../overlays/ComicCardStack.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { RevealImage } from '../ui/RevealImage.jsx'
import { ProjectVisualPlate } from './ProjectVisualPlate.jsx'

const EASE_OUT = [0.23, 1, 0.32, 1]

/**
 * Asymmetric comic-book project showcase card.
 * Multi-screenshot projects (IntelliGrid) render overlapping swipeable/clickable screenshot cards
 * on the left alongside balanced, aligned project info on the right with zero gallery scrollbars.
 */
export function ProjectCard({ project, onSelect }) {
  const { prefersReducedMotion } = useMediaCapabilities()
  const isRightAligned = project.editorialLayout === 'feature-right'
  const hasGallery = Array.isArray(project.gallery) && project.gallery.length >= 2
  const isWidePreview = !hasGallery && (project.index === '001' || project.index === '005')

  const visualSpanClass = isWidePreview ? 'lg:col-span-7' : 'lg:col-span-6'
  const contentSpanClass = isWidePreview ? 'lg:col-span-5' : 'lg:col-span-6'

  if (hasGallery) {
    return (
      <motion.article
        initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
        transition={{ duration: prefersReducedMotion ? 0.16 : 0.28, ease: EASE_OUT }}
        className="py-5 sm:py-6"
      >
        <div className="comic-border comic-shadow bg-white p-5 sm:p-6">
          <EditorialGrid className="items-center gap-y-6">
            {/* Left Column: Interactive Overlapping Swipeable Screenshot Cards */}
            <div className={clsx(visualSpanClass, isRightAligned ? 'lg:order-2' : 'lg:order-1')}>
              <ComicCardStack key={project.id} project={project} />
            </div>

            {/* Right Column: Aligned Title, Description, Tags & Case Study Trigger */}
            <div
              className={clsx(
                contentSpanClass,
                'flex flex-col justify-center gap-5',
                isRightAligned ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4',
              )}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-ink pb-3">
                  <CaptionBox tone="red">{`ISSUE #${project.index}`}</CaptionBox>
                  <span className="font-mono text-[10px] font-bold tracking-[0.05em] text-classic-blue uppercase sm:text-[11px]">
                    {project.domainLabel || project.category}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-2xl leading-[1.08] tracking-tight text-ink uppercase sm:text-3xl">
                  {project.title}
                </h3>

                <p className="mt-2 text-sm font-medium leading-relaxed text-ink sm:text-base">
                  {project.subtitle}
                </p>

                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {project.summary}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border-2 border-ink bg-paper px-2 py-0.5 font-mono text-[10px] font-bold text-ink uppercase"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <button
                type="button"
                onClick={() => onSelect(project)}
                aria-label={`Open case study for ${project.title}`}
                className="comic-panel-interactive comic-border-thin comic-shadow-sm flex w-full cursor-pointer items-center justify-between border-ink bg-comic-yellow px-4 py-3 text-left font-mono text-xs font-bold tracking-[0.06em] text-ink uppercase hover:bg-spider-red hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider-red focus-visible:ring-offset-2"
              >
                <span>Inspect Case Study</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </EditorialGrid>
        </div>
      </motion.article>
    )
  }

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: prefersReducedMotion ? 0.16 : 0.28, ease: EASE_OUT }}
      className="py-5 sm:py-6"
    >
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open case study for ${project.title}`}
        className="comic-panel-interactive comic-border comic-shadow group block w-full cursor-pointer bg-white p-5 text-left sm:p-7 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider-red focus-visible:ring-offset-4 focus-visible:ring-offset-paper"
      >
        <EditorialGrid className="items-center gap-y-6">
          {/* Bordered Comic Panel Visual Frame */}
          <div
            className={clsx(
              visualSpanClass,
              isRightAligned ? 'lg:order-2' : 'lg:order-1',
            )}
          >
            <div className="comic-border-thin overflow-hidden bg-paper-dark">
              <RevealImage
                aspectRatio={project.aspectRatio}
                src={project.imageSrc}
                alt={project.imageAlt || project.title}
              >
                <ProjectVisualPlate variant={project.plateVariant} index={project.index} />
              </RevealImage>
            </div>
          </div>

          {/* Comic Issue Narrative, Title, Stack & Action */}
          <div
            className={clsx(
              contentSpanClass,
              'flex h-full flex-col justify-between gap-5',
              isRightAligned ? 'lg:order-1 lg:pr-4' : 'lg:order-2 lg:pl-4',
            )}
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 border-b-2 border-ink pb-3">
                <CaptionBox tone="red">{`ISSUE #${project.index}`}</CaptionBox>
                <span className="font-mono text-[11px] font-bold tracking-[0.06em] text-classic-blue uppercase">
                  {project.category}
                </span>
              </div>

              <h3 className="mt-5 font-display text-2xl leading-[1.08] tracking-tight text-ink uppercase transition-colors duration-150 group-hover:text-spider-red sm:text-3xl">
                {project.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                {project.subtitle}
              </p>

              <div className="mt-5 flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border-2 border-ink bg-paper px-2.5 py-1 font-mono text-[11px] font-bold text-ink uppercase"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between border-t-2 border-ink pt-4">
              <span className="font-mono text-xs font-bold tracking-[0.06em] text-ink uppercase group-hover:text-spider-red">
                Inspect Case Study
              </span>
              <span
                aria-hidden="true"
                className="comic-border-thin inline-flex h-9 w-9 items-center justify-center bg-comic-yellow text-ink transition-colors duration-150 group-hover:bg-spider-red group-hover:text-white"
              >
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>
          </div>
        </EditorialGrid>
      </button>
    </motion.article>
  )
}
