import { useEffect, useState } from 'react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import { motion } from 'motion/react'
import { PORTFOLIO_DATA } from '../../data/portfolio.js'
import { useMediaCapabilities } from '../../hooks/useMediaCapabilities.js'
import { useSmoothScroll } from '../../hooks/useSmoothScroll.js'
import { EditorialContainer, SurfaceBand } from '../layout/EditorialGrid.jsx'
import { Button } from '../ui/Button.jsx'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { ComicPanel } from '../ui/ComicPanel.jsx'
import { SoundEffectBadge } from '../ui/SoundEffectBadge.jsx'
import { SpeechBubble } from '../ui/SpeechBubble.jsx'
import { SpiderWebGraphic } from '../ui/SpiderWebGraphic.jsx'
import { AsciiSpidermanCanvas } from '../../experiments/ascii-spiderman/AsciiSpidermanCanvas.jsx'
import { ENABLE_ASCII_SPIDERMAN } from '../../experiments/ascii-spiderman/config.js'

const EASE_OUT = [0.23, 1, 0.32, 1]

function formatPuneTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: PORTFOLIO_DATA.brand.timeZone,
    }).format(date)
  } catch {
    return date.toTimeString().slice(0, 5)
  }
}

/**
 * Vintage 1960s-1980s comic-book cover HeroSection ("THE AMAZING OM!").
 * Features issue corner box, oversized comic masthead, central cutout portrait panel,
 * surrounding identity panels, original spider-web artwork, and tactile CTAs.
 */
