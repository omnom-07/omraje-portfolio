import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { toast } from 'sonner'
import { afterEach, describe, expect, it, vi } from 'vitest'
import indexHtmlRaw from '../index.html?raw'
import App from './App.jsx'
import { AboutSection } from './components/sections/AboutSection.jsx'
import { BeyondSection } from './components/sections/BeyondSection.jsx'
import { CapabilitiesLedger } from './components/sections/CapabilitiesLedger.jsx'
import { ContactSection } from './components/sections/ContactSection.jsx'
import { ExperimentsStrip } from './components/sections/ExperimentsStrip.jsx'
import { HeroSection } from './components/sections/HeroSection.jsx'
import { PhilosophySection } from './components/sections/PhilosophySection.jsx'
import { WorkMasonrySection } from './components/sections/WorkMasonrySection.jsx'
import { EditorialContainer, SurfaceBand } from './components/layout/EditorialGrid.jsx'
import { SiteFooter } from './components/layout/SiteFooter.jsx'
import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider.jsx'
import { Button } from './components/ui/Button.jsx'
import { ErrorBoundary } from './components/ui/ErrorBoundary.jsx'
import { RevealImage } from './components/ui/RevealImage.jsx'
import { Tag } from './components/ui/Tag.jsx'
import { SmoothScrollContext, useSmoothScroll } from './hooks/useSmoothScroll.js'
import { PROJECTS } from './data/projects.js'
import { PORTFOLIO_DATA } from './data/portfolio.js'
import { ABOUT_DATA, PHILOSOPHY_DATA } from './data/capabilities.js'
import { EditorialHeading } from './components/ui/EditorialHeading.jsx'
import { CrosshairReticle } from './components/ui/CrosshairReticle.jsx'
import { ComicPanel } from './components/ui/ComicPanel.jsx'
import { CaptionBox } from './components/ui/CaptionBox.jsx'
import { SpeechBubble } from './components/ui/SpeechBubble.jsx'
import { SoundEffectBadge } from './components/ui/SoundEffectBadge.jsx'
import { SpiderWebGraphic } from './components/ui/SpiderWebGraphic.jsx'
import { AsciiSpidermanCanvas } from './experiments/ascii-spiderman/AsciiSpidermanCanvas.jsx'
import { imageDataToAsciiCells } from './experiments/ascii-spiderman/asciiConverter.js'
import { ENABLE_ASCII_SPIDERMAN } from './experiments/ascii-spiderman/config.js'

