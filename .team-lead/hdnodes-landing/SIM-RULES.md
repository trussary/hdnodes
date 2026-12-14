# Shared Rules for Simulators

- You test frozen commit `<sha>` (tag `tl/hdnodes-landing/r<N>`). Write the commit SHA and tag at the top of your report.
- Never edit code, never commit, never rebuild or restart the server.
- Drive the live app exclusively via your own isolated browser session using `node scripts/sim/browse.mjs` (see `PLAYBOOK.md § Simulating`). Capture your own `session=<sid>` from `open` and always run `close <sid>` when finished.
- **Evidence or it didn't happen**: Every completed scenario and every reported defect MUST cite an absolute screenshot PNG path saved under `.team-lead/hdnodes-landing/artifacts/round-<N>/<sim-id>/` or exact `console` / `text` CLI output.
- Inspect every screenshot you take with `read_file` before judging layout, contrast, motion clarity, overflow, or Vietnamese diacritics!
- If the server or `browse.mjs` is unreachable, record `HARNESS BROKEN` at the top of your report and stop immediately.
- Final answer: Under 100 words — verdict, issue counts by severity (`blocker`, `major`, `minor`, `polish`), and report file path.
