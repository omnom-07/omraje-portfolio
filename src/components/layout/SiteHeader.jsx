import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { PORTFOLIO_DATA } from '../../data/portfolio.js'
import { useSmoothScroll } from '../../hooks/useSmoothScroll.js'
import { EditorialContainer } from './EditorialGrid.jsx'

/**
 * Compact vintage comic-book masthead navigation.
 * Left: OM. stamp | Center/Right: numbered HOME, ORIGIN, WORK, MY WEB, BEYOND, CONTACT.
 */
export function SiteHeader() {
  const { scrollTo } = useSmoothScroll()
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleAnchorClick = (event, href) => {
    setMobileMenuOpen(false)
    if (!href.startsWith('#')) return
    const target = document.querySelector(href)
    if (!target) return
    event.preventDefault()
    scrollTo(href)
  }

  return (
    <header className="glass-header sticky top-0 z-40 w-full">
      <EditorialContainer className="flex h-16 items-center justify-between gap-4">
        {/* Left: Comic Issue Brand Stamp */}
        <div className="flex items-center gap-3">
          <a
            href="#top"
            onClick={(event) => handleAnchorClick(event, '#top')}
            aria-label={`${PORTFOLIO_DATA.brand.shortMark} — ${PORTFOLIO_DATA.brand.name}`}
            className="comic-panel-interactive comic-border-thin comic-shadow-sm inline-flex items-center gap-2 bg-spider-red px-3 py-1 text-white no-underline"
          >
            <span className="font-comic text-xl leading-none tracking-wider">
              {PORTFOLIO_DATA.brand.shortMark}
            </span>
          </a>
          <span className="hidden font-mono text-[10px] font-bold tracking-[0.08em] text-ink-muted uppercase xl:inline">
            {PORTFOLIO_DATA.brand.issueTag} · {PORTFOLIO_DATA.brand.editionTag}
          </span>
        </div>

        {/* Desktop Primary Navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center lg:flex">
          <ul className="nav-group flex items-center gap-5 xl:gap-7">
            {PORTFOLIO_DATA.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className="editorial-link inline-flex items-baseline gap-1.5 font-mono text-[11px] font-bold tracking-[0.08em] text-ink uppercase hover:text-spider-red"
                >
                  <span aria-hidden="true" className="text-[10px] text-classic-blue">
                    {item.num}
                  </span>
                  <span>{item.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-comic-nav"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="comic-border-thin comic-shadow-sm tactile-press inline-flex h-10 w-10 cursor-pointer items-center justify-center bg-comic-yellow text-ink lg:hidden"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </EditorialContainer>

      {/* Mobile Comic Menu Strip */}
      {mobileMenuOpen && (
        <nav
          id="mobile-comic-nav"
          aria-label="Mobile navigation"
          className="border-t-2 border-ink bg-paper-dark px-5 py-4 lg:hidden"
        >
          <ul className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
            {PORTFOLIO_DATA.navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(event) => handleAnchorClick(event, item.href)}
                  className="comic-border-thin comic-shadow-sm tactile-press flex items-center justify-between bg-white px-3 py-2 font-mono text-xs font-bold tracking-[0.06em] text-ink uppercase hover:bg-comic-yellow"
                >
                  <span>{item.label}</span>
                  <span aria-hidden="true" className="text-[10px] text-spider-red">
                    {item.num}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  )
}
