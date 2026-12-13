# Monitoring: watching the team, removing bottlenecks

A round is as fast as its slowest agent and as good as its weakest closure. Watching the team, spotting struggle early
and fixing what slows everyone down is the part of the job only the lead can do. A subagent can't see that three of its
peers hit the same broken test fixture.

## What you can observe, and how cheaply

| Source | Check | Tells you |
|---|---|---|
| Completion notification | duration, tokens, final answer | who finished, how costly, what's left |
| Ledgers (`round-N/ledgers/*.md`) | rows and statuses since your last look | progress, BLOCKED items, proposals, requests to other tracks |
| `git log --oneline <round-start-tag>..` | commits per track | real output, not claimed output |
| `git status --short` | modified files nobody committed, files outside owned paths | collisions, abandoned work |
| PLAYBOOK checks (ports, DB, sim status, lock files) | is shared infrastructure up | a common cause behind several BLOCKED items |
| Machine load (`uptime`, memory) | load against core count | too many browsers or test runners at once |

Two things wake you during a wave: an agent finishing, and the watcher (`<skill-dir>/scripts/watch.sh`, run in the
background with your shell/command tool after each launch). The watcher exits when any ledger gains a BLOCKED, REQUEST or QUESTION row, or at its
heartbeat (10 minutes by default), and prints a snapshot of all the sources above. Look, act, re-arm. Don't poll by
hand in a loop. In between, do useful lead work: prepare simulator briefs, re-read the backlog, check integration
readiness.

## Signals and interventions

| Signal | Likely cause | Intervention |
|---|---|---|
| One agent far slower than its peers, few ledger rows | track too big, or stuck on one item | message it (`send_message` / `SendMessage`): drop or defer named items, or skip the BLOCKED one; else stop it and split the remainder into a new track |
| Same BLOCKED reason in 2+ ledgers | shared infrastructure (DB down, port taken, flaky fixture, broken seed, slow build) | fix it yourself now, or spawn a tooling track; then message the blocked agents to retry |
| Edits outside owned paths; two agents in one file | hotspot missed in the plan | decide the owner, message both; the other routes its change as a request |
| Ledger says "already OK" or "not reproduced" without evidence | stale build, or weak repro | message: reproduce the reporter's exact path (role, data, device), attach a screenshot, or keep it open |
| Agents handing items back and forth | ownership unclear | assign the item to one owner, with the full path |
| Several agents write the same helper or script | missing shared tooling | promote one into the repo, document it in PLAYBOOK.md, tell the others |
| Item failed twice (across rounds or attempts) | wrong diagnosis | stop fixing; a scout finds the root cause first |
| Tests pass, but simulators find the bug again | the test doesn't replay the user's path | require an e2e that follows the report's steps and device |
| Load far above the core count, or swapping | too many heavy agents | queue the rest, cut simulator concurrency, close stale sessions |
| Uncommitted work left after an agent finished | agent ran out of turns or forgot | resume/message it (`send_message` / `SendMessage`) to commit or explain; never commit someone's half-done work blind, and never touch BASELINE files |
| QUESTION row in a ledger | decision missing from the brief | answer quickly (message it), and add the decision to DECISIONS.md |
| REQUEST row in a ledger | a change needed in another track's paths | message the owning track, or fold it into the next wave |
| typecheck or lint failures in another track's files reported as BLOCKED | shared-tree noise from work in progress | tell the agent to filter to its paths; check at integration |

Tools: subagent messaging (`send_message` in Antigravity, `SendMessage` in Claude Code) to steer an agent or resume a
finished one with its context; stopping an agent (`manage_subagents` with `Action: "kill"` in Antigravity, `TaskStop` in
Claude Code) and respawning it with a sharper brief; reassigning the item to another track; doing a small fix yourself.
In Claude Code, `SendMessage` and `TaskStop` may be deferred tools: load them with `ToolSearch` on first use. If a
message can't reach a running agent in your harness, stop it and respawn it.

## Known waste patterns (avoid them by design)

- **Simulating a moving target.** Simulators ran while code changed, so most findings were "already OK" by triage
  time. Hence the freeze.
- **A fixer per report.** Each re-investigated the same subsystem, they collided on shared files and handed items back
  and forth. Hence clustering by root cause into batch tracks.
- **Unproven closures**, later contradicted by fresh runs. Hence evidence before "OK".
- **A rule fixed in code while copy elsewhere still states the old rule.** Hence "one owner per rule", and grepping the
  copy in the same commit.
- **Shared-tree git accidents**: `git add -A` sweeping in another agent's files, a stash or reset wiping them, a
  partial-hunk commit leaving HEAD broken, the user's uncommitted work swept into a commit. Hence path-scoped commits, BASELINE.md, and no stash, reset or rebase.
- **Machine overload** from many browsers, test runners and per-agent dev servers in parallel, which can freeze or
  crash a laptop. Hence one shared dev stack, concurrency caps and queuing.
- **Implementers running the full suite** and starving shared locks. Hence cheap checks for implementers, and the full
  suite once at integration.

## Retro block (append to ROUNDS.md)

```markdown
## Round N · <date> · implement <mode> · simulate <mode> · freeze <tag>
- Shipped: <tracks → commits, one line each>
- Simulation: <verdicts; counts by severity; journeys PASS / DEGRADED / BLOCKED>
- Health: <BROKEN | SHAKY | HEALTHY> (<key signals>) → next round <modes>
- Bottlenecks: <what slowed the round, who struggled with what>
- Process change: <what you do differently next round, and why>
- Durable lessons: <added to PLAYBOOK.md / offered as memory>
```

If the same bottleneck shows up in two retros, the process change didn't work. Try a structurally different fix: a
tool, a different split, or a different freeze or concurrency rule.
