#!/data/data/com.termux/files/usr/bin/bash
set -e
pkg update -y
pkg install -y git openssh nodejs-lts
printf '\nتم تجهيز Git وNode.js في Termux. لا تثبّت Wrangler على أندرويد؛ النشر يتم تلقائياً على GitHub Actions.\n'
