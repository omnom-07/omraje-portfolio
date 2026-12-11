# Phase 1 UI Specification — Design System & Editorial Shell

## Visual Direction

- **Hybrid Aesthetic**: Warm cream/off-white primary canvas (`#F7F4EF`) paired with intentional deep charcoal (`#1C1A17`) contrast surfaces/bands.
- **Typography**:
  - `--font-serif`: `'Newsreader Variable', Georgia, serif` (with optical sizing `opsz` + italic support for editorial titles and pull quotes)
  - `--font-sans`: `'Inter Variable', system-ui, -apple-system, sans-serif` (body prose, navigation, controls)
  - `--font-mono`: `'JetBrains Mono Variable', ui-monospace, monospace` (indices, timestamps, technical metadata)
- **Muted Earthy Accents**:
  - Terracotta `--color-accent-terracotta`: `#B35C44`
  - Sage `--color-accent-sage`: `#6E7F6B`
  - Ochre `--color-accent-ochre`: `#C49A6C`
- **Contrast**:
  - Cream surface ink: `#1C1A17` (primary), `#5E584F` (muted, WCAG AA on `#F7F4EF`), `#736B60` (subtle metadata, >= 4.5:1 on `#F7F4EF`).
  - Charcoal surface ink: `#F7F4EF` (primary), `#C8C0B4` (muted on `#1C1A17`).

## Layout & Spacing Contract

- **Editorial Container**: `max-width: 1440px`, fluid inline gutter `clamp(1.25rem, 4vw, 4rem)`.
- **Asymmetric Grid Primitives**: 12-column desktop grid (`EditorialGrid`, `EditorialColumn`) supporting `7/5` and `5/7` splits plus generous vertical rhythm (`clamp(4.5rem, 10vw, 8.5rem)`).
- **Sticky Translucent Masthead (`SiteHeader`)**: `backdrop-filter: blur(16px) saturate(150%)` over `--color-surface-glass`, collapsing cleanly into an accessible navigation strip on mobile.

## Motion & Accessibility Contract (Emil Kowalski Rules)

- **Timing Curves**:
  - `--ease-out: cubic-bezier(0.23, 1, 0.32, 1)`
  - `--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1)`
  - `--ease-drawer: cubic-bezier(0.32, 0.72, 0, 1)`
- **Properties**: Only animate `transform`, `opacity`, `clip-path`, and light `filter: blur(<20px)`. Never `transition: all`.
- **Tactile Press**: All interactive buttons/links with button affordances apply `:active { transform: scale(0.97) }` (`140ms var(--ease-out)`).
- **Pointer Gating**: All `:hover` lift/transform effects are wrapped in `@media (hover: hover) and (pointer: fine)`.
- **Reduced Motion**:
  - `@media (prefers-reduced-motion: reduce)` suppresses smooth scrolling in Lenis, removes transform motion, and preserves gentle opacity transitions.
  - Root mounted inside `<MotionConfig reducedMotion="user">`.
- **Reduced Transparency / High Contrast**:
  - `@media (prefers-reduced-transparency: reduce)` switches translucent header chrome to solid `--color-canvas`.

## Shell Verification Scope (Phase 1)

- Landmarks: `<header>`, `<main>`, `<footer>`, skip-to-content link.
- Scroll orchestration: `SmoothScrollProvider` exposes `scrollTo` and `lock`/`unlock`, integrates Lenis with GSAP `ScrollTrigger.update`, and disables Lenis smooth wheel interpolation when `prefers-reduced-motion: reduce` matches.
- Base UI primitives: `Button`, `Tag`, `EditorialGrid`, `SurfaceBand` (`cream` | `oat` | `charcoal`).
