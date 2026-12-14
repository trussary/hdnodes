# Rounds Log

## Round 0 · 2026-12-14 · Recon & Foundation · freeze `tl/hdnodes-landing/r0`
- Distilled product vision, 81-frame reference DS & motion choreography, Brio Royal Violet palette, self-hosted `Manrope-Variable.woff2` (full Vietnamese + Latin), bespoke SVG logo suite (`hdnodes-mark.svg`, `hdnodes-logo.svg`, `hdnodes-logo-dark.svg`), authentic Brio Class assets, and 4 bespoke generated studio photographs (`hero-clouds.jpg`, `bento-phone.jpg`, `footer-horizon.jpg`, `studio-nodes.jpg`).
- Scaffolded Next.js + Tailwind v4 + Vitest shell, shared DS motion primitives, `/api/inquiries` endpoint, and Playwright isolated session CLI (`scripts/sim/browse.mjs` using system `/usr/bin/google-chrome`).

## Round 1 · 2026-12-14 · implement `FEATURE` · simulate `BUG-HUNT + REAL-USER` · freeze `tl/hdnodes-landing/r1` (`3b5f46f`)
- **Shipped**: Full 9-section bilingual (`vi`/`en`) landing page across `T1`–`T4` (17/17 Vitest tests, clean Next.js build).
- **Simulation** (`B1`, `P1`, `P2`, `P3`): Zero console/HTTP/overflow errors; surfaced `C1` (Final CTA white-on-white CSS override), `C2` (scroll blur/typewriter lag), `C3` (card row `...` truncation, pill overlap, `>120` char modal name truncation), and `C4` (mobile Bento height, Step 02 jargon, VI phone labels).

## Round 2 (Polish Fixes) · 2026-12-14 · freeze `tl/hdnodes-landing/r2`
- **Shipped**: Closed all `C1`–`C4` findings (`e91903a`, `41c9e29`, `ed2c1c2`, `426f902`, `af5de2c`), passing 19/19 Vitest tests, `tsc --noEmit`, `eslint`, `next build`, and visual browser screenshot verification (`lead-verify/01-hero.png`..`04-horizon-wordmark.png`). Stopped before further simulation loops per user request to commit and push.
