#!/bin/bash
cd "$(dirname "$0")"
if ! command -v node >/dev/null 2>&1; then
  echo "Node.js belum terpasang. Install Node.js LTS dari https://nodejs.org, lalu jalankan lagi file ini."
  read -n 1 -s -r -p "Tekan tombol apa saja untuk keluar..."
  exit 1
fi
node -e "if (Number(process.versions.node.split('.')[0]) < 22) process.exit(1)" || {
  echo "Node.js terlalu lama. Install Node.js LTS dari https://nodejs.org."
  read -n 1 -s -r -p "Tekan tombol apa saja untuk keluar..."
  exit 1
}
node server.js --open
