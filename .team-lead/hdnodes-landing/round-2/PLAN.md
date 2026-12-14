# Round 2 Plan · Stabilise & Polish (`C1`–`C4`)

- **Modes**: Implement `STABILISE + POLISH` · Simulate `BUG-HUNT + REAL-USER`
- **Evidence**: Round 1 Triage (`round-1/TRIAGE.md`): 0 console/network/overflow defects, 3 confirmed majors (`C1` Final CTA dark backdrop, `C2` fast-scroll blur/typewriter speed, `C3` card row truncation & badge overlap) + 4 minor/polish items across `B1`, `P1`, `P2`, `P3`.
- **Hotspots already fixed by Lead prior to Wave 1**:
  - `src/app/globals.css` (`.hdn-obsidian-cta` & `.hdn-grid-overlay-dark` with `background-color: #13121a` + combined dark gradient & grid)
  - `src/components/ds/Primitives.tsx` (snappy `~320ms` `BlurRevealHeading`, `~200ms` single-span `TypewriterLead` with zero `innerText` duplication and instant locale swap)
  - `src/context/SiteContext.tsx` & `scripts/sim/browse.mjs` (`?lang=en` / `hdnodes.com` default locale support)

## Tracks (4 Resumed Implementers, Disjoint Paths)
| Track | Items | Owned Paths | Required Regression Tests |
|---|---|---|---|
| **T1** | `C3-2` (remove silent `maxLength={120}` on Name so >120 chars triggers explicit `2–120` validation error; equal single-row 3-col topic tabs), `C3-3` (2-line balanced EN Bespoke H1 + tailored bespoke subtitle) | `src/components/sections/NavbarHero.tsx`, `src/components/sections/InquiryModal.tsx`, `tests/hero-inquiry.test.tsx` | `npx vitest run tests/hero-inquiry.test.tsx` (including 150-char name validation regression test) |
| **T2** | `C3-1` (zero `...` truncation across all `PillarsShowcase` & `CraftSplitMetrics` rows on desktop & 390px phone; pad/dock `HDNodes Lab ✓` pill below row 4 with zero overlap; add concise 4-word benchmark anchor on metrics) | `src/components/sections/PillarsShowcase.tsx`, `src/components/sections/CraftSplitMetrics.tsx`, `tests/pillars-craft.test.tsx` | `npx vitest run tests/pillars-craft.test.tsx` (asserting zero `truncate` class on card row labels & benchmark notes present) |
| **T3** | `C4-1` (compact mobile height `min-h-[148px] md:min-h-[245px]` & `p-5 sm:p-7` on white Bento cards in `DarkBentoGrid.tsx` to eliminate mobile vertical voids) | `src/components/sections/DarkBentoGrid.tsx`, `tests/bento-hub.test.tsx` | `npx vitest run tests/bento-hub.test.tsx` |
| **T4** | `C1-1` (apply `.hdn-obsidian-cta` + explicit `bg-[#13121a]` on Section 8 dark inline CTA card in `CtaFooter.tsx`), `C4-2` (replace `"Manrope"`/`"DS"` jargon in Step `(02)` of `ProcessFounders.tsx` with plain executive Vietnamese; add mobile inline deliverable preview inside active accordion step on `lg:hidden`; localize `DeviceSatellites.tsx` phone screen labels when `locale === "vi"`) | `src/components/sections/DeviceSatellites.tsx`, `src/components/sections/ProcessFounders.tsx`, `src/components/sections/CtaFooter.tsx`, `tests/founders-footer.test.tsx` | `npx vitest run tests/founders-footer.test.tsx` (asserting `.hdn-obsidian-cta`/`bg-[#13121a]` on Section 8 CTA, zero `"Manrope"` string in marketing copy, and VI phone labels) |
