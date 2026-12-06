# Roadmap — Milestone v1.0

## Phase 0: Governance, VCS & Tooling Baseline
- **Goal**: Audit dependencies, initialize Git & GSD `.planning/`, preserve Gravitas configuration, install missing UI/font/test packages, and configure Vitest + Vite chunk splitting.
- **Status**: In Progress
- **Gate**: `npm run lint`, `npm test`, `npm run build`, and Gravitas `run-checks.sh` pass.

## Phase 1: Design System & Editorial Shell
- **Goal**: Define `01-UI-SPEC.md`, Tailwind v4 `@theme` tokens (warm cream, deep charcoal, earthy accents), self-hosted fonts, motion utilities, Lenis + GSAP ticker integration, sticky translucent header, and footer frame.
- **Status**: Pending
- **Gate**: Shell landmark & scroll-provider tests pass; `npm run lint`, `npm test`, `npm run build` pass.

## Phase 2: Hero Canvas & Editorial Masthead
- **Goal**: Build asymmetric `7/5` editorial hero section with lazy-loaded R3F/Drei sculptural canvas, damped pointer responsiveness, mobile/WebGL fallbacks, and `prefers-reduced-motion` static fallback.
- **Status**: Pending
- **Gate**: WebGL fallback & reduced-motion tests pass; Three.js confirmed in separate lazy build chunk; lint/test/build pass.

## Phase 3: Pinterest-Inspired Masonry & Case Study Drawer
- **Goal**: Author `src/data/projects.js` for the 6 real projects, build filterable asymmetric masonry grid (`CategoryFilter`, `ProjectCard`, `RevealImage`), and build accessible `ProjectDrawer` (`@base-ui/react` + Motion + Lenis scroll lock).
- **Status**: Pending
- **Gate**: Category filter, drawer open/close/Escape/focus tests pass; zero CLS; lint/test/build pass.

## Phase 4: About, Capabilities & Experiments Strip
- **Goal**: Build asymmetric `5/7` studio-notes / about section (incorporating a deep charcoal contrast band), structured capabilities ledger, and tactile experiments strip.
- **Status**: Pending
- **Gate**: Component tests and responsive layout checks pass; lint/test/build pass.

## Phase 5: Contact, Colophon & Micro-Interactions
- **Goal**: Build editorial contact section with one-click copy email (`sonner` toast), social links, updated `SiteFooter` colophon with local time, and `index.html` metadata.
- **Status**: Pending
- **Gate**: Clipboard + toast unit tests pass; lint/test/build pass.

## Phase 6: Performance, Accessibility & Gravitas Release Audit
- **Goal**: Execute Emil Kowalski animation & UI craft audit, responsive/a11y/reduced-motion verification, bundle check, and final Gravitas verification report.
- **Status**: Pending
- **Gate**: Full test suite + `run-checks.sh` + audit checklist -> `VERDICT: PASS`.
