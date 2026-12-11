# Phase 5 UI Specification — Contact, Colophon & Micro-Interactions

## 1. Contact Section (`ContactSection.jsx`)

- **Surface**: Warm cream (`SurfaceBand id="contact" tone="cream"`), contrasting cleanly above the deep charcoal `SiteFooter`.
- **Asymmetric Layout (`7 / 5`)**:
  - **Left 7 Columns**:
    - Eyebrow (`04 / Contact`).
    - Editorial `Newsreader` closing invitation: thoughtful collaboration, software engineering, and AI/ML ideas.
    - Prominent email action row: clickable `mailto:` link + tactile **Copy email** button (`navigator.clipboard.writeText` with `document.execCommand('copy')` textarea fallback and graceful toast guidance if clipboard access fails) triggering `Sonner` toast feedback.
  - **Right 5 Columns**:
    - Structured social ledger (`GitHub`, `LinkedIn`, `Instagram`, `Email`) with `.editorial-link` underline draw and subtle `ArrowUpRight` cue.
    - Placeholder social URLs carry explicit `isPlaceholder: true` markers and show a helpful Sonner notice rather than routing to fabricated accounts.
- **Motion**: Restrained `whileInView` entrance (`opacity: 0, y: 12` -> `opacity: 1, y: 0`, `480ms --ease-out`), collapsing to opacity-only under `prefers-reduced-motion: reduce`.

## 2. Site Footer (`SiteFooter.jsx`)

- **Surface**: Deep charcoal (`SurfaceBand as="footer" tone="charcoal"`).
- **Elements**:
  - Technology & design credits (`Colophon`).
  - Minimal dynamic copyright notice (`© {year} {PORTFOLIO_DATA.brand.name}`).
  - Live local time formatted via `Intl.DateTimeFormat` and updated once every 60 seconds (`setInterval(..., 60_000)` with cleanup).
  - Tactile **Back to top** button connected to `useSmoothScroll().scrollTo(0)`.

## 3. SEO & Document Metadata (`index.html`)

- Semantic `<title>`, `<meta name="description">`, Open Graph `<meta property="og:title">`, `<meta property="og:description">`, `<meta property="og:type" content="website">`, `<meta name="theme-color" content="#F7F4EF">`, and `<meta name="color-scheme" content="light">`.
- Zero invented domains, canonical URLs, or `og:image` paths.
