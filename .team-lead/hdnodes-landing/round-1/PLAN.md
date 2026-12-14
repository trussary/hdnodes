# Round 1 Plan · HDNodes Landing Page

- **Modes**: Implement `FEATURE` · Simulate `BUG-HUNT` + `REAL-USER`
- **Evidence**: Greenfield baseline (`tl/hdnodes-landing/r0`); core journeys J1–J5 are `NOT BUILT`, 0 defects on record.
- **Hotspots settled in Round 0**: `package.json`, `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`, `src/context/SiteContext.tsx`, `src/components/ds/Primitives.tsx`, `src/app/api/inquiries/route.ts`. No track edits these unless coordinated via ledger `REQUEST`.

## Tracks (Wave 1 — 4 Concurrent Frontier Implementers, Strictly Disjoint Paths)

| Track | Goal | Items | Owned Paths | Required Tests |
|---|---|---|---|---|
| **T1** | Sticky/top Ref Navbar, Atmospheric Lavender-Cloud Hero with interactive 3D pill switch, & Project Inquiry Modal | F1 (J1, J4, J5) | `src/components/sections/NavbarHero.tsx`, `src/components/sections/InquiryModal.tsx`, `tests/hero-inquiry.test.tsx` | `npx vitest run tests/hero-inquiry.test.tsx` (VI/EN toggle, hero 3D switch interaction, modal open/topic select/validation/submit) |
| **T2** | Section 2 (3-Column Floating UI Widget Cards: Brio Class, Product Lab, Bespoke) & Section 3 (3 Alternating Split Cards with Animated Counters) | F2 (J1, J2) | `src/components/sections/PillarsShowcase.tsx`, `src/components/sections/CraftSplitMetrics.tsx`, `tests/pillars-craft.test.tsx` | `npx vitest run tests/pillars-craft.test.tsx` (Brio Class link & assets, 3 pillars minimal copy VI/EN, split interactive cards & metrics) |
| **T3** | Section 4 (Full-Bleed Dark Bento Grid with studio phone photo & 3D violet cushions) & Section 5 (Before → After Animated Dashed SVG Hub Node Convergence) | F3 (J2) | `src/components/sections/DarkBentoGrid.tsx`, `src/components/sections/HubConvergence.tsx`, `tests/bento-hub.test.tsx` | `npx vitest run tests/bento-hub.test.tsx` (Bento cards & metrics VI/EN, Hub convergence diagram & HDNodes hub node) |
| **T4** | Section 6 (Cross-Platform Mobile + Floating Satellites), Section 7 (3-Step Interactive Accordion + Founders Dave Nguyen & Kelvin Pham), Section 8 (Inline Keycap Dark CTA), & Section 9 (Horizon Meadow Giant `HDNodes` Footer) | F4 (J2, J3, J5) | `src/components/sections/DeviceSatellites.tsx`, `src/components/sections/ProcessFounders.tsx`, `src/components/sections/CtaFooter.tsx`, `tests/founders-footer.test.tsx` | `npx vitest run tests/founders-footer.test.tsx` (Accordion step switching, exact founder names Dave Nguyen & Kelvin Pham, inline CTA trigger, domains `.com`/`.vn` & Brio link) |
