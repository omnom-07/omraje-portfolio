# Phase 3 UI Specification — Pinterest Masonry & Case Study Drawer

## Showcase Scope (6 Real Projects)

All entries live in `src/data/projects.js` separated from presentation components:

1. **IntelliGrid — EV Charging Orchestration Platform** (`aspectRatio: '3 / 4'`, Systems & Infrastructure)
2. **Airport Operations Management System** (`aspectRatio: '4 / 5'`, Mobility & Aviation)
3. **Integrated Cargo System** (`aspectRatio: '1 / 1'`, Mobility & Aviation)
4. **Smart Traffic Signal Management System** (`aspectRatio: '16 / 10'`, Systems & Infrastructure)
5. **Driver Drowsiness Detection System** (`aspectRatio: '4 / 5'`, Vision & Color)
6. **NetColor** (`aspectRatio: '3 / 4'`, Vision & Color)

## Content & Visual Integrity

- No screenshots exist in the repository yet; every card renders an unmistakable, gallery-grade **domain-inspired SVG graphic plate** (`ProjectVisualPlate.jsx`) labeled `"Visual Placeholder"` and cleanly supports `imageSrc` / `imageAlt` when real screenshots are added later.
- Zero invented metrics, percentages, employers, or technical details; missing prose uses explicitly marked placeholder fields (`isPlaceholder: true` / `[Placeholder]`).

## Pinterest-Inspired Asymmetric Layout

- **Desktop (`>= 1024px`)**: 3-column balanced masonry distribution (`lg:grid-cols-3`) with asymmetric top column offsets (`lg:pt-0`, `lg:pt-14`, `lg:pt-6`) and generous column/row gutters (`gap-8 lg:gap-10`).
- **Tablet (`640px–1023px`)**: 2-column balanced masonry distribution with staggered second column (`sm:pt-10`).
- **Mobile (`< 640px`)**: Single-column editorial flow preserving each card's deliberate aspect ratio.
- Every card enforces an explicit CSS `aspectRatio` on its visual container before rendering, guaranteeing zero layout shift (CLS = 0).

## Motion & Accessibility Contract

- **Category Filter (`CategoryFilter.jsx`)**: Built with `@base-ui/react/tabs` (`Tabs.Root`, `Tabs.List`, `Tabs.Tab`, `Tabs.Indicator`) for full keyboard arrow-key navigation and an instant, hardware-friendly active pill indicator.
- **Image Reveal (`RevealImage.jsx`)**: Uses `IntersectionObserver` (`once: true`, `rootMargin: '0px 0px -60px 0px'`) to animate `clip-path: inset(0 0 100% 0)` → `inset(0 0 0 0)` (`520ms var(--ease-in-out)`). Under `prefers-reduced-motion: reduce` (or when `IntersectionObserver` is unavailable), renders immediately with opacity only.
- **Case Study Drawer (`ProjectDrawer.jsx`)**: Built with `@base-ui/react/dialog` (`Dialog.Root`, `Dialog.Portal`, `Dialog.Backdrop`, `Dialog.Popup`, `Dialog.Title`, `Dialog.Description`, `Dialog.Close`) for Escape dismissal, focus trapping, and focus return, combined with `SmoothScrollProvider.lock()`/`unlock()` and Motion `--ease-drawer` slide-over transitions (`transform` + `opacity` only, entering from and exiting to the right).
