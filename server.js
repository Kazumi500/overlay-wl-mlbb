const http = require('http');
const fs = require('fs');
const os = require('os');
const path = require('path');
const { pathToFileURL } = require('url');
const { mergeWinLose } = require('./merge.js');

const root = __dirname;

// Mode aplikasi single-exe (Node SEA): aset tertanam di dalam exe
let sea = null;
try {
  const m = require('node:sea');
  if (typeof m.isSea === 'function' && m.isSea()) sea = m;
} catch {}
const isSea = !!sea;
const dataDir = isSea ? path.dirname(process.execPath) : root;
const dataFile = path.join(dataDir, 'data.json');
const trackerFile = path.join(dataDir, 'tracker.json');
const port = Number(process.env.PORT || 8090);

function readAsset(name) {
  if (isSea) return Buffer.from(sea.getRawAsset(name));
  return fs.readFileSync(path.join(root, name));
}
const types = {
  '.html': 'text/html; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg',
  '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml',
  '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8'
};

const LADDER = [
  { name: 'Warrior', divisions: ['III', 'II', 'I'], per: 3 },
  { name: 'Elite', divisions: ['III', 'II', 'I'], per: 4 },
  { name: 'Master', divisions: ['IV', 'III', 'II', 'I'], per: 4 },
  { name: 'Grandmaster', divisions: ['V', 'IV', 'III', 'II', 'I'], per: 5 },
  { name: 'Epic', divisions: ['V', 'IV', 'III', 'II', 'I'], per: 5 },
  { name: 'Legend', divisions: ['V', 'IV', 'III', 'II', 'I'], per: 5 }
];
const MYTHIC_STEPS = [
  { min: 100, name: 'Mythical Immortal' },
  { min: 50, name: 'Mythical Glory' },
  { min: 25, name: 'Mythical Honor' },
  { min: 0, name: 'Mythic' }
];

const POINT_CAP = { Warrior: 100, Elite: 200, Master: 300, Grandmaster: 500, Epic: 700, Legend: 1000 };
const MYTHIC_SP_CAP = 1500;
const WIN_PTS = { bronze: 10, silver: 20, gold: 30, mvp: 100 };
const LOSE_PTS = { bronze: 12, silver: 30, gold: 45, mvploss: 200 };

const mythicName = stars => MYTHIC_STEPS.find(s => stars >= s.min).name;
const isMythic = name => MYTHIC_STEPS.some(s => s.name === name);
const tierIndex = name => LADDER.findIndex(t => t.name === name);
const clampInt = (v, d) => { const n = Number(v); return Number.isFinite(n) ? Math.max(0, Math.floor(n)) : d; };
const srCap = rank => isMythic(rank) ? 0 : (POINT_CAP[rank] || 0);
const spCap = rank => isMythic(rank) ? MYTHIC_SP_CAP : (POINT_CAP[rank] || 0);
const label = s => s.division ? s.rank + ' ' + s.division : s.rank;

function readData() {
  try { return JSON.parse(fs.readFileSync(dataFile, 'utf8')); }
  catch {
    if (isSea) {
      try {
        const buf = readAsset('data.json');
        fs.writeFileSync(dataFile, buf);
        return JSON.parse(buf.toString('utf8'));
      } catch { return {}; }
    }
    return {};
  }
}

function normalize(d) {
  const s = {
    rank: typeof d.rank === 'string' ? d.rank : 'Warrior',
    division: typeof d.division === 'string' ? d.division : '',
    stars: clampInt(d.stars, 0),
    win: clampInt(d.win, 0),
    lose: clampInt(d.lose, 0),
    srPoints: clampInt(d.srPoints, 0),
    spPoints: clampInt(d.spPoints, 0),
    event: (d.event && typeof d.event === 'object') ? d.event : { id: 0, kind: '' }
  };
  if (isMythic(s.rank)) {
    s.rank = mythicName(s.stars);
    s.division = '';
  } else {
    if (tierIndex(s.rank) < 0) s.rank = 'Warrior';
    const tier = LADDER[tierIndex(s.rank)];
    if (!tier.divisions.includes(s.division)) s.division = tier.divisions[0];
    s.stars = Math.min(s.stars, tier.per);
  }
  s.srPoints = Math.min(s.srPoints, srCap(s.rank));
  s.spPoints = Math.min(s.spPoints, spCap(s.rank));
  return s;
}

