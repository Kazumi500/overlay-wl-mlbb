#!/bin/sh
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js belum terpasang. Install Node.js LTS dari https://nodejs.org, lalu jalankan lagi file ini."
  exit 1
fi
node server.js --open
