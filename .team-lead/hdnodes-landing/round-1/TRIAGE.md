# Triage · Round 1 · commit `3b5f46f` (`tl/hdnodes-landing/r1`) · reports: `B1`, `P1`, `P2`, `P3`

## Health
| signal | last round (r0) | this round (r1) |
|---|---|---|
| journeys NOT BUILT / BLOCKED / DEGRADED / PASS | 5 / 0 / 0 / 0 | 0 / 0 / 3 (`J1`, `J3`, `J5` degraded by visual/UX defects) / 2 (`J2`, `J4` pass) |
| B (confirmed blockers) / M (majors), built journeys | 0 / 0 | 0 / 3 (`C1` CTA white-on-white contrast, `C2` slow scroll blur/typewriter clipping, `C3` card label truncation & pill overlap) |
| New / Rate (New ÷ items shipped) | — | 8 distinct defects / 2.0 per feature group |
| R repeats / G regressions | 0 / 0 | 0 / 0 |
| Concentration | — | 37.5% (`C3` widget layout/truncation across cards) |
| Friction | none | Node 26 `window.localStorage` test quirk (fixed in `327e1a5`) |

→ **Health: DEGRADED (`M = 3`, `B = 0`).** Next round (Round 2): implement `STABILISE + POLISH`, simulate `BUG-HUNT + REAL-USER`. Note: `P1` rated `C1` (Final CTA banner white-on-white headline) as blocker while `B1`, `P2`, `P3` rated it major because the inline `KeycapButton` and navbar/hero/footer CTAs still complete `J5`; either way, `C1` is our #1 confirmed defect and gets fixed immediately with a regression test.

## Clusters

### C1 · CSS `background-image` collision wiped dark backdrop on Section 8 Final CTA · `globals.css` + `CtaFooter.tsx` · severity: major · J5
| item | from | severity | repeat? | decision | note |
|---|---|---|---|---|---|
| C1-1 | `B1` BUG-01, `P1` #1, `P2` M1, `P3` M1 | major | no | FIX | `.hdn-grid-overlay-dark` overwrote `bg-gradient-to-b` `background-image` without a dark `background-color`. Replace with unified `.hdn-obsidian-cta` combining `#13121a` base color, hairline grid, radial violet glow, and deep obsidian linear gradient. |

### C2 · Scroll blur-reveal & typewriter speed lag fast skimming + duplicate `innerText` · `Primitives.tsx` · severity: major · J1–J4
| item | from | severity | repeat? | decision | note |
|---|---|---|---|---|---|
| C2-1 | `P1` m4/p5, `P2` m2, `P3` M3/p7 | major | no | FIX | Speed up `BlurRevealHeading` (`320ms`, `24ms/word`, lighter `4px` initial blur, positive `60px` bottom rootMargin) and `TypewriterLead` (`~220ms` total reveal, instant swap on locale toggle after initial reveal, single inline `<p>` with `opacity-0` trailing reserve instead of duplicate `sr-only` span). |

### C3 · Card row truncation (`...`), `HDNodes Lab` pill overlap, modal `>120` name validation & hero/modal copy balance · `NavbarHero.tsx`, `InquiryModal.tsx`, `PillarsShowcase.tsx`, `CraftSplitMetrics.tsx` · severity: major · J1, J4, J5
| item | from | severity | repeat? | decision | note |
|---|---|---|---|---|---|
| C3-1 | `B1` BUG-02, `P1` M2, `P2` m1, `P3` M2 | major | no | FIX | Remove mid-word ellipsis truncation in `PillarsShowcase.tsx` and `CraftSplitMetrics.tsx`; reserve bottom padding in Multi-Product Lab so `HDNodes Lab ✓` never overlaps row 4; allow clean text wrap on 390px phone; add subtle Brio Class / internal benchmark caption on metrics. |
| C3-2 | `B1` BUG-03, `P2` p3, `P3` p7 | minor | no | FIX | Remove silent `maxLength={120}` truncation on `InquiryModal` name input so `>120`-char inputs trigger the explicit `2–120` validation error; lay out the 3 topic buttons in a clean equal `grid-cols-3` / concise single-line pill row. |
| C3-3 | `P2` p1, p2 | polish | no | FIX | Balance EN Bespoke-mode H1 to 2 crisp lines (`"Bespoke software,"` / `"built by product makers."`) + bespoke-focused lead; support `?lang=en` / `?lang=vi` URL parameter (and `hdnodes.com` domain default) in `SiteContext.tsx`. |

### C4 · Mobile Bento vertical voids, Step 02 font jargon, mobile accordion feedback & VI phone preview labels · `DarkBentoGrid.tsx`, `DeviceSatellites.tsx`, `ProcessFounders.tsx` · severity: minor · J2, J3
| item | from | severity | repeat? | decision | note |
|---|---|---|---|---|---|
| C4-1 | `P3` m4 | minor | no | FIX | Use compact mobile card height (`min-h-[156px] md:min-h-[245px]`) on white Bento cards in `DarkBentoGrid.tsx` to eliminate empty voids on 390px screens. |
| C4-2 | `P1` m3, `P3` m5/p6 | minor | no | FIX | Replace `"Manrope"` / `"DS"` jargon in Step `(02)` of `ProcessFounders.tsx` with plain executive Vietnamese; display a compact inline deliverable pill inside the active accordion card on mobile so tapping `(02)`/`(03)` shows immediate feedback in viewport; localize phone screen labels in `DeviceSatellites.tsx` when `locale === "vi"`. |

## Feature and UX proposals
| item | from | decision | reason (vision principle) |
|---|---|---|---|
| `?lang=en` URL parameter & `hdnodes.com` hostname default | `P2` wish | ADD | Serves international `hdnodes.com` visitors immediately while keeping `vi` default on `.vn` / local builds. |
| Inline mobile deliverable preview on accordion steps | `P3` wish | ADD | P1 minimal friction on mobile: tapping `(02)`/`(03)` gives instant feedback without scrolling up. |
| Brief benchmark anchor for multiplier claims | `P1` wish | ADD | Builds B2B executive trust with 5 concise words (zero bloat). |
