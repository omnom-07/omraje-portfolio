import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import clsx from 'clsx'
import { ChevronLeft, ChevronRight, Layers } from 'lucide-react'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { ProjectVisualPlate } from '../sections/ProjectVisualPlate.jsx'

const EASE_OUT = [0.23, 1, 0.32, 1]

const STACK_OFFSETS = [
  { x: 10, y: 8, rotate: 2.2, border: 'border-classic-blue', bg: 'bg-paper-dark' },
  { x: 18, y: 15, rotate: -1.6, border: 'border-spider-red', bg: 'bg-comic-yellow' },
]

function buildSlidesForProject(project) {
  if (Array.isArray(project.gallery) && project.gallery.length > 0) {
    return project.gallery.map((item) => ({
      ...item,
      kind: 'image',
    }))
  }

  if (project.imageSrc) {
    return [
      {
        id: 'primary',
        label: 'Primary Project View',
        imageSrc: project.imageSrc,
        fallbackSrc: project.fallbackSrc,
        imageAlt: project.imageAlt || project.title,
        kind: 'image',
      },
    ]
  }

  return [
    {
      id: 'plate-overview',
      label: `Architecture Plate · Fig. ${project.index}`,
      kind: 'plate',
      variant: project.plateVariant,
      index: project.index,
    },
    {
      id: 'plate-blueprint',
      label: `[Screenshot Slot 02 · Add verified UI capture]`,
      kind: 'blueprint',
      index: project.index,
      title: project.title,
      category: project.category,
    },
  ]
}

function SlideVisual({ slide, aspectRatio }) {
  if (slide.kind === 'image') {
    return (
      <div className={clsx('w-full overflow-hidden bg-[#0B0D0C]', aspectRatio || 'aspect-[1024/665]')}>
        <picture className="block h-full w-full">
          {slide.fallbackSrc && <source srcSet={slide.imageSrc} type="image/webp" />}
          <img
            src={slide.fallbackSrc || slide.imageSrc}
            alt={slide.imageAlt}
            decoding="async"
            draggable={false}
            className="h-full w-full object-contain object-center select-none"
          />
        </picture>
      </div>
    )
  }

  if (slide.kind === 'blueprint') {
    return (
      <div className="comic-halftone flex aspect-[16/10] w-full flex-col justify-between bg-paper p-5 text-left">
        <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[10px] font-bold text-classic-blue uppercase">
          <span>{slide.category}</span>
          <span>FIG. {slide.index}-B</span>
        </div>
        <div className="my-auto py-3">
          <p className="font-display text-lg text-ink uppercase">{slide.title}</p>
          <p className="mt-1.5 font-mono text-xs leading-relaxed text-ink-muted">
            Reserved gallery slot for additional screens, flowcharts, or interface captures.
          </p>
        </div>
        <div className="border-2 border-ink bg-comic-yellow px-3 py-1 font-mono text-[10px] font-bold text-ink uppercase">
          Editable Screenshot Slot
        </div>
      </div>
    )
  }

  return (
    <div style={{ aspectRatio: aspectRatio || '16 / 10' }} className="w-full overflow-hidden bg-surface">
      <ProjectVisualPlate variant={slide.variant} index={slide.index} />
    </div>
  )
}

/**
 * Interactive overlapping physical comic-panel card-stack gallery.
 * Reusable across all six portfolio projects; supports click-to-advance,
 * prev/next controls, keyboard arrows, and touch/pointer swipe gestures.
 */
