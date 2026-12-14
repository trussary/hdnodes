# Shared Rules for Implementers

- **Read first**: `.team-lead/hdnodes-landing/VISION.md`, `.team-lead/hdnodes-landing/DECISIONS.md`, `.team-lead/hdnodes-landing/PLAYBOOK.md`, `src/app/globals.css`, `src/context/SiteContext.tsx`, and `src/components/ds/Primitives.tsx`.
- **Minimal copy discipline ("Ít chữ thôi")**:
  - Display/Section headings: 3–7 words max.
  - Subtitles (`TypewriterLead`): 1 short crisp sentence (≤ 14 words).
  - Card descriptions: 1 short crisp sentence (≤ 12 words).
  - Every visible string MUST support both `vi` and `en` via `useSite().locale`!
- **Exact factual invariants ("Make no mistake")**:
  - Company: **HDNodes** (`hdnodes.com`, `hdnodes.vn`).
  - Owned flagship product: **Brio Class** (`https://brioclass.com`) + upcoming multi-product ecosystem.
  - Service: Bespoke / tailor-made software engineering ("Phần mềm may đo theo yêu cầu").
  - Founders: **Dave Nguyen** and **Kelvin Pham** (exact spelling and capitalization).
- **100% Manrope & Brio Royal Violet DS**:
  - Never load or apply serif or non-Manrope fonts. Use `font-sans` (`--font-manrope`) everywhere, with tight negative tracking on headings (`tracking-[-0.04em]`) and `tabular-nums` on numbers.
  - Use the shared DS primitives in `src/components/ds/Primitives.tsx` (`BlurRevealHeading`, `TypewriterLead`, `KeycapButton`, `SectionPill`, `GlossyIcon`, `AnimatedCounter`) so motion choreography and tactile bevels match across all sections.
- **Test your own work**:
  - Add unit/component tests in your owned `tests/*.test.tsx` file covering both `vi` and `en` rendering and interactive states.
  - Run targeted test check only: `npx vitest run <your-test-file>`. Do not start dev servers or run full builds while peers edit.
- **Git & File Ownership**:
  - Edit and commit ONLY your owned paths: `git commit -m "<track>: <summary>" -- <owned-paths>`.
  - Never run `git add -A`, `git stash`, `git reset`, or `git push`. Never touch files in `BASELINE.md` or other tracks' paths.
  - If you need a shared change, add a `REQUEST` row to your ledger and keep going.
- **Ledger statuses** (update `.team-lead/hdnodes-landing/round-N/ledgers/<id>.md` after every item):
  `DONE` | `VERIFIED-OK` | `BLOCKED` | `WON'T FIX` | `REQUEST` | `QUESTION` | `PROPOSAL`.
- **Final answer**: Under 150 words — counts by status, commit SHA(s), tests run, any requests/notes.
