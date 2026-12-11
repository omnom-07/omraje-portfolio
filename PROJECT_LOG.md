# Portfolio Website — Complete Engineering & Design Log

> **Project**: Personal Developer Portfolio — **OMRAJE DAWALE**
> **Current Status**: Milestone v1.1 **Phase R3 Complete** (awaiting review before **Phase R4**)
> **Live Dev Server**: `http://localhost:5173/` (`npm run dev`, Vite `v8.4.1`)

---

## 1. Operating Discipline & Architecture Principles

This repository is developed under three complementary frameworks:

1. **GSD (`.planning/`)**: Phase-gated project lifecycle (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `config.json`, and per-phase `UI-SPEC.md` documents).
2. **Gravitas (`.gravitas/` & `.agents/skills/gravitas/`)**: Scoped task contracts (`phase-*-contract.json`) with explicit `allowed_write_scope`, verifiable `acceptance_criteria`, and mandatory post-edit execution of lint, unit/component tests, production build, and `bash .agents/skills/gravitas/scripts/run-checks.sh .`.
3. **Emil Kowalski Design Engineering**:
   - Animate only compositor-friendly properties (`transform`, `opacity`, `clip-path`), avoiding `transition: all`, layout-property transitions, and `scale(0)` entrances.
   - Tactile press feedback (`:active { transform: scale(0.97) }`), pointer-gated hover transforms (`@media (hover: hover) and (pointer: fine)`), and full `prefers-reduced-motion` / `prefers-reduced-transparency` support.
4. **Content Integrity (Anti-Fabrication Rule)**:
   - Zero invented metrics, achievements, employers, proficiency bars, or stock screenshots.
   - All copy, project metadata, and capabilities are isolated in `src/data/` and explicitly labeled wherever details are still pending.

---

## 2. Technology Stack & Installed Dependencies

From [package.json](package.json) (JavaScript/JSX + Vite 8 + Tailwind CSS v4):

### Runtime Dependencies
- **UI & Build**: `react` (`^19.3.1`), `react-dom` (`^19.3.1`), `tailwindcss` (`^4.3.5`), `@tailwindcss/vite` (`^4.3.5`), `clsx` (`^2.1.1`)
- **UI Primitives & Feedback**: `@base-ui/react` (`^1.9.0`), `sonner` (`^2.0.8`), `lucide-react` (`^1.88.0`)
- **Motion & Smooth Scroll**: `motion` (`^15.0.1`), `gsap` (`^3.15.1`), `@gsap/react` (`^2.1.2`), `lenis` (`^1.3.30`)
- **3D / WebGL (retained on disk in `src/components/canvas/`, detached from Hero in R2)**: `three` (`^0.187.0`), `@react-three/fiber` (`^9.8.2`), `@react-three/drei` (`^10.7.9`)
- **Self-Hosted Variable Fonts**: `@fontsource-variable/newsreader` (`^5.3.1`), `@fontsource-variable/inter` (`^5.3.1`), `@fontsource-variable/jetbrains-mono` (`^5.3.1`)

### Development & Verification Dependencies
- `vite` (`^8.4.0`), `@vitejs/plugin-react` (`^6.3.0`)
- `eslint` (`^10.15.0`), `@eslint/js` (`^10.0.1`), `eslint-plugin-react-hooks` (`^7.1.1`), `eslint-plugin-react-refresh` (`^0.5.8`), `globals` (`^17.14.0`)
- `vitest` (`^5.1.2`), `@testing-library/react` (`^16.3.3`), `@testing-library/jest-dom` (`^8.0.0`), `jsdom` (`^31.0.1`)

---

## 3. Design System (`src/styles/` & `src/index.css`)

