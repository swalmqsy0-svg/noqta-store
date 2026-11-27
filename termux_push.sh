#!/data/data/com.termux/files/usr/bin/bash
set -e
cd "$(dirname "$0")"
if ! command -v git >/dev/null 2>&1; then echo "شغّل ./termux_setup.sh أولاً"; exit 1; fi
if [ ! -d .git ]; then git init -b main; fi
printf 'ضع رابط مستودع GitHub (HTTPS) الذي أنشأته: '
read -r REPO
[ -n "$REPO" ] || { echo "لم تدخل الرابط"; exit 1; }
git branch -M main
git add -A
git commit -m "Prepare NOQTA Cloudflare store" || true
if git remote get-url origin >/dev/null 2>&1; then git remote set-url origin "$REPO"; else git remote add origin "$REPO"; fi
git push -u origin main
echo "تم رفع الملفات. افتح GitHub > Actions لمتابعة النشر."
