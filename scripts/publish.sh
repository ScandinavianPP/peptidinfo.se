#!/usr/bin/env bash
# Builds, checks and publishes peptidinfo.se. Stops at the first error – nothing is pushed
# unless the content check and the Next.js build both pass.
#
# Usage: bash scripts/publish.sh "Kort beskrivning av ändringen"
set -euo pipefail
cd "$(dirname "$0")/.."

MSG="${1:-Uppdatera innehåll}"

python3 scripts/build-rewrites.py
python3 scripts/check-content.py

if [ ! -d node_modules ]; then
  npm ci --no-audit --no-fund
fi
npx next build

# Only commit source files – never build output.
git add _content content scripts app CLAUDE.md next.config.js
if git diff --cached --quiet; then
  echo "Inga ändringar att publicera."
  exit 0
fi
git -c user.name="Claude" -c user.email="noreply@anthropic.com" commit -q -m "$MSG

Co-Authored-By: Claude <noreply@anthropic.com>"
git -c push.negotiate=true push origin HEAD:main
echo "Publicerat: $MSG"