function mockMediaMatcher(matchesByQuery = {}) {
  return vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: Boolean(matchesByQuery[query]),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

const defaultIntersectionObserver = globalThis.IntersectionObserver

afterEach(() => {
  cleanup()
  vi.useRealTimers()
  vi.restoreAllMocks()
  delete window.WebGLRenderingContext
  globalThis.IntersectionObserver = defaultIntersectionObserver
})

describe('Phase 1 Design System & Editorial Shell', () => {
  it('renders accessible document landmarks and primary navigation', () => {
    render(<App />)

    expect(screen.getByRole('link', { name: /skip to content/i })).toHaveAttribute(
      'href',
      '#main-content',
    )
    expect(screen.getByRole('banner')).toBeInTheDocument()
    expect(screen.getByRole('navigation', { name: /primary navigation/i })).toBeInTheDocument()
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('renders hybrid warm cream, oat, and charcoal surface bands', () => {
    const { container } = render(<App />)

    expect(container.querySelector('[data-surface="cream"]')).toBeInTheDocument()
    expect(container.querySelector('[data-surface="charcoal"]')).toBeInTheDocument()
    expect(container.querySelector('[data-surface="oat"]')).toBeInTheDocument()
  })

  it('renders Button and Tag primitives with expected tactile and earthy attributes', () => {
    render(
      <SurfaceBand tone="cream">
        <EditorialContainer>
          <Button variant="earthy" size="sm">
            Inspect
          </Button>
          <Button href="#work" variant="secondary">
            Jump
          </Button>
          <Tag tone="sage" dot>
            Status
          </Tag>
        </EditorialContainer>
      </SurfaceBand>,
    )

    const btn = screen.getByRole('button', { name: /inspect/i })
    expect(btn).toHaveClass('comic-panel-interactive')

    const linkBtn = screen.getByRole('link', { name: /jump/i })
    expect(linkBtn).toHaveAttribute('href', '#work')
    expect(linkBtn).toHaveClass('comic-panel-interactive')

    expect(screen.getByText('Status')).toBeInTheDocument()
  })

  it('respects prefers-reduced-motion inside SmoothScrollProvider', () => {
    mockMediaMatcher({ '(prefers-reduced-motion: reduce)': true })

    function MotionProbe() {
      const { isReducedMotion } = useSmoothScroll()
      return <span data-testid="motion-state">{isReducedMotion ? 'reduced' : 'full'}</span>
    }

    render(
      <SmoothScrollProvider>
        <MotionProbe />
      </SmoothScrollProvider>,
    )

    expect(screen.getByTestId('motion-state')).toHaveTextContent('reduced')
  })
})

describe('Stage 3 Comic Cover Hero & Navigation', () => {
  it('renders comic masthead navigation with OM. stamp, 6 numbered links, and mobile menu toggle', () => {
    render(<App />)

    const nav = screen.getByRole('navigation', { name: /primary navigation/i })
    for (const label of ['HOME', 'ORIGIN', 'WORK', 'MY WEB', 'BEYOND', 'CONTACT']) {
      expect(nav).toHaveTextContent(label)
    }
    expect(nav.querySelector('.nav-group')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /OM\. — OMRAJE DAWALE/i })).toHaveAttribute(
      'href',
      '#top',
    )

    const toggle = screen.getByRole('button', { name: /open navigation menu/i })
    fireEvent.click(toggle)
    expect(screen.getByRole('navigation', { name: /mobile navigation/i })).toBeInTheDocument()
  })

  it('renders vintage THE AMAZING OM! cover hero with issue box, portrait frame, identity panels, and CTAs', () => {
    const { container } = render(<HeroSection />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveAttribute(
      'aria-label',
      'THE AMAZING OM — Omraje Dawale',
    )
    expect(screen.getByText('ISSUE #001')).toBeInTheDocument()
    expect(screen.getByText('PORTFOLIO — 2026')).toBeInTheDocument()
    expect(screen.getByText('SOFTWARE DEVELOPER / AI & ML STUDENT')).toBeInTheDocument()
    expect(
      screen.getByText(/an engineering student, a curious mind, and a whole lot of things to build\./i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/exploring software engineering, intelligent systems/i),
    ).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /explore my work/i })).toHaveAttribute('href', '#work')
    expect(screen.getByRole('link', { name: /my story/i })).toHaveAttribute('href', '#origin')
    expect(screen.getByText('THWIP!')).toBeInTheDocument()
    const heroImg = screen.getByRole('img', {
      name: /vintage comic-styled cutout portrait of omraje dawale/i,
    })
    expect(heroImg).toBeInTheDocument()
    expect(heroImg).toHaveAttribute('src', '/assets/omraje-hero-cutout.png')
    expect(screen.queryByText('PORTRAIT PLACEHOLDER')).not.toBeInTheDocument()
    expect(screen.getByLabelText('Pune local time')).toBeInTheDocument()
    expect(container.querySelector('canvas:not(.ascii-spiderman-canvas)')).toBeNull()
  })

  it('updates Pune local time every minute and cleans up interval on unmount', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-06T16:30:00Z'))

    const { unmount } = render(<HeroSection />)
    const timeEl = screen.getByLabelText('Pune local time')
    expect(timeEl).toHaveTextContent('IST 22:00')

    act(() => {
      vi.advanceTimersByTime(60_000)
    })
    expect(screen.getByLabelText('Pune local time')).toHaveTextContent('IST 22:01')

    unmount()
  })

  it('renders HeroSection cleanly under prefers-reduced-motion', () => {
    mockMediaMatcher({ '(prefers-reduced-motion: reduce)': true })
    render(<HeroSection />)

    expect(screen.getByRole('heading', { level: 1 })).toHaveAttribute(
      'aria-label',
      'THE AMAZING OM — Omraje Dawale',
    )
  })

  it('renders ErrorBoundary fallback when a child component throws', () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {})
    function ThrowingChild() {
      throw new Error('Render failure')
    }

    render(
      <ErrorBoundary fallback={<div data-testid="caught-fallback">Recovered</div>}>
        <ThrowingChild />
      </ErrorBoundary>,
    )

    expect(screen.getByTestId('caught-fallback')).toHaveTextContent('Recovered')
    consoleSpy.mockRestore()
  })
})