export function HeroSection() {
  const { scrollTo } = useSmoothScroll()
  const { prefersReducedMotion } = useMediaCapabilities()
  const [puneTime, setPuneTime] = useState(() => formatPuneTime())

  useEffect(() => {
    const intervalId = setInterval(() => {
      setPuneTime(formatPuneTime())
    }, 60_000)
    return () => clearInterval(intervalId)
  }, [])

  const handleAnchorClick = (event, href) => {
    const target = document.querySelector(href)
    if (!target) return
    event.preventDefault()
    scrollTo(href)
  }

  return (
    <SurfaceBand
      id="hero"
      tone="paper"
      labelledBy="hero-heading"
      className="comic-paper-texture relative overflow-hidden border-b-4 border-ink"
    >
      {/* Subtle decorative corner spider webs */}
      <SpiderWebGraphic
        variant="corner-tr"
        strokeColor="#171717"
        className="absolute top-0 right-0 z-0 h-32 w-32 opacity-50 sm:h-48 sm:w-48"
      />
      {ENABLE_ASCII_SPIDERMAN && <AsciiSpidermanCanvas enabled={ENABLE_ASCII_SPIDERMAN} />}
      <SpiderWebGraphic
        variant="corner-bl"
        strokeColor="#C62828"
        className="absolute bottom-0 left-0 z-0 hidden h-36 w-36 opacity-35 md:block"
      />

      <EditorialContainer className="relative z-10 py-6 sm:py-8 lg:py-8">
        {/* Comic Cover Top Issue Masthead */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.35, ease: EASE_OUT }}
          className="grid grid-cols-1 gap-4 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Classic Issue Corner Box */}
          <div className="flex items-stretch lg:col-span-3">
            <ComicPanel
              tone="yellow"
              shadow="sm"
              className="flex w-full flex-col justify-between p-4"
            >
              <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[11px] font-bold tracking-[0.08em] uppercase">
                <span>{PORTFOLIO_DATA.brand.issueTag}</span>
                <span className="bg-spider-red px-1.5 py-0.5 text-white">2026</span>
              </div>
              <div className="py-2">
                <p className="font-comic text-3xl leading-none tracking-wide text-ink">
                  {PORTFOLIO_DATA.brand.shortMark}
                </p>
                <p className="mt-1 font-mono text-[10px] font-bold tracking-[0.08em] text-ink uppercase">
                  {PORTFOLIO_DATA.brand.editionTag}
                </p>
              </div>
              <div className="flex items-center justify-between border-t-2 border-ink pt-2 font-mono text-[10px] font-bold uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <span
                    className="h-2 w-2 rounded-full border border-ink bg-spider-red motion-safe:animate-pulse"
                    aria-hidden="true"
                  />
                  ACTIVE
                </span>
                <time dateTime={puneTime} aria-label="Pune local time">
                  IST {puneTime}
                </time>
              </div>
            </ComicPanel>
          </div>

          {/* Main Comic Cover Banner Title */}
          <div className="lg:col-span-9">
            <ComicPanel
              tone="paper-dark"
              shadow="default"
              halftone
              className="flex h-full flex-col justify-between p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <CaptionBox tone="red">{PORTFOLIO_DATA.brand.name}</CaptionBox>
                <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-ink uppercase">
                  {PORTFOLIO_DATA.brand.role}
                </span>
              </div>

              <div className="relative mt-4 flex flex-wrap items-baseline gap-x-4 gap-y-1">
                <h1
                  id="hero-heading"
                  aria-label="THE AMAZING OM — Omraje Dawale"
                  className="font-comic text-[clamp(3.2rem,8.5vw,6.8rem)] leading-[0.88] tracking-[0.03em] text-ink uppercase"
                >
                  <span className="block text-[clamp(1.6rem,3.4vw,2.75rem)] tracking-[0.08em] text-classic-blue">
                    {PORTFOLIO_DATA.hero.mastheadTop}
                  </span>
                  <span className="block text-spider-red comic-sfx-outline">
                    {PORTFOLIO_DATA.hero.mastheadMain}
                  </span>
                </h1>

                <SoundEffectBadge
                  word="THWIP!"
                  tone="yellow"
                  rotate="-8deg"
                  className="ml-auto hidden text-3xl sm:inline-block lg:text-4xl"
                />
              </div>
            </ComicPanel>
          </div>
        </motion.div>

        {/* Central Overlapping Comic Cover Grid */}
        <div className="mt-5 grid grid-cols-1 gap-5 lg:mt-6 lg:grid-cols-12 lg:items-center">
          {/* Left Story & CTA Panels */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : 0.05, ease: EASE_OUT }}
            className="order-2 flex flex-col gap-5 lg:order-1 lg:col-span-4"
          >
            <SpeechBubble variant="speech" tone="white" tail="bottom-right">
              <p className="font-display text-base leading-snug text-ink sm:text-lg">
                &ldquo;{PORTFOLIO_DATA.hero.intro}&rdquo;
              </p>
            </SpeechBubble>

            <ComicPanel tone="white" shadow="blue" className="p-5">
              <CaptionBox tone="blue" className="mb-3">
                IN THIS ISSUE
              </CaptionBox>
              <p className="text-sm leading-relaxed text-ink-muted sm:text-base">
                {PORTFOLIO_DATA.hero.secondary}
              </p>
              <p className="mt-3 font-mono text-[11px] font-bold tracking-[0.06em] text-classic-blue uppercase">
                {PORTFOLIO_DATA.brand.location} · {PORTFOLIO_DATA.brand.availability}
              </p>
            </ComicPanel>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button
                href="#work"
                variant="primary"
                size="lg"
                onClick={(event) => handleAnchorClick(event, '#work')}
              >
                <span>{PORTFOLIO_DATA.hero.primaryCta}</span>
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </Button>
              <Button
                href="#origin"
                variant="paper"
                size="lg"
                onClick={(event) => handleAnchorClick(event, '#origin')}
              >
                <span>{PORTFOLIO_DATA.hero.secondaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </div>
          </motion.div>

          {/* Center Focal Editorial Portrait Cutout Panel */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.48, delay: prefersReducedMotion ? 0 : 0.08, ease: EASE_OUT }}
            className="order-1 lg:order-2 lg:col-span-5"
          >
            <div className="relative mx-auto max-w-sm lg:max-w-[330px]">
              {/* Background offset red ink frame */}
              <div
                aria-hidden="true"
                className="comic-border-thin absolute inset-2 translate-x-2 translate-y-2 bg-spider-red sm:translate-x-3 sm:translate-y-3"
              />

              <ComicPanel
                tone="white"
                shadow="default"
                className="comic-benday-blue relative overflow-visible p-3 sm:p-4"
              >
                <div className="flex items-center justify-between border-b-2 border-ink pb-2 font-mono text-[10px] font-bold tracking-[0.08em] uppercase">
                  <span>{PORTFOLIO_DATA.hero.portrait.caption}</span>
                  <span className="text-spider-red">COVER PLATE</span>
                </div>

                <div
                  style={{ aspectRatio: '4 / 5' }}
                  className="relative mt-3 w-full"
                >
                  {/* Warm comic-yellow radial panel backdrop with subtle blue halftone & spider-web depth */}
                  <div
                    aria-hidden="true"
                    className="comic-border-thin comic-benday-blue absolute inset-0 overflow-hidden"
                    style={{
                      backgroundImage:
                        'radial-gradient(circle at 50% 42%, #F4C542 0%, #F4C542 58%, #E8D9B8 100%)',
                    }}
                  >
                    <div className="comic-benday-blue absolute inset-0 opacity-75" />
                    <SpiderWebGraphic
                      variant="radial"
                      strokeColor="#145A9C"
                      className="absolute inset-0 h-full w-full opacity-40"
                    />
                  </div>

                  {/* Transparent comic-print cutout slightly breaking top boundary for cover depth */}
                  <picture className="relative z-10 flex h-full w-full items-end justify-center overflow-visible">
                    {PORTFOLIO_DATA.hero.portrait.fallbackSrc && (
                      <source srcSet={PORTFOLIO_DATA.hero.portrait.imageSrc} type="image/webp" />
                    )}
                    <img
                      src={
                        PORTFOLIO_DATA.hero.portrait.fallbackSrc ||
                        PORTFOLIO_DATA.hero.portrait.imageSrc
                      }
                      alt={PORTFOLIO_DATA.hero.portrait.imageAlt}
                      decoding="async"
                      fetchPriority="high"
                      className="-mt-6 h-[calc(100%+1.5rem)] w-full object-contain object-bottom drop-shadow-[4px_6px_0_rgba(23,23,23,0.32)] select-none"
                    />
                  </picture>
                </div>
              </ComicPanel>
            </div>
          </motion.div>

          {/* Right Identity & Annotation Panels */}
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.42, delay: prefersReducedMotion ? 0 : 0.1, ease: EASE_OUT }}
            className="order-3 flex flex-col gap-5 lg:col-span-3"
          >
            <ComicPanel tone="paper-dark" shadow="sm" tilt="right" className="p-4">
              <CaptionBox tone="yellow" className="mb-2.5">
                {PORTFOLIO_DATA.hero.panels.academicsTitle}
              </CaptionBox>
              <p className="text-sm font-medium leading-snug text-ink">
                {PORTFOLIO_DATA.hero.panels.academicsBody}
              </p>
            </ComicPanel>

            <ComicPanel tone="white" shadow="red" tilt="left" className="p-4">
              <CaptionBox tone="ink" className="mb-2.5">
                {PORTFOLIO_DATA.hero.panels.focusTitle}
              </CaptionBox>
              <p className="text-sm leading-snug text-ink-muted">
                {PORTFOLIO_DATA.hero.panels.focusBody}
              </p>
            </ComicPanel>

            <div className="comic-border-thin bg-paper px-4 py-3">
              <p className="font-annotation text-xs leading-relaxed text-ink-muted">
                {PORTFOLIO_DATA.hero.panels.annotation}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Visible Comic Cover Scroll Indicator */}
        <div className="mt-5 flex items-center justify-between border-t-2 border-ink pt-3">
          <span className="font-mono text-[11px] font-bold tracking-[0.08em] text-ink-muted uppercase">
            CHAPTERS 01–04 INSIDE
          </span>
          <a
            href="#origin"
            onClick={(event) => handleAnchorClick(event, '#origin')}
            className="editorial-link tactile-press inline-flex items-center gap-2 font-mono text-xs font-bold tracking-[0.08em] text-spider-red uppercase hover:text-ink"
          >
            <span>Scroll to enter story</span>
            <ArrowDown className="h-3.5 w-3.5 motion-safe:animate-bounce" aria-hidden="true" />
          </a>
        </div>
      </EditorialContainer>
    </SurfaceBand>
  )
}
