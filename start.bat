@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js belum terpasang. Install Node.js LTS dari https://nodejs.org lalu jalankan lagi file ini.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)
node -e "if (Number(process.versions.node.split('.')[0]) < 22) process.exit(1)" || (
  echo Node.js terlalu lama. Install Node.js LTS dari https://nodejs.org lalu jalankan lagi.
  start "" "https://nodejs.org/en/download"
  pause
  exit /b 1
)
node server.js --open
pause
