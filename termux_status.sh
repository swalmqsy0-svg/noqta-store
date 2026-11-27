#!/data/data/com.termux/files/usr/bin/bash
set -e
cd "$(dirname "$0")"
echo '--- Git ---'; git status --short
echo '--- Required files ---'
for f in worker.js wrangler.jsonc seed.sql migrations/0001_schema.sql public/index.html public/admin.html .github/workflows/deploy.yml; do
  if [ -f "$f" ]; then echo "OK  $f"; else echo "MISSING  $f"; fi
done
