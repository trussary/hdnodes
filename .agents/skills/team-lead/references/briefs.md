# Brief templates: implementer and scout

Write each brief into `round-N/briefs/<agent>.md`, and keep the spawn prompt short:

```
You are <role> <id> in round N of a team-lead run. Read and follow <path to brief>.
Answer in under 150 words when done.
```

The brief is the agent's only context, so make it specific. Point to files instead of pasting them. Shared rules live
once per run in `<run>/RULES.md` (implementers) and `<run>/SIM-RULES.md` (simulators), linked from every brief, so a
rule you change reaches every agent spawned after the change. Agents already running read the file only once: if a
change matters to them now, message the running subagent (`send_message` / `SendMessage`).

---

## Implementer

```markdown
# Round N · Track <id>: <one-line goal>

You are an implementer on a team. The team lead made the product decisions in this brief; implement them as
written. Read first: <run>/VISION.md (the product bar), <run>/PLAYBOOK.md (commands and their cost), <run>/RULES.md.

## Items
| id | kind | what | decision and acceptance | source (report path, screenshot) |
|----|------|------|-------------------------|----------------------------------|
| … | bug / feature / polish / refactor | … | what "done" looks like, as a user would see it | … |

## Paths you own
- `src/…`, `tests/…` (you may read anything)
- Hotspots owned by other tracks: <file → track>. If you need a change there, add a REQUEST row to your ledger and go
  on with other items; the lead routes it.
- Outside your paths, edit only when there is no other way, minimally, and list each such edit in your final answer.

## Required tests
- <for example: an e2e that replays the reporter's path for each bug; a unit test per rule changed>

## Ledger
`<run>/round-N/ledgers/<id>.md`. Update it after every item, not at the end:
| item | status | commit | test | notes |
```

### RULES.md: the shared "how to work"

```markdown
# How implementers work

- **Reproduce first.** Before fixing a reported bug, reproduce it on the reporter's exact path: same role, same kind of
  data, same device, same steps. If you can't reproduce it, look for the condition that differs (data state, a second
  attempt, permissions, device, locale) before calling it not reproducible. "Already OK" needs evidence (a screenshot
  path or a test replaying the steps), because the report already is evidence that it broke.
- **Fix the class, not the instance.** After a fix, search for the same pattern elsewhere (other screens, roles,
  devices) and fix those too.
- **One owner per rule.** A rule, derived value or piece of state used in several places comes from one function that
  every place calls. When you change a rule, grep for every place that restates it (UI copy, translations, docs) and fix
  them in the same commit.
- **Test your own work.** Add the required tests. Run cheap, targeted checks only: the unit tests of your paths, the e2e
  specs you added or changed, and typecheck/lint **filtered to your paths**. Other agents are mid-edit in the same tree,
  so errors in their files aren't yours. Note them in your ledger if they block you, but don't fix them. The lead runs
  the full suite at integration. Commands are in PLAYBOOK.md.
- **One shared dev stack.** Use the server and database that PLAYBOOK.md names. Don't start your own copies; rebuild or
  restart only the way PLAYBOOK.md describes.
- **Git: the working tree is shared.** Commit only your paths: `git commit -m "<area>: <what>" -- <paths>`. Never
  `git add -A` or a bare commit, never stash, reset, rebase or switch branches, never commit partial hunks of a file
  another agent is also editing, and never push. Never touch the files listed in BASELINE.md; they are the user's work
  in progress. Make small commits, one per item where possible, ending with the co-author trailer the project uses.
- **Product decisions belong to the lead.** Implement what the brief decides. If a decision is missing, add a QUESTION
  row and continue with the next item. A better idea goes in as a PROPOSAL row.
- **Don't spin.** If the same approach fails 3 times, or the environment is broken (database down, port taken, a test
  flaky for reasons outside your paths), add a BLOCKED row with what you tried and move on to the next item. The lead
  is watching the ledgers and clears shared blockers.
- **Ledger statuses**, one per row:
  - DONE (with commit and test)
  - VERIFIED-OK (with an evidence path)
  - BLOCKED (with what you tried)
  - WON'T FIX (with why)
  - REQUEST (a change you need in another track's paths)
  - QUESTION (a product decision you need)
  - PROPOSAL (an idea for the lead)
- **Final answer**, under 150 words: counts by status, blocked items and why, edits outside your paths, commit ids, and
  anything the lead must decide.
```

Add project-specific rules from PLAYBOOK.md and memory, such as the database to use, where translation strings go, the
commit trailer, and concurrency flags for e2e.

### Briefs by mode

- **FEATURE track**: the acceptance criteria are user-visible outcomes. Name the personas and scenarios that will check
  them, so the implementer can walk the same path before handing over.
- **STABILISE track**: each item links to its report and screenshot. Repeat items add: "state in your ledger why the
  previous fix missed, then prove the new fix with a test that replays this exact path".
- **HARDEN track**: attach the accepted refactor proposal. The order is fixed: characterization tests first, then the
  change, then deleting the old paths, then invariant tests. Behaviour must not change unless the proposal says so.
- **Tooling track** (harness, seed data, faster tests): the acceptance criterion is the command the other agents will
  run, and how fast it is.

---

## Scout

Used in HARDEN, when an item failed twice, or when a vision gap needs design research before anyone builds it. Scouts
are light (no browser, no builds), so they can run during a simulation window.

```markdown
# Round N · Scout <id>: <subsystem or question>

You are a research scout. Don't edit code or commit. Write only your report.

## Why you're here
<the evidence: the bug clusters, repeats and regressions in this area, with report paths; implementer friction notes>

## Find
- where each rule, derived value or piece of state in this area is computed, and every place that uses or restates it;
- why these bug classes keep happening (the mechanism, not the symptom);
- missing or weak tests; slow or flaky infrastructure that held agents up;
- security and error-handling gaps relevant to this area;
- anything else that makes the next change here risky.

## Deliver `<run>/round-N/scout-<id>.md`
1. A map of the area: modules, owners, data flow (short).
2. Root causes, each linked to the bugs it explains.
3. A refactor proposal: the target structure; steps in safe order (characterization tests first); files touched; risk;
   rough size. If there are two credible options, give both with the trade-off.
4. Infrastructure fixes that would speed up or stabilise work in this area.

Final answer, under 150 words: the root causes in one line each, and the recommended option.
```

For a design-research scout (a vision gap with no obvious solution), replace "Find" with the user problem, the
constraints from VISION.md, and "propose 2–3 designs with the trade-offs, and recommend one".
