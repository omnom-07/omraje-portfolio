# Phase 4 UI Specification — About, Capabilities & Experiments Strip

## Visual & Editorial Structure

- **Hybrid Contrast Rhythm**:
  - `AboutSection` + `CapabilitiesLedger` sit on the **deep charcoal (`#1C1A17`)** editorial contrast band (`SurfaceBand id="about" tone="charcoal"`), giving visual pacing between the warm-cream Work Masonry (Phase 3) and the warm-oat/cream lower sections.
  - `ExperimentsStrip` sits on a **warm oat (`#EFEAE1`)** surface transition (`SurfaceBand id="experiments" tone="oat"`).

## Section Specifications

1. **Asymmetric About Section (`5 / 7` split)**:
   - **Left 5 Columns**: Aspect-locked (`aspect-[3/4]`) portrait/studio plate (`AboutPortraitPlate` SVG placeholder labeled `Portrait Placeholder` until an actual photograph is supplied via `imageSrc`). Subtle GSAP `ScrollTrigger` vertical parallax (`yPercent: -4` -> `4`, transform-only, disabled under `prefers-reduced-motion: reduce`).
   - **Right 7 Columns**:
     - Eyebrow (`02 / About & Approach`).
     - `Newsreader` editorial statement grounded in verified personal context: AIML student at **VIT Pune** interested in software engineering, AI/ML, and practical applications.
     - Concise biography prose with clearly labeled placeholder blocks for additional personal background.
     - Quiet editorial **Background & Athletics** two-column ledger highlighting **District-level hockey player & former school team captain** and **Zonal-level football player** alongside academic focus at **VIT Pune** (zero invented jobs, awards, or stats).

2. **Technical Capabilities Ledger (No Progress Bars / No Icon Spam)**:
   - Clean hairline-divided architectural ledger organized into the exact six categories:
     - `Programming`
     - `Frontend`
     - `Backend`
     - `AI/ML`
     - `Databases`
     - `Tools`
   - Uses `JetBrains Mono` category headers + restrained editorial typographic items. Only confirmed stack items observed in this portfolio (`React`, `Vite`, `Tailwind CSS`, `Motion`, `GSAP`, `Three.js`) or clearly marked `[Placeholder]` entries are shown — zero fabricated proficiency percentages or bars.

3. **Compact Creative Experiments Strip (`ExperimentsStrip.jsx`)**:
   - Warm oat (`tone="oat"`) 3-column horizontal pinboard strip highlighting restrained studio studies & placeholders with explicit `aspect-[16/10]` or crisp editorial cards, hover border shift gated behind fine pointers, and zero scroll hijacking.

## Motion & Accessibility Contract

- All GSAP `ScrollTrigger` animations use `@gsap/react` (`useGSAP` with `{ scope }`) for automatic cleanup in React 19 StrictMode.
- Only `transform` and `opacity` animate; `prefers-reduced-motion: reduce` skips GSAP registration/tweens completely.
- Semantic headings (`h2`, `h3`), landmark structure, and WCAG AA contrast (`#F7F4EF` / `#BEB6AA` on `#1C1A17`).
