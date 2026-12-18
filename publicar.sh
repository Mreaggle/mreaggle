#!/usr/bin/env bash
# Envia os commits e publica em mreaggle.com
set -euo pipefail
cd "$(dirname "$0")"
node build.mjs
git push
gh workflow enable publicar.yml -R Mreaggle/Mreaggle.github.io >/dev/null 2>&1 || true
gh workflow run publicar.yml -R Mreaggle/Mreaggle.github.io
echo "Publicando. Acompanhe: gh run watch -R Mreaggle/Mreaggle.github.io"
