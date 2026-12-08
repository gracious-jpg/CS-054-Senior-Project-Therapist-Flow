#!/bin/zsh
set -e
ROOT="$(cd "$(dirname "$0")" && pwd)"
export PATH="/opt/homebrew/bin:$PATH"

cleanup() {
  if [[ -n "${API_PID:-}" ]]; then kill "$API_PID" 2>/dev/null || true; fi
  if [[ -n "${WEB_PID:-}" ]]; then kill "$WEB_PID" 2>/dev/null || true; fi
}
trap cleanup EXIT INT TERM

cd "$ROOT/backend"
.venv/bin/uvicorn main:app --port 8000 &
API_PID=$!

cd "$ROOT/frontend"
npm run dev -- --host 127.0.0.1 --port 5173 &
WEB_PID=$!

for _ in {1..50}; do
  if curl -sf -o /dev/null "http://127.0.0.1:5173/"; then
    open "http://127.0.0.1:5173/"
    break
  fi
  sleep 0.2
done

wait
