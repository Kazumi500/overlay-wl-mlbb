const { guestLogin, closeSession, gameProfile, gameStats } = require('../stak.cjs');
const { mergeWinLose } = require('../merge.js');

const TTL = Math.max(15, Number(process.env.REFRESH_SEC || 30)) * 1000;
let cache = { ts: 0, data: null };
let inflight = null;

async function fetchOnce() {
  const roleId = process.env.MLBB_ROLE_ID;
  const zoneId = process.env.MLBB_ZONE_ID;
  if (!roleId || !zoneId) throw new Error('not configured');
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
  const prev = cache.data;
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

async function fetchLive() {
  try {
    return await fetchOnce();
  } catch (e) {
    await new Promise((r) => setTimeout(r, 800));
    return await fetchOnce();
  }
}

module.exports = async (req, res) => {
  if (req.method !== 'GET') return res.status(405).json({ error: 'method' });
  if (!process.env.MLBB_ROLE_ID || !process.env.MLBB_ZONE_ID) {
    return res.status(500).json({ error: 'not configured' });
  }
  try {
    if (!cache.data || Date.now() - cache.ts > TTL) {
      if (!inflight) {
        inflight = fetchLive()
          .then((d) => { cache = { ts: Date.now(), data: d }; return d; })
          .finally(() => { inflight = null; });
      }
      await inflight;
    }
    res.setHeader('Cache-Control', 'no-store, max-age=0');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    return res.status(200).json(cache.data);
  } catch (e) {
    if (cache.data) {
      res.setHeader('Cache-Control', 'no-store, max-age=0');
      return res.status(200).json(cache.data);
    }
    return res.status(503).json({ error: 'fetch failed' });
  }
};
