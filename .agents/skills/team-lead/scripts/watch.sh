#!/usr/bin/env bash
# Round watcher for the team lead. Run it in the background with your shell/command tool right after spawning a wave;
# when it exits you are woken with a snapshot of the round, so you can intervene mid-flight instead of
# waiting for the first agent to finish.
#
#   watch.sh <ledger-dir> [heartbeat-minutes=10] [round-start-ref]
#
# Exits early when any ledger gains a BLOCKED, REQUEST or QUESTION row (an agent needs the lead);
# otherwise exits at the heartbeat. Re-arm it after you've looked, until the wave is done.
set -u
dir=${1:?usage: watch.sh <ledger-dir> [heartbeat-minutes] [round-start-ref]}
hb=${2:-10}
since=${3:-}

count() {
  # every BLOCKED / REQUEST / QUESTION word across all ledgers; a rise means something new to look at
  cat "$dir"/*.md 2>/dev/null | grep -o -E '\b(BLOCKED|REQUEST|QUESTION)\b' | wc -l | tr -d ' '
}

start=$(count)
deadline=$(( $(date +%s) + hb * 60 ))
reason="heartbeat (${hb} min)"
while [ "$(date +%s)" -lt "$deadline" ]; do
  now=$(count)
  if [ "$now" -gt "$start" ]; then reason="new BLOCKED/REQUEST/QUESTION rows ($start -> $now)"; break; fi
  sleep 20
done

echo "WAKE: $reason"
echo "--- ledgers (rows by status; last change)"
for f in "$dir"/*.md; do
  [ -e "$f" ] || { echo "(no ledgers yet)"; break; }
  stats=$(grep -o -E '\b(DONE|VERIFIED-OK|BLOCKED|WON.T FIX|PROPOSAL|REQUEST|QUESTION)\b' "$f" | sort | uniq -c | tr '\n' ' ')
  age=$(( ( $(date +%s) - $(stat -f %m "$f" 2>/dev/null || stat -c %Y "$f") ) / 60 ))
  echo "$(basename "$f" .md): ${stats:-no rows}| ${age} min ago"
done
echo "--- needs the lead"
grep -n -E '\b(BLOCKED|REQUEST|QUESTION)\b' "$dir"/*.md 2>/dev/null | tail -15
echo "--- commits${since:+ since $since}"
git log --oneline ${since:+"$since"..} 2>/dev/null | head -30
echo "--- uncommitted (check against owned paths and the baseline dirty list)"
git status --short 2>/dev/null | head -40
echo "--- load: $(uptime | sed 's/.*load average[s]*: //')"