function winStar(s) {
  if (isMythic(s.rank)) {
    s.stars += 1;
    s.rank = mythicName(s.stars);
    return;
  }
  const idx = tierIndex(s.rank);
  const tier = LADDER[idx];
  s.stars += 1;
  if (s.stars < tier.per) return;
  s.stars = 0;
  const pos = tier.divisions.indexOf(s.division);
  if (pos < tier.divisions.length - 1) {
    s.division = tier.divisions[pos + 1];
  } else if (idx < LADDER.length - 1) {
    s.rank = LADDER[idx + 1].name;
    s.division = LADDER[idx + 1].divisions[0];
  } else {
    s.rank = 'Mythic';
    s.division = '';
  }
}

function loseStar(s) {
  if (s.rank === 'Warrior') return;
  if (isMythic(s.rank)) {
    s.stars = Math.max(0, s.stars - 1);
    s.rank = mythicName(s.stars);
    return;
  }
  if (s.stars > 0) { s.stars -= 1; return; }
  const idx = tierIndex(s.rank);
  const tier = LADDER[idx];
  const pos = tier.divisions.indexOf(s.division);
  if (pos > 0) {
    s.division = tier.divisions[pos - 1];
    s.stars = tier.per - 1;
  } else if (idx > 0) {
    const prev = LADDER[idx - 1];
    s.rank = prev.name;
    s.division = prev.divisions[prev.divisions.length - 1];
    s.stars = prev.per - 1;
  }
}

function applyResult(d, result, medal) {
  const s = normalize(d);
  const before = label(s);
  const rankBefore = s.rank;
  const divBefore = s.division;
  let bonus = false;
  let protectedLoss = false;

  if (result === 'win') {
    s.win += 1;
    const mythicBefore = isMythic(s.rank);
    if (!mythicBefore && s.srPoints >= srCap(s.rank)) {
      bonus = true;
      s.srPoints = 0;
    }
    winStar(s);
    if (bonus) winStar(s);
    if (!isMythic(rankBefore)) {
      s.srPoints = isMythic(s.rank) ? 0 : Math.min(srCap(s.rank), s.srPoints + (WIN_PTS[medal] || 0));
    }
  } else {
    s.lose += 1;
    if (s.spPoints >= spCap(s.rank)) {
      protectedLoss = true;
      s.spPoints = 0;
    } else {
      loseStar(s);
    }
    s.spPoints = Math.min(spCap(s.rank), s.spPoints + (LOSE_PTS[medal] || 0));
  }

  const after = label(s);
  let kind = '';
  if (s.rank !== rankBefore) {
    kind = 'rankup';
  } else if (s.division !== divBefore) {
    const tier = LADDER[tierIndex(s.rank)] || LADDER[0];
    kind = tier.divisions.indexOf(s.division) > tier.divisions.indexOf(divBefore) ? 'division' : 'demote';
  }
  if (!kind) {
    if (bonus) kind = 'double';
    else if (protectedLoss) kind = 'protected';
  }
  if (kind) {
    s.event = {
      id: (Number(s.event.id) || 0) + 1,
      kind,
      from: before,
      to: after,
      bonus,
      protected: protectedLoss,
      ts: Date.now()
    };
  }
  return s;
}

function writeData(s) {
  fs.writeFileSync(dataFile, JSON.stringify(s, null, 2));
}

/* ===== Auto-fetch rank via protokol game Moonton (stak.mjs) ===== */
function readTracker() {
  try { return JSON.parse(fs.readFileSync(trackerFile, 'utf8')); }
  catch { return {}; }
}
function writeTracker(t) {
  fs.writeFileSync(trackerFile, JSON.stringify(t, null, 2));
}

let mlbbMod = null;
async function loadMlbb() {
  if (!mlbbMod) {
    if (isSea) {
      const Module = require('module');
      const file = path.join(os.tmpdir(), 'mlbb-rank-overlay-stak.cjs');
      const mod = new Module(file);
      mod.filename = file;
      mod.paths = Module._nodeModulePaths(os.tmpdir());
      mod._compile(readAsset('stak.cjs').toString('utf8'), file);
      mlbbMod = mod.exports;
    } else {
      mlbbMod = await import(pathToFileURL(path.join(root, 'stak.mjs')).href);
    }
  }
  return mlbbMod;
}

const ordinal = s => {
  if (isMythic(s.rank)) return 1000 + s.stars;
  const idx = tierIndex(s.rank);
  const tier = LADDER[idx] || LADDER[0];
  return idx * 100 + Math.max(0, tier.divisions.indexOf(s.division));
};

let trackerTimer = null;
let fetching = false;

