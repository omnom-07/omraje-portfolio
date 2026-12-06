# Project State

## Current Position
- **Milestone**: v1.0 — Personal Developer Portfolio
- **Active Phase**: Phase 0 — Governance, VCS & Tooling Baseline
- **Status**: Executing Phase 0 setup & dependency verification

## Locked Decisions
1. Use user's 6 real projects (IntelliGrid, Airport Operations Management System, Integrated Cargo System, Smart Traffic Signal Management System, Driver Drowsiness Detection System, NetColor); never invent achievements/metrics/experience.
2. Hybrid aesthetic: warm cream/off-white primary canvas + occasional deep charcoal sections + editorial serif/sans/mono typography + Pinterest-inspired asymmetric layouts + muted earthy accents.
3. Performance & fallback first: lazy-load Three.js/R3F hero, keep 3D lightweight, provide mobile & WebGL fallbacks, respect `prefers-reduced-motion`, avoid unnecessary animations.
4. Preserve Tailwind CSS v4 (`@tailwindcss/vite`) and Gravitas (`.agents/skills/gravitas`).
5. Separate `src/data/` from presentation components; run lint, tests, and build at every phase.

## Next Action
Complete Phase 0 verification gates (`npm run lint`, `npm test`, `npm run build`, Gravitas `run-checks.sh`) and pause for user review before Phase 1.