describe('Phase R3 Editorial Selected Work & Engineering Philosophy', () => {
  it('renders all six projects in an alternating asymmetric editorial layout', () => {
    const { container } = render(<WorkMasonrySection />)

    expect(screen.getByTestId('project-editorial-list')).toBeInTheDocument()
    expect(container.querySelector('.lg\\:order-1')).toBeInTheDocument()
    expect(container.querySelector('.lg\\:order-2')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /things i’ve built\./i })).toBeInTheDocument()

    for (const project of PROJECTS) {
      expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument()
      expect(screen.getByText(`ISSUE #${project.index}`)).toBeInTheDocument()
    }
    expect(screen.getByText('YOLOv8')).toBeInTheDocument()
    expect(screen.getByText('OpenCV')).toBeInTheDocument()
    expect(screen.getByText('MediaPipe')).toBeInTheDocument()
    expect(screen.getByAltText(/intelligrid homepage showcasing the live ev charging network map/i)).toHaveAttribute(
      'src',
      '/assets/intelligrid-homepage.jpg',
    )
    expect(screen.getByAltText(/intelligrid my ev dashboard displaying charging statistics/i)).toHaveAttribute(
      'src',
      '/assets/intelligrid-dashboard.jpg',
    )

    // Verified 9 screenshots and domain labels across NetColor, Airport Operations, and Integrated Cargo
    expect(screen.getByText('Graph Theory / Network Optimization')).toBeInTheDocument()
    expect(
      screen.getByText('Database Management Systems / Full-Stack Development'),
    ).toBeInTheDocument()
    expect(
      screen.getByText('C Programming / Data Structures & Algorithms'),
    ).toBeInTheDocument()

    expect(screen.getByAltText(/netcolor landing page/i)).toHaveAttribute(
      'src',
      '/assets/netcolor-landing.jpg',
    )
    expect(screen.getByAltText(/netcolor interference graph visualizer/i)).toHaveAttribute(
      'src',
      '/assets/netcolor-visualizer.jpg',
    )
    expect(screen.getByAltText(/netcolor network operations dashboard/i)).toHaveAttribute(
      'src',
      '/assets/netcolor-dashboard.jpg',
    )

    expect(screen.getByAltText(/airport operations control center/i)).toHaveAttribute(
      'src',
      '/assets/airport-control-center.jpg',
    )
    expect(screen.getByAltText(/flight deck command & dispatch/i)).toHaveAttribute(
      'src',
      '/assets/airport-flight-deck.jpg',
    )
    expect(screen.getByAltText(/passenger flight & baggage hub/i)).toHaveAttribute(
      'src',
      '/assets/airport-passenger-hub.jpg',
    )

    expect(
      screen.getByAltText(/integrated cargo loading and route planning system landing page/i),
    ).toHaveAttribute(
      'src',
      '/assets/cargo-landing.jpg',
    )
    expect(
      screen.getByAltText(
        /integrated cargo loading and route planning system operations dashboard/i,
      ),
    ).toHaveAttribute(
      'src',
      '/assets/cargo-dashboard.jpg',
    )
    expect(
      screen.getByAltText(
        /integrated cargo loading and route planning system optimization interface/i,
      ),
    ).toHaveAttribute(
      'src',
      '/assets/cargo-optimization.jpg',
    )
  })

  it('filters projects interactively via category tabs', async () => {
    render(<WorkMasonrySection />)

    const visionTab = screen.getByRole('tab', { name: /computer vision/i })
    fireEvent.click(visionTab)

    await waitFor(() => {
      expect(
        screen.queryByRole('heading', { name: 'Integrated Cargo Loading and Route Planning System' }),
      ).not.toBeInTheDocument()
    })

    expect(
      screen.getByRole('heading', { name: 'Smart Traffic Signal Management System' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { name: 'Driver Drowsiness Detection System' }),
    ).toBeInTheDocument()

    fireEvent.click(screen.getByRole('tab', { name: /all/i }))
    await waitFor(() => {
      expect(
        screen.getByRole('heading', { name: 'Integrated Cargo Loading and Route Planning System' }),
      ).toBeInTheDocument()
    })
  })

  it('renders swipeable 3-card stacks for Cargo, Airport, and NetColor alongside IntelliGrid and reusable Case Study Drawer', async () => {
    const { container } = render(<WorkMasonrySection />)

    expect(container.querySelector('[data-testid="card-gallery-scroll"]')).toBeNull()

    // IntelliGrid 2-card stack interaction scoped to its region
    const igRegion = screen.getByRole('region', { name: /intelligrid screenshot stack/i })
    expect(within(igRegion).getByText('01 / 02')).toBeInTheDocument()
    fireEvent.click(
      within(igRegion).getByRole('button', {
        name: /advance gallery from homepage · live network map to next screenshot/i,
      }),
    )
    expect(within(igRegion).getByText('02 / 02')).toBeInTheDocument()
    fireEvent.click(within(igRegion).getByRole('button', { name: /previous screenshot/i }))
    expect(within(igRegion).getByText('01 / 02')).toBeInTheDocument()

    // Integrated Cargo, Airport Operations, and NetColor 3-card cyclic stacks + touch swipe
    for (const projectLabel of [
      /integrated cargo loading and route planning system screenshot stack/i,
      /airport operations management system screenshot stack/i,
      /netcolor screenshot stack/i,
    ]) {
      const region = screen.getByRole('region', { name: projectLabel })
      expect(within(region).getByText('01 / 03')).toBeInTheDocument()

      const nextBtn = within(region).getByRole('button', { name: /^next screenshot$/i })
      fireEvent.click(nextBtn)
      expect(within(region).getByText('02 / 03')).toBeInTheDocument()

      // Wait for exiting Motion card to settle, then touch swipe left -> advances to 03 / 03
      const cardBtn = await waitFor(() => {
        const btns = within(region).getAllByRole('button', { name: /advance gallery/i })
        expect(btns).toHaveLength(1)
        return btns[0]
      })
      fireEvent.touchStart(cardBtn, { touches: [{ clientX: 240 }] })
      fireEvent.touchEnd(cardBtn, { changedTouches: [{ clientX: 110 }] })
      expect(within(region).getByText('03 / 03')).toBeInTheDocument()

      // Click foreground -> wraps cleanly back to 01 / 03
      const thirdBtn = await waitFor(() => {
        const btns = within(region).getAllByRole('button', { name: /advance gallery/i })
        expect(btns).toHaveLength(1)
        return btns[0]
      })
      fireEvent.click(thirdBtn)
      expect(within(region).getByText('01 / 03')).toBeInTheDocument()
    }

    // Open two-column Case Study Drawer
    fireEvent.click(screen.getByRole('button', { name: /^open case study for intelligrid$/i }))

    const dialog = await screen.findByRole('dialog')
    expect(dialog).toBeInTheDocument()

    const viewerScroll = screen.getByTestId('project-drawer-scroll')
    expect(viewerScroll).toHaveAttribute('data-lenis-prevent')
    expect(viewerScroll).toHaveClass('overflow-y-auto')
    expect(viewerScroll.querySelector('.lg\\:grid-cols-12')).toBeInTheDocument()
    expect(dialog.querySelector('[data-testid="drawer-gallery-scroll"]')).toBeNull()
    expect(dialog.querySelector('[role="region"][aria-label*="screenshot stack"]')).toBeInTheDocument()

    expect(document.documentElement.style.overflow).toBe('hidden')
    expect(document.body.style.overflow).toBe('hidden')
    expect(dialog.querySelectorAll('h3').length).toBe(8)

    for (const sectionTitle of [
      'Overview',
      'Problem Statement',
      'Our Approach',
      'Key Features',
      'Technology Stack',
      'Architecture',
      'Challenges and Learnings',
      'Project Links',
    ]) {
      expect(dialog).toHaveTextContent(sectionTitle)
    }

    // IntelliGrid populated case-study verification (no remaining editable placeholders)
    expect(dialog).not.toHaveTextContent(/\[Editable placeholder/i)
    expect(dialog).toHaveTextContent(/Intelligent EV Charging Orchestration Platform/i)
    expect(dialog).toHaveTextContent(
      /One account\. One live charging map\. One wallet\. One platform\./i,
    )

    const scopeMetrics = within(dialog).getByTestId('project-scope-metrics')
    expect(scopeMetrics).toHaveTextContent('590')
    expect(scopeMetrics).toHaveTextContent(/ACTUAL SOURCED/i)
    expect(scopeMetrics).toHaveTextContent('~10,000')
    expect(scopeMetrics).toHaveTextContent(/PLATFORM TARGET/i)

    for (const expectedDetail of [
      '01 — Booking',
      '02 — Moving Chargers',
      'Proposed Extension',
      '03 — Plan a Trip',
      '04 — One Wallet',
      'v1 OCPI Simulated',
      '05 — AI Chatbot',
      '06 — Hosting',
      'Unified Charger Discovery',
      'Smart Booking Engine',
      'Live Queue Management',
      'Intelligent Trip Planner',
      'Unified Wallet',
      'AI Voice Assistant',
      'Community Charger Hosting',
      'Installable PWA',
      'MapLibre GL',
      'Groq',
      'Qwen 27B',
      'Whisper Large v3',
      'SQLite',
      'PostgreSQL',
      'Booking Concurrency',
      'Data Consistency',
      'Route Intelligence',
      'Financial Integrity',
      'AI Reliability',
      'Implementation Scope & Verification Notes',
    ]) {
      expect(dialog).toHaveTextContent(expectedDetail)
    }

    const liveDemoLink = within(dialog).getByRole('link', { name: /live demo/i })
    expect(liveDemoLink).toHaveAttribute('href', 'https://intelligrid-ev.vercel.app')
    expect(liveDemoLink).toHaveAttribute('target', '_blank')
    expect(liveDemoLink).toHaveAttribute('rel', 'noopener noreferrer')
    expect(dialog).toHaveTextContent('[Repository URL placeholder]')

    fireEvent.click(screen.getByRole('button', { name: /close case study/i }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    // Integrated Cargo Loading and Route Planning System populated case study verification
    fireEvent.click(
      screen.getByRole('button', {
        name: /^open case study for integrated cargo loading and route planning system$/i,
      }),
    )
    const cargoDialog = await screen.findByRole('dialog')
    expect(cargoDialog).toBeInTheDocument()
    expect(cargoDialog).not.toHaveTextContent(/\[Editable placeholder/i)
    for (const expectedCargo of [
      '01 — Package Registration',
      '03 — Truck Selection & Allocation',
      '05 — Route Generation & Optimization',
      '06 — Optimized Delivery Route',
      'Nearest Neighbour',
      '2-Opt Edge Swaps',
      'Singly-Linked Lists',
    ]) {
      expect(cargoDialog).toHaveTextContent(expectedCargo)
    }
    fireEvent.click(screen.getByRole('button', { name: /close case study/i }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    // Airport Operations Management System populated DBMS case study verification
    fireEvent.click(
      screen.getByRole('button', {
        name: /^open case study for airport operations management system$/i,
      }),
    )
    const airportDialog = await screen.findByRole('dialog')
    expect(airportDialog).toBeInTheDocument()
    expect(airportDialog).not.toHaveTextContent(/\[Editable placeholder/i)
    for (const expectedAirport of [
      '02 — System Design & ER Modeling',
      '04 — MySQL Database Implementation',
      'SQL (MySQL)',
      'Stored Procedures',
      'Triggers',
      'React 19',
      'React Router DOM',
      'Recharts',
      'JWT Authentication',
    ]) {
      expect(airportDialog).toHaveTextContent(expectedAirport)
    }
    fireEvent.click(screen.getByRole('button', { name: /close case study/i }))
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })

    // Reusable two-column viewer works across other portfolio projects too
    fireEvent.click(screen.getByRole('button', { name: /^open case study for netcolor$/i }))
    const netColorDialog = await screen.findByRole('dialog')
    expect(netColorDialog).toBeInTheDocument()
    expect(netColorDialog.querySelector('[role="region"][aria-label*="netcolor screenshot stack"i]')).toBeInTheDocument()
    expect(netColorDialog).not.toHaveTextContent(/\[Editable placeholder/i)
    for (const expectedNetColor of [
      '01 — Input & Graph Construction',
      '02 — Algorithm Execution',
      '04 — Output & Visualization',
      'FastAPI',
      'React 18',
      'Welsh-Powell',
      'Backtracking',
      'SQLite',
    ]) {
      expect(netColorDialog).toHaveTextContent(expectedNetColor)
    }

    fireEvent.keyDown(document, { key: 'Escape' })
    await waitFor(() => {
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
    })
  })

  it('renders Engineering Philosophy with exact personal headings, categories, and full descriptions', () => {
    const { container } = render(<PhilosophySection />)

    expect(container.querySelector('[data-surface="oat"]')).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 2, name: /engineering philosophy/i }),
    ).toBeInTheDocument()
    for (const category of [
      'CURIOSITY',
      'EXPERIMENTATION',
      'SYSTEMS THINKING',
      'CONTINUOUS IMPROVEMENT',
    ]) {
      expect(screen.getByText(category)).toBeInTheDocument()
    }
    expect(
      screen.getByRole('heading', { level: 3, name: 'I question how things work.' }),
    ).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 3, name: 'I learn by doing.' })).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: 'I look at the bigger picture.' }),
    ).toBeInTheDocument()
    expect(
      screen.getByRole('heading', { level: 3, name: "There's always room to do better." }),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/going down rabbit holes just to learn something new\./i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/experimentation is how i learn best\./i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/how everything comes together to make something actually work\./i),
    ).toBeInTheDocument()
    expect(
      screen.getByText(/i constantly strive to become better than i was yesterday\./i),
    ).toBeInTheDocument()
  })

  it('locks aspectRatio on RevealImage and observes intersection cleanly', () => {
    let observerCallback
    globalThis.IntersectionObserver = class IntersectionObserverMock {
      constructor(cb) {
        observerCallback = cb
      }
      observe() {}
      disconnect() {}
    }

    const { container } = render(
      <RevealImage aspectRatio="16 / 10">
        <div>Plate Content</div>
      </RevealImage>,
    )

    const wrapper = container.firstChild
    expect(wrapper).toHaveStyle({ aspectRatio: '16 / 10' })
    expect(screen.getByText('Plate Content')).toBeInTheDocument()

    observerCallback([{ isIntersecting: true }])
  })
})

