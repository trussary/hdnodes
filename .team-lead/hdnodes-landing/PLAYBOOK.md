# Playbook: HDNodes Landing Page (`hdnodes-web`)

## Environment & PATH
Always prepend Node 26 to `PATH` in shell commands:
```bash
export PATH="$HOME/.local/share/pnpm:$HOME/.nvm/versions/node/v26.15.0/bin:$PATH"
```

## Shared Dev / Simulation Stack
- **Single shared server**: `http://127.0.0.1:3100` (started ONLY by the Team Lead during simulation after freezing a commit via `PORT=3100 npm run start`).
- **Never** start your own `next dev` or `next start` inside implementer or simulator tracks.

## Commands & Cost
| Command | Purpose | Approx Cost | Who Runs It |
|---|---|---|---|
| `npx vitest run tests/<track>.test.tsx` | Targeted unit/component tests for one track | ~1.5 s, 250 MB | Implementer |
| `npx tsc --noEmit` | Full TypeScript check | ~2.5 s, 350 MB | Lead at Integration |
| `npm run lint` | ESLint across `src/` and `tests/` | ~2.5 s, 300 MB | Lead at Integration |
| `npm test` | Full Vitest suite | ~2.5 s, 350 MB | Lead at Integration |
| `npm run build` | Production Next.js build | ~8 s, 700 MB | Lead at Integration |
| `node scripts/sim/browse.mjs ...` | Isolated browser context CLI via system `/usr/bin/google-chrome` | open ~1.2 s, shot ~0.4 s | Simulators |

## Simulating (`scripts/sim/browse.mjs`)
Each simulator creates its own isolated browser context (`--device desktop|tablet|phone`) and writes screenshots into its own artifacts folder:
```bash
export PATH="$HOME/.nvm/versions/node/v26.15.0/bin:$PATH"

# 1. Open an isolated session (prints session=sXXXX)
node scripts/sim/browse.mjs open --device desktop --out .team-lead/hdnodes-landing/artifacts/round-1/<sim-id>
# Or mobile / reduced-motion:
node scripts/sim/browse.mjs open --device phone --reduced-motion --out .team-lead/hdnodes-landing/artifacts/round-1/<sim-id>

# 2. Inspect & interact
node scripts/sim/browse.mjs shot <sid> 01-hero
node scripts/sim/browse.mjs text <sid>
node scripts/sim/browse.mjs snapshot <sid>
node scripts/sim/browse.mjs scroll <sid> 900
node scripts/sim/browse.mjs click <sid> "text=EN"
node scripts/sim/browse.mjs fill <sid> "[name='name']" "Minh Tran"
node scripts/sim/browse.mjs console <sid>

# 3. Always close your session when done
node scripts/sim/browse.mjs close <sid>
```