- **Hybrid Surface Palette** (`src/styles/tokens.css`):
  - Warm Cream Canvas: `--color-canvas: #F7F4EF`
  - Warm Oat Surface: `--color-surface: #EFEAE1`
  - Elevated Paper Surface: `--color-surface-elevated: #FBF9F5`
  - Deep Charcoal Surface: `--color-charcoal: #1C1A17` (`#25221E` elevated)
  - Ink Hierarchy: `#1C1A17` (primary), `#5E584F` (muted, `6.41:1`), `#6A6258` (subtle, `5.47:1`), `#F7F4EF` / `#BEB6AA` (inverse on charcoal)
  - WCAG AA Verified Earthy Accents:
    - Terracotta `--color-terracotta: #A34D36` (`5.21:1` on `#F7F4EF`, `4.77:1` on `#EFEAE1`; `#C97A63` soft on charcoal)
    - Sage `--color-sage: #546651` (`5.64:1` on `#F7F4EF`, `5.16:1` on `#EFEAE1`; `#8FA38B` soft on charcoal)
    - Ochre `--color-ochre: #C49A6C`
- **Typography** (`src/index.css`):
  - Display Serif: `'Newsreader Variable'` (`opsz` + `opsz-italic`)
  - Body & UI Sans: `'Inter Variable'`
  - Technical Mono: `'JetBrains Mono Variable'`
  - Oversized Display Utilities: `.editorial-display-xl`, `.editorial-display-lg`, `.editorial-statement`, `.editorial-paper`
- **Motion Curves** (`src/styles/tokens.css` & `src/styles/motion.css`):
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
  - Utilities: `.tactile-press`, `.editorial-link`, `.nav-group` sibling dimming, `.hover-lift`, `.glass-header`, and `@media (prefers-reduced-motion: reduce)` / `@media (prefers-reduced-transparency: reduce)` overrides.

---

## 4. Chronological Phase History

### Milestone v1.0 — Initial Architecture & Full Build (Phases 0–6)

1. **Phase 0 — Governance, VCS & Tooling Baseline**
   - Audited starter Vite template (`react` 19.3.1, `vite` 8.4.1, `tailwindcss` 4.3.5, `eslint` 10.16.0).
   - Initialized Git on `main` (`9e095af` initial commit) while preserving `.agents/skills/gravitas` and `skills-lock.json`.
   - Created `.planning/` (`PROJECT.md`, `REQUIREMENTS.md`, `ROADMAP.md`, `STATE.md`, `config.json`) and `.gravitas/phase-0-contract.json`.
   - Installed `@base-ui/react`, `sonner`, `clsx`, `@gsap/react`, self-hosted `@fontsource-variable/*` fonts, and `vitest` + `@testing-library/react` + `@testing-library/jest-dom` + `jsdom`.
   - Configured Vitest (`jsdom` + `src/test/setup.js`) and Vite build chunking in `vite.config.js`.

2. **Phase 1 — Design System & Editorial Shell**
   - Authored `.planning/phases/01-design-system/01-UI-SPEC.md` and `.gravitas/phase-1-contract.json`.
   - Implemented Tailwind CSS v4 `@theme` palette tokens (`tokens.css`), composite motion helpers (`motion.css`), and font imports (`index.css`).
   - Built `useMediaCapabilities.js`, `useLenisGsap.js` (Lenis synced with GSAP `ScrollTrigger.update`, bypassed under `prefers-reduced-motion`), `useSmoothScroll.js`, and `SmoothScrollProvider.jsx`.
   - Built `EditorialGrid.jsx` (`EditorialContainer`, `SurfaceBand`, `EditorialGrid`), `SiteHeader.jsx`, `SiteFooter.jsx`, `Button.jsx`, and `Tag.jsx`.
   - Wrapped root in `<MotionConfig reducedMotion="user">` and Sonner `<Toaster />` (`src/main.jsx`).

