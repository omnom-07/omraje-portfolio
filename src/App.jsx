import { SmoothScrollProvider } from './components/layout/SmoothScrollProvider.jsx'
import { SiteFooter } from './components/layout/SiteFooter.jsx'
import { SiteHeader } from './components/layout/SiteHeader.jsx'
import { AboutSection } from './components/sections/AboutSection.jsx'
import { BeyondSection } from './components/sections/BeyondSection.jsx'
import { CapabilitiesLedger } from './components/sections/CapabilitiesLedger.jsx'
import { ContactSection } from './components/sections/ContactSection.jsx'
import { HeroSection } from './components/sections/HeroSection.jsx'
import { PhilosophySection } from './components/sections/PhilosophySection.jsx'
import { WorkMasonrySection } from './components/sections/WorkMasonrySection.jsx'

export function App() {
  return (
    <SmoothScrollProvider>
      <div id="top" className="min-h-screen bg-paper text-ink">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:border-2 focus:border-ink focus:bg-comic-yellow focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:font-bold focus:text-ink"
        >
          Skip to content
        </a>

        <SiteHeader />

        <main id="main-content" tabIndex={-1}>
          <HeroSection />
          <AboutSection />
          <WorkMasonrySection />
          <CapabilitiesLedger />
          <PhilosophySection />
          <BeyondSection />
          <ContactSection />
        </main>

        <SiteFooter />
      </div>
    </SmoothScrollProvider>
  )
}

export default App
