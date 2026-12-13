# Modes: measuring health and switching

Modes keep the team working on the right kind of problem. Piling features onto a codebase where the main journeys break
multiplies bugs. Personas who can't get past a crash only report the crash, which wastes the realistic scenarios. And
patching symptoms in a tangled subsystem makes the same bug come back with a new face. Measure, then pick.

## Signals (compute these at every triage)

| Signal | How to get it |
|---|---|
| Journey status | Per journey in VISION.md: NOT BUILT (not implemented yet), PASS, DEGRADED (completed only with a workaround or major friction) or BLOCKED. A built journey takes the worst *confirmed* status any report gives it. |
| B | Confirmed open blockers on built journeys |
| M | Open majors on built journeys |
| New | Distinct new defects found in this round's simulation, after dedup (not counting repeats) |
| Rate | New ÷ items shipped in the round being tested. Undefined for the r0 baseline. |
| R | Repeats: items marked fixed in an earlier round and reported again |
| G | Regressions: things that passed in the previous simulation and are broken now |
| Concentration | Share of this round's defects that sit in the largest subsystem or root-cause cluster |
| Friction | Implementer ledgers or retros calling the same area hard to change, or tracks in that area overrunning |

Write these in the Health block of TRIAGE.md, with the previous round's values beside them.

**NOT BUILT journeys never count as defects.** They are the feature backlog. A run that has just started on a new
feature is not BROKEN because the feature doesn't exist yet.

**Confirm before counting a blocker.** One simulator that fumbles a working UI can't be allowed to flip the run into
STABILISE. Check the evidence. If only one report shows it and the evidence is unclear, reproduce it yourself or with a
quick verifier first.

## Classification

**BROKEN** if any built journey is BLOCKED, or B ≥ 1.

**SHAKY** if any of these holds (from round 2 on, where trends exist):
- New rose against the previous round **and** Rate rose too (bugs are growing faster than shipping), with New ≥ 5;
- New rose 2 rounds in a row, whatever the Rate;
- R ≥ 2, or G ≥ 2;
- Concentration ≥ 40% with at least 5 defects, or 3 or more defects share one root-cause class (for example "the same
  rule computed in two places", "the same state machine");
- Friction is reported for the same area twice.

**HEALTHY** if no built journey is BLOCKED, B = 0, M ≤ 2, none of the majors is a repeat, and the codebase isn't SHAKY.

The numbers are defaults. Judge context too: one catastrophic data-loss bug can outweigh a calm count, and a burst of
minor defects right after a large FEATURE round may be expected rather than a sign of rot. Whenever you deviate from the
table, write one line saying why.

## From health to modes

| Health | Implement step | Simulate step |
|---|---|---|
| BROKEN only | STABILISE; spare slots may build NOT BUILT journeys that don't depend on the broken code | BUG-HUNT |
| SHAKY (with or without BROKEN) | HARDEN, plus STABILISE tracks for blockers | BUG-HUNT |
| HEALTHY | FEATURE, with polish riding along | REAL-USER |

**Mixed simulation is normal.** The table gives the default mode. On top of it:
- Every journey or feature shipped this round gets a bug-hunter in this round's simulation, even in a REAL-USER round.
  Code nobody has bug-hunted doesn't go in front of personas alone, because they would spend their scenario on the
  crash.
- A journey that has just passed a bug-hunt for the first time gets personas in the next round, even if other areas are
  still in BUG-HUNT.
- In a REAL-USER round, keep at least one bug-hunter on this round's changed areas. Personas walk the happy paths of
  their own scenarios and can miss regressions right next to them.

## Hysteresis: don't flap

- An area moves from BUG-HUNT to REAL-USER only after a bug-hunt round finds no confirmed blocker in it.
- Go back to BUG-HUNT immediately when any round confirms a blocker on a built journey. If personas found a blocker that
  the bug-hunters missed, add that path to the bug-hunt coverage.
- A handful of majors in one area during a HEALTHY phase doesn't call for a mode switch: fix them as a track in the next
  FEATURE round. Modes respond to the health of the whole system, not to individual bugs.
- Leave HARDEN when a bug-hunt round shows no repeats and no regressions in the hardened area, and the refactor's
  acceptance criteria are met. If a subsystem has been in HARDEN for 2 rounds without that result, re-scope: the
  diagnosis was probably wrong, so send a fresh scout with the evidence.

## STABILISE

A normal round with a narrower selection: every confirmed blocker and major on a built journey, clustered by root cause
into tracks. Each fix ships with a regression test that replays the reporter's path. Don't add features to the broken
code, unless a feature turns out to be the fix (a missing "undo" is what causes the data loss). Implementer slots left
over after every blocker track is staffed may build NOT BUILT journeys that don't depend on the broken code, so a feature
run never deadlocks on an unrelated fire.

## HARDEN

The goal is that the next fix in this area is easy and stays fixed. Run it in three steps.

**a. Research.** Spawn 1–3 scouts (frontier reasoning/coding model, read-only apart from their report). Each takes one hot subsystem,
using the brief in [briefs.md § Scout](briefs.md#scout), and finds:
- rules, derived values or state computed in more than one place, so two screens or endpoints disagree;
- unclear ownership: the same concern spread across modules, or a module doing several jobs;
- missing or weak tests around the bug classes that keep coming back;
- tangled dependencies, dead code, documentation or UI copy that restates a rule in several places;
- error handling and security gaps: unchecked input, missing authorization checks, swallowed errors, secrets in code;
- slow or flaky test and simulation infrastructure that held agents up.

Each scout delivers a refactor proposal: the target structure, safe steps in order, the characterization tests to write
first, the files touched, the risks, and the infrastructure fixes. Scouts can run during the previous round's simulation
window, since they edit nothing.

**b. Decide.** You choose which proposals to run, possibly merging them, and turn them into tracks. Refactors touch many
files, so run fewer and larger tracks. Run a large cross-cutting refactor on its own, or in a worktree, while other
tracks write tests or fix infrastructure in disjoint paths. Order every refactor the same way: characterization tests
that pin current behaviour, then the change, then deleting the old paths, then invariant tests where they apply (for
example "a value shown in several places is computed once and agrees everywhere").

**c. Verify.** Run a BUG-HUNT round focused on the hardened areas and their neighbours.

During HARDEN, add no new features, except those that fall out of consolidation for free (one shared component that now
also does what a persona asked for).

## FEATURE

Pick items from the NOT BUILT journeys, the vision gaps and the ADD decisions in BACKLOG.md, most important journey
first. Include polish items for the screens being touched anyway. A feature track's acceptance criteria state the
user-visible outcome ("a first-time user can invite a teammate from a phone in under a minute"), not only the code
change. The bug-hunt and then the REAL-USER round check exactly that.
