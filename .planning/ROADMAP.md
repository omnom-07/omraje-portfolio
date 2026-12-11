# Roadmap — Milestone v2.0 (THE AMAZING OM. — Vintage Comic-Book Portfolio)

Supersedes the earlier purely editorial v1.1 direction while preserving the existing React, Vite, Tailwind CSS v4, Motion, GSAP, Lenis, Vitest, and Gravitas architecture.

## Stage 1: Repository Audit & Planning
- **Goal**: Inspect `.planning/`, `.gravitas/`, `.agents/skills/gravitas/`, and all existing `src/` components; update planning documents and create scoped contracts.
- **Status**: Complete
- **Gate**: Baseline audit verified, planning docs updated, Stage 1 contract recorded.

## Stage 2: Comic Design System
- **Goal**: Install justified self-hosted comic fonts (`Bangers`, `Archivo Black`, `Special Elite`), implement vintage color tokens (`#F3E8CE`, `#E8D9B8`, `#171717`, `#C62828`, `#145A9C`, `#F4C542`, `#FFFFFF`), paper grain / Ben-Day halftone CSS utilities, and reusable comic primitives (`ComicPanel`, `CaptionBox`, `SpeechBubble`, `SoundEffectBadge`, `SpiderWebGraphic`).
- **Status**: Complete
- **Gate**: `npm run lint`, `npm test`, `npm run build`, and `run-checks.sh` pass.

## Stage 3: Hero Comic Cover & Navigation
- **Goal**: Redesign `SiteHeader` (`OM.` + `HOME / ORIGIN / WORK / MY WEB / BEYOND / CONTACT`) and `HeroSection` into an iconic vintage superhero comic-book cover (`THE AMAZING OM!`, `ISSUE #001 · PORTFOLIO — 2026`, `OMRAJE DAWALE`, central cutout portrait panel + surrounding identity/interest panels + spider-web linework + `EXPLORE MY WORK` / `MY STORY` + scroll indicator).
- **Status**: Complete
- **Gate**: Cover layout, header responsiveness, reduced-motion, lint/test/build/Gravitas pass.

## Stage 4: Main Comic Sections & Data Integrity
- **Goal**: Transform `AboutSection` (`CHAPTER 01 — ORIGIN STORY`), `WorkMasonrySection` & `ProjectCard` & `ProjectDrawer` (`CHAPTER 02 — THE INVENTIONS`), `CapabilitiesLedger` (`CHAPTER 03 — THE WEB` interconnected web composition), `PhilosophySection` (vintage comic manifesto), `BeyondSection` (`CHAPTER 04 — OUTSIDE THE SUIT` scrapbook collage for Hockey, Football, Motorsport, Music, Spider-Man), `ContactSection` (`FINAL CHAPTER`), and `SiteFooter` (`OMRAJE DAWALE. / THE END? NOT EVEN CLOSE.`).
- **Status**: Complete
- **Gate**: All sections preserve data integrity, accessibility, drawer focus/Escape/scroll-lock, clipboard/Sonner flows; lint/test/build/Gravitas pass.

## Stage 5: Motion & Interactive Polish
- **Goal**: Tune scroll-triggered panel reveals, border draws, halftone/clip-path image reveals, hover interactions, speech bubble reveals, tactile presses, subtle web line motion, and `THWIP!`/`BAM!`/`WHOOSH!`/`ZAP!` interactive moments while respecting `prefers-reduced-motion`.
- **Status**: Complete
- **Gate**: Zero `transition: all`, zero layout animations, reduced-motion verified.

## Stage 6 & 7: Responsive Recomposure & Final Release Verification
- **Goal**: Test and refine layouts across `1440×900`, `1024×768`, `768×1024`, and `375×812` in live headless browser; verify filters, drawer, Escape dismissal, clipboard, console errors, and horizontal overflow; execute `npm run lint`, `npm test`, `npm run build`, and `bash .agents/skills/gravitas/scripts/run-checks.sh .`.
- **Status**: Complete
- **Gate**: All automated gates + live browser verification -> `VERDICT: PASS`.
