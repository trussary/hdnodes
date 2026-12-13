# Simulation: harness, briefs, reports

Simulators catch what tests can't: semantic bugs that only appear with real interaction, journeys that dead-end, labels
nobody understands, a learning curve that is too steep. They are only as good as their isolation and their evidence.

## Contents
- [Harness](#harness)
- [Shared simulator rules](#shared-simulator-rules)
- [Bug-hunt brief](#bug-hunt-brief)
- [Real-user brief](#real-user-brief)
- [Report format](#report-format)
- [PERSONAS.md format](#personasmd-format)

## Harness

Before the first simulation round, PLAYBOOK.md must say how a simulator does each of the following. If any is missing,
building it is round 1's first track (a tooling track):

1. **Get the frozen build running**: one command that serves the tagged commit on the shared dev stack and confirms
   which commit it serves.
2. **Get isolated data**: a sandbox, seed or fixture command that creates a fresh tenant, workspace or database
   namespace plus test accounts per simulator, and prints their ids. Shared data makes simulators trip over each
   other's records and report phantom bugs.
3. **Drive the product in isolation**, according to its kind:
   - **Web app.** Each simulator gets its own browser context through a CLI (open → session id; goto, click, type,
     press, text, screenshot → result and screenshot path; close). Don't let several simulators share one MCP or
     webview browser instance: its tabs and state collide. If the project has no such CLI, the tooling track writes a small Playwright-based
     one, with device emulation (phone, tablet, desktop) and, if the app is multilingual, locale.
   - **Mobile app.** There is usually one simulator or emulator device, so run mobile simulators one at a time, or
     boot one device per simulator if the machine can afford it.
   - **CLI, library or API.** Each simulator works in its own temp directory, with its own config and environment,
     against the built artifact. It follows the public docs the way a user would, not the source code.
4. **Capture evidence**: screenshots and outputs go to `<run>/artifacts/round-N/<sim-id>/`, gitignored.
5. **Clean up**: close sessions, drop sandboxes. Simulators close their own; the lead sweeps leftovers after each round.

Test accounts come only from the project's own seed or fixture files, on local or test environments. Simulators never
use real credentials.

Mention each command's cost in PLAYBOOK.md ("open session ≈ 2 s, 600 MB"), so you can size the concurrency.

## Shared simulator rules

Write these once into `<run>/SIM-RULES.md` and link it from every simulator brief:

```markdown
- You test frozen commit <sha> (tag tl/<slug>/rN). Write it at the top of your report.
- Never edit code, never commit, never rebuild or restart the app.
- Use only the data and session you created yourself. Take ids from your own command output, never from a listing.
  Close your session when you finish.
- Evidence or it didn't happen: every completed scenario and every issue has a screenshot path or command output. If
  you couldn't reach a step, say so plainly; that is a finding, not a failure on your part.
- Read each screenshot you take before deciding what to do next. Don't assume a click worked.
- If the app or the harness itself breaks (server down, session dies), write that at the top of your report and stop.
  Don't work around it.
- Final answer, under 100 words: the verdict, issue counts by severity, and your report path.
```

## Bug-hunt brief

```markdown
# Round N · Bug-hunter <id>: <journeys or area>

You are a QA tester whose job is to find defects in <product> before real users do. Be adversarial and thorough.
Usability opinions are out of scope, unless a confusing UI actually stops a task.

Read <run>/SIM-RULES.md and the "Simulating" section of <run>/PLAYBOOK.md.

## Coverage, in this order
1. Core journeys <J…> end to end, as <role(s)> on <device(s)>, <locale(s)>.
2. What changed this round (from the ledgers): <list of changed screens and flows>.
3. Edges on those paths: empty, very long and invalid input; double submit; back, refresh and deep links; a second
   attempt (re-edit, resubmit, undo); other roles and permissions (can a lower role see or do it?); phone width; other
   locales if the app has them; slow or interrupted network; two sessions editing the same thing.
4. Repeat items to re-check: <ids from BACKLOG, with the original repro>.

## Report
`<run>/round-N/sim/<id>.md` in the standard report format. Bugs only: no feature wishes. Where you can see a console
error, a failed request or a server error page, paste the relevant line.
```

Split bug-hunters by journey or area so their coverage doesn't overlap. Give each one a different role or device mix
where possible.

## Real-user brief

```markdown
# Round N · Persona <id>: <name>, <one-line who>

You are <name>. <2–4 sentences: age and job, tech comfort, device and network, what they want from the product, how
patient they are, what they already know.> Stay in character. A low-tech user doesn't guess hidden gestures or
shortcuts. A busy user gives up after about 3 confused tries; write down where and why. You know nothing about the
code.

Read <run>/SIM-RULES.md and the "Simulating" section of <run>/PLAYBOOK.md.

## Your scenarios (do them like a real day)
1. <scenario, written as a goal, not as steps>, for example "Share this week's schedule with your team from your phone"
2. …

## Report
`<run>/round-N/sim/<id>.md` in the standard report format, including the scenario table, the UX observations and the
verdict.
```

Write scenarios as goals. Giving steps ("click Create, then…") tests whether the persona can follow instructions, not
whether the product is learnable. Rotate scenarios across rounds so personas don't just memorise the UI. Add new
scenarios for the features shipped this round.

## Report format

Every simulator writes this structure. Keep it so that triage can scan many reports quickly.

```markdown
# <sim-id> · round N · commit <sha> · mode BUG-HUNT|REAL-USER

## Verdict
SATISFIED / NOT SATISFIED (real-user) or CLEAN / DEFECTS FOUND (bug-hunt). One line on why.

## Scenarios   (real-user; for bug-hunt, the journeys covered)
| scenario | completed? | steps | confidence 1–5 | satisfaction 1–5 | evidence |

## Issues
| id | severity | journey | device · locale | where (screen / URL / command) | steps to reproduce | expected | actual | evidence |

## UX observations   (real-user)
Confusing labels, layout, wording, touch targets, overflow, motion, learning curve, translation quality where the app is
multilingual. Each with a screenshot.

## Wishes   (real-user)
| wish | why I need it | how often I'd use it |

## Top 3 changes that would most raise my satisfaction   (real-user)
```

**Severity**
- **blocker**: can't complete the journey; data loss or wrong data shown or saved; crash or error page; a security or
  permission hole.
- **major**: completes only with a workaround, or with significant confusion; a wrong-but-recoverable state; badly
  broken on one device (or one locale).
- **minor**: small friction or a visual defect that doesn't change the outcome.
- **polish**: a refinement that would make it feel better.

## PERSONAS.md format

```markdown
| id | who | device · locale · network | tech comfort · patience | core journeys | scenarios |
```

Derive the personas from the vision's users. Cover the spread: the least technical user, the power user, the
mobile-only user, the admin or setup role, users of each language the app supports, and anyone with accessibility
needs. Add a persona whenever
the vision gains a new kind of user. Personas are stable across rounds; scenarios evolve with the product.