export function ComicCardStack({ project }) {
  const { prefersReducedMotion } = useMediaCapabilities()
  const slides = buildSlidesForProject(project)
  const total = slides.length

  const [state, setState] = useState({ index: 0, direction: 1 })
  const [touchStartX, setTouchStartX] = useState(null)

  const safeIndex = ((state.index % total) + total) % total
  const currentSlide = slides[safeIndex]

  const goNext = () => {
    if (total <= 1) return
    setState((prev) => ({ index: (prev.index + 1) % total, direction: 1 }))
  }

  const goPrev = () => {
    if (total <= 1) return
    setState((prev) => ({ index: (prev.index - 1 + total) % total, direction: -1 }))
  }

  const goTo = (targetIndex) => {
    if (targetIndex === safeIndex) return
    setState({
      index: targetIndex,
      direction: targetIndex > safeIndex ? 1 : -1,
    })
  }

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      goNext()
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      goPrev()
    }
  }

  const handleTouchStart = (event) => {
    if (event.touches?.[0]) {
      setTouchStartX(event.touches[0].clientX)
    }
  }

  const handleTouchEnd = (event) => {
    if (touchStartX === null || !event.changedTouches?.[0]) return
    const deltaX = event.changedTouches[0].clientX - touchStartX
    setTouchStartX(null)
    if (Math.abs(deltaX) < 36) return
    if (deltaX < 0) goNext()
    else goPrev()
  }

  const backgroundCards = []
  for (let depth = 1; depth <= Math.min(2, total - 1); depth += 1) {
    const slideIdx = (safeIndex + depth) % total
    backgroundCards.push({ depth, slide: slides[slideIdx], slideIdx })
  }

  return (
    <div
      role="region"
      aria-label={`${project.title} screenshot stack`}
      onKeyDown={handleKeyDown}
      className="select-none"
    >
      {/* Card stack stage with right/bottom room for rotated physical preview layers */}
      <div className="relative pr-4 pb-4 sm:pr-6 sm:pb-5">
        <div className="relative">
          {/* Background offset & rotated cards peeking behind */}
          {[...backgroundCards].reverse().map(({ depth, slide, slideIdx }) => {
            const cfg = STACK_OFFSETS[depth - 1]
            return (
              <div
                key={`${slide.id}-bg-${depth}`}
                aria-hidden="true"
                onClick={goNext}
                style={{
                  transform: prefersReducedMotion
                    ? 'none'
                    : `translate(${cfg.x}px, ${cfg.y}px) rotate(${cfg.rotate}deg)`,
                  zIndex: 10 + (3 - depth),
                }}
                className={clsx(
                  'comic-border-thin pointer-events-auto absolute inset-0 cursor-pointer overflow-hidden shadow-[4px_4px_0_0_#171717]',
                  cfg.border,
                  cfg.bg,
                )}
              >
                <div className="flex items-center justify-between border-b-2 border-ink bg-paper-dark px-3 py-1.5 font-mono text-[10px] font-bold text-ink uppercase">
                  <span className="truncate">{slide.label}</span>
                  <span>{`0${slideIdx + 1}`}</span>
                </div>
                <div className="h-full w-full opacity-55">
                  <SlideVisual
                    slide={slide}
                    aspectRatio={slide.kind === 'image' ? 'aspect-[1024/665]' : project.aspectRatio}
                  />
                </div>
              </div>
            )
          })}

          {/* Foreground Active Comic Card */}
          <div className="relative z-30 overflow-visible">
            <AnimatePresence mode="popLayout" initial={false} custom={state.direction}>
              <motion.div
                key={currentSlide.id}
                custom={state.direction}
                variants={{
                  enter: (dir) =>
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { x: dir > 0 ? 32 : -32, y: 8, rotate: dir > 0 ? 2 : -2, opacity: 0.4 },
                  center: { x: 0, y: 0, rotate: 0, opacity: 1 },
                  exit: (dir) =>
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { x: dir > 0 ? -140 : 140, y: 10, rotate: dir > 0 ? -5 : 5, opacity: 0 },
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: prefersReducedMotion ? 0.14 : 0.28, ease: EASE_OUT }}
                drag={!prefersReducedMotion && total > 1 ? 'x' : false}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.2}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 48 || Math.abs(info.velocity.x) > 350) {
                    if (info.offset.x < 0) goNext()
                    else goPrev()
                  }
                }}
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
                className="comic-border comic-shadow bg-white"
              >
                <div className="flex items-center justify-between gap-2 border-b-2 border-ink bg-ink px-3.5 py-2 font-mono text-[10px] font-bold tracking-[0.06em] uppercase">
                  <span className="truncate text-[#BEF264]">{currentSlide.label}</span>
                  <span className="shrink-0 border border-paper/30 bg-classic-blue px-2 py-0.5 text-white">
                    {`${String(safeIndex + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={goNext}
                  aria-label={
                    total > 1
                      ? `Advance gallery from ${currentSlide.label} to next screenshot`
                      : currentSlide.label
                  }
                  className={clsx(
                    'block w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-spider-red focus-visible:ring-inset',
                    total > 1 ? 'cursor-pointer' : 'cursor-default',
                  )}
                >
                  <SlideVisual
                    slide={currentSlide}
                    aspectRatio={
                      currentSlide.kind === 'image' ? 'aspect-[1024/665]' : project.aspectRatio
                    }
                  />
                </button>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Physical Card Navigation Controls & Screenshot Index */}
      {total > 1 && (
        <div className="mt-2 flex flex-wrap items-center justify-between gap-3 border-2 border-ink bg-white px-3 py-2 shadow-[3px_3px_0_0_#171717]">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous screenshot"
              className="comic-panel-interactive comic-border-thin inline-flex h-8 w-8 cursor-pointer items-center justify-center bg-paper text-ink hover:bg-comic-yellow"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next screenshot"
              className="comic-panel-interactive comic-border-thin inline-flex h-8 w-8 cursor-pointer items-center justify-center bg-comic-yellow text-ink hover:bg-spider-red hover:text-white"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <span className="hidden items-center gap-1.5 pl-1 font-mono text-[10px] font-bold text-ink-muted uppercase sm:inline-flex">
              <Layers className="h-3.5 w-3.5 text-classic-blue" aria-hidden="true" />
              Click or swipe card
            </span>
          </div>

          <div className="flex items-center gap-1.5" role="group" aria-label="Screenshot index">
            {slides.map((slide, idx) => {
              const isCurrent = idx === safeIndex
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(idx)}
                  aria-label={`Show screenshot ${idx + 1}: ${slide.label}`}
                  aria-pressed={isCurrent}
                  className={clsx(
                    'comic-border-thin cursor-pointer px-2 py-0.5 font-mono text-[10px] font-bold transition-colors duration-150',
                    isCurrent
                      ? 'bg-spider-red text-white'
                      : 'bg-paper text-ink hover:bg-comic-yellow',
                  )}
                >
                  {String(idx + 1).padStart(2, '0')}
                </button>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
