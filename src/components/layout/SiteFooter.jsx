import { useEffect, useState } from 'react'
import { ArrowUp } from 'lucide-react'
import { PORTFOLIO_DATA } from '../../data/portfolio.js'
import { useSmoothScroll } from '../../hooks/useSmoothScroll.js'
import { CaptionBox } from '../ui/CaptionBox.jsx'
import { EditorialContainer, EditorialGrid, SurfaceBand } from './EditorialGrid.jsx'

function formatLocalTime(date = new Date()) {
  try {
    return new Intl.DateTimeFormat(undefined, {
      hour: '2-digit',
      minute: '2-digit',
      timeZoneName: 'short',
    }).format(date)
  } catch {
    return date.toTimeString().slice(0, 5)
  }
}

/**
 * Vintage comic-book closing footer displaying OMRAJE DAWALE., THE END? NOT EVEN CLOSE.,
 * Portfolio — 2026, live local time updated per minute, and Lenis scroll-to-top action.
 */
export function SiteFooter() {
  const { scrollTo } = useSmoothScroll()
  const [localTime, setLocalTime] = useState(() => formatLocalTime())
  const currentYear = new Date().getFullYear()

  useEffect(() => {
    const intervalId = setInterval(() => {
      setLocalTime(formatLocalTime())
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
    <SurfaceBand as="footer" tone="charcoal" className="border-t-4 border-ink">
      <EditorialContainer className="py-14 sm:py-16">
        <EditorialGrid className="items-end gap-y-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3">
              <CaptionBox tone="red">{PORTFOLIO_DATA.brand.name}.</CaptionBox>
              <CaptionBox tone="yellow">{PORTFOLIO_DATA.colophon.edition}</CaptionBox>
            </div>
            <p className="mt-4 font-comic text-3xl leading-none tracking-[0.04em] text-comic-yellow uppercase sm:text-4xl">
              {PORTFOLIO_DATA.colophon.closingTag}
            </p>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper">
              {PORTFOLIO_DATA.colophon.note}
            </p>
            <p className="mt-1.5 font-mono text-xs text-ink-inverse-muted">
              {PORTFOLIO_DATA.colophon.designCredit}
            </p>
          </div>

          <div className="flex flex-col items-start gap-5 lg:col-span-5 lg:items-end">
            <nav aria-label="Footer navigation">
              <ul className="flex flex-wrap items-center gap-4 sm:gap-5">
                {PORTFOLIO_DATA.navigation.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={(event) => handleAnchorClick(event, item.href)}
                      className="editorial-link font-mono text-xs font-bold tracking-[0.06em] text-paper uppercase hover:text-comic-yellow"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <button
              type="button"
              onClick={() => scrollTo(0)}
              className="comic-panel-interactive comic-border-thin inline-flex cursor-pointer items-center gap-2 border-paper bg-comic-yellow px-4 py-2 font-mono text-xs font-bold tracking-[0.06em] text-ink uppercase hover:bg-spider-red hover:text-white"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </EditorialGrid>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t-2 border-[var(--surface-border)] pt-6 font-mono text-[11px] text-ink-inverse-muted">
          <span>
            &copy; {currentYear} {PORTFOLIO_DATA.brand.name}. All rights reserved.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <span>{PORTFOLIO_DATA.brand.location}</span>
            <span aria-hidden="true" className="text-[var(--surface-ink-subtle)]">
              &middot;
            </span>
            <time dateTime={localTime} aria-label="Local time">
              Local time · {localTime}
            </time>
          </div>
        </div>
      </EditorialContainer>
    </SurfaceBand>
  )
}