describe('Stage 4 Origin Story, My Web & Beyond Scrapbook', () => {
  it('renders Origin Story section (#origin) with verified personal context and portrait placeholder', () => {
    const { container } = render(<AboutSection />)

    expect(container.querySelector('#origin')).toBeInTheDocument()
    expect(container.querySelector('[data-surface="paper-dark"]')).toBeInTheDocument()
    expect(container.querySelector('.lg\\:col-span-5')).toBeInTheDocument()
    expect(container.querySelector('.lg\\:col-span-7')).toBeInTheDocument()
    expect(screen.getByText(/chapter 01 — origin story/i)).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 2, name: /the human behind the mask\./i })).toBeInTheDocument()

    const aboutImg = screen.getByRole('img', {
      name: /natural sunset photograph of omraje dawale/i,
    })
    expect(aboutImg).toBeInTheDocument()
    expect(aboutImg).toHaveAttribute('src', '/assets/omraje-about-sunset.jpg')
    expect(screen.queryByText(/^portrait placeholder$/i)).not.toBeInTheDocument()
    expect(screen.getByText(/aiml student — vit pune/i)).toBeInTheDocument()
    expect(
      screen.getByText(/^district-level hockey player & former school team captain$/i),
    ).toBeInTheDocument()
    expect(screen.getByText(/^zonal-level football player$/i)).toBeInTheDocument()
    expect(screen.getByText('NARRATIVE 03')).toBeInTheDocument()
    expect(
      screen.getByText(
        "I'm particularly interested in software engineering, AI/ML and the way different technologies come together to solve real-world problems. I don't have everything figured out yet, and that's probably what makes the process interesting. There's always something new to learn, something to build and something to improve.",
      ),
    ).toBeInTheDocument()
    expect(screen.queryByText(/personal biography placeholder/i)).not.toBeInTheDocument()
  })

  it('renders My Web (#web) with SVG threads and all six capability categories without progress bars', () => {
    const { container } = render(<CapabilitiesLedger />)

    expect(container.querySelector('#web')).toBeInTheDocument()
    expect(container.querySelector('[data-surface="charcoal"]')).toBeInTheDocument()
    expect(screen.getByText(/chapter 03 — the web/i)).toBeInTheDocument()
    expect(screen.getByText('ZAP!')).toBeInTheDocument()
    for (const label of ['Programming', 'Frontend', 'Backend', 'AI/ML', 'Databases', 'Tools']) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
    for (const tech of [
      'Python',
      'C',
      'C++',
      'Java',
      'React',
      'Tailwind CSS',
      'Motion',
      'GSAP',
      'Three.js',
      'Node.js',
      'Express.js',
      'REST APIs',
      'OpenCV',
      'YOLO',
      'MySQL',
      'SQLite',
      'NoSQL',
      'Vite',
      'Git',
      'ESLint',
      'Vitest',
    ]) {
      expect(screen.getByText(tech)).toBeInTheDocument()
    }
    expect(container.textContent).not.toMatch(/placeholder/i)
    expect(screen.queryByRole('progressbar')).not.toBeInTheDocument()
  })

  it('skips GSAP scroll tweens when prefers-reduced-motion is enabled', () => {
    mockMediaMatcher({ '(prefers-reduced-motion: reduce)': true })
    const fromSpy = vi.spyOn(gsap, 'from')
    const fromToSpy = vi.spyOn(gsap, 'fromTo')

    render(<AboutSection />)

    expect(fromSpy).not.toHaveBeenCalled()
    expect(fromToSpy).not.toHaveBeenCalled()
  })

  it('renders Beyond scrapbook section (#beyond) with Hockey, Football, Music, and Formula 1 photos cleanly', () => {
    const { container } = render(<BeyondSection />)

    expect(container.querySelector('#beyond')).toBeInTheDocument()
    expect(container.querySelector('[data-surface="paper"]')).toBeInTheDocument()
    expect(screen.getByText(/chapter 04 — outside the suit/i)).toBeInTheDocument()
    expect(screen.getByText('WHOOSH!')).toBeInTheDocument()
    expect(container.querySelector('audio')).toBeNull()

    for (const title of ['Field Hockey', 'Football', 'Music', 'Formula 1']) {
      expect(screen.getByRole('heading', { level: 3, name: title })).toBeInTheDocument()
    }
    expect(screen.getByText('FIELD HOCKEY — DISTRICT LEVEL')).toBeInTheDocument()
    expect(screen.getByText('FOOTBALL — ZONAL-LEVEL PLAYER')).toBeInTheDocument()
    expect(screen.getByText('MUSIC — ALWAYS IN THE BACKGROUND')).toBeInTheDocument()
    expect(screen.getByText('FORMULA 1 — ENGINEERING AT 300 KM/H')).toBeInTheDocument()

    expect(screen.getByAltText(/runner-up banner/i)).toHaveAttribute(
      'src',
      '/assets/beyond-hockey-runnerup.jpg',
    )
    expect(screen.getByAltText(/striking a football on turf/i)).toHaveAttribute(
      'src',
      '/assets/beyond-football-action.jpg',
    )
    expect(screen.getByAltText(/spider-man hanging upside down wearing over-ear headphones/i)).toHaveAttribute(
      'src',
      '/assets/beyond-music-spiderman.jpg',
    )
    expect(screen.getByAltText(/oracle red bull racing formula 1 car/i)).toHaveAttribute(
      'src',
      '/assets/beyond-f1-redbull.jpg',
    )
  })

  it('renders compact creative experiments strip cleanly for backwards compatibility', () => {
    const { container } = render(<ExperimentsStrip />)

    expect(container.querySelector('[data-surface="oat"]')).toBeInTheDocument()
    expect(screen.getByText('Travertine Kinetic Form')).toBeInTheDocument()
    expect(screen.getByText('Print-Margin Uncurtain')).toBeInTheDocument()
    expect(screen.getByText('[Experiment Placeholder]')).toBeInTheDocument()
  })
})

