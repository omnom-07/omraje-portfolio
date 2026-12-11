# Phase 2 UI Specification — Hero Canvas & Editorial Masthead

## Editorial Composition (Asymmetric 7 / 5 Split)

- **Left Column (`lg:col-span-7`) — Editorial Masthead**:
  - **Decoration (`0ms`, opacity only)**: Subtle editorial edition marker (`00 / Studio Index`) + availability pill (`Tag tone="sage" dot`).
  - **Lead (`0ms`, `560ms --ease-out`, `14px` rise + opacity)**: Expressive `Newsreader` display headline with italic terracotta emphasis and tight tracking (`-0.025em`).
  - **Support (`70ms`, `480ms --ease-out`, `8px` rise + opacity)**: Restrained positioning statement grounded in the user's software domains (grid orchestration, aviation/cargo operations, computer vision, color systems).
  - **Support (`120ms`, `450ms --ease-out`, `6px` rise + opacity)**: Primary and secondary tactile action buttons (`Selected work`, `Studio approach`) plus a subtle editorial index ledger of the 6 featured systems below a hairline rule.
- **Right Column (`lg:col-span-5`) — Sculptural 3D Frame**:
  - **Plate Container**: Framed `aspect-[4/5]` warm oat studio mat (`#EFEAE1`) with hairline border (`1px solid var(--surface-border)`), subtle top/bottom editorial plate captions (`Fig. 01 — Kinetic Form`, live interactive hint on desktop WebGL / static studio plate notice on fallback).
  - **Lazy-Loaded R3F / Drei Sculpture**:
    - Organic travertine/clay central form (`MeshDistortMaterial`, matte warm ceramic `#EAE2D6`, low distortion) nested inside two offset brushed-terracotta (`#B35C44`) and raw-ochre (`#C49A6C`) architectural rings.
    - Studio `<Environment resolution={128}>` built purely from `<Lightformer>` panels (zero external HDR network fetches).
    - `<ContactShadows>` grounding the sculpture inside the warm oat frame.
    - Frame-rate-independent `THREE.MathUtils.damp` cursor-tilt tracking via mutable `pointerRef` (zero React `setState` per frame).
- **Fallbacks & Reduced Motion**:
  - Renders `HeroVisualFallback` (bespoke layered editorial SVG/CSS sculpture matching the exact warm cream/terracotta/ochre palette) automatically when:
    1. `isCompactViewport` (`max-width: 767px`) — lightweight mobile experience.
    2. `!supportsWebGL` — graceful non-WebGL degradation or `ErrorBoundary` catch.
    3. `prefersReducedMotion` — static serene editorial plate with zero animation loop.
  - Under `prefersReducedMotion`, Motion entrances drop vertical translation and use opacity-only transitions.
