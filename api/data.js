const { guestLogin, closeSession, gameProfile, gameStats } = require('../stak.cjs');
const { mergeWinLose } = require('../merge.js');

const TTL = Math.max(15, Number(process.env.REFRESH_SEC || 30)) * 1000;
const MAX_KEYS = 100;
const cache = new Map();

const digits = (v) => String(v == null ? '' : v).replace(/\D/g, '').slice(0, 20);

function parseTarget(search) {
  const p = new URLSearchParams(search || '');
  const rawId = p.get('id') || p.get('roleId') || '';
  let id = '';
  let server = '';
  const paren = rawId.match(/^(\d+)\s*\((\d+)\)$/);
  if (paren) {
    id = paren[1];
    server = paren[2];
  } else if (rawId.includes('?server=')) {
    const parts = rawId.split('?server=');
    id = digits(parts[0]);
    server = digits(parts[1] || '');
  } else {
    id = digits(rawId);
  }
  if (!server) server = digits(p.get('server') || p.get('zone') || p.get('zoneId') || '');
  return { id, server };
}

async function fetchOnce(roleId, zoneId, prev) {
  const session = await guestLogin({ timeout: 12000 });
  let profile, stats;
  try {
    profile = await gameProfile(session, roleId, zoneId);
    stats = await gameStats(session, roleId, zoneId);
  } finally {
    closeSession(session);
  }
  const r = profile && profile.rank;
  if (!r || !r.name || r.name === 'Unranked') throw new Error('rank unavailable');
  const m = stats && stats.modes && stats.modes.ranked;
  const sw = m && Number.isFinite(Number(m.wins)) ? Math.max(0, Math.floor(Number(m.wins))) : 0;
  const sl = m && Number.isFinite(Number(m.losses)) ? Math.max(0, Math.floor(Number(m.losses))) : 0;
  const next = {
    rank: r.name,
    division: r.division || '',
    stars: r.points != null ? Number(r.points) : Number(r.stars || 0)
  };
  const { win, lose } = mergeWinLose(prev, next, sw, sl);
  const total = win + lose;
  return {
    ...next,
    win,
    lose,
    wr: total > 0 ? Math.round((win / total) * 1000) / 10 : 0,
    updatedAt: Date.now()
  };
}

async function fetchLive(roleId, zoneId, prev) {
  try {
    return await fetchOnce(roleId, zoneId, prev);
  } catch (e) {
    await new Promise((r) => setTimeout(r, 800));
    return await fetchOnce(roleId, zoneId, prev);
  }
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });
  const u = new URL(req.url, 'http://x');
  const targetGiven = ['id', 'roleId', 'server', 'zone', 'zoneId'].some((k) => u.searchParams.has(k));
  let { id, server } = parseTarget(u.search);
  if (!targetGiven) {
    id = digits(process.env.MLBB_ROLE_ID);
    server = digits(process.env.MLBB_ZONE_ID);
  }
  if (!id || !server) return res.status(400).json({ error: 'id dan server wajib' });

  const key = id + ':' + server;
  let entry = cache.get(key);
  if (!entry) {
    if (cache.size >= MAX_KEYS) cache.delete(cache.keys().next().value);
    entry = { ts: 0, data: null, inflight: null };
    cache.set(key, entry);
  }
  try {
    if (!entry.data || Date.now() - entry.ts > TTL) {
      if (!entry.inflight) {
        entry.inflight = fetchLive(id, server, entry.data)
          .then((d) => { entry.ts = Date.now(); entry.data = d; return d; })
          .finally(() => { entry.inflight = null; });
      }
      await entry.inflight;
    }
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).json(entry.data);
  } catch (e) {
    if (entry.data) {
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      return res.status(200).json(entry.data);
    }
    return res.status(503).json({ error: 'fetch failed' });
  }
};
