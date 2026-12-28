# MLBB Rank Overlay

Overlay rank Mobile Legends untuk live streaming + kontrol lewat browser + auto-fetch rank, WIN/LOSE, winrate.

## Cara pakai

1. Install **Node.js LTS** sekali saja: https://nodejs.org (pilih LTS, klik Next sampai selesai).
2. Ekstrak folder ini di mana saja.
3. Klik dua kali:
   - Windows: `start.bat`
   - macOS: `start.command`
   - Linux: `start.sh`
   Browser akan terbuka otomatis ke halaman **Control**.
4. Di halaman Control:
   - Isi **Role ID** dan **Zone ID** (lihat di profil MLBB: `12345678 (2201)`).
   - Klik **Mulai auto-fetch**. Rank, bintang, WIN/LOSE, winrate akan update sendiri tiap match ranked selesai.
   - Kamu bisa menutup halaman Control; server tetap jalan selama jendela hitam/terminal dibuka (jangan ditutup).
5. Di Streamlabs Desktop / OBS:
   - Add Source → **Browser Source**
   - URL: `http://localhost:8090/`
   - Width `800`, Height `340`
   - Taruh di atas Game Capture.

## Kontrol dari HP

Alamat ditampilkan di jendela terminal saat start, contoh: `http://192.168.1.12:8090/control`.
Buka di browser HP (Wi-Fi sama), lalu "Add to Home screen".

## Tombol manual

- **+1 WIN / +1 LOSE** dengan pilihan medali (Bronze/Silver/Gold/MVP) — mengikuti aturan bintang MLBB (double star, star protection, promosi/demosi).
- **Simpan** — set rank/bintang/WIN/LOSE manual.
- **Cek sekarang** — fetch profil sekarang juga.

## Deploy ke Vercel (khusus akun sendiri)

- Import repo ini ke Vercel (framework preset: **Other**).
- Set environment variables di Project Settings → Environment Variables (Production):
  - `MLBB_ROLE_ID` — Role ID MLBB kamu
  - `MLBB_ZONE_ID` — Zone ID MLBB kamu
  - `REFRESH_SEC` — cache fetch dalam detik (default 30, minimal 15)
- Overlay: `https://<nama-project>.vercel.app/` (Browser Source 800×340).
- Halaman setup (isi Role ID + server → link siap copy untuk OBS / TikTok Live Studio): `https://<nama-project>.vercel.app/setup`.
- Tampilan: rank, ★ N / maks (maks = bintang per divisi, atau 25/50/100/1000 untuk Mythic–Immortal), progress bar bintang, WIN | LOSE. WR muncul kalau pakai `?wr=1`.
- Target rank/bintang (opsional) lewat parameter `target`:
  - `?target=Mythical Glory` atau `?target=Legend IV` — sisa bintang dihitung dari tangga total (Warrior III 0★ = 0, Legend I 5★ = 112, lalu bintang Mythic).
  - `?target=50` — target bintang Mythic (25 = Mythical Honor, 50 = Mythical Glory, 100 = Mythical Immortal).
  - `?target=+20` — target 20★ dari posisi saat overlay dibuka.
- Untuk akun lain (siapa saja): `https://<nama-project>.vercel.app/?id=<RoleID>&server=<ZoneID>` — contoh `/?id=8961254&server=2201`, juga menerima `?id=8961254 (2201)` atau `?id=8961254?server=2201`. Tanpa parameter = akun owner dari env.
- API publik hanya `GET /api/data`: rank, divisi, bintang/poin, WIN, LOSE, WR, `updatedAt`. Role ID/zone tidak pernah dikirim ke browser.
- File lokal (`tracker.json`, `data.json`, `server.js`, `control.html`) dikecualikan lewat `.vercelignore`.
- Animasi rank-up/division-up dideteksi di overlay dari perubahan data (tanpa server state).
- Tes animasi: `https://<nama-project>.vercel.app/test.html`.

## Catatan

- Auto-fetch memakai protokol game Moonton (guest login, tanpa akun) lewat `stak.mjs`. Ini bukan API resmi.
- WIN/LOSE dan winrate diambil dari statistik mode **ranked** akun (total wins/losses) dan ikut tersimpan tiap fetch.
- Interval minimal 30 detik.
- Port bisa diganti: `PORT=9000 node server.js`.
- Animasi bisa dites di `http://localhost:8090/test.html`.
