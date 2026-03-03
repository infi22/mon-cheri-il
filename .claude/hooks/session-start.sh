#!/bin/bash
set -euo pipefail

# Only run in Claude Code remote (web) environment
if [ "${CLAUDE_CODE_REMOTE:-}" != "true" ]; then
  exit 0
fi

REPO_DIR="${CLAUDE_PROJECT_DIR:-$(cd "$(dirname "$0")/../.." && pwd)}"
echo "Installing dependencies..."
cd "$REPO_DIR"
npm install

echo "Starting dev server..."
nohup npm run dev > /tmp/moncheri-dev.log 2>&1 &
sleep 3
echo "Dev server running on http://localhost:3000"