describe('Phase 5 Contact, Colophon & Micro-Interactions', () => {
  it('renders ContactSection with invitation, email actions, and all four social links', () => {
    render(<ContactSection />)

    expect(
      screen.getByRole('heading', { name: /the story doesn’t end here\./i }),
    ).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /copy email address/i })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: /open mail client/i })).toHaveAttribute(
      'href',
      'mailto:dawaleomraje@gmail.com',
    )

    expect(screen.getByRole('link', { name: /github/i })).toHaveAttribute(
      'href',
      'https://github.com/omnom-07',
    )
    expect(screen.getByRole('link', { name: /linkedin/i })).toHaveAttribute(
      'href',
      'https://www.linkedin.com/in/omraje-dawale-287237386/',
    )
    expect(screen.getByRole('link', { name: /instagram/i })).toHaveAttribute(
      'href',
      'https://www.instagram.com/omnom_07/',
    )
    expect(screen.getByRole('link', { name: /^email/i })).toHaveAttribute(
      'href',
      'mailto:dawaleomraje@gmail.com',
    )
  })

  it('copies email via Clipboard API and triggers Sonner confirmation toast', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText },
    })
    const successSpy = vi.spyOn(toast, 'success').mockImplementation(() => 'toast-id')

    render(<ContactSection />)

    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }))

    await waitFor(() => {
      expect(writeText).toHaveBeenCalledWith('dawaleomraje@gmail.com')
      expect(successSpy).toHaveBeenCalledWith('Email copied to clipboard', {
        description: 'dawaleomraje@gmail.com',
      })
    })
    expect(screen.getByText('Copied email')).toBeInTheDocument()
  })

  it('handles unavailable clipboard gracefully without throwing', async () => {
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: undefined,
    })
    const originalExecCommand = document.execCommand
    document.execCommand = vi.fn().mockReturnValue(false)
    const errorSpy = vi.spyOn(toast, 'error').mockImplementation(() => 'err-id')

    render(<ContactSection />)

    fireEvent.click(screen.getByRole('button', { name: /copy email address/i }))

    await waitFor(() => {
      expect(errorSpy).toHaveBeenCalledWith('Clipboard unavailable', {
        description: 'Please copy manually: dawaleomraje@gmail.com',
      })
    })

    document.execCommand = originalExecCommand
  })

  it('opens external social links in a new tab with noopener noreferrer without placeholder toasts', () => {
    const infoSpy = vi.spyOn(toast, 'info').mockImplementation(() => 'info-id')
    render(<ContactSection />)

    for (const channel of [/github/i, /linkedin/i, /instagram/i]) {
      const link = screen.getByRole('link', { name: channel })
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noopener noreferrer')
    }
    expect(infoSpy).not.toHaveBeenCalled()
  })

  it('renders SiteFooter copyright, live local time updated per minute, and scroll-to-top', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2026-12-06T10:15:00Z'))
    const scrollTo = vi.fn()

    render(
      <SmoothScrollContext.Provider
        value={{ scrollTo, lock: vi.fn(), unlock: vi.fn(), isReducedMotion: false }}
      >
        <SiteFooter />
      </SmoothScrollContext.Provider>,
    )

    expect(screen.getByText(/all rights reserved/i)).toBeInTheDocument()
    expect(screen.getByText(/the end\? not even close\./i)).toBeInTheDocument()
    expect(screen.getByText('Portfolio — 2026')).toBeInTheDocument()
    const timeElement = screen.getByLabelText('Local time')
    const initialText = timeElement.textContent

    act(() => {
      vi.advanceTimersByTime(60_000)
    })

    expect(screen.getByLabelText('Local time').textContent).not.toBe(initialText)

    fireEvent.click(screen.getByRole('button', { name: /back to top/i }))
    expect(scrollTo).toHaveBeenCalledWith(0)
  })
})

