# Requirements — Milestone v2.0 (THE AMAZING OM.)

## Identity & Content Integrity (`CONT`)

- **CONT-01**: Present Omraje Dawale's verified profile (AIML undergraduate at VIT Pune; software engineering, AI/ML, backend development, practical applications; district-level hockey player & former school team captain; zonal-level football player; interests in motorsport, music, and Spider-Man).
- **CONT-02**: Preserve the exact six projects (`001` IntelliGrid, `002` Integrated Cargo System, `003` Airport Operations Management System, `004` NetColor, `005` Smart Traffic Signal Management System, `006` Driver Drowsiness Detection System) and all 8 `ProjectDrawer` sections.
- **CONT-03**: Zero fabricated metrics, achievements, employers, links, screenshots, or proficiency percentages. Keep all data in `src/data/` separate from presentation components.

## Comic Design System (`DSGN`)

- **DSGN-01**: Enforce the vintage comic palette (`#F3E8CE`, `#E8D9B8`, `#171717`, `#C62828`, `#145A9C`, `#F4C542`, `#FFFFFF`) with verified WCAG AA contrast and CSS paper-grain / Ben-Day halftone textures.
- **DSGN-02**: Typography system using `Bangers`, `Archivo Black`, `Inter Variable`, and `Special Elite` with clear hierarchy between expressive display and readable technical body text.
- **DSGN-03**: Reusable comic primitives: thick black panel borders, offset ink shadows, caption boxes, speech/thought bubbles, original SVG spider webs, and sparing sound effects (`THWIP!`, `BAM!`, `WHOOSH!`, `ZAP!`).
- **DSGN-04**: Complete vintage comic-book experience across Hero Cover (`THE AMAZING OM!`), Navigation (`OM.` + `HOME / ORIGIN / WORK / MY WEB / BEYOND / CONTACT`), Origin Story (`CHAPTER 01`), The Inventions (`CHAPTER 02`), The Web (`CHAPTER 03` interconnected web composition without proficiency bars), Philosophy Manifesto, Outside the Suit (`CHAPTER 04` scrapbook collage for Hockey, Football, Motorsport, Music, Spider-Man), Final Chapter Contact, and Footer.
- **DSGN-05**: Recompose comic panels cleanly across `1440×900`, `1024×768`, `768×1024`, and `375×812` with zero horizontal overflow.

## Motion, Accessibility & Engineering (`MOTN` / `ENGR`)

- **MOTN-01**: Use existing `Motion`, `GSAP`, and `Lenis` infrastructure for transform/opacity/clip-path animations (`prefers-reduced-motion`, `prefers-reduced-transparency`, fine-pointer hover gating). Never use `transition: all`.
- **ENGR-01**: Preserve existing hooks, `ProjectDrawer` focus trap / Escape / scroll-lock, `ContactSection` clipboard fallback + `Sonner`, `SiteFooter` live local time + scroll-to-top, and SEO metadata.
- **ENGR-02**: Preserve Tailwind CSS v4, Gravitas (`.agents/skills/gravitas`), and Vitest verification gates (`npm run lint`, `npm test`, `npm run build`, `run-checks.sh`, and live browser checks) at every stage.