3. **Phase 2 (v1.0) — Initial 3D Hero Canvas & Fallbacks**
   - Built `HeroScene.jsx`, `CanvasLighting.jsx` (local `<Lightformer>` studio panels + `<ContactShadows>`), `SculpturalMesh.jsx` (travertine `MeshDistortMaterial` + terracotta/ochre rings damped via `useFrame`), `HeroVisualFallback.jsx`, and `ErrorBoundary.jsx`.
   - Verified `HeroScene` built as a separate lazy chunk not preloaded in `dist/index.html` (later superseded in Hero by Phase R2's pure typographic editorial hero per user direction).

4. **Phase 3 (v1.0) — Pinterest Masonry & Case Study Drawer**
   - Created `src/data/projects.js`, `RevealImage.jsx` (`IntersectionObserver` + `clip-path` uncurtain reveal with `aspectRatio` lock), `CategoryFilter.jsx` (Base UI `Tabs`), `ProjectVisualPlate.jsx`, `ProjectCard.jsx`, `WorkMasonrySection.jsx`, and `ProjectDrawer.jsx` (Base UI `Dialog` with focus trap, Escape dismissal, and Lenis scroll lock).

5. **Phase 4 — About, Capabilities & Experiments Strip**
   - Created `src/data/capabilities.js` with verified personal background (**VIT Pune** AIML student, software engineering/AI-ML/practical apps, district-level hockey player & former school team captain, zonal-level football player).
   - Built deep-charcoal `AboutSection.jsx` (`5/7` asymmetric layout with `@gsap/react` `useGSAP` + `ScrollTrigger` parallax, bypassed under `prefers-reduced-motion`), `AboutPortraitPlate.jsx`, `CapabilitiesLedger.jsx` (6 categories: `Programming`, `Frontend`, `Backend`, `AI/ML`, `Databases`, `Tools` without progress bars), and warm-oat `ExperimentsStrip.jsx`.

6. **Phase 5 — Contact, Colophon & Micro-Interactions**
   - Built `ContactSection.jsx` with one-click email copy (`navigator.clipboard.writeText` + `document.execCommand('copy')` fallback + manual-copy fallback), `Sonner` toast feedback, `mailto:` CTA, and structured `GitHub`, `LinkedIn`, `Instagram`, and `Email` channels.
   - Completed `SiteFooter.jsx` with copyright notice, stack/design colophon, live local time updated every 60s, and Lenis scroll-to-top.
   - Updated `index.html` with `<title>`, description, keywords, Open Graph metadata, and `theme-color` without invented domains or profile images.

7. **Phase 6 — Performance, Accessibility & Release Audit**
   - Calculated WCAG 2.1 contrast mathematically and deepened terracotta (`#B35C44` -> `#A34D36`) and sage (`#6E7F6B` -> `#546651`) to meet `>= 4.5:1` AA contrast.
   - Removed `width`/`height` layout transitions from `CategoryFilter.jsx`.
   - Synced `ScrollTrigger.refresh()` in `WorkMasonrySection.jsx` on category filter transitions and restored `gsap.ticker.lagSmoothing(500, 33)` on `useLenisGsap.js` cleanup.
   - Fixed `ProjectDrawer.jsx` heading order (`h2` -> `h3`), added `decoding="async"` on images, and removed unused `src/App.css`.
   - Passed `27/27` tests, ESLint, Vite build, and Gravitas `run-checks.sh` (`VERDICT: PASS`).

---

### Milestone v1.1 — Art-Directed Editorial Redesign (Phases R1–R3)

Inspired by the editorial visual language of `https://eric-cole.framer.website/` (without cloning), incorporating user adjustments: no 3D sculpture in Hero, alternating asymmetric editorial project layout instead of masonry, subtle sparing crosshair motif, and understated purposeful motion.

8. **Phase R1 — Typography Tokens, Identity & Structured Data**
   - Added oversized display tokens (`--text-display-xl`, `--text-display-lg`, `--text-statement`) and `.editorial-paper` utility (`tokens.css`, `index.css`).
   - Updated `portfolio.js` to **OMRAJE DAWALE**, `Computer Science Student | AI & ML | Software Development`, `Home / Work / About / Contact` navigation, and `Pune, India · IST` (`Asia/Kolkata`).
   - Updated `projects.js` to `001`–`006` numbering and asymmetric `editorialLayout` metadata; updated `capabilities.js` with `PHILOSOPHY_DATA` and **music** background alongside **football** and **hockey**.
   - Created `EditorialHeading.jsx` (oversized sans + italic serif contrast letters with screen-reader `aria-label` support) and `CrosshairReticle.jsx`.

9. **Phase R2 — Minimal Navigation & Redesigned Hero (+ Refinements)**
   - Redesigned `SiteHeader.jsx` into a minimal 3-zone bar: `OMRAJE DAWALE` (`OD` on mobile) left, `Home / Work / About / Contact` centered (clean `.nav-group` sibling dim + `.editorial-link` underline hover, no repeated `+` prefixes), and `Let's talk ↗` right.
   - Redesigned `HeroSection.jsx` removing the R3F 3D sculpture completely (`0` `<canvas>` elements, `HeroScene` excluded from build output):
     - Top bar with sage availability dot + `Open to internships & collaborations` and live `Pune, India · IST` time updated per minute.
     - Monumental stacked `OMRAJE / DAWALE` (`J` italic terracotta, `A` italic serif, `aria-label="OMRAJE DAWALE"`).
     - Refined first-viewport vertical spacing and added the editorial introduction *"Just out here building things with a curious mind"*, secondary line *"Computer Science student at VIT Pune, specialising in AI & ML."*, discipline subtitle, and understated `Work ↘` / `About →` cues.
   - Verified visually in live browser at `1440x900` (hero + header fitting within `900px` viewport) and `375x812` mobile with zero overflow and zero console errors.

10. **Phase R3 — Editorial Selected Work & Engineering Philosophy**
    - Replaced Pinterest masonry in `WorkMasonrySection.jsx` and `ProjectCard.jsx` with alternating asymmetric 12-column editorial rows (`feature-left` / `feature-right`, varying `8/4` and `7/5` proportions, controlled aspect ratios `16/10`, `4/3`, `5/4`, `16/9`, thin `1px` dividers), subtle `CrosshairReticle`, `SELECTED WORKS` `EditorialHeading`, and `CategoryFilter` (`All`, `Systems & Operations`, `Computer Vision`, `Algorithms`).
    - Locked exact project lineup:
      - `001 — IntelliGrid` (*EV Charging Orchestration Platform.*)
      - `002 — Integrated Cargo System` (*Intelligent Cargo Loading & Route Planning.*)
      - `003 — Airport Operations Management System` (*Full-Stack Airport Operations & Database Management.*)
      - `004 — NetColor` (*Graph Coloring & Algorithmic Problem Solving.*) — updated `ProjectVisualPlate.jsx` with a conflict-free graph coloring diagram.
      - `005 — Smart Traffic Signal Management System` (*Computer Vision-Based Traffic Management using YOLOv8.*)
      - `006 — Driver Drowsiness Detection System` (*Real-Time Driver Monitoring using OpenCV and MediaPipe.*)
    - Expanded `ProjectDrawer.jsx` to support all 8 structured case study sections (`Overview`, `Problem Statement`, `Proposed Solution`, `Technical Architecture`, `Technology Stack`, `My Contribution`, `Key Implementation Details`, `Project Links`).
    - Created `PhilosophySection.jsx` (`#philosophy`, warm oat surface) presenting `01 — Curiosity`, `02 — Experimentation`, `03 — Systems Thinking`, and `04 — Continuous Improvement` as a hairline-divided typographic manifesto.
    - Verified via `npm run lint`, `npm test` (`32/32` passing), `npm run build`, `run-checks.sh`, and live browser checks (`1440x900` & `375x812`).

---

## 5. Current Project File Map

```text
.
├── .gravitas/                  # Scoped contracts: phase-0..6 & phase-r1..r3
├── .planning/                  # GSD PROJECT.md, REQUIREMENTS.md, ROADMAP.md, STATE.md, UI-SPECs
├── index.html                  # SEO & Open Graph document metadata
├── package.json                # Dependencies and lint/test/build scripts
├── vite.config.js              # Vite 8 + React + Tailwind v4 + Vitest + chunking
├── eslint.config.js            # ESLint 10 flat config for JS/JSX
└── src/
    ├── main.jsx                # Root render, MotionConfig reducedMotion="user", Sonner Toaster
    ├── App.jsx                 # Page composition (Hero -> Work -> Philosophy -> About -> Experiments -> Contact)
    ├── App.test.jsx            # 32 Vitest + Testing Library tests across all phases
    ├── index.css               # Fontsource imports, Tailwind v4 entry, base & display typography
    ├── styles/
    │   ├── tokens.css          # @theme palette, surface cascades, font families, easing tokens
    │   └── motion.css          # Tactile press, underline links, nav hover dim, glass header, reduced motion
    ├── data/
    │   ├── portfolio.js        # Brand identity, hero copy, navigation, contact & colophon
    │   ├── projects.js         # 6 projects (001-006) + 8-part case study schemas
    │   └── capabilities.js     # Philosophy pillars, About bio/highlights, 6 capability groups, Experiments
    ├── hooks/
    │   ├── useLenisGsap.js     # Lenis smooth scroll + GSAP ScrollTrigger ticker sync
    │   ├── useMediaCapabilities.js # Reduced motion, fine pointer, compact viewport, WebGL detection
    │   └── useSmoothScroll.js  # SmoothScrollContext consumer hook
    ├── test/
    │   └── setup.js            # jsdom test shims (jest-dom, scrollTo, matchMedia, ResizeObserver, IntersectionObserver)
    └── components/
        ├── layout/
        │   ├── EditorialGrid.jsx
        │   ├── SmoothScrollProvider.jsx
        │   ├── SiteHeader.jsx
        │   └── SiteFooter.jsx
        ├── ui/
        │   ├── Button.jsx
        │   ├── CategoryFilter.jsx
        │   ├── CrosshairReticle.jsx
        │   ├── EditorialHeading.jsx
        │   ├── ErrorBoundary.jsx
        │   ├── RevealImage.jsx
        │   └── Tag.jsx
        ├── overlays/
        │   └── ProjectDrawer.jsx
        ├── sections/
        │   ├── HeroSection.jsx
        │   ├── WorkMasonrySection.jsx
        │   ├── ProjectCard.jsx
        │   ├── ProjectVisualPlate.jsx
        │   ├── PhilosophySection.jsx
        │   ├── AboutSection.jsx
        │   ├── AboutPortraitPlate.jsx
        │   ├── CapabilitiesLedger.jsx
        │   ├── ExperimentsStrip.jsx
        │   └── ContactSection.jsx
        └── canvas/             # Preserved v1.0 3D modules (currently unused by HeroSection)
            ├── CanvasLighting.jsx
            ├── HeroScene.jsx
            ├── HeroVisualFallback.jsx
            └── SculpturalMesh.jsx
```

---

## 6. Latest Verification Snapshot (Post-Phase R3)

- **`npm run lint`**: `eslint .` exited `0` (0 errors, 0 warnings)
- **`npm test`**: `vitest run` — **32 passed (32)** in `src/App.test.jsx` (`1.49s`)
- **`npm run build`**: `vite build` transformed `2882` modules cleanly in `209ms`
- **`bash .agents/skills/gravitas/scripts/run-checks.sh .`**: exited `0` (`=== All checks passed ===`)
- **Live Browser (`http://localhost:5173/`)**: Verified at `1440x900` and `375x812` with zero Vite error overlays, zero console errors, zero horizontal overflow, working category filters, working `ProjectDrawer` + `Escape` close, and verified `PhilosophySection`.

---

## 7. Next Phase & Remaining Content Needed

### Pending Implementation Phase
- **Phase R4 — About Refinement, Expressive Minimal Contact, Footer & Final Verification** (awaiting user approval to start):
  - Align `AboutSection` (retaining VIT Pune AIML/CS, software/AI interests, hockey, football, and music) with the v1.1 editorial aesthetic and sequential section numbering (`[03 // ABOUT]`).
  - Refine `ContactSection` & `SiteFooter` visual treatment (oversized minimal typography, `+`-prefixed hairline channel links, preserving clipboard copy + Sonner feedback + live time).
  - Run final full Gravitas & responsive/accessibility release audit.

### Pending Content Placeholders (User Input)
- **Personal Contact & Links** (`src/data/portfolio.js`): Replace `hello@placeholder.example` and placeholder URLs for GitHub, LinkedIn, and Instagram.
- **About & Capabilities** (`src/data/capabilities.js`): Supply portrait photo (`imageSrc`), music details (instruments/focus), and specific languages/frameworks/databases under `CAPABILITY_GROUPS`.
- **Project Case Studies & Visuals** (`src/data/projects.js`): Supply screenshots/diagrams (`imageSrc`), remaining stack items, detailed case study fields (`overview`, `problemStatement`, `proposedSolution`, `technicalArchitecture`, `myContribution`, `keyImplementationDetails`), and `githubUrl` / `liveDemoUrl` links for projects `001`–`006`.