describe('Phase 6 Performance, Accessibility & Release Audit', () => {
  it('refreshes GSAP ScrollTrigger after filtering changes layout height', async () => {
    const refreshSpy = vi.spyOn(ScrollTrigger, 'refresh').mockImplementation(() => {})
    render(<WorkMasonrySection />)

    fireEvent.click(screen.getByRole('tab', { name: /computer vision/i }))

    await waitFor(() => {
      expect(refreshSpy).toHaveBeenCalled()
    })
  })

  it('uses sequential h2 -> h3 heading hierarchy inside ProjectDrawer without skipping levels', async () => {
    render(<WorkMasonrySection />)

    fireEvent.click(
      screen.getByRole('button', {
        name: /open case study for airport operations management system/i,
      }),
    )

    const dialog = await screen.findByRole('dialog')
    expect(dialog.querySelector('h2')).toHaveTextContent('Airport Operations Management System')
    expect(dialog.querySelectorAll('h3').length).toBe(8)
    expect(dialog.querySelector('h4')).toBeNull()
  })

  it('avoids layout-property transitions in CategoryFilter tabs', () => {
    const { container } = render(<WorkMasonrySection />)
    const tablist = container.querySelector('[role="tablist"]')
    expect(tablist).toBeInTheDocument()
    expect(tablist.innerHTML).not.toContain('width,height')
  })

  it('renders single h1 and responsive section landmarks across the full App', () => {
    const { container } = render(<App />)

    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
    expect(container.querySelector('#hero')).toBeInTheDocument()
    expect(container.querySelector('#origin')).toBeInTheDocument()
    expect(container.querySelector('#work')).toBeInTheDocument()
    expect(container.querySelector('#web')).toBeInTheDocument()
    expect(container.querySelector('#philosophy')).toBeInTheDocument()
    expect(container.querySelector('#beyond')).toBeInTheDocument()
    expect(container.querySelector('#contact')).toBeInTheDocument()
  })

  it('includes SEO & Open Graph metadata in index.html without fabricated domains or profile images', () => {
    expect(indexHtmlRaw).toMatch(/<title>.*THE AMAZING OM.*<\/title>/i)
    expect(indexHtmlRaw).toMatch(/<meta[^>]+name="description"/i)
    expect(indexHtmlRaw).toMatch(/<meta[^>]+property="og:title"/i)
    expect(indexHtmlRaw).toMatch(/<meta[^>]+property="og:description"/i)
    expect(indexHtmlRaw).toMatch(/<meta[^>]+name="theme-color"[^>]+content="#F3E8CE"/i)
    expect(indexHtmlRaw).not.toMatch(/og:url|og:image|rel="canonical"/i)
  })
})