function scheduleTracker() {
  if (trackerTimer) clearInterval(trackerTimer);
  trackerTimer = null;
  const t = readTracker();
  if (!t.enabled || !t.roleId || !t.zoneId) return;
  const sec = Math.max(30, Number(t.intervalSec) || 60);
  trackerTimer = setInterval(() => { fetchRankNow().catch(() => {}); }, sec * 1000);
  fetchRankNow().catch(() => {});
}

async function fetchRankNow() {
  if (fetching) return;
  fetching = true;
  const t = readTracker();
  try {
    if (!t.roleId || !t.zoneId) throw new Error('roleId/zoneId kosong');
    const m = await loadMlbb();
    const session = await m.guestLogin({ timeout: 12000 });
    let profile, stats;
    try {
      profile = await m.gameProfile(session, t.roleId, t.zoneId);
      try { stats = await m.gameStats(session, t.roleId, t.zoneId); } catch { stats = null; }
    } finally { m.closeSession(session); }
    const r = profile && profile.rank;
    if (!r || !r.name || r.name === 'Unranked') throw new Error('rank tidak terbaca');
    const newRank = r.name;
    const newDiv = r.division || '';
    const newStars = r.points != null ? r.points : (r.stars != null ? r.stars : 0);

    const cur = normalize(readData());
    const before = label(cur);
    const next = normalize({ ...cur, rank: newRank, division: newDiv, stars: newStars });
    const oldOrd = ordinal(cur);
    const newOrd = ordinal(next);
    let kind = '';
    if (next.rank !== cur.rank) kind = newOrd > oldOrd ? 'rankup' : 'demote';
    else if (next.division !== cur.division) kind = newOrd > oldOrd ? 'division' : 'demote';
    else if (newOrd > oldOrd && (next.stars - cur.stars) >= 2) kind = 'double';

    if (next.rank !== cur.rank || next.division !== cur.division || next.stars !== cur.stars) {
      if (kind) {
        next.event = {
          id: (Number(cur.event && cur.event.id) || 0) + 1,
          kind,
          from: before,
          to: label(next),
          bonus: kind === 'double',
          protected: false,
          ts: Date.now()
        };
      }
      writeData(next);
    }

    // Simpan WIN/LOSE dari statistik ranked akun (auto-fetch)
    const tr = readTracker();
    let state = normalize(readData());
    const added = { win: 0, lose: 0 };
    const rankedMode = stats && stats.modes && stats.modes.ranked;
    if (rankedMode && Number.isFinite(Number(rankedMode.wins)) && Number.isFinite(Number(rankedMode.losses))) {
      const sw = Math.max(0, Math.floor(Number(rankedMode.wins)));
      const sl = Math.max(0, Math.floor(Number(rankedMode.losses)));
      const sameAcc = !tr.lastResult || !tr.lastResult.name || tr.lastResult.name === profile.name;
      const merged = mergeWinLose(sameAcc ? cur : null, next, sw, sl);
      const nw = merged.win;
      const nl = merged.lose;
      if (nw !== state.win || nl !== state.lose) {
        if (sameAcc && nw > state.win) added.win = nw - state.win;
        if (sameAcc && nl > state.lose) added.lose = nl - state.lose;
        state.win = nw;
        state.lose = nl;
        writeData(state);
      }
    }
    tr.lastFetch = Date.now();
    tr.lastError = null;
    tr.lastResult = {
      name: profile.name || '',
      rank: state.rank,
      division: state.division,
      stars: state.stars,
      label: label(state),
      added,
      ranked: rankedMode ? {
        matches: rankedMode.matches,
        wins: rankedMode.wins,
        losses: rankedMode.losses,
        winRate: rankedMode.winRate
      } : null
    };
    writeTracker(tr);
  } catch (e) {
    const tr = readTracker();
    tr.lastFetch = Date.now();
    tr.lastError = String((e && e.message) || e);
    writeTracker(tr);
  } finally {
    fetching = false;
  }
}

function sendJson(res, code, obj) {
  res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' });
  res.end(JSON.stringify(obj));
}

function readBody(req, cb) {
  let body = '';
  req.on('data', c => { body += c; if (body.length > 1e5) req.destroy(); });
  req.on('end', () => cb(body));
}

