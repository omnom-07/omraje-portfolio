# Requirements — Milestone v1.0

## Identity & Content (`CONT`)

- **CONT-01**: Feature all six specified projects: *IntelliGrid – EV Charging Orchestration Platform*, *Airport Operations Management System*, *Integrated Cargo System*, *Smart Traffic Signal Management System*, *Driver Drowsiness Detection System*, and *NetColor*.
- **CONT-02**: Keep all portfolio identity, bio, capability, and project records in `src/data/` separate from presentation components.
- **CONT-03**: Zero fabricated metrics, achievements, or experience; clearly mark any placeholder descriptions pending author copy.

## Design & Layout (`DSGN`)

- **DSGN-01**: Hybrid warm cream/off-white (`#F7F4EF`) primary surfaces with intentional deep charcoal (`#1C1A17`) editorial contrast band(s).
- **DSGN-02**: Editorial typography pairing (`Newsreader` display serif, `Inter` body/UI sans, `JetBrains Mono` metadata) with optical sizing and size-specific tracking/leading.
- **DSGN-03**: Pinterest-inspired asymmetric variable-aspect masonry grid for the project showcase with generous whitespace and explicit `aspect-ratio` containers (zero CLS).
- **DSGN-04**: Muted earthy accent palette (terracotta `#B35C44`, sage `#6E7F6B`, ochre `#C49A6C`) while preserving WCAG AA text contrast.
- **DSGN-05**: Responsive layouts across mobile (`<640px`), tablet (`640px–1023px`), and desktop (`>=1024px`).

## Motion & 3D (`MOTN`)

- **MOTN-01**: Follow Emil Kowalski's animation rules: animate only `transform`, `opacity`, `clip-path`, and light `filter: blur(<20px)`; never use `transition: all` or `scale(0)` entrances.
- **MOTN-02**: Pressable controls include `:active { transform: scale(0.97) }`; hover effects are gated behind `@media (hover: hover) and (pointer: fine)`.
- **MOTN-03**: Support `prefers-reduced-motion: reduce` globally across CSS, Motion (`MotionConfig reducedMotion="user"`), GSAP, Lenis, and R3F.
- **MOTN-04**: Interactive 3D Three.js / R3F / Drei hero element must be lightweight, lazy-loaded via `React.lazy`, wrapped in an `ErrorBoundary`, cap `dpr` at `[1, 2]`, and provide graceful mobile and non-WebGL fallbacks.

## Engineering & Performance (`ENGR`)

- **ENGR-01**: Preserve existing Tailwind CSS v4 (`@tailwindcss/vite`) and Gravitas configuration (`.agents/skills/gravitas`, `skills-lock.json`).
- **ENGR-02**: Avoid duplicate or redundant dependencies; reuse installed libraries (`motion`, `gsap`, `lenis`, `three`, `@react-three/fiber`, `@react-three/drei`, `lucide-react`).
- **ENGR-03**: Separate Three.js/R3F, GSAP, and Motion vendor bundles via Vite `manualChunks`.
- **ENGR-04**: Every phase must pass `npm run lint` (0 warnings), `npm test` (`vitest run`), and `npm run build` before advancing.