describe('Phase R1 Typography Tokens, Identity & Structured Data', () => {
  it('stores OMRAJE DAWALE identity, comic metadata, and 6-item navigation in portfolio.js', () => {
    expect(PORTFOLIO_DATA.brand.name).toBe('OMRAJE DAWALE')
    expect(PORTFOLIO_DATA.brand.role).toBe('SOFTWARE DEVELOPER / AI & ML STUDENT')
    expect(PORTFOLIO_DATA.navigation.map((item) => item.label)).toEqual([
      'HOME',
      'ORIGIN',
      'WORK',
      'MY WEB',
      'BEYOND',
      'CONTACT',
    ])
  })

  it('stores 001-006 numbering and asymmetric layout metadata across all six projects', () => {
    expect(PROJECTS.map((project) => project.index)).toEqual([
      '001',
      '002',
      '003',
      '004',
      '005',
      '006',
    ])
    for (const project of PROJECTS) {
      expect(['feature-left', 'feature-right']).toContain(project.editorialLayout)
    }
  })

  it('stores engineering philosophy pillars and football, hockey, and music background in capabilities.js', () => {
    expect(PHILOSOPHY_DATA.pillars.map((pillar) => pillar.category)).toEqual([
      'CURIOSITY',
      'EXPERIMENTATION',
      'SYSTEMS THINKING',
      'CONTINUOUS IMPROVEMENT',
    ])
    expect(PHILOSOPHY_DATA.pillars.map((pillar) => pillar.title)).toEqual([
      'I question how things work.',
      'I learn by doing.',
      'I look at the bigger picture.',
      "There's always room to do better.",
    ])
    const labels = ABOUT_DATA.backgroundHighlights.map((item) => item.label)
    expect(labels.some((label) => /hockey/i.test(label))).toBe(true)
    expect(labels.some((label) => /football/i.test(label))).toBe(true)
    expect(labels.some((label) => /music/i.test(label))).toBe(true)
  })

  it('renders EditorialHeading with screen-reader text and subtle CrosshairReticle', () => {
    const { container } = render(
      <div>
        <EditorialHeading
          as="h2"
          accessibleText="OMRAJE DAWALE"
          segments={[
            { text: 'OMRA' },
            { text: 'J', serif: true },
            { text: 'E DAWALE' },
          ]}
        />
        <CrosshairReticle />
      </div>,
    )

    expect(screen.getByRole('heading', { level: 2 })).toHaveAttribute(
      'aria-label',
      'OMRAJE DAWALE',
    )
    expect(container.querySelector('svg[aria-hidden="true"]')).toBeInTheDocument()
  })
})

