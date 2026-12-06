# Personal Developer Portfolio

## What This Is

An editorial, creative-developer personal portfolio built with React, Vite, Tailwind CSS v4, Motion, GSAP, Lenis, Three.js, React Three Fiber, and Drei. It combines warm editorial minimalism with Pinterest-inspired asymmetric project layouts and subtle, tactile 3D craftsmanship.

## Core Projects

All portfolio project entries represent real projects owned by the user:

1. **IntelliGrid – EV Charging Orchestration Platform**
2. **Airport Operations Management System**
3. **Integrated Cargo System**
4. **Smart Traffic Signal Management System**
5. **Driver Drowsiness Detection System**
6. **NetColor**

## Content Integrity Policy (Strict)

- Use realistic placeholder copy only where specific details are not yet supplied.
- **Never** invent achievements, metrics, user counts, awards, employers, or fabricated experience.
- Keep all project and bio data isolated in dedicated `src/data/` modules, cleanly separated from presentation components.

## Design Direction

- **Hybrid Aesthetic**: Primarily warm cream/off-white (`#F7F4EF`) paired with occasional deep charcoal (`#1C1A17`) editorial contrast sections.
- **Typography**: Expressive editorial serif display (`Newsreader`), clean neutral sans-serif (`Inter`), and restrained monospace (`JetBrains Mono`) for indices and technical metadata.
- **Layouts**: Pinterest-inspired asymmetric masonry project showcase, generous whitespace, and curated grid proportions.
- **Palette**: Warm off-white surfaces with muted earthy accents (terracotta `#B35C44`, sage `#6E7F6B`, ochre `#C49A6C`).
- **Motion & 3D**: Subtle, purpose-driven animations adhering to Emil Kowalski's design-engineering discipline (`transform`/`opacity`/`clip-path` only, interruptible springs, `prefers-reduced-motion` support) plus a lightweight, lazy-loaded Three.js/R3F hero experience with mobile and WebGL fallbacks.

## Engineering & Governance

- **Planning**: GSD (`.planning/` project memory, UI specs, tracer-first phase plans, verification).
- **Discipline**: Gravitas (scoped task contracts, evidence-backed verification gates, lint + test + build at every phase).
- **Stack**: React 19 + Vite 8 + Tailwind CSS v4 (`@tailwindcss/vite`) in JavaScript/JSX (`eslint.config.js` flat config).
