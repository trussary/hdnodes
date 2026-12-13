# Triage: the lead's decisions

Triage is where you earn your role. Simulators give evidence, implementers give capacity, and triage turns evidence
into the right work.

## TRIAGE.md template

```markdown
# Triage · round N · commit <sha> · reports: <list>

## Health
| signal | last round | this round |
| journeys NOT BUILT / BLOCKED / DEGRADED / PASS | … | J2 blocked (b1-03, confirmed) |
| B (confirmed blockers) / M (majors), built journeys | | |
| New / Rate (New ÷ items shipped in the tested round) | | |
| R repeats / G regressions | | |
| Concentration (largest cluster share) | | |
| Friction | | |
→ **Health: BROKEN | SHAKY | HEALTHY.** Next round: implement <mode>, simulate <mode>. <one line of reasoning, and any
deviation from the thresholds>

## Clusters
### C1 <root cause, in plain words> · subsystem · severity max · journeys
| item | from | severity | repeat? | decision | note |
| C1-1 | b1-03 #2, p2 #5 | blocker | R (fixed in r3) | FIX | the r3 fix covered only the first attempt |
→ Track T1, owned paths: …

## Feature and UX proposals
| item | from | decision | reason (vision principle) |
| Bulk-edit view | p1 #W2, p4 #W1 | ADD | P2 "one place for each task": the edit is now split over 3 screens |
| Dark mode | p8 #W3 | LATER | serves no journey yet; revisit after J1–J5 pass |
| Export to Excel | p5 #W1 | NO → instead: printable view | P1 "zero learning curve": the user wants to print, not to edit |

## Closed without change
| item | why (evidence) |

## Process notes for the retro
- <for example: 4 of 6 reports hit the same seed-data gap, so fix the seed before the next round>
```

## Clustering heuristics

Group by **why it broke**, not by where it showed up:
- the same rule or derived value computed in two places (two screens or endpoints disagree);
- the same component used on several screens;
- the same data condition (empty state, second attempt, past date, long name, another locale);
- the same state machine (submit, publish, retry, offline);
- the same copy issue (a rule restated in UI text or translations that is now outdated);
- the same permission check.

Count a blocker only once it is confirmed (SKILL.md § Triage). An unconfirmed one stays in its cluster as "to verify"
and is assigned for reproduction, but it doesn't change health.

A bug that spans modules belongs to one cluster with one owner, not to one fixer per module. Ask "if this cluster's
root cause were fixed, which reports would disappear?" If the answer is "only this one", look harder for its siblings.

## Deciding features and UX proposals

Apply the VISION principles, in this order:
1. **Does it serve a core journey or a vision user?** If it does, lean ADD. If it serves an edge persona at the cost of
   the main users, lean NO.
2. **Does it keep the product coherent?** "One place for each thing": prefer extending an existing surface over adding
   a new one, and prefer one good default over a setting.
3. **Is the request a symptom?** If several personas ask for different patches to the same pain, design the underlying
   fix. A request to "add a tooltip explaining X" often means X is named wrongly.
4. **Timing.** LATER only means "not until the core journeys pass", never "too much work". Effort isn't a criterion:
   the user doesn't limit scope, and anything that fulfils the vision is valid work.

Be creative. You may ADD things nobody asked for when the evidence points at them: a persona silently failing a
scenario is a stronger signal than a wish. Log every decision with one line of reasoning in DECISIONS.md. Future rounds
and the user will read it.

## From clusters to tracks

- About 4–6 tracks per round (fewer in HARDEN, where tracks are bigger). Never one track per report.
- Each track owns disjoint paths; settle hotspots before spawning anyone (SKILL.md § Plan).
- Balance the effort. Put repeat items in the track whose owner can see the full path end to end.
- Carry over BLOCKED items from the ledgers: fix the blocker first (often infrastructure), then reassign.
- Items that need research first (a repeated failure, an unclear design) go to a scout this round and to a track next
  round.

## Proof and closure

An item closes as FIXED with a commit and a test, or as VERIFIED-OK with evidence of the reporter's exact path on the
frozen build. A closure without proof stays open. Fresh simulation runs have contradicted unproven closures before, and
that is how loops fail to converge.
