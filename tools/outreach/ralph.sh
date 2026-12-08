#!/usr/bin/env bash
# Keep the outreach desk running unattended.
#
#   bash tools/outreach/ralph.sh            # 8-hour passes, restarting if it exits
#   bash tools/outreach/ralph.sh 12         # 12-hour passes
#
# Each pass: new leads -> drafted replies; scan -> drafted replies; log line.
# Stop it with Ctrl+C. Nothing is ever sent; drafts wait in outbox/.

set -u
cd "$(dirname "$0")" || exit 1

HOURS="${1:-8}"
EVERY="${2:-60}"

if ! command -v node >/dev/null 2>&1; then
  echo "node is not on PATH; install Node 18+ or run this from Freebuff Desktop's shell" >&2
  exit 1
fi

mkdir -p outbox

while true; do
  echo "[ralph] starting a ${HOURS}h pass, checking every ${EVERY} min" | tee -a outbox/loop.log
  node outreach.mjs loop --hours "$HOURS" --every "$EVERY"
  status=$?
  echo "[ralph] pass ended (exit ${status}); restarting in 60s" | tee -a outbox/loop.log
  sleep 60
done
