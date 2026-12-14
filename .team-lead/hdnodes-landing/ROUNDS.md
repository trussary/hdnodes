# Rounds Log

## Round 0 · 2026-12-14 · Recon & Foundation · freeze `tl/hdnodes-landing/r0`
- Distilled product vision, 81-frame reference DS & motion choreography, Brio Royal Violet palette, self-hosted `Manrope-Variable.woff2` (full Vietnamese + Latin), bespoke SVG logo suite (`hdnodes-mark.svg`, `hdnodes-logo.svg`, `hdnodes-logo-dark.svg`), authentic Brio Class assets, and 4 bespoke generated studio photographs (`hero-clouds.jpg`, `bento-phone.jpg`, `footer-horizon.jpg`, `studio-nodes.jpg`).
- Scaffolded Next.js + Tailwind v4 + Vitest shell, shared DS motion primitives, `/api/inquiries` endpoint, and Playwright isolated session CLI (`scripts/sim/browse.mjs` using system `/usr/bin/google-chrome`).
- Greenfield baseline: J1–J5 are NOT BUILT → Round 1 mode: implement `FEATURE`, simulate `BUG-HUNT` + `REAL-USER`.

## Round 1 · 2026-12-14 · implement `FEATURE` · simulate `BUG-HUNT + REAL-USER` · freeze `tl/hdnodes-landing/r1` (`3b5f46f`)
- **Shipped**:
  - `T1` (`4f2dd39`): `NavbarHero.tsx`, `InquiryModal.tsx`, `tests/hero-inquiry.test.tsx` (6/6 tests)
  - `T2` (`181ae9d`, `21499ba`, `72b409f`): `PillarsShowcase.tsx`, `CraftSplitMetrics.tsx`, `tests/pillars-craft.test.tsx` (3/3 tests)
  - `T3` (`fa695f5`): `DarkBentoGrid.tsx`, `HubConvergence.tsx`, `tests/bento-hub.test.tsx` (5/5 tests)
  - `T4` (`d88cd37`, `134ac40`, `498534d`, `b927a5e`): `DeviceSatellites.tsx`, `ProcessFounders.tsx`, `CtaFooter.tsx`, `tests/founders-footer.test.tsx` (3/3 tests)
  - Lead (`327e1a5`): Node 26 `window.localStorage` Vitest polyfill in `tests/setup.ts`
- **Simulation** (`B1`, `P1`, `P2`, `P3`):
  - Zero console errors, zero HTTP 4xx/5xx failures, `overflowX=false` at both `1440×900` and `390×844`.
  - Verdicts: `B1` DEFECTS FOUND (`1M, 2m`), `P1` NOT SATISFIED, `P2` NOT SATISFIED, `P3` NOT SATISFIED.
  - Root causes identified: `C1` (`.hdn-grid-overlay-dark` CSS `background-image` override caused white-on-white Final CTA banner), `C2` (scroll blur/typewriter too slow for fast skimming + duplicate `sr-only` `innerText`), `C3` (card row `...` truncation, floating `HDNodes Lab` pill overlap, modal `>120` char name silent `maxLength`, EN Bespoke H1 orphan wrap), `C4` (mobile Bento vertical voids, `"Manrope"`/`"DS"` jargon in Step 02, mobile accordion preview off-screen, mixed EN labels inside VI phone preview).
- **Health**: `DEGRADED` (`B = 0`, `M = 3`) → Next round: implement `STABILISE + POLISH`, simulate `BUG-HUNT + REAL-USER`.
- **Bottlenecks & Process Change**: CSS utility `background-image` overrides aren't caught by JSDOM unit tests — fixed `.hdn-obsidian-cta` with explicit `background-color: #13121a` fallback + regression tests in Round 2.