describe('Stage 2 Vintage Comic Design System Primitives', () => {
  it('renders ComicPanel with comic borders, shadows, tilt, and halftone texture', () => {
    const { container } = render(
      <ComicPanel tone="paper" shadow="red" tilt="left" halftone interactive>
        <p>Issue #001</p>
      </ComicPanel>,
    )

    const panel = container.firstChild
    expect(panel).toHaveClass('comic-border', 'comic-shadow-red', 'comic-tilt-left', 'comic-panel-interactive')
    expect(panel.querySelector('.comic-halftone')).toBeInTheDocument()
    expect(screen.getByText('Issue #001')).toBeInTheDocument()
  })

  it('renders CaptionBox, SpeechBubble, SoundEffectBadge, and SpiderWebGraphic cleanly', () => {
    const { container } = render(
      <div>
        <CaptionBox tone="yellow">CHAPTER 01</CaptionBox>
        <SpeechBubble variant="speech">Speech text</SpeechBubble>
        <SpeechBubble variant="thought">Thought text</SpeechBubble>
        <SoundEffectBadge word="THWIP!" tone="yellow" />
        <SpiderWebGraphic variant="corner-tr" />
        <SpiderWebGraphic variant="radial" />
      </div>,
    )

    expect(screen.getByText('CHAPTER 01')).toHaveClass('comic-border-thin', 'comic-shadow-sm')
    expect(screen.getByText('Speech text')).toBeInTheDocument()
    expect(screen.getByText('Thought text')).toBeInTheDocument()
    const sfx = screen.getByText('THWIP!')
    expect(sfx).toHaveAttribute('aria-hidden', 'true')
    expect(container.querySelectorAll('svg[aria-hidden="true"]').length).toBeGreaterThanOrEqual(3)
  })
})

describe('Experimental Feature — Animated Canvas ASCII Spider-Man', () => {
  it('gates the feature behind ENABLE_ASCII_SPIDERMAN and renders nothing when disabled', () => {
    expect(typeof ENABLE_ASCII_SPIDERMAN).toBe('boolean')

    const { container, rerender } = render(<AsciiSpidermanCanvas enabled={false} />)
    expect(container.firstChild).toBeNull()

    rerender(<AsciiSpidermanCanvas enabled />)
    expect(screen.getByTestId('ascii-spiderman-easter-egg')).toBeInTheDocument()
    expect(container.querySelector('canvas.ascii-spiderman-canvas')).toBeInTheDocument()
  })

  it('converts RGBA image pixels to colored comic-palette ASCII cells and skips transparent pixels', () => {
    const cols = 4
    const rows = 2
    const rgba = new Uint8ClampedArray([
      42, 72, 99, 0,       // transparent sky
      250, 250, 250, 255,  // white lens / web
      205, 42, 42, 255,    // red suit
      18, 18, 20, 255,     // black ink outline
      45, 65, 88, 255,     // dark blue suit shading
      0, 0, 0, 10,         // semi-transparent edge skipped
      220, 48, 48, 255,    // red suit
      245, 245, 245, 255,  // white
    ])

    const cells = imageDataToAsciiCells(rgba, cols, rows)
    expect(cells).toHaveLength(6)
    expect(cells.some((c) => c.color === '#FFFFFF' && c.isHighlight)).toBe(true)
    expect(cells.some((c) => c.color === '#C62828' || c.color === '#8E1616')).toBe(true)
    expect(cells.some((c) => c.color === '#171717')).toBe(true)
    expect(cells.some((c) => c.color === '#145A9C')).toBe(true)
  })

  it('respects prefers-reduced-motion cleanly inside AsciiSpidermanCanvas', () => {
    mockMediaMatcher({ '(prefers-reduced-motion: reduce)': true })
    const { container, unmount } = render(<AsciiSpidermanCanvas enabled />)
    expect(container.querySelector('canvas.ascii-spiderman-canvas')).toBeInTheDocument()
    unmount()
  })
})