http.createServer((req, res) => {
  const url = new URL(req.url, 'http://x');

  if (url.pathname.startsWith('/api/')) {
    if (req.method === 'GET' && url.pathname === '/api/data') return sendJson(res, 200, normalize(readData()));

    if (req.method === 'POST' && url.pathname === '/api/data') {
      return readBody(req, body => {
        let patch;
        try { patch = JSON.parse(body); } catch { return sendJson(res, 400, { error: 'bad json' }); }
        const s = normalize({ ...normalize(readData()), ...patch });
        writeData(s);
        return sendJson(res, 200, s);
      });
    }

    if (req.method === 'POST' && (url.pathname === '/api/result' || url.pathname === '/api/win' || url.pathname === '/api/lose')) {
      return readBody(req, body => {
        let b = {};
        if (body) { try { b = JSON.parse(body); } catch { return sendJson(res, 400, { error: 'bad json' }); } }
        let result = b.result;
        if (url.pathname === '/api/win') result = 'win';
        if (url.pathname === '/api/lose') result = 'lose';
        if (result !== 'win' && result !== 'lose') return sendJson(res, 400, { error: 'result win|lose' });
        const medal = typeof b.medal === 'string' ? b.medal.toLowerCase() : 'none';
        const s = applyResult(readData(), result, medal);
        writeData(s);
        return sendJson(res, 200, s);
      });
    }

    if (req.method === 'GET' && url.pathname === '/api/tracker') return sendJson(res, 200, readTracker());

    if (req.method === 'POST' && url.pathname === '/api/tracker') {
      return readBody(req, body => {
        let b = {};
        if (body) { try { b = JSON.parse(body); } catch { return sendJson(res, 400, { error: 'bad json' }); } }
        const cur = readTracker();
        const next = {
          roleId: b.roleId != null ? String(b.roleId).replace(/\D/g, '') : (cur.roleId || ''),
          zoneId: b.zoneId != null ? String(b.zoneId).replace(/\D/g, '') : (cur.zoneId || ''),
          intervalSec: Math.max(30, clampInt(b.intervalSec != null ? b.intervalSec : cur.intervalSec, 60) || 60),
          enabled: b.enabled != null ? !!b.enabled : !!cur.enabled
        };
        if (next.enabled && (!next.roleId || !next.zoneId)) return sendJson(res, 400, { error: 'roleId dan zoneId wajib' });
        const merged = { ...cur, ...next };
        if (merged.roleId !== cur.roleId || merged.zoneId !== cur.zoneId) delete merged.seenBattles;
        writeTracker(merged);
        scheduleTracker();
        return sendJson(res, 200, readTracker());
      });
    }

    if (req.method === 'POST' && url.pathname === '/api/tracker/fetch') {
      fetchRankNow().finally(() => sendJson(res, 200, readTracker()));
      return;
    }

    return sendJson(res, 404, { error: 'not found' });
  }

  let p = decodeURIComponent(url.pathname);
  if (p === '/') p = '/index.html';
  if (p === '/control') p = '/control.html';
  if (p === '/setup') p = '/setup.html';
  if (isSea) {
    const name = p.replace(/^\/+/, '');
    if (!name || name.includes('..')) { res.writeHead(404); return res.end('not found'); }
    let buf;
    try { buf = Buffer.from(sea.getRawAsset(name)); } catch { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, {
      'Content-Type': types[path.extname(name).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*'
    });
    return res.end(buf);
  }
  const file = path.join(root, path.normalize(p));
  if (!file.startsWith(root)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, buf) => {
    if (err) { res.writeHead(404); return res.end('not found'); }
    res.writeHead(200, {
      'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream',
      'Cache-Control': 'no-store',
      'Access-Control-Allow-Origin': '*'
    });
    res.end(buf);
  });
}).listen(port, '0.0.0.0', () => {
  const open = process.argv.includes('--open') || isSea;
  const ips = [];
  for (const list of Object.values(os.networkInterfaces())) {
    for (const it of list || []) {
      if (it && it.family === 'IPv4' && !it.internal) ips.push(it.address);
    }
  }
  const base = 'http://localhost:' + port;
  console.log('Overlay : ' + base + '/');
  console.log('Control : ' + base + '/control');
  for (const ip of ips) console.log('HP/LAN  : http://' + ip + ':' + port + '/control');
  scheduleTracker();
  if (open) {
    const { spawn } = require('child_process');
    const u = base + '/control';
    const [cmd, args] = process.platform === 'win32'
      ? ['cmd', ['/c', 'start', '', u]]
      : process.platform === 'darwin'
        ? ['open', [u]]
        : ['xdg-open', [u]];
    try {
      const child = spawn(cmd, args, { stdio: 'ignore', detached: true });
      child.on('error', () => {});
      child.unref();
    } catch {}
  }
});
