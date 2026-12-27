var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __export = (target, all) => {
  for (var name in all)
    __defProp(target, name, { get: all[name], enumerable: true });
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));
var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

// stak.mjs
var stak_exports = {};
__export(stak_exports, {
  GAME_PROTOCOL_AVAILABLE: () => GAME_PROTOCOL_AVAILABLE,
  HERO_NAMES: () => HERO_NAMES,
  MlbbError: () => MlbbError,
  PLAY_STORE_URL: () => PLAY_STORE_URL,
  PVP_MODE_NAMES: () => PVP_MODE_NAMES,
  SKIN_NAMES: () => SKIN_NAMES,
  closeSession: () => closeSession,
  default: () => stak_default,
  enrichGameStats: () => enrichGameStats,
  enrichProfileBadges: () => enrichProfileBadges,
  enrichStats: () => enrichStats,
  fetchHeroMap: () => fetchHeroMap,
  fetchPlayStoreInfo: () => fetchPlayStoreInfo,
  fetchTopupStatus: () => fetchTopupStatus,
  fullStats: () => fullStats,
  gameHistory: () => gameHistory,
  gameMatchDetails: () => gameMatchDetails,
  gameProfile: () => gameProfile,
  gameStats: () => gameStats,
  guestLogin: () => guestLogin,
  heroName: () => heroName,
  matchDetailsFor: () => matchDetailsFor,
  playerStats: () => playerStats,
  rankOf: () => rankOf,
  skinNameFor: () => skinNameFor,
  stalk: () => stalk
});
module.exports = __toCommonJS(stak_exports);
var import_node_crypto = __toESM(require("node:crypto"), 1);
var import_node_fs = __toESM(require("node:fs"), 1);
var import_node_net = __toESM(require("node:net"), 1);
var import_node_path = __toESM(require("node:path"), 1);
var import_node_url = require("node:url");
var import_node_zlib = __toESM(require("node:zlib"), 1);
var import_meta = {};
var PLAY_STORE_URL = "https://play.google.com/store/apps/details?id=com.mobile.legends&hl=en&gl=id";
var GMS_BASE = "https://api.gms.moontontech.com";
var GMS_APP_ID = 2669606;
var GMS_ACT_ID = 2669607;
var GMS_HERO_SOURCE = 2756564;
var GMS_HERO_OBJECT = 2667538;
var DEFAULT_UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36";
var RANKS = [
  { start: 1, end: 4, name: "Warrior", division: "III" },
  { start: 5, end: 7, name: "Warrior", division: "II" },
  { start: 8, end: 10, name: "Warrior", division: "I" },
  { start: 11, end: 15, name: "Elite", division: "III" },
  { start: 16, end: 20, name: "Elite", division: "II" },
  { start: 21, end: 25, name: "Elite", division: "I" },
  { start: 26, end: 30, name: "Master", division: "IV" },
  { start: 31, end: 35, name: "Master", division: "III" },
  { start: 36, end: 40, name: "Master", division: "II" },
  { start: 41, end: 45, name: "Master", division: "I" },
  { start: 46, end: 51, name: "Grandmaster", division: "V" },
  { start: 52, end: 57, name: "Grandmaster", division: "IV" },
  { start: 58, end: 63, name: "Grandmaster", division: "III" },
  { start: 64, end: 69, name: "Grandmaster", division: "II" },
  { start: 70, end: 75, name: "Grandmaster", division: "I" },
  { start: 76, end: 81, name: "Epic", division: "V" },
  { start: 82, end: 87, name: "Epic", division: "IV" },
  { start: 88, end: 93, name: "Epic", division: "III" },
  { start: 94, end: 99, name: "Epic", division: "II" },
  { start: 100, end: 105, name: "Epic", division: "I" },
  { start: 106, end: 111, name: "Legend", division: "V" },
  { start: 112, end: 117, name: "Legend", division: "IV" },
  { start: 118, end: 123, name: "Legend", division: "III" },
  { start: 124, end: 129, name: "Legend", division: "II" },
  { start: 130, end: 135, name: "Legend", division: "I" },
  { start: 136, end: 160, name: "Mythic", division: null },
  { start: 161, end: 185, name: "Mythical Honor", division: null },
  { start: 186, end: 235, name: "Mythical Glory", division: null },
  { start: 236, end: 9999, name: "Mythical Immortal", division: null }
];
var PVP_MODE_NAMES = {
  1: "classic",
  2: "ranked",
  4: "brawl",
  9: "custom",
  12: "arcade",
  17: "vs_ai",
  21: "survival",
  39: "chess",
  47: "magic_chess",
  88: "mcl",
  89: "tournament",
  164: "rising"
};
var PVP_MODE_LABELS = {
  1: "Classic",
  2: "Ranked",
  4: "Brawl",
  9: "Custom",
  12: "Arcade",
  17: "VS AI",
  21: "Survival",
  39: "Chess",
  47: "Magic Chess",
  88: "MCL",
  89: "Tournament",
  164: "Rising"
};
var PVP_MODE_PRIORITY = {
  1: 2,
  2: 1,
  4: 3,
  9: 8,
  12: 7,
  17: 9,
  21: 6,
  39: 4,
  47: 5,
  88: 5,
  89: 5,
  164: 5
};
var DIVISIONS = {
  3: ["III", "II", "I"],
  4: ["IV", "III", "II", "I"],
  5: ["V", "IV", "III", "II", "I"]
};
var COLLECTION_TIERS = [
  ["Amateur Collector", "Kolektor Amatir", 1, 5, 5],
  ["Junior Collector", "Kolektor Junior", 6, 10, 5],
  ["Senior Collector", "Kolektor Senior", 11, 15, 5],
  ["Expert Collector", "Kolektor Ahli", 16, 20, 5],
  ["Renowned Collector", "Kolektor Ternama", 21, 25, 5],
  ["Exalted Collector", "Kolektor Terhormat", 26, 30, 5],
  ["Mega Collector", "Kolektor Juragan", 31, 35, 5],
  ["World Collector", "Kolektor Sultan", 36, 40, 5],
  ["Galaxy Collector", "Kolektor Jagat", 41, 9999, 0]
].map(([name, nameId, start, end, divisions]) => ({ name, nameId, start, end, divisions }));
var collectionTierOf = (value) => {
  const level = Number(value);
  if (!Number.isFinite(level) || level < 0) return null;
  const group = level > 0 && COLLECTION_TIERS.find((item) => level >= item.start && level <= item.end);
  if (!group) {
    return {
      level,
      name: "Novice Collector",
      nameId: "Kolektor Pemula",
      division: null,
      fullName: "Novice Collector",
      fullNameId: "Kolektor Pemula"
    };
  }
  const division = group.divisions ? DIVISIONS[group.divisions][Math.min(group.divisions - 1, level - group.start)] : null;
  const suffix = division ? ` ${division}` : "";
  return {
    level,
    name: group.name,
    nameId: group.nameId,
    division,
    fullName: `${group.name}${suffix}`,
    fullNameId: `${group.nameId}${suffix}`
  };
};
var mythicStarsOf = (level) => Math.max(0, Number(level || 0) - 136);
var rankOf = (value) => {
  const level = Number(value);
  if (!Number.isFinite(level) || level <= 0) return null;
  const rank = RANKS.find((item) => level >= item.start && level <= item.end);
  if (!rank) {
    return {
      level,
      name: "Unranked",
      division: null,
      fullName: "Unranked",
      stars: null,
      starCap: null,
      points: null,
      rankPoints: null,
      displayName: "Unranked"
    };
  }
  const mythic = rank.division === null;
  const stars = mythic ? null : level - rank.start;
  const starCap = mythic ? null : rank.end - rank.start;
  const points = mythic ? level - 136 : null;
  const rankPoints = mythic ? points : stars;
  const fullName = rank.division ? `${rank.name} ${rank.division}` : rank.name;
  const displayName = mythic ? `${fullName} ${points} poin` : `${fullName} ${stars}\u2605`;
  return {
    level,
    name: rank.name,
    division: rank.division,
    fullName,
    stars,
    starCap,
    points,
    rankPoints,
    displayName
  };
};
var MlbbError = class extends Error {
  constructor(message, details = {}) {
    super(message);
    this.name = "MlbbError";
    this.code = details.code;
    this.status = details.status;
    this.url = details.url;
    this.body = details.body;
  }
};
var asNumber = (value, label) => {
  const number = Number(value);
  if (!Number.isSafeInteger(number) || number <= 0) throw new MlbbError(`${label} must be a positive integer`);
  return number;
};
var parseTarget = (value, zoneId) => {
  if (value && typeof value === "object") {
    return { roleId: asNumber(value.roleId, "roleId"), zoneId: asNumber(value.zoneId, "zoneId") };
  }
  if (zoneId !== void 0 && zoneId !== null) {
    return { roleId: asNumber(value, "roleId"), zoneId: asNumber(zoneId, "zoneId") };
  }
  const text = String(value ?? "").trim();
  const match = text.match(/^(\d{3,})\s*(?:[\(\[]\s*(\d{2,})\s*[\)\]]|[,/|:\-\s]\s*(\d{2,}))$/);
  if (!match) throw new MlbbError('pass roleId and zoneId, or a string like "12345678 (1234)"');
  return { roleId: asNumber(match[1], "roleId"), zoneId: asNumber(match[2] ?? match[3], "zoneId") };
};
var heroMapCache = null;
var heroMapLang = null;
var fetchHeroMap = async ({ lang = "id", force = false } = {}) => {
  if (!force && heroMapCache && heroMapLang === lang) return heroMapCache;
  const baseRes = await fetch(`${GMS_BASE}/api/act/basev4`, {
    headers: {
      "User-Agent": DEFAULT_UA,
      "X-AppId": String(GMS_APP_ID),
      "X-ActId": String(GMS_ACT_ID),
      "X-Lang": encodeURIComponent(lang),
      Origin: "https://www.mobilelegends.com",
      Referer: "https://www.mobilelegends.com/"
    }
  });
  if (!baseRes.ok) throw new MlbbError(`GMS basev4 HTTP ${baseRes.status}`, { status: baseRes.status });
  const baseJson = await baseRes.json();
  const enigma = baseJson?.data?.server?.enigma;
  if (!enigma) throw new MlbbError("GMS basev4 missing enigma key");
  const pathname = `/api/gms/source/${GMS_APP_ID}/${GMS_HERO_SOURCE}`;
  const body = JSON.stringify({
    pageSize: 200,
    pageIndex: 1,
    filters: [],
    sorts: [{ data: { field: "hero_id", order: "asc" }, type: "sequence" }],
    fields: ["hero_id", "hero.data.name", "hero.data.smallmap", "hero.data.head", "hero.data.sortlabel", "hero.data.roadsortlabel"],
    object: [GMS_HERO_OBJECT]
  });
  const signature = import_node_crypto.default.createHmac("sha1", enigma).update(["POST", pathname, "", body].join("\n")).digest("base64");
  const res = await fetch(`${GMS_BASE}${pathname}`, {
    method: "POST",
    headers: {
      "User-Agent": DEFAULT_UA,
      "Content-Type": "application/json;charset=UTF-8",
      Accept: "application/json, text/plain, */*",
      "X-AppId": String(GMS_APP_ID),
      "X-ActId": String(GMS_ACT_ID),
      "X-Lang": encodeURIComponent(lang),
      Authorization: signature,
      Origin: "https://www.mobilelegends.com",
      Referer: "https://www.mobilelegends.com/"
    },
    body
  });
  if (!res.ok) throw new MlbbError(`GMS hero list HTTP ${res.status}`, { status: res.status });
  const json = await res.json();
  const map = /* @__PURE__ */ new Map();
  for (const rec of json?.data?.records || []) {
    const d = rec.data || {};
    const h = d.hero?.data || {};
    if (d.hero_id) {
      map.set(Number(d.hero_id), {
        heroId: Number(d.hero_id),
        name: h.name || `Hero #${d.hero_id}`,
        roles: (h.sortlabel || []).filter(Boolean),
        lanes: (h.roadsortlabel || []).filter(Boolean),
        icon: h.smallmap || h.head || null
      });
    }
  }
  heroMapCache = map;
  heroMapLang = lang;
  return map;
};
var fetchTopupStatus = async (roleId, zoneId, { country = "ID", lang = "id", timeout = 12e3 } = {}) => {
  const uid = String(roleId).trim();
  const zid = String(zoneId).trim();
  const withTimeout = (url, init) => {
    const c = new AbortController();
    const t = setTimeout(() => c.abort(), timeout);
    return fetch(url, { ...init, signal: c.signal }).finally(() => clearTimeout(t));
  };
  const mobapayUrl = `https://api.mobapay.com/api/app_shop?app_id=100000&game_user_key=${encodeURIComponent(uid)}&game_server_key=${encodeURIComponent(zid)}&country=${encodeURIComponent(country)}&language=${encodeURIComponent(lang === "en" ? "en" : "id")}&network=&net=&coupon_id=&shop_id=`;
  const smileBody = new URLSearchParams({
    user_id: uid,
    zone_id: zid,
    pid: "25",
    checkrole: "1",
    pay_methond: ""
  });
  const [mpRes, smRes] = await Promise.allSettled([
    withTimeout(mobapayUrl, {
      headers: {
        "User-Agent": DEFAULT_UA,
        Accept: "application/json",
        Origin: "https://www.mobapay.com",
        Referer: "https://www.mobapay.com/"
      }
    }).then((r) => r.json()),
    withTimeout("https://www.smile.one/merchant/mobilelegends/checkrole", {
      method: "POST",
      headers: {
        "User-Agent": DEFAULT_UA,
        "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
        "X-Requested-With": "XMLHttpRequest",
        Origin: "https://www.smile.one",
        Referer: "https://www.smile.one/merchant/mobilelegends"
      },
      body: smileBody
    }).then((r) => r.json())
  ]);
  const mp = mpRes.status === "fulfilled" ? mpRes.value : null;
  const sm = smRes.status === "fulfilled" ? smRes.value : null;
  const mpUser = mp?.data?.user_info || null;
  const mpFound = Boolean(mpUser && mpUser.code === 0 && mpUser.user_name);
  const smFound = Boolean(sm && sm.code === 200 && sm.username);
  const nickname = mpFound && mpUser.user_name || smFound && sm.username || null;
  const verified = Boolean(nickname);
  const firstTopupShelf = (mp?.data?.shop_info?.shelf_location || []).find(
    (s) => Array.isArray(s.goods) && s.goods.some((g) => /\d+\+\d+/.test(String(g.title || "")))
  );
  const firstTopup2x = verified && firstTopupShelf ? firstTopupShelf.goods.map((g) => ({
    title: g.title,
    sku: g.sku,
    available: !Boolean(g.goods_limit?.reached_limit)
  })) : [];
  return {
    verified,
    nickname,
    smileZone: smFound ? sm.zone : null,
    smilePriceMultiplier: smFound ? sm.change_price : null,
    firstTopup2x,
    providers: {
      mobapay: mp ? { code: mpUser?.code ?? mp.code, ok: mpFound } : { ok: false },
      smileone: sm ? { code: sm.code, ok: smFound, info: sm.info || null } : { ok: false }
    }
  };
};
var enrichStats = (stats, heroMap) => {
  if (!stats) return stats;
  const resolveHero = (id) => heroMap?.get(Number(id)) || null;
  if (Array.isArray(stats.heroes)) {
    stats.heroes = stats.heroes.map((h) => {
      const meta = resolveHero(h.heroId);
      const winRate = h.matches > 0 ? Number((h.wins / h.matches * 100).toFixed(2)) : 0;
      return {
        ...h,
        heroName: meta?.name || `Hero #${h.heroId}`,
        roles: meta?.roles || [],
        lanes: meta?.lanes || [],
        icon: meta?.icon || null,
        winRate
      };
    });
    stats.topHeroes = [...stats.heroes].sort((a, b) => b.matches - a.matches || b.wins - a.wins).slice(0, 10);
  }
  if (Array.isArray(stats.matches)) {
    stats.matches = stats.matches.map((m) => {
      const meta = resolveHero(m.detail?.heroId);
      const won = m.detail ? m.detail.camp === m.winCamp : null;
      return {
        ...m,
        playedAt: isoFromSeconds(m.time),
        won,
        detail: m.detail ? {
          ...m.detail,
          heroName: meta?.name || `Hero #${m.detail.heroId}`,
          heroIcon: meta?.icon || null
        } : m.detail
      };
    });
  }
  if (stats.byType && typeof stats.byType === "object") {
    const named = {};
    for (const [k, v] of Object.entries(stats.byType)) {
      const modeName = PVP_MODE_NAMES[Number(k)] || `mode_${k}`;
      const winRate = v.matches > 0 ? Number((v.wins / v.matches * 100).toFixed(2)) : 0;
      named[modeName] = { typeId: Number(k), ...v, winRate };
    }
    stats.byMode = named;
  }
  return stats;
};
var fetchPlayStoreInfo = async (appId = "com.mobile.legends", { hl = "en", gl = "id" } = {}) => {
  const url = `https://play.google.com/store/apps/details?id=${encodeURIComponent(appId)}&hl=${encodeURIComponent(hl)}&gl=${encodeURIComponent(gl)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": DEFAULT_UA,
      "Accept-Language": "en-US,en;q=0.9"
    }
  });
  if (!res.ok) throw new MlbbError(`Play Store HTTP ${res.status}`, { status: res.status, url });
  const html = await res.text();
  const callbacks = {};
  const re = /AF_initDataCallback\(\{key:\s*'([^']+)'[^]*?data:(\[[\s\S]*?\])\s*,\s*sideChannel:/g;
  let m;
  while ((m = re.exec(html)) !== null) {
    try {
      callbacks[m[1]] = JSON.parse(m[2]);
    } catch {
    }
  }
  const meta = (prop) => {
    const r = new RegExp(`<meta[^>]+(?:property|name)=["']${prop}["'][^>]+content=["']([^"']*)["']`, "i");
    return html.match(r)?.[1] ?? null;
  };
  const ds5 = callbacks["ds:5"]?.[1]?.[2];
  return {
    appId,
    url,
    title: ds5?.[0]?.[0] ?? meta("og:title"),
    developer: ds5?.[68]?.[0] ?? null,
    version: ds5?.[140]?.[0]?.[0]?.[0] ?? null,
    updated: ds5?.[145]?.[0]?.[0] ?? null,
    installs: ds5?.[13]?.[0] ?? null,
    score: ds5?.[51]?.[0]?.[1] ?? null,
    scoreText: ds5?.[51]?.[0]?.[0] ?? null,
    ratingsCount: ds5?.[51]?.[2]?.[1] ?? null,
    icon: ds5?.[95]?.[0]?.[3]?.[2] ?? meta("og:image")
  };
};
var GAME_PROTOCOL_AVAILABLE = true;
var GAME_AUTH_HOST = "login.ml.youngjoygame.com";
var GAME_AUTH_PORT = 30021;
var GAME_VERSION = "2.2.23.1264.1";
var GAME_OP_AUTH_SC = 1879048705;
var GAME_OP_UPGRADE = 1879049473;
var GAME_OP_UPGRADE_SC = 1879049729;
var GAME_OP_CONNECT = 1879085390;
var GAME_OP_CONNECT_SC = 1879085646;
var GAME_OP_ROLE = 1879110990;
var GAME_OP_ROLE_SC = 1879111246;
var GAME_OP_PROFILE = 1879088975;
var GAME_OP_PROFILE_SC = 1879089231;
var GAME_OP_STATS = 1879103124;
var GAME_OP_STATS_SC = 1879103380;
var GAME_OP_HISTORY = 1879103637;
var GAME_OP_HISTORY_SC = 1879103893;
var GAME_OP_MATCH_DETAIL = 1879104149;
var GAME_OP_MATCH_DETAIL_SC = 1879104405;
var GAME_TEMPLATES = {
  loginInner: "cAABAQFFrwhwQFhhbmRfY2Q5ZTQ1OWVhNzA4YTk0OGQ1YzJmNWE2Y2E4ODM4Y2ZhODM0NTZhZWI3ZTg5OTIyMTQ2ZDU1YWQtZTVkMi00MDYyLTgwZmYtOTAwMTEwZmI0YzQ1QXtncHNfYWRpZD0xNDZkNTVhZC1lNWQyLTQwNjItODBmZi05MDAxMTBmYjRjNDUmYW5kcm9pZF9pZD1hODM0NTZhZWI3ZTg5OTIyJmRldmljZV91bmlxdWVfaWQ9Y2Q5ZTQ1OWVhNzA4YTk0OGQ1YzJmNWE2Y2E4ODM4Y2ZCDTIuMi4xNi4xMjMyLjFDB2FuZF91c2FEAmVuBQJJAlVTTREyMDE5LTIuMDEuMDA1Ni4wOE6IAWdwc19hZGlkPTE0NmQ1NWFkLWU1ZDItNDA2Mi04MGZmLTkwMDExMGZiNGM0NSZhbmRyb2lkX2lkPWE4MzQ1NmFlYjdlODk5MjImaWRmYT0maWRmdj0mb3NfdmVyc2lvbj0xMyZkZXZpY2VfbmFtZT0yMTA4MTExMVJHJmlzc2ltdWxhdG9yPTBvDwFABGlkZmFAJDE0NmQ1NWFkLWU1ZDItNDA2Mi04MGZmLTkwMDExMGZiNGM0NX8QEAFBPWJ1aWxkX2JyYW5kPVJlZG1pJmJ1aWxkX2RldmljZT1tZXJsaW54JmxvZ2luc3ZpcD0mY291bnRyaWVzPTSAfxNAB2FuZHJvaWRDJDE0NmQ1NWFkLWU1ZDItNDA2Mi04MGZmLTkwMDExMGZiNGM0NUQQYTgzNDU2YWViN2U4OTkyMkUkNjA1N2QxMmYtNTM4NC0xMmEyLTNmN2YtMWU1ZmQzMTA2YWQ1RiA3OTdjNTIzM2I5MTg4NTUwNmE4M2YwMzUwM2Y4YTE5OYBPFFhhbmRfY2Q5ZTQ1OWVhNzA4YTk0OGQ1YzJmNWE2Y2E4ODM4Y2ZhODM0NTZhZWI3ZTg5OTIyMTQ2ZDU1YWQtZTVkMi00MDYyLTgwZmYtOTAwMTEwZmI0YzQ1TxUgY2Q5ZTQ1OWVhNzA4YTk0OGQ1YzJmNWE2Y2E4ODM4Y2ZPFgxhb3NwX21lcmxpbnhPFwJlbg8YZQ8ZAU8afGNIQUJBVU1CTUVRQk1JQkJKUWkyVlVvNzVMMHY4bllFYnJTeTJudWhET0RvZ0RmcG9YZ2xRRG5xNGVMUUFmZ3d4UVJDS0dJMlkyUTBZbU5sT0daaU5UTm1ZV1psT0RjMU1HUmtORGRsWTJNNE9ESmlNbUV4Wm1NeE56ZUFPGyA3Yjc2ODllOWIzZDhmMDM5ZTUwMzQ1YjZkMGVhN2NiYQ8ctgEPHQVPJCQyZWE5YWVmMi0zZGRlLTRlNWMtYTY5MS0wOTM3ZDVhY2RmY2JPJQMxODIPJlpPKiBlZTliZjhhNDE2YWYzMjJhMTJkZDlmZjllNTAzNjc0NQ8sAoCA",
  checkUpgrade: "cADRoq6eAUFES1o5eU5mbCtlazZkNC9FemdtdExldU11eVNyUHJ0OW5XeSt5K1kwRkQzKzNrQis4VnVmUGwrbTlrcE9HSkYxN0FnPT1CDTIuMi4xNi4xMjMyLjEFgkhGB2FuZF91c2FKDjE1OC4xNDAuMTcwLjgxC9Oo/N8FDAFNAlVTDw9ZDxECTxICSURfExRAKTQ0X3Jlc291cmNlbWFuYWdlP3siZ3JvdXBfdGFnIjoiY29udHJvbCJ9QCk0MjJfY3BsdXNkb3dubG9hZD97Imdyb3VwX3RhZyI6ImNvbnRyb2wifUAhNzBfcHJvZF9tbGJicmVjX29ic2VydmVfMjAyNjAzMjU/QC03MF9wcm9kX21sYmJyZWNfYnV5X2ZpbHRlcl9zdHJhdGVneV8yMDI2MDMyNj9AMTcwX3Byb2RfbWxiYnJlY19taW5pYnV5X2ZpbHRlcl9zdHJhdGVneV8yMDI2MDMyNj9AFDYwX1NlYXNvbkhlcm9Qb29sXzI/QBNkaXNwYXRjaGVyXzg4Ml9vbGQ/QB44OF9lbnRlcl9iYXR0bGVfY29yeV8yP2NvbnRyb2xAGjg4Ml9haV9yZWNvbW1hbmRhdGlvbl9wcm8/QBc4OF9lbnRlcl9iYXR0bGVfY29yeV80P0ANMTZfbW9sYV9vbGQxP0AcMTZfcHNzX3ZlcnNpb24xX2hvdXlhbmd5YW5nP0ArMTZfYWlfcmVjb21tYW5kYXRpb25fb25seW0yX29sZHBsYXllcj90ZXN0MUASMTZfU2Vhc29uSGVyb1Bvb2w/QBwxNl9Mb3dSZXNPcmRlcl9uZXcwOTI4P3Rlc3QyQAwxNl9yZWRkb3RzMT9AFTE2X2VudGVyX2JhdHRsZV9jb3J5P0AVMTZfTG9naW5UaW1lT3B0aW1pemU/QBcxNl9Mb3dSZXNPcmRlcl9uZXcxMDIwP0AXMTZfTG93UmVzT3JkZXJfbmV3MTExMj9PFCBkZGUzN2ViNzQxNzg0YmEyYmVmYjY5NGY4YjE2NDhkNw8VtgEPFloPFwIPGAGAgA==",
  netConnect: "cADRoq6eAUFEQi80MnVFakcrMUI0YnFFRjhiQnovRzVKNnNTODE0YzNpR2wwSHdFRWxpTWZaOUc1Mno5ZGhqUTdLT0NUR3ZpaEFnPT0CgkhEDTIuMi4xNi4xMjM1LjEGAkcOMTU4LjE0MC4xNzAuODFICTIxMTgxMjMyMkkCSURKEGUwNzQ3NDZkN2E4MjU0NTVLDTIuMi4yMy4xMjM1LjFNB2FuZF91c2FOF1hpYW9taSAyMTA4MTExMVJHLUFSTTY0Tw9YYW5kX2NkOWU0NTllYTcwOGE5NDhkNWMyZjVhNmNhODgzOGNmYTgzNDU2YWViN2U4OTkyMjE0NmQ1NWFkLWU1ZDItNDA2Mi04MGZmLTkwMDExMGZiNGM0NU8RDTIuMi4xNi4xMjMyLjFPEgBPExBhODM0NTZhZWI3ZTg5OTIyfxRAB2FuZHJvaWRBAEIAQyQxNDZkNTVhZC1lNWQyLTQwNjItODBmZi05MDAxMTBmYjRjNDVEEGE4MzQ1NmFlYjdlODk5MjJFJDYwNTdkMTJmLTUzODQtMTJhMi0zZjdmLTFlNWZkMzEwNmFkNUYgNzk3YzUyMzNiOTE4ODU1MDZhODNmMDM1MDNmOGExOTlHAEgAgA8XtwFPGABPGSQyZWE5YWVmMi0zZGRlLTRlNWMtYTY5MS0wOTM3ZDVhY2RmY2JPGgMxODOAgA==",
  roleInit: "cABlQQdhbmRfdXNhAgJDF1hpYW9taSAyMTA4MTExMVJHLUFSTTY0RAJlbgWAiXoGnR1HAklESFhhbmRfY2Q5ZTQ1OWVhNzA4YTk0OGQ1YzJmNWE2Y2E4ODM4Y2ZhODM0NTZhZWI3ZTg5OTIyMTQ2ZDU1YWQtZTVkMi00MDYyLTgwZmYtOTAwMTEwZmI0YzQ1SQgxODcyLDg2NEoQYTgzNDU2YWViN2U4OTkyMksATABNJDE0NmQ1NWFkLWU1ZDItNDA2Mi04MGZmLTkwMDExMGZiNGM0NU8PIEFuZHJvaWQgT1MgMTM7VFEzQS4yNTAxMDYuMDAzLlMzTxARMjAxOS0yLjAxLjAwNTYuMDhPERRQVC4gRWthIE1hcyBSZXB1Ymxpa08SAE8TAA8UBA8VAg8WAU8XAE8YBDIwMTl/GUARWGlhb21pIDIxMDgxMTExUkdBEkhhcmR3YXJlCTogTVQ2NzY5WkIITWFsaS1HNTIDnR0EAYBPGlpwNWFRWTdGYzY2VngzNmxEZTlJaG1HTmxsMDdKcmpRWSszRzc0d3lwYkQvQmYzN2RiN2J5ZkR4TGI2Rzl4SW80M0VCeHliRjVRK051Z1pjbUx4SzVkcWJpNTdPGw0yLjIuMTYuMTIzNS4xTxwNMi4yLjIzLjEyMzUuMU8dEGE4MzQ1NmFlYjdlODk5MjJPHiBjZDllNDU5ZWE3MDhhOTQ4ZDVjMmY1YTZjYTg4MzhjZk8fIDc5N2M1MjMzYjkxODg1NTA2YTgzZjAzNTAzZjhhMTk5DyABfyFAB2FuZHJvaWRBAEIAQyQxNDZkNTVhZC1lNWQyLTQwNjItODBmZi05MDAxMTBmYjRjNDVEEGE4MzQ1NmFlYjdlODk5MjJFJDYwNTdkMTJmLTUzODQtMTJhMi0zZjdmLTFlNWZkMzEwNmFkNUYgNzk3YzUyMzNiOTE4ODU1MDZhODNmMDM1MDNmOGExOTlHAEgAgE8iEmNvbS5tb2JpbGUubGVnZW5kc38kgA8lAU8mIDEyNWZjMDZiOGU1YmJhZDE2YzA3ZWQ0NzAzMTczNDVkDyfKstDXBg8otwFPKgBPKyQyZWE5YWVmMi0zZGRlLTRlNWMtYTY5MS0wOTM3ZDVhY2RmY2JPLAMxODNfMQJAE1N5c3RlbV9TdXJwcmlzZUNhcmRAGFN5c3RlbV9NYWluSW50ZXJmYWNlMjAyNA8yAg8z0QVPNCBhYTZhN2UwNzA5MmM3Y2VjMmUwOTcxMjljMjQwNTliY082AA86Ak87AE88AE8+AA8/AYCA",
  battleData: "cADRoq6eAQGCSEwAgIA=",
  history: "cACCSAHRoq6eAYCA"
};
var SDP_INT = 0;
var SDP_NEG = 1;
var SDP_FLOAT = 2;
var SDP_DOUBLE = 3;
var SDP_STRING = 4;
var SDP_LIST = 5;
var SDP_MAP = 6;
var SDP_STRUCT = 7;
var SDP_END = 8;
var readVar = (buffer, position) => {
  let value = 0n;
  let shift = 0n;
  let index = position;
  for (; ; ) {
    if (index >= buffer.length) throw new MlbbError("truncated varint");
    const byte = buffer[index++];
    value |= BigInt(byte & 127) << shift;
    if (!(byte & 128)) break;
    shift += 7n;
    if (shift > 70n) throw new MlbbError("varint too long");
  }
  return { value, next: index };
};
var writeVar = (value) => {
  let rest = BigInt(value);
  const bytes = [];
  do {
    let byte = Number(rest & 0x7fn);
    rest >>= 7n;
    if (rest !== 0n) byte |= 128;
    bytes.push(byte);
  } while (rest !== 0n);
  return Buffer.from(bytes);
};
var readSdpHead = (buffer, position) => {
  const byte = buffer[position++];
  const type = byte >> 4;
  let tag = byte & 15;
  if (tag === 15) {
    const extended = readVar(buffer, position);
    tag = Number(extended.value);
    position = extended.next;
  }
  return { type, tag, next: position };
};
var decodeSdpNode = (buffer, position) => {
  const head = readSdpHead(buffer, position);
  const index = head.next;
  if (head.type === SDP_INT) {
    const value = readVar(buffer, index);
    return [{ tag: head.tag, type: SDP_INT, v: value.value }, value.next];
  }
  if (head.type === SDP_NEG) {
    const value = readVar(buffer, index);
    return [{ tag: head.tag, type: SDP_NEG, v: -value.value }, value.next];
  }
  if (head.type === SDP_FLOAT) {
    return [{ tag: head.tag, type: SDP_FLOAT, v: buffer.readFloatLE(index) }, index + 4];
  }
  if (head.type === SDP_DOUBLE) {
    return [{ tag: head.tag, type: SDP_DOUBLE, v: buffer.readDoubleLE(index) }, index + 8];
  }
  if (head.type === SDP_STRING) {
    const length = readVar(buffer, index);
    const size = Number(length.value);
    return [{ tag: head.tag, type: SDP_STRING, raw: Buffer.from(buffer.subarray(length.next, length.next + size)) }, length.next + size];
  }
  if (head.type === SDP_LIST) {
    const count = readVar(buffer, index);
    const items = [];
    let cursor = count.next;
    for (let i = 0n; i < count.value; i += 1n) {
      const [node, next] = decodeSdpNode(buffer, cursor);
      items.push(node);
      cursor = next;
    }
    return [{ tag: head.tag, type: SDP_LIST, items }, cursor];
  }
  if (head.type === SDP_MAP) {
    const count = readVar(buffer, index);
    const entries = [];
    let cursor = count.next;
    for (let i = 0n; i < count.value; i += 1n) {
      const [key, keyNext] = decodeSdpNode(buffer, cursor);
      const [value, valueNext] = decodeSdpNode(buffer, keyNext);
      entries.push([key, value]);
      cursor = valueNext;
    }
    return [{ tag: head.tag, type: SDP_MAP, entries }, cursor];
  }
  if (head.type === SDP_STRUCT) {
    const fields = [];
    let cursor = index;
    for (; ; ) {
      if (cursor >= buffer.length) throw new MlbbError("unclosed struct");
      if (buffer[cursor] >> 4 === SDP_END) {
        const closing = readSdpHead(buffer, cursor);
        cursor = closing.next;
        break;
      }
      const [node, next] = decodeSdpNode(buffer, cursor);
      fields.push(node);
      cursor = next;
    }
    return [{ tag: head.tag, type: SDP_STRUCT, fields }, cursor];
  }
  if (head.type === SDP_END) return [{ tag: head.tag, type: SDP_END }, index];
  throw new MlbbError(`unknown SDP type ${head.type}`);
};
var decodeSdp = (buffer) => {
  const nodes = [];
  let cursor = 0;
  while (cursor < buffer.length) {
    const [node, next] = decodeSdpNode(buffer, cursor);
    nodes.push(node);
    cursor = next;
  }
  return nodes;
};
var decodeLooseNode = (buffer, position) => {
  const head = readSdpHead(buffer, position);
  const index = head.next;
  if (head.type === SDP_INT || head.type === SDP_NEG || head.type >= 9 && head.type <= 14) {
    const value = readVar(buffer, index);
    return [{ tag: head.tag, type: head.type, v: value.value }, value.next];
  }
  if (head.type === SDP_FLOAT) {
    return [{ tag: head.tag, type: SDP_FLOAT, v: buffer.readFloatLE(index) }, index + 4];
  }
  if (head.type === SDP_DOUBLE) {
    return [{ tag: head.tag, type: SDP_DOUBLE, v: buffer.readDoubleLE(index) }, index + 8];
  }
  if (head.type === SDP_STRING) {
    const length = readVar(buffer, index);
    const size = Number(length.value);
    return [{ tag: head.tag, type: SDP_STRING, raw: buffer.subarray(length.next, length.next + size) }, length.next + size];
  }
  if (head.type === SDP_LIST) {
    const count = readVar(buffer, index);
    const items = [];
    let cursor = count.next;
    for (let i = 0n; i < count.value && cursor < buffer.length; i += 1n) {
      const [node, next] = decodeLooseNode(buffer, cursor);
      items.push(node);
      cursor = next;
    }
    return [{ tag: head.tag, type: SDP_LIST, items }, cursor];
  }
  if (head.type === SDP_MAP) {
    const count = readVar(buffer, index);
    const entries = [];
    let cursor = count.next;
    for (let i = 0n; i < count.value && cursor < buffer.length; i += 1n) {
      const [key, keyNext] = decodeLooseNode(buffer, cursor);
      const [value, valueNext] = decodeLooseNode(buffer, keyNext);
      entries.push([key, value]);
      cursor = valueNext;
    }
    return [{ tag: head.tag, type: SDP_MAP, entries }, cursor];
  }
  if (head.type === SDP_STRUCT) {
    const fields = [];
    let cursor = index;
    while (cursor < buffer.length && buffer[cursor] >> 4 !== SDP_END) {
      const [node, next] = decodeLooseNode(buffer, cursor);
      fields.push(node);
      cursor = next;
    }
    if (cursor < buffer.length) cursor += 1;
    return [{ tag: head.tag, type: SDP_STRUCT, fields }, cursor];
  }
  return [{ tag: head.tag, type: head.type }, buffer.length];
};
var decodeLoose = (buffer) => {
  const nodes = [];
  let cursor = 0;
  while (cursor < buffer.length) {
    const [node, next] = decodeLooseNode(buffer, cursor);
    nodes.push(node);
    if (next <= cursor) break;
    cursor = next;
  }
  return nodes;
};
var decodeMatchDetails = (body) => {
  const root = sdpTag(decodeLoose(body), 0);
  if (!root || root.type !== SDP_STRUCT) return [];
  const list = sdpTag(root.fields || [], 2);
  if (!list || list.type !== SDP_LIST) return [];
  return (list.items || []).map((item) => {
    const fields = fieldsOf(item);
    const players = (sdpTag(fields, 1) || { items: [] }).items || [];
    return {
      battleId: sdpBig(fields, 3),
      duration: sdpInt(fields, 4),
      timestamp: sdpInt(fields, 0),
      players: players.map((player) => {
        const pf = fieldsOf(player);
        const heroId = sdpInt(pf, 2);
        return {
          heroId,
          hero: heroName(heroId),
          kills: sdpInt(pf, 3),
          deaths: sdpInt(pf, 4),
          assists: sdpInt(pf, 5),
          gold: sdpInt(pf, 7),
          camp: sdpInt(pf, 9),
          name: sdpText(pf, 13),
          roleId: sdpInt(pf, 14),
          zoneId: sdpInt(pf, 17),
          level: sdpInt(pf, 26),
          equipment: ((sdpTag(pf, 0) || {}).items || []).map((x) => Number(x.v))
        };
      })
    };
  });
};
var writeSdpHead = (tag, type) => {
  if (tag < 15) return Buffer.from([type << 4 | tag]);
  return Buffer.concat([Buffer.from([type << 4 | 15]), writeVar(tag)]);
};
var encodeSdpNode = (node) => {
  const head = writeSdpHead(node.tag, node.type);
  if (node.type === SDP_INT || node.type === SDP_NEG) {
    return Buffer.concat([head, writeVar(node.type === SDP_NEG ? -node.v : node.v)]);
  }
  if (node.type === SDP_FLOAT) {
    const body = Buffer.alloc(4);
    body.writeFloatLE(node.v);
    return Buffer.concat([head, body]);
  }
  if (node.type === SDP_DOUBLE) {
    const body = Buffer.alloc(8);
    body.writeDoubleLE(node.v);
    return Buffer.concat([head, body]);
  }
  if (node.type === SDP_STRING) {
    return Buffer.concat([head, writeVar(node.raw.length), node.raw]);
  }
  if (node.type === SDP_LIST) {
    return Buffer.concat([head, writeVar(node.items.length), ...node.items.map(encodeSdpNode)]);
  }
  if (node.type === SDP_MAP) {
    const pairs = node.entries.flatMap(([key, value]) => [encodeSdpNode(key), encodeSdpNode(value)]);
    return Buffer.concat([head, writeVar(node.entries.length), ...pairs]);
  }
  if (node.type === SDP_STRUCT) {
    return Buffer.concat([head, ...node.fields.map(encodeSdpNode), writeSdpHead(0, SDP_END)]);
  }
  if (node.type === SDP_END) return head;
  throw new MlbbError(`unknown SDP type ${node.type}`);
};
var encodeSdp = (nodes) => Buffer.concat(nodes.map(encodeSdpNode));
var sdpTag = (nodes, tag) => Array.isArray(nodes) ? nodes.find((node) => node.tag === tag) || null : null;
var sdpInt = (nodes, tag, fallback = 0) => {
  const field = sdpTag(nodes, tag);
  if (!field || field.type !== SDP_INT && field.type !== SDP_NEG) return fallback;
  return Number(field.v);
};
var sdpBig = (nodes, tag, fallback = "0") => {
  const field = sdpTag(nodes, tag);
  if (!field || field.type !== SDP_INT && field.type !== SDP_NEG) return fallback;
  return String(field.v);
};
var sdpText = (nodes, tag) => {
  const field = sdpTag(nodes, tag);
  if (!field || field.type !== SDP_STRING) return null;
  return field.raw.toString("utf8");
};
var setSdp = (nodes, tag, value) => {
  const field = sdpTag(nodes, tag);
  if (!field) throw new MlbbError(`template field ${tag} is missing`);
  if (typeof value === "string") {
    field.type = SDP_STRING;
    field.raw = Buffer.from(value, "utf8");
    delete field.v;
  } else {
    const big = BigInt(value);
    field.type = big < 0n ? SDP_NEG : SDP_INT;
    field.v = big < 0n ? -big : big;
    delete field.raw;
  }
  delete field.items;
  delete field.entries;
  delete field.fields;
  return nodes;
};
var sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
var authWrap = (inner) => {
  const payload = import_node_zlib.default.zstdCompressSync(inner);
  const head = Buffer.alloc(4);
  head.writeUInt16BE(4096, 0);
  head.writeUInt16BE(payload.length + 4, 2);
  return Buffer.concat([head, payload]);
};
var innerFrame = (opcode, seq, body) => {
  const head = Buffer.alloc(6);
  head.writeUInt32BE(opcode >>> 0, 0);
  head[4] = seq & 255;
  head[5] = 69;
  return Buffer.concat([head, writeVar(body.length - 1), body]);
};
var parseInner = (raw) => {
  const opcode = raw.readUInt32BE(0);
  for (let index = 4; index < Math.min(raw.length - 1, 24); index += 1) {
    if (raw[index] !== 69 && raw[index] !== 70) continue;
    const declared = readVar(raw, index + 1);
    const end = declared.next + Number(declared.value) + 1;
    if (end <= raw.length) return { opcode, body: raw.subarray(declared.next, end), consumed: end };
  }
  throw new MlbbError("cannot parse game auth frame");
};
var pushInnerFrames = (raw, push) => {
  let rest = raw;
  while (rest.length >= 7) {
    let frame = null;
    try {
      frame = parseInner(rest);
    } catch (error) {
      frame = null;
    }
    if (!frame) {
      const zf = readZoneFrame(rest);
      if (!zf) {
        if (process.env.MLBB_DEBUG) console.error("raw-frame len", rest.length, rest.toString("hex"));
        return;
      }
      push({ opcode: zf.opcode, body: zf.body });
      rest = rest.subarray(zf.length);
      continue;
    }
    push({ opcode: frame.opcode, body: frame.body });
    rest = rest.subarray(frame.consumed);
  }
};
var readZoneFrame = (buffer) => {
  if (buffer.length < 9) return null;
  const length = buffer.readUInt32BE(0);
  if (length < 9 || length > buffer.length) return null;
  const opcode = buffer.readUInt32BE(4);
  let position = 8;
  for (let attempt = 0; attempt < 3; attempt += 1) {
    try {
      position = readVar(buffer, position).next;
    } catch {
      return null;
    }
    if (position < length && (buffer[position] === 69 || buffer[position] === 70)) {
      const declared = readVar(buffer, position + 1);
      if (declared.next + Number(declared.value) + 1 === length) {
        return { length, opcode, body: buffer.subarray(declared.next, length) };
      }
    }
  }
  return { length, opcode, body: buffer.subarray(9, length) };
};
var zoneFrame = (opcode, seq, msgId, body, flag = 0) => {
  const head = Buffer.from([seq & 255]);
  const middle = flag ? Buffer.concat([Buffer.from([flag & 255]), writeVar(msgId)]) : writeVar(msgId);
  const payload = Buffer.concat([head, middle, Buffer.from([69]), writeVar(body.length - 1), body]);
  const outer = Buffer.alloc(8);
  outer.writeUInt32BE(payload.length + 8, 0);
  outer.writeUInt32BE(opcode >>> 0, 4);
  return Buffer.concat([outer, payload]);
};
var AuthLink = class {
  constructor(host, port, timeout) {
    this.host = host;
    this.port = port;
    this.timeout = timeout;
    this.buffer = Buffer.alloc(0);
    this.frames = [];
    this.waiters = [];
  }
  open() {
    return new Promise((resolve, reject) => {
      this.socket = import_node_net.default.connect({ host: this.host, port: this.port });
      this.socket.setNoDelay(true);
      this.socket.once("connect", resolve);
      this.socket.once("error", reject);
      this.socket.on("data", (chunk) => this.receive(chunk));
      this.socket.on("close", () => {
        while (this.waiters.length) this.waiters.shift().reject(new MlbbError("auth connection closed"));
      });
    });
  }
  receive(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    for (; ; ) {
      if (this.buffer.length >= 4 && this.buffer.readUInt16BE(0) === 4096) {
        const total = this.buffer.readUInt16BE(2);
        if (total < 4 || this.buffer.length < total) return;
        const raw = import_node_zlib.default.zstdDecompressSync(this.buffer.subarray(4, total));
        this.buffer = this.buffer.subarray(total);
        pushInnerFrames(raw, (frame) => this.push(frame));
        continue;
      }
      const plain = readZoneFrame(this.buffer);
      if (!plain) return;
      this.buffer = this.buffer.subarray(plain.length);
      this.push(plain);
    }
  }
  push(frame) {
    const waiter = this.waiters.shift();
    if (waiter) waiter.resolve(frame);
    else this.frames.push(frame);
  }
  read(timeout = this.timeout) {
    if (this.frames.length) return Promise.resolve(this.frames.shift());
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const index = this.waiters.findIndex((entry) => entry.resolve === resolve);
        if (index >= 0) this.waiters.splice(index, 1);
        reject(new MlbbError("auth server did not respond", { status: 408 }));
      }, timeout);
      this.waiters.push({ resolve: (frame) => {
        clearTimeout(timer);
        resolve(frame);
      }, reject });
    });
  }
  async expect(opcode, timeout = this.timeout) {
    const deadline = Date.now() + timeout;
    for (; ; ) {
      const left = deadline - Date.now();
      if (left <= 0) throw new MlbbError("auth server did not respond", { status: 408 });
      const frame = await this.read(left);
      if (frame.opcode === opcode) return frame;
    }
  }
  writeRaw(buffer) {
    this.socket.write(buffer);
  }
  close() {
    if (this.socket) this.socket.destroy();
  }
};
var GameLink = class {
  constructor(host, port, timeout) {
    this.host = host;
    this.port = port;
    this.timeout = timeout;
    this.buffer = Buffer.alloc(0);
    this.frames = [];
    this.waiters = [];
  }
  open() {
    return new Promise((resolve, reject) => {
      this.socket = import_node_net.default.connect({ host: this.host, port: this.port });
      this.socket.setNoDelay(true);
      this.socket.once("connect", resolve);
      this.socket.once("error", reject);
      this.socket.on("data", (chunk) => this.receive(chunk));
      this.socket.on("close", () => {
        while (this.waiters.length) this.waiters.shift().reject(new MlbbError("game connection closed"));
      });
    });
  }
  receive(chunk) {
    this.buffer = Buffer.concat([this.buffer, chunk]);
    for (; ; ) {
      if (this.buffer.length >= 4 && this.buffer.readUInt16BE(0) === 4096) {
        const total = this.buffer.readUInt16BE(2);
        if (total < 4 || this.buffer.length < total) return;
        const raw = import_node_zlib.default.zstdDecompressSync(this.buffer.subarray(4, total));
        this.buffer = this.buffer.subarray(total);
        pushInnerFrames(raw, (frame2) => this.push(frame2));
        continue;
      }
      const frame = readZoneFrame(this.buffer);
      if (!frame) return;
      this.buffer = this.buffer.subarray(frame.length);
      this.push(frame);
    }
  }
  push(frame) {
    const waiter = this.waiters.shift();
    if (waiter) waiter.resolve(frame);
    else this.frames.push(frame);
  }
  read(timeout = this.timeout) {
    if (this.frames.length) return Promise.resolve(this.frames.shift());
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        const index = this.waiters.findIndex((entry) => entry.resolve === resolve);
        if (index >= 0) this.waiters.splice(index, 1);
        reject(new MlbbError("game server did not respond", { status: 408 }));
      }, timeout);
      this.waiters.push({ resolve: (frame) => {
        clearTimeout(timer);
        resolve(frame);
      }, reject });
    });
  }
  async expect(opcode, timeout = this.timeout) {
    const deadline = Date.now() + timeout;
    for (; ; ) {
      const left = deadline - Date.now();
      if (left <= 0) throw new MlbbError(`game server did not answer opcode 0x${opcode.toString(16)}`, { status: 408 });
      const frame = await this.read(left);
      if (frame.opcode === opcode) return frame;
    }
  }
  writeRaw(buffer) {
    this.socket.write(buffer);
  }
  close() {
    if (this.socket) this.socket.destroy();
  }
};
var parseServerAddress = (value) => {
  const text = String(value || "").trim();
  const parts = text.split(":");
  const port = Number(parts[1]);
  return { host: parts[0] || text, port: Number.isSafeInteger(port) && port > 0 ? port : 30103 };
};
var fieldsOf = (node) => node && node.type === SDP_STRUCT && node.fields || [];
var sdpPlain = (node) => {
  if (!node) return null;
  if (node.type === SDP_INT || node.type === SDP_NEG) return String(node.v);
  if (node.type === SDP_FLOAT || node.type === SDP_DOUBLE) return Number(node.v);
  if (node.type === SDP_STRING) return node.raw.toString("utf8");
  if (node.type === SDP_LIST) return (node.items || []).map(sdpPlain);
  if (node.type === SDP_MAP) return (node.entries || []).map(([key, value]) => [sdpPlain(key), sdpPlain(value)]);
  if (node.type === SDP_STRUCT) {
    const out = {};
    for (const field of node.fields || []) out[field.tag] = sdpPlain(field);
    return out;
  }
  return null;
};
var sdpTagMap = (nodes) => {
  const out = {};
  for (const node of nodes || []) out[node.tag] = sdpPlain(node);
  return out;
};
var sdpTextList = (node) => (node && node.items || []).map((item) => item.type === SDP_STRING ? item.raw.toString("utf8") : String(sdpPlain(item)));
var isoFromSeconds = (seconds) => {
  const value = Number(seconds);
  return Number.isFinite(value) && value > 0 ? new Date(value * 1e3).toISOString() : null;
};
var formatWibFromSeconds = (seconds) => {
  const value = Number(seconds);
  if (!Number.isFinite(value) || value <= 0) return null;
  const d = new Date(value * 1e3 + 7 * 3600 * 1e3);
  const pad = (n) => String(n).padStart(2, "0");
  return `${d.getUTCFullYear()}-${pad(d.getUTCMonth() + 1)}-${pad(d.getUTCDate())} ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())}:${pad(d.getUTCSeconds())} WIB`;
};
var formatDurationText = (seconds) => {
  const total = Math.max(0, Math.floor(Number(seconds) || 0));
  const mins = Math.floor(total / 60);
  const secs = total % 60;
  return mins > 0 ? `${mins}m ${String(secs).padStart(2, "0")}s` : `${secs}s`;
};
var computeAccountAge = (startSeconds, nowMs = Date.now()) => {
  const value = Number(startSeconds);
  if (!Number.isFinite(value) || value <= 0) return null;
  const startMs = value * 1e3;
  if (startMs > nowMs) return { years: 0, days: 0, text: "0 Hari" };
  const start = new Date(startMs);
  const now = new Date(nowMs);
  let years = now.getUTCFullYear() - start.getUTCFullYear();
  const anniversary = new Date(startMs);
  anniversary.setUTCFullYear(start.getUTCFullYear() + years);
  if (anniversary.getTime() > nowMs) {
    years -= 1;
    anniversary.setUTCFullYear(start.getUTCFullYear() + years);
  }
  const days = Math.max(0, Math.floor((nowMs - anniversary.getTime()) / 864e5));
  const parts = [];
  if (years > 0) parts.push(`${years} Tahun`);
  if (days > 0 || parts.length === 0) parts.push(`${days} Hari`);
  return { years, days, text: parts.join(" ") };
};
var normalizeHeroKey = (name) => String(name || "").toLowerCase().replace(/[^a-z0-9]/g, "");
var decodeSkinId = (skinId) => {
  const id = Number(skinId);
  if (!Number.isSafeInteger(id) || id <= 0) return null;
  if (id >= 6e7 && id < 7e7) {
    const baseSkinId = Math.floor((id - 6e7) / 10);
    const variant = (id - 6e7) % 10;
    const base = decodeSkinId(baseSkinId);
    if (base) return { ...base, skinId: id, baseSkinId, isPainted: true, variant };
  }
  if (id >= 6e5 && id < 7e5) {
    const baseSkinId = Math.floor((id - 6e5) / 10);
    const variant = (id - 6e5) % 10;
    const base = decodeSkinId(baseSkinId);
    if (base) return { ...base, skinId: id, baseSkinId, isPainted: true, variant };
  }
  if (id >= 1e5 && id < 6e5) {
    const rem = id - 1e5;
    return { skinId: id, heroId: Math.floor(rem / 100), skinIndex: rem % 100, catalogId: String(id), isPainted: false, variant: null };
  }
  if (id >= 1e3 && id < 1e4) {
    const rem = id - 1e3;
    return { skinId: id, heroId: Math.floor(rem / 10), skinIndex: rem % 10, catalogId: String(rem).padStart(3, "0"), isPainted: false, variant: null };
  }
  return { skinId: id, heroId: null, skinIndex: null, catalogId: String(id), isPainted: false, variant: null };
};
var decodeSkinRecords = (node) => (node && node.items || []).map((item) => {
  const fields = fieldsOf(item);
  const obtainedAt = sdpInt(fields, 4);
  const expireAt = sdpInt(fields, 1);
  return {
    skinId: sdpInt(fields, 0),
    obtainedAt: obtainedAt > 0 ? obtainedAt : null,
    obtainedAtIso: isoFromSeconds(obtainedAt),
    obtainedAtWib: formatWibFromSeconds(obtainedAt),
    isTrial: expireAt > 0,
    expiresAt: expireAt > 0 ? expireAt : null,
    expiresAtIso: isoFromSeconds(expireAt),
    expiresAtWib: formatWibFromSeconds(expireAt)
  };
});
var decodeAccountAge = (fields, skinRecords) => {
  let pre2019SkinCount = 0;
  let firstSkinSec = null;
  let firstSkinId = null;
  for (const rec of skinRecords) {
    if (rec.obtainedAt && rec.obtainedAt >= 1451606400) {
      if (firstSkinSec === null || rec.obtainedAt < firstSkinSec) {
        firstSkinSec = rec.obtainedAt;
        firstSkinId = rec.skinId;
      }
    } else if (!rec.isTrial) {
      pre2019SkinCount += 1;
    }
  }
  let earliestMilestoneSec = null;
  for (const item of (sdpTag(fields, 150) || {}).items || []) {
    const ts = sdpInt(fieldsOf(item), 3);
    if (ts >= 1451606400 && (earliestMilestoneSec === null || ts < earliestMilestoneSec)) earliestMilestoneSec = ts;
  }
  const candidates = [firstSkinSec, earliestMilestoneSec].filter((v) => v !== null);
  const earliestSec = candidates.length > 0 ? Math.min(...candidates) : null;
  const isOgPre2019 = pre2019SkinCount > 0;
  const earliestIso = isoFromSeconds(earliestSec);
  const earliestWib = formatWibFromSeconds(earliestSec);
  const age = computeAccountAge(earliestSec);
  let estimateNote;
  if (isOgPre2019) {
    estimateNote = `Akun OG (pra-Maret 2019, memiliki ${pre2019SkinCount} skin sebelum pencatatan timestamp dimulai; tanggal buat asli lebih tua dari firstSeenAt)`;
  } else if (firstSkinSec) {
    estimateNote = "Estimasi berdasarkan timestamp perolehan skin pertama (mendekati tanggal pembuatan akun)";
  } else {
    estimateNote = "Tanggal pembuatan akun tidak tersedia di protokol Moonton";
  }
  return {
    firstSeenAt: earliestIso,
    createdAtGuess: earliestIso,
    registeredAt: earliestIso,
    registeredAtWib: earliestWib,
    accountAge: {
      years: age ? age.years : null,
      days: age ? age.days : null,
      text: age ? age.text : null,
      isOgPre2019,
      pre2019SkinCount,
      firstSkinId,
      firstSkinAt: isoFromSeconds(firstSkinSec),
      firstSkinAtWib: formatWibFromSeconds(firstSkinSec),
      earliestMilestoneAt: isoFromSeconds(earliestMilestoneSec),
      earliestRecordedAt: earliestIso,
      note: estimateNote
    }
  };
};
var decodeStreetTitle = (node) => {
  const fields = fieldsOf(node);
  if (!fields.length) return null;
  const parts = sdpTextList(sdpTag(fields, 3));
  if (!parts.length) return null;
  const rawRegion = String(parts[0] || "").trim();
  const regionSegments = rawRegion.split("|").map((s) => s.trim()).filter(Boolean);
  const region = regionSegments[regionSegments.length - 1] || rawRegion || null;
  const rank = Number(parts[1]) || null;
  const heroId = Number(parts[2]) || null;
  if (!region && !heroId) return null;
  return {
    id: sdpInt(fields, 0) || null,
    seasonId: sdpInt(fields, 1) || null,
    expiresAt: sdpInt(fields, 2) || null,
    region,
    rank,
    heroId,
    heroName: null,
    label: region && rank ? `${region} No.${rank}` : region || null,
    raw: parts
  };
};
var GMS_IMG_BASE = "https://akmweb.youngjoygame.com/web/gms/image/";
var LANE_STYLE_DEFS = {
  1: { id: 1, key: "exp", lane: "EXP Lane", title: "Titan", icon: `${GMS_IMG_BASE}6a246099f7eb83a8856306d8b4c84fc2.svg` },
  2: { id: 2, key: "mid", lane: "Mid Lane", title: "Archmage", icon: `${GMS_IMG_BASE}facab1eacb218d767b5acb80304bfafd.svg` },
  3: { id: 3, key: "roam", lane: "Roam", title: "Guardian", icon: `${GMS_IMG_BASE}a3dbb075b4d8186c29f02f7d47da236a.svg` },
  4: { id: 4, key: "jungle", lane: "Jungle", title: "Slayer", icon: `${GMS_IMG_BASE}de611167c7310681135f0b4198137bfa.svg` },
  5: { id: 5, key: "gold", lane: "Gold Lane", title: "Deadeye", icon: `${GMS_IMG_BASE}91f817c656908a83c2e24eecb3b70986.svg` },
  6: { id: 6, key: "flex", lane: "All Lanes", title: "Paragon", icon: null }
};
var decodeLaneMastery = (node) => {
  if (!node || node.type !== SDP_STRUCT) return null;
  const listNode = sdpTag(node.fields || [], 0);
  const rawItems = listNode && listNode.items || [];
  if (rawItems.length === 0) return null;
  const styles = [];
  for (const item of rawItems) {
    const f = fieldsOf(item);
    const id = sdpInt(f, 0);
    const level = sdpInt(f, 1);
    const points = sdpInt(f, 4);
    const def = LANE_STYLE_DEFS[id];
    if (!def || level <= 0) continue;
    styles.push({
      id: def.id,
      key: def.key,
      lane: def.lane,
      title: def.title,
      level,
      points,
      fullName: `${def.title} Level ${level}`,
      icon: def.icon
    });
  }
  if (styles.length === 0) return null;
  styles.sort((a, b) => b.level - a.level || b.points - a.points || a.id - b.id);
  return { primary: styles[0], styles, totalPoints: styles.reduce((sum, s) => sum + s.points, 0) };
};
var decodeShowcase = (node) => {
  const fields = fieldsOf(node);
  if (!fields.length) return null;
  const heroId = sdpInt(fields, 0);
  const skinId = sdpInt(fields, 1);
  return heroId || skinId ? { heroId: heroId || null, skinId: skinId || null } : null;
};
var decodeEmblems = (node) => {
  const emblems = [];
  for (const [ek, ev] of node && node.entries || []) {
    const id = sdpInt([ek], 0);
    const level = sdpInt([ev], 0);
    if (id > 0 && level > 0) emblems.push({ id, level });
  }
  return emblems;
};
var COLLECTION_QUALITY = { 1: "common", 2: "exceptional", 3: "deluxe", 4: "exquisite", 5: "grand", 6: "legend" };
var decodeCollection = (node) => {
  if (!node || node.type !== SDP_STRUCT) return null;
  const fields = node.fields || [];
  const qualities = {};
  for (const [key, value] of (sdpTag(fields, 4) || {}).entries || []) {
    const name = COLLECTION_QUALITY[sdpInt([key], 0)];
    if (name) qualities[name] = sdpInt([value], 0);
  }
  const skinLevel = sdpInt(fields, 0);
  const skinPoints = sdpInt(fields, 1);
  const totalLevel = sdpInt(fields, 9) || skinLevel;
  const totalPoints = sdpInt(fields, 10) || skinPoints;
  let sacredStatues = 0;
  for (const [key, value] of (sdpTag(fields, 6) || {}).entries || []) {
    if (sdpInt([key], 0) === 0) {
      sacredStatues = sdpInt([value], 0);
      break;
    }
  }
  const featuredSkinIds = [];
  for (const [key, value] of (sdpTag(fields, 5) || {}).entries || []) {
    const slot = sdpInt([key], 0);
    const skinId = sdpInt(fieldsOf(value), 0);
    if (skinId > 0) featuredSkinIds.push({ slot, skinId });
  }
  featuredSkinIds.sort((a, b) => a.slot - b.slot);
  const showcaseSkinIds = [];
  for (const [key, value] of (sdpTag(fields, 13) || {}).entries || []) {
    const slot = sdpInt([key], 0);
    const vf = fieldsOf(value);
    const itemType = sdpInt(vf, 0);
    const skinId = sdpInt(vf, 1);
    if (itemType === 0 && skinId >= 1e3) showcaseSkinIds.push({ slot, skinId });
  }
  showcaseSkinIds.sort((a, b) => a.slot - b.slot);
  return {
    level: sdpInt(fields, 0),
    points: sdpInt(fields, 1),
    nextLevelPoints: sdpInt(fields, 10),
    qualities,
    maxedQualities: sdpInt(fields, 8),
    season: sdpInt(fields, 9),
    totalLevel,
    totalPoints,
    tier: collectionTierOf(totalLevel),
    skinLevel,
    skinPoints,
    skinTier: collectionTierOf(skinLevel),
    sacredStatues,
    featuredSkinIds,
    showcaseSkinIds
  };
};
var decodeAffinity = (node) => (node && node.items || []).map((item) => {
  const fields = fieldsOf(item);
  return {
    roleId: sdpBig(fields, 0),
    zoneId: sdpInt(fields, 1),
    name: sdpText(fields, 2),
    level: sdpInt(fields, 3),
    relation: sdpInt(fields, 6) === 1 ? "partner" : "sibling",
    value: sdpInt(fields, 7)
  };
});
var decodeVisitors = (node) => (node && node.items || []).map((item) => {
  const fields = fieldsOf(item);
  return {
    roleId: sdpBig(fields, 0),
    zoneId: sdpInt(fields, 1),
    facePath: sdpText(fields, 2),
    level: sdpInt(fields, 3),
    faceId: sdpInt(fields, 4)
  };
});
var FACE_CDN = "https://akmpicture.youngjoygame.com/";
var avatarUrl = (facePath) => {
  const path2 = String(facePath || "").trim().replace(/^\/+/, "");
  if (/^https?:\/\//i.test(path2)) return path2;
  if (path2) return FACE_CDN + (path2.startsWith("dist/") ? path2 : `dist/face/${path2}`);
  return null;
};
var SEASON_STYLES = {
  1: { name: "Titan", lane: "EXP", role: "EXP Laner" },
  2: { name: "Archmage", lane: "Mid", role: "Mid Laner" },
  3: { name: "Guardian", lane: "Roam", role: "Roamer" },
  4: { name: "Slayer", lane: "Jungle", role: "Jungler" },
  5: { name: "Deadeye", lane: "Gold", role: "Gold Laner" },
  6: { name: "Master of All", lane: "Flex", role: "All Roles" }
};
var seasonStyle = (styleId, level) => {
  const style = SEASON_STYLES[styleId];
  if (!style || !Number.isInteger(level) || level < 0 || level > 9) return null;
  return { styleId, name: style.name, level, lane: style.lane, role: style.role, displayName: `${style.name} Lv.${level}` };
};
var decodeSeasonAchievement = (fields) => {
  const boardId = sdpInt(fields, 131, null);
  const deadline = sdpInt(fields, 132, null);
  const styleId = boardId > 0 ? Math.floor(boardId / 1e3) : 0;
  const level = boardId > 0 ? boardId % 1e3 : 0;
  const style = level > 0 ? seasonStyle(styleId, level) : null;
  const show = sdpTag(fields, 134);
  return {
    boardId,
    deadline,
    equipped: style ? { boardId, ...style, deadline } : null,
    styles: show ? ((sdpTag(fieldsOf(show), 0) || {}).items || []).map((item) => {
      const sf = fieldsOf(item);
      const id = sdpInt(sf, 0);
      const lv = sdpInt(sf, 1);
      const rank = fieldsOf(sdpTag(sf, 2));
      return {
        ...seasonStyle(id, lv) || { styleId: id, name: null, level: lv, lane: null, role: null, displayName: null },
        points: sdpInt(sf, 4),
        globalRank: rank.length ? sdpInt(rank, 0) : null,
        topRate: rank.length ? sdpInt(rank, 1) : null,
        topAchievements: ((sdpTag(sf, 3) || {}).items || []).map((entry) => ({
          achievementId: sdpInt(fieldsOf(entry), 0),
          topRate: sdpInt(fieldsOf(entry), 1)
        }))
      };
    }) : null
  };
};
var decodeProfile = (fields) => {
  const level = sdpInt(fields, 3);
  const celestialLevel = level > 30 ? level - 30 : 0;
  const rankLevel = sdpInt(fields, 6);
  const rank = rankOf(rankLevel);
  const highestRankLevel = sdpInt(fields, 15);
  const highestRank = rankOf(highestRankLevel);
  const peakRankLevel = Math.max(rankLevel || 0, highestRankLevel || 0);
  const faceId = sdpInt(fields, 4);
  const frameId = sdpInt(fields, 13);
  const facePath = sdpText(fields, 14);
  const avatar = avatarUrl(facePath);
  const title = sdpText(fields, 17);
  const tag = sdpText(fields, 18);
  const teamId = sdpBig(fields, 34);
  const skinRecords = decodeSkinRecords(sdpTag(fields, 92));
  const ageMeta = decodeAccountAge(fields, skinRecords);
  const showcase = decodeShowcase(sdpTag(fields, 95));
  const laneMastery = decodeLaneMastery(sdpTag(fields, 134));
  const emblems = decodeEmblems(sdpTag(fields, 48));
  const streetTitle = decodeStreetTitle(sdpTag(fields, 40));
  const hasSquad = Boolean(title || tag || teamId && teamId !== "0");
  return {
    roleId: sdpInt(fields, 0),
    zoneId: sdpInt(fields, 1),
    name: sdpText(fields, 2),
    level,
    celestialLevel,
    faceId,
    frameId: frameId || null,
    nationality: sdpInt(fields, 5),
    rankLevel,
    rank,
    rankPoints: rank ? rank.rankPoints : null,
    highestRankLevel,
    highestRankPoints: peakRankLevel,
    highestMythicStars: mythicStarsOf(highestRankLevel),
    highestRank,
    totalMythicStars: sdpInt(fields, 148),
    firstSeenAt: ageMeta.firstSeenAt,
    createdAtGuess: ageMeta.createdAtGuess,
    registeredAt: ageMeta.registeredAt,
    registeredAtWib: ageMeta.registeredAtWib,
    accountAge: ageMeta.accountAge,
    lastLogin: null,
    lastLoginAt: null,
    starVipExpireTime: sdpInt(fields, 21),
    starVipExpireAt: isoFromSeconds(sdpInt(fields, 21)),
    facePath,
    avatarUrl: avatar,
    avatar,
    signature: sdpText(fields, 19),
    creditScore: sdpInt(fields, 20),
    faceBorderId: sdpInt(fields, 13),
    gender: sdpInt(fields, 16),
    status: sdpInt(fields, 15),
    certified: sdpInt(fields, 33) === 1,
    nameDisplay: { title, tag },
    squad: hasSquad ? { id: teamId && teamId !== "0" ? teamId : null, name: title, tag } : null,
    achievementScore: sdpInt(fieldsOf(sdpTag(fields, 129)), 0),
    totalMatches: sdpInt(fields, 22),
    battleLikes: sdpInt(fields, 24),
    following: null,
    followers: sdpInt(fields, 23),
    popularity: sdpInt(fields, 77),
    profileLikes: 0,
    streamTitle: null,
    crestLevel: sdpInt(fields, 25),
    likes: sdpInt(fields, 148),
    livePopularity: sdpInt(fields, 77),
    watcherNum: null,
    legendCount: sdpInt(fields, 75),
    heroCount: sdpInt(fields, 9),
    skinCount: sdpInt(fields, 10),
    pvpRank: sdpInt(fields, 11),
    clientVersion: sdpText(fields, 12),
    teamId,
    team: { id: teamId, name: title, tag },
    title: sdpPlain(sdpTag(fields, 40)),
    streetTitle,
    showcase,
    mcl: {
      weekly: null,
      season: null
    },
    recentPurchases: {
      heroes: ((sdpTag(fields, 28) || {}).items || []).map((item) => sdpInt([item], 0)),
      skins: ((sdpTag(fields, 29) || {}).items || []).map((item) => sdpInt([item], 0))
    },
    location: sdpTextList(sdpTag(fields, 74)),
    countryCode: sdpText(fields, 136),
    skins: skinRecords.map((item) => item.skinId),
    skinRecords,
    collection: decodeCollection(sdpTag(fields, 118)),
    laneMastery,
    emblem: sdpPlain(sdpTag(fields, 134)),
    emblems,
    seasonAchievement: decodeSeasonAchievement(fields),
    visitors: decodeVisitors(sdpTag(fields, 27)),
    affinity: decodeAffinity(sdpTag(fields, 82)),
    tags: sdpTagMap(fields)
  };
};
var decodePlayerBase = (fields) => {
  const level = sdpInt(fields, 3);
  const celestialLevel = level > 30 ? level - 30 : 0;
  const rankLevel = sdpInt(fields, 6);
  const rank = rankOf(rankLevel);
  const highestRankLevel = sdpInt(fields, 17);
  const peakRankLevel = Math.max(rankLevel || 0, highestRankLevel || 0);
  const lastLogin = sdpInt(fields, 7, null);
  const faceId = sdpInt(fields, 4);
  const frameId = sdpInt(fields, 13);
  const facePath = sdpText(fields, 14);
  const avatar = avatarUrl(facePath);
  const title = sdpText(fields, 40);
  const tag = sdpText(fields, 41);
  const teamId = sdpBig(fields, 43);
  const skinRecords = decodeSkinRecords(sdpTag(fields, 92));
  const ageMeta = decodeAccountAge(fields, skinRecords);
  const showcase = decodeShowcase(sdpTag(fields, 95));
  const hasSquad = Boolean(title || tag || teamId && teamId !== "0");
  return {
    roleId: sdpInt(fields, 0),
    zoneId: sdpInt(fields, 1),
    name: sdpText(fields, 2),
    level,
    celestialLevel,
    faceId,
    frameId: frameId || null,
    nationality: sdpInt(fields, 5),
    rankLevel,
    rank,
    rankPoints: rank ? rank.rankPoints : null,
    highestRankLevel,
    highestRankPoints: peakRankLevel,
    highestMythicStars: mythicStarsOf(highestRankLevel),
    highestRank: rankOf(peakRankLevel),
    totalMythicStars: sdpInt(fields, 148),
    firstSeenAt: ageMeta.firstSeenAt,
    createdAtGuess: ageMeta.createdAtGuess,
    registeredAt: ageMeta.registeredAt,
    registeredAtWib: ageMeta.registeredAtWib,
    accountAge: ageMeta.accountAge,
    lastLogin,
    lastLoginAt: isoFromSeconds(lastLogin),
    lastLoginAtWib: formatWibFromSeconds(lastLogin),
    faceBorderId: sdpInt(fields, 13),
    facePath,
    avatarUrl: avatar,
    avatar,
    signature: sdpText(fields, 46),
    creditScore: null,
    gender: sdpInt(fields, 18),
    status: sdpInt(fields, 15),
    certified: sdpInt(fields, 42) === 1,
    nameDisplay: { title, tag },
    squad: hasSquad ? { id: teamId && teamId !== "0" ? teamId : null, name: title, tag } : null,
    achievementScore: sdpInt(fields, 8),
    totalMatches: null,
    battleLikes: null,
    following: null,
    followers: null,
    popularity: sdpInt(fields, 77),
    likes: null,
    profileLikes: 0,
    streamTitle: null,
    liveFans: sdpInt(fields, 37),
    livePopularity: sdpInt(fields, 36),
    watcherNum: sdpInt(fields, 38),
    heroCount: sdpInt(fields, 9),
    skinCount: sdpInt(fields, 10),
    pvpRank: sdpInt(fields, 11),
    clientVersion: sdpText(fields, 12),
    teamId,
    team: { id: teamId, name: title, tag },
    title: sdpPlain(sdpTag(fields, 51)),
    streetTitle: decodeStreetTitle(sdpTag(fields, 51)),
    showcase,
    mcl: { weekly: null, season: null },
    location: sdpTextList(sdpTag(fields, 74)),
    countryCode: sdpText(fields, 136),
    skins: skinRecords.map((item) => item.skinId),
    skinRecords,
    collection: decodeCollection(sdpTag(fields, 96)),
    laneMastery: decodeLaneMastery(sdpTag(fields, 134)),
    emblem: sdpPlain(sdpTag(fields, 134)),
    emblems: decodeEmblems(sdpTag(fields, 48)),
    seasonAchievement: decodeSeasonAchievement(fields),
    visitors: decodeVisitors(sdpTag(fields, 49)),
    affinity: decodeAffinity(sdpTag(fields, 82)),
    tags: sdpTagMap(fields)
  };
};
var decodeHeroDatas = (nodes) => (nodes || []).map((item) => {
  const fields = fieldsOf(item);
  const heroId = sdpInt(fields, 0);
  const matches = sdpInt(fields, 1);
  const wins = sdpInt(fields, 2);
  const skinId = sdpInt(fields, 3);
  const powerFields = fieldsOf(sdpTag(fields, 5));
  const maxHeroPower = powerFields.length ? sdpInt(powerFields, 0) : null;
  const currentHeroPower = powerFields.length ? sdpInt(powerFields, 1) : null;
  return {
    heroId,
    hero: heroName(heroId),
    matches,
    wins,
    losses: Math.max(0, matches - wins),
    winRate: matches > 0 ? Number((wins / matches * 100).toFixed(2)) : 0,
    skinId,
    skin: skinNameFor(skinId, heroId),
    skinSource: sdpInt(fields, 4),
    ...maxHeroPower ? { maxHeroPower } : {},
    ...currentHeroPower ? { currentHeroPower } : {}
  };
});
var decodeRecordDetail = (fields) => {
  const equipment = ((sdpTag(fields, 4) || {}).items || []).map((item) => {
    if (item && (item.type === SDP_INT || item.type === SDP_NEG)) return Number(item.v);
    return sdpInt(fieldsOf(item), 0);
  }).filter((id) => Number.isFinite(id) && id > 0);
  const rankBeforeLevel = sdpInt(fields, 60);
  const rankAfterLevel = sdpInt(fields, 61);
  const heroId = sdpInt(fields, 3);
  return {
    camp: sdpInt(fields, 1),
    position: sdpInt(fields, 2),
    heroId,
    hero: heroName(heroId),
    equipment,
    kills: sdpInt(fields, 5),
    deaths: sdpInt(fields, 6),
    assists: sdpInt(fields, 7),
    money: sdpInt(fields, 8),
    maxKillNoDeath: sdpInt(fields, 9),
    monsters: sdpInt(fields, 11),
    heroDamage: sdpInt(fields, 12),
    towerDamage: sdpInt(fields, 13),
    takenDamage: sdpInt(fields, 31),
    heroLevel: sdpInt(fields, 25),
    rankBefore: rankBeforeLevel > 0 ? rankOf(rankBeforeLevel) : null,
    rankAfter: rankAfterLevel > 0 ? rankOf(rankAfterLevel) : null
  };
};
var decodeBattleRecord = (nodes) => (nodes || []).map((item) => {
  const fields = fieldsOf(item);
  const duration = sdpInt(fields, 1);
  const time = sdpInt(fields, 2);
  const winCamp = sdpInt(fields, 3);
  const pvpType = sdpInt(fields, 4);
  const detail = decodeRecordDetail(fieldsOf(sdpTag(fields, 7)));
  const won = winCamp > 0 && detail.camp > 0 ? detail.camp === winCamp : null;
  const kdaRatio = Number(((detail.kills + detail.assists) / Math.max(1, detail.deaths)).toFixed(2));
  return {
    battleId: sdpBig(fields, 0),
    duration,
    durationText: formatDurationText(duration),
    time,
    timeIso: isoFromSeconds(time),
    timeWib: formatWibFromSeconds(time),
    winCamp,
    pvpType,
    mode: PVP_MODE_NAMES[pvpType] ?? null,
    won,
    result: won === true ? "WIN" : won === false ? "LOSE" : "UNKNOWN",
    valid: sdpInt(fields, 6) === 1,
    kda: {
      kills: detail.kills,
      deaths: detail.deaths,
      assists: detail.assists,
      text: `${detail.kills}/${detail.deaths}/${detail.assists}`,
      ratio: kdaRatio
    },
    detail
  };
}).sort((a, b) => (b.time || 0) - (a.time || 0));
var decodeStatsByType = (field) => {
  const out = {};
  for (const [key, value] of field.entries || []) {
    const typeId = sdpInt([key], 0);
    const type = String(typeId);
    const vf = value.fields || [];
    const matches = sdpInt(vf, 0);
    const wins = sdpInt(vf, 1);
    const mode = PVP_MODE_NAMES[typeId] ?? null;
    const modeKey = mode || `mode_${typeId}`;
    const modeLabel = PVP_MODE_LABELS[typeId] || `Mode #${typeId}`;
    const totalKills = sdpInt(vf, 16);
    const totalAssists = sdpInt(vf, 17);
    const heroNode = sdpTag(vf, 30) || sdpTag(vf, 66);
    out[type] = {
      id: typeId,
      mode,
      modeKey,
      modeLabel,
      matches,
      wins,
      losses: Math.max(0, matches - wins),
      winRate: matches > 0 ? Number((wins / matches * 100).toFixed(2)) : 0,
      mvp: sdpInt(vf, 2),
      loseMvp: sdpInt(vf, 14),
      kills: {
        double: sdpInt(vf, 3),
        triple: sdpInt(vf, 4),
        quadra: sdpInt(vf, 5),
        penta: sdpInt(vf, 6),
        legendary: sdpInt(vf, 7),
        total: totalKills,
        assists: totalAssists
      },
      totalKills,
      totalAssists,
      avg: {
        kda: sdpInt(vf, 8) / 100,
        join: sdpInt(vf, 9) / 100,
        joinPercent: Number((sdpInt(vf, 9) / 10).toFixed(1)),
        money: sdpInt(vf, 10),
        damage: sdpInt(vf, 11),
        taken: sdpInt(vf, 12),
        tower: sdpInt(vf, 13),
        durability: sdpInt(vf, 15)
      },
      heroes: decodeHeroDatas((heroNode || {}).items)
    };
  }
  return out;
};
var summarizeModes = (byType) => {
  const modes = {};
  const modeList = [];
  for (const entry of Object.values(byType || {})) {
    if (!entry || entry.matches <= 0) continue;
    const summary = {
      id: entry.id,
      key: entry.modeKey,
      name: entry.modeLabel,
      matches: entry.matches,
      wins: entry.wins,
      losses: entry.losses,
      winRate: entry.winRate,
      mvp: entry.mvp,
      loseMvp: entry.loseMvp || 0,
      kills: entry.kills || null,
      totalKills: entry.totalKills || 0,
      totalAssists: entry.totalAssists || 0,
      avg: entry.avg
    };
    modes[entry.modeKey] = summary;
    modeList.push(summary);
  }
  modeList.sort((a, b) => {
    const pa = PVP_MODE_PRIORITY[a.id] ?? 99;
    const pb = PVP_MODE_PRIORITY[b.id] ?? 99;
    if (pa !== pb) return pa - pb;
    return b.matches - a.matches;
  });
  return { modes, modeList };
};
var decodeGameStats = (body, roleId, zoneId) => {
  const nodes = decodeSdp(body);
  const root = sdpTag(nodes, 0) || { fields: [] };
  const fields = root.fields || [];
  const base = sdpTag(fields, 19);
  const baseFields = base && base.fields ? base.fields : [];
  const s33 = fieldsOf(sdpTag(fields, 33));
  const total = sdpInt(fields, 0);
  const wins = sdpInt(fields, 1);
  const byType = decodeStatsByType(sdpTag(fields, 32) || { entries: [] });
  const { modes, modeList } = summarizeModes(byType);
  const heroPowerMap = /* @__PURE__ */ new Map();
  for (const modeId of ["2", "1", "4", ...Object.keys(byType)]) {
    const entry = byType[modeId];
    if (!entry || !Array.isArray(entry.heroes)) continue;
    for (const h of entry.heroes) {
      if (!h.heroId || !h.maxHeroPower && !h.currentHeroPower) continue;
      if (!heroPowerMap.has(h.heroId)) {
        heroPowerMap.set(h.heroId, {
          maxHeroPower: h.maxHeroPower || null,
          currentHeroPower: h.currentHeroPower || null
        });
      }
    }
  }
  const heroes = decodeHeroDatas((sdpTag(fields, 30) || {}).items).map((h) => {
    const pw = heroPowerMap.get(h.heroId);
    return pw ? {
      ...h,
      ...pw.maxHeroPower ? { maxHeroPower: pw.maxHeroPower } : {},
      ...pw.currentHeroPower ? { currentHeroPower: pw.currentHeroPower } : {}
    } : h;
  });
  const coreModes = [byType["1"], byType["2"], byType["4"]].filter(Boolean);
  const allEntries = Object.values(byType);
  const sumField = (list, fn) => list.reduce((acc, item) => acc + (fn(item) || 0), 0);
  const coreMatches = sumField(coreModes, (m) => m.matches);
  const coreWins = sumField(coreModes, (m) => m.wins);
  const allModes = {
    matches: coreMatches,
    wins: coreWins,
    losses: Math.max(0, coreMatches - coreWins),
    winRate: coreMatches > 0 ? Number((coreWins / coreMatches * 100).toFixed(2)) : 0,
    mvp: sumField(coreModes, (m) => m.mvp),
    loseMvp: sumField(coreModes, (m) => m.loseMvp),
    totalKills: sumField(allEntries, (m) => m.totalKills),
    totalAssists: sumField(allEntries, (m) => m.totalAssists),
    classicRankedKills: sumField([byType["1"], byType["2"]].filter(Boolean), (m) => m.totalKills),
    classicRankedAssists: sumField([byType["1"], byType["2"]].filter(Boolean), (m) => m.totalAssists),
    kills: {
      double: sumField(coreModes, (m) => m.kills?.double),
      triple: sumField(coreModes, (m) => m.kills?.triple),
      quadra: sumField(coreModes, (m) => m.kills?.quadra),
      penta: sumField(coreModes, (m) => m.kills?.penta),
      legendary: sumField(coreModes, (m) => m.kills?.legendary)
    }
  };
  const legendary = sdpInt(fields, 10);
  const seasonMaxRankId = sdpInt(fields, 24);
  const social = {
    gender: sdpInt(s33, 0) || sdpInt(baseFields, 18),
    followers: sdpInt(s33, 2),
    following: sdpInt(s33, 3),
    popularity: sdpInt(s33, 5) || sdpInt(fields, 51),
    streamTitle: sdpText(s33, 10),
    profileLikes: sdpInt(fields, 49)
  };
  return {
    roleId: sdpInt(fields, 17) || roleId,
    zoneId: sdpInt(fields, 18) || zoneId,
    name: sdpText(baseFields, 2),
    totalMatches: total,
    wins,
    losses: Math.max(0, total - wins),
    winRate: total > 0 ? Number((wins / total * 100).toFixed(2)) : 0,
    weekMatches: sdpInt(fields, 2),
    weekScore: sdpInt(fields, 3),
    reputation: sdpInt(fields, 4),
    mvp: sdpInt(fields, 5),
    totalMvp: allModes.mvp || sdpInt(fields, 5),
    loseMvp: sdpInt(fields, 23),
    totalLoseMvp: allModes.loseMvp || sdpInt(fields, 23),
    totalKills: allModes.totalKills,
    totalAssists: allModes.totalAssists,
    kills: {
      double: sdpInt(fields, 6),
      triple: sdpInt(fields, 7),
      quadra: sdpInt(fields, 8),
      penta: sdpInt(fields, 9),
      legendary,
      overFive: legendary
    },
    allModes,
    avg: {
      kda: sdpInt(fields, 11) / 100,
      join: sdpInt(fields, 12) / 100,
      joinPercent: Number((sdpInt(fields, 12) / 10).toFixed(1)),
      money: sdpInt(fields, 13),
      damage: sdpInt(fields, 14),
      taken: sdpInt(fields, 15),
      tower: sdpInt(fields, 16)
    },
    social,
    achievementScore: sdpInt(baseFields, 8),
    emblems: decodeEmblems(sdpTag(baseFields, 48)),
    seasonMaxRankId,
    seasonMaxRank: seasonMaxRankId > 0 ? rankOf(seasonMaxRankId) : null,
    displayAchieveId: sdpInt(fields, 20),
    beSupport: sdpInt(fields, 25),
    profile: { ...decodePlayerBase(baseFields), creditScore: sdpInt(fields, 4), totalMatches: total },
    heroes,
    matches: decodeBattleRecord((sdpTag(fields, 31) || {}).items),
    byType,
    modes,
    modeList,
    raw: nodes
  };
};
var GameSession = class {
  constructor(link, auth, options = {}) {
    this.link = link;
    this.auth = auth;
    this.timeout = options.timeout || 12e3;
    this.msgId = 0;
    this.seq = 0;
  }
  async request(opcode, expect, body, flag = 0, retries = 1) {
    let error = null;
    for (let attempt = 0; attempt <= retries; attempt += 1) {
      try {
        this.msgId += 1;
        this.seq = this.seq % 250 + 1;
        const frame = zoneFrame(opcode, flag ? 1 : this.seq, this.msgId, body, flag);
        if (process.env.MLBB_DEBUG) console.error("send", opcode.toString(16), "msg", this.msgId, "len", body.length, frame.toString("hex").slice(0, 70));
        this.link.writeRaw(frame);
        const reply = await this.link.expect(expect, this.timeout);
        if (process.env.MLBB_DEBUG) console.error("recv", expect.toString(16), reply.body.length, reply.body.toString("hex").slice(0, 40));
        return reply;
      } catch (cause) {
        error = cause;
        if (attempt < retries) await sleep(700);
      }
    }
    throw error;
  }
  async profile(roleId, zoneId) {
    const nodes = decodeSdp(Buffer.from(GAME_TEMPLATES.battleData, "base64"));
    setSdp(nodes[0].fields, 0, roleId);
    setSdp(nodes[0].fields, 1, zoneId);
    const frame = await this.request(GAME_OP_PROFILE, GAME_OP_PROFILE_SC, encodeSdp(nodes));
    const fields = decodeSdp(frame.body);
    const base = sdpTag(fields, 0) || { fields: [] };
    return { roleId, zoneId, ...decodeProfile(base.fields || []), raw: fields };
  }
  async stats(roleId, zoneId) {
    const nodes = decodeSdp(Buffer.from(GAME_TEMPLATES.battleData, "base64"));
    setSdp(nodes[0].fields, 0, roleId);
    setSdp(nodes[0].fields, 1, zoneId);
    const frame = await this.request(GAME_OP_STATS, GAME_OP_STATS_SC, encodeSdp(nodes), 1, 2);
    return decodeGameStats(frame.body, roleId, zoneId);
  }
  async history(roleId, zoneId) {
    const nodes = decodeSdp(Buffer.from(GAME_TEMPLATES.history, "base64"));
    setSdp(nodes[0].fields, 0, zoneId);
    setSdp(nodes[0].fields, 1, roleId);
    const frame = await this.request(GAME_OP_HISTORY, GAME_OP_HISTORY_SC, encodeSdp(nodes), 1, 1);
    const fields = decodeSdp(frame.body);
    const root = sdpTag(fields, 0) || { fields: [] };
    const list = sdpTag(root.fields || [], 2);
    if (!list || list.type !== SDP_LIST) return [];
    return (list.items || []).map((item) => sdpBig(fieldsOf(item), 0));
  }
  async matchDetails(roleId, zoneId, battleIds) {
    const ids = (battleIds || []).slice(0, 10);
    if (!ids.length) return [];
    const body = encodeSdp([{
      tag: 0,
      type: SDP_STRUCT,
      fields: [
        { tag: 0, type: SDP_INT, v: BigInt(zoneId) },
        { tag: 1, type: SDP_INT, v: BigInt(roleId) },
        { tag: 2, type: SDP_LIST, items: ids.map((id) => ({ tag: 0, type: SDP_INT, v: BigInt(id) })) }
      ]
    }]);
    const frame = await this.request(GAME_OP_MATCH_DETAIL, GAME_OP_MATCH_DETAIL_SC, body, 0, 0);
    return decodeMatchDetails(frame.body);
  }
  close() {
    this.link.close();
  }
};
var gameAuth = async (options = {}) => {
  const timeout = options.timeout || 12e3;
  const link = new AuthLink(options.authHost || GAME_AUTH_HOST, options.authPort || GAME_AUTH_PORT, timeout);
  await link.open();
  try {
    link.writeRaw(authWrap(Buffer.from(GAME_TEMPLATES.loginInner, "base64")));
    const authFrame = await link.expect(GAME_OP_AUTH_SC, timeout);
    const authRoot = sdpTag(decodeSdp(authFrame.body), 0) || { fields: [] };
    const authNodes = authRoot.fields || [];
    const account = sdpInt(authNodes, 0);
    const sessionKey = sdpText(authNodes, 1);
    const ip = sdpText(authNodes, 7);
    const zoneField = sdpTag(authNodes, 2);
    const zoneId = zoneField && zoneField.fields ? sdpInt(zoneField.fields, 0) : options.zoneId;
    if (!account || !sessionKey) throw new MlbbError("game auth did not return an account");
    const upgrade = decodeSdp(Buffer.from(GAME_TEMPLATES.checkUpgrade, "base64"));
    setSdp(upgrade[0].fields, 0, account);
    setSdp(upgrade[0].fields, 1, sessionKey);
    setSdp(upgrade[0].fields, 5, zoneId);
    setSdp(upgrade[0].fields, 10, ip);
    setSdp(upgrade[0].fields, 11, Math.floor(Date.now() / 1e3));
    link.writeRaw(authWrap(innerFrame(GAME_OP_UPGRADE, 1, encodeSdp(upgrade))));
    const upgradeFrame = await link.expect(GAME_OP_UPGRADE_SC, timeout);
    const upgradeNodes = (sdpTag(decodeSdp(upgradeFrame.body), 0) || { fields: [] }).fields || [];
    const server = sdpText(upgradeNodes, 1);
    if (!server) throw new MlbbError("game auth did not return a zone address");
    const address = parseServerAddress(server);
    const version = sdpText(upgradeNodes, 2) || GAME_VERSION;
    return { account, sessionKey, ip, zoneId, host: address.host, port: address.port, version };
  } finally {
    link.close();
  }
};
var authWithRetry = async (options = {}) => {
  const attempts = options.authAttempts ?? 3;
  const delay = options.authRetryDelay ?? 8e3;
  let lastError;
  for (let attempt = 1; attempt <= attempts; attempt += 1) {
    try {
      return await gameAuth(options);
    } catch (error) {
      lastError = error;
      if (attempt < attempts) await sleep(delay);
    }
  }
  throw lastError;
};
var guestLogin = async (options = {}) => {
  if (typeof import_node_zlib.default.zstdCompressSync !== "function") throw new MlbbError("Node 22+ is required for the game protocol");
  const auth = await authWithRetry(options);
  const link = new GameLink(auth.host, auth.port, options.timeout || 12e3);
  await link.open();
  const session = new GameSession(link, auth, options);
  try {
    const connect = decodeSdp(Buffer.from(GAME_TEMPLATES.netConnect, "base64"));
    setSdp(connect[0].fields, 0, auth.account);
    setSdp(connect[0].fields, 1, auth.sessionKey);
    setSdp(connect[0].fields, 2, auth.zoneId);
    setSdp(connect[0].fields, 4, auth.version);
    setSdp(connect[0].fields, 7, auth.ip);
    setSdp(connect[0].fields, 17, auth.version);
    const reply = await session.request(GAME_OP_CONNECT, GAME_OP_CONNECT_SC, encodeSdp(connect));
    const connectFields = (sdpTag(decodeSdp(reply.body), 0) || { fields: [] }).fields || [];
    const reconnectCode = sdpInt(connectFields, 1) || 0;
    if (reconnectCode !== 0 && reconnectCode !== 3600) {
      throw new MlbbError(`server menolak sesi (kode ${reconnectCode})`, { code: reconnectCode });
    }
    await sleep(options.roleDelay ?? 350);
    await session.request(GAME_OP_ROLE, GAME_OP_ROLE_SC, Buffer.from(GAME_TEMPLATES.roleInit, "base64"), 0, 2);
    return session;
  } catch (error) {
    link.close();
    throw error;
  }
};
var closeSession = (session) => {
  if (session && typeof session.close === "function") session.close();
};
var gameProfile = async (session, roleId, zoneId) => {
  if (!(session instanceof GameSession)) throw new MlbbError("pass a session from guestLogin()");
  const ids = parseTarget(roleId, zoneId);
  return session.profile(ids.roleId, ids.zoneId);
};
var gameStats = async (session, roleId, zoneId) => {
  if (!(session instanceof GameSession)) throw new MlbbError("pass a session from guestLogin()");
  const ids = parseTarget(roleId, zoneId);
  return session.stats(ids.roleId, ids.zoneId);
};
var gameHistory = async (session, roleId, zoneId) => {
  if (!(session instanceof GameSession)) throw new MlbbError("pass a session from guestLogin()");
  const ids = parseTarget(roleId, zoneId);
  return session.history(ids.roleId, ids.zoneId);
};
var playerStats = async (roleId, zoneId, options = {}) => {
  const ids = parseTarget(roleId, zoneId);
  const session = await guestLogin(options);
  try {
    return await session.stats(ids.roleId, ids.zoneId);
  } finally {
    session.close();
  }
};
var enrichProfile = (profile, stats) => {
  if (!profile) return;
  const base = stats && stats.profile;
  if (base && (profile.roleId !== base.roleId || profile.zoneId !== base.zoneId)) return;
  if (base && base.lastLogin > 0) {
    profile.lastLogin = base.lastLogin;
    profile.lastLoginAt = base.lastLoginAt;
    if (base.lastLoginAtWib) profile.lastLoginAtWib = base.lastLoginAtWib;
  }
  const soc = stats && stats.social;
  if (soc) {
    if (soc.following !== void 0 && soc.following !== null) profile.following = soc.following;
    if (soc.followers !== void 0 && soc.followers !== null && soc.followers > 0) profile.followers = soc.followers;
    if (!profile.popularity && soc.popularity) profile.popularity = soc.popularity;
    if (soc.profileLikes) profile.profileLikes = soc.profileLikes;
    if (soc.streamTitle) profile.streamTitle = soc.streamTitle;
    if (!profile.gender && soc.gender) profile.gender = soc.gender;
  }
  if (base) {
    if (profile.clientVersion == null && base.clientVersion) profile.clientVersion = base.clientVersion;
    if ((profile.watcherNum === null || profile.watcherNum === void 0 || profile.watcherNum === 0) && base.watcherNum) {
      profile.watcherNum = base.watcherNum;
    }
    if (!profile.achievementScore && base.achievementScore) profile.achievementScore = base.achievementScore;
  }
  if ((!Array.isArray(profile.emblems) || profile.emblems.length === 0) && Array.isArray(stats?.emblems) && stats.emblems.length > 0) {
    profile.emblems = stats.emblems;
  } else if ((!Array.isArray(profile.emblems) || profile.emblems.length === 0) && Array.isArray(base?.emblems) && base.emblems.length > 0) {
    profile.emblems = base.emblems;
  }
};
var fullStats = async (roleId, zoneId, options = {}) => {
  const ids = parseTarget(roleId, zoneId);
  const session = await guestLogin(options);
  try {
    const profile = await session.profile(ids.roleId, ids.zoneId);
    const stats = await session.stats(ids.roleId, ids.zoneId);
    const history = await session.history(ids.roleId, ids.zoneId);
    enrichProfile(profile, stats);
    return { profile, stats, history };
  } finally {
    session.close();
  }
};
var stalk = async (target, options = {}) => {
  const ids = parseTarget(target);
  const lang = options.lang || "id";
  const includeTopup = options.includeTopup !== false;
  const resolveHeroes = options.resolveHeroes !== false;
  const result = {
    roleId: ids.roleId,
    zoneId: ids.zoneId,
    found: false,
    status: "not_found",
    message: null,
    profile: null,
    stats: null,
    history: null,
    topup: null,
    errors: {}
  };
  const capture = async (key, task) => {
    try {
      result[key] = await task();
    } catch (error) {
      result.errors[key] = error.message;
    }
  };
  const heroMapPromise = resolveHeroes ? fetchHeroMap({ lang }).catch((err) => {
    result.errors.heroMap = err.message;
    return null;
  }) : Promise.resolve(null);
  const topupPromise = includeTopup ? capture("topup", () => fetchTopupStatus(ids.roleId, ids.zoneId, { lang, country: options.country || "ID", timeout: options.timeout || 12e3 })) : Promise.resolve();
  let game = null;
  try {
    game = await guestLogin(options);
    await capture("profile", () => game.profile(ids.roleId, ids.zoneId));
    await capture("stats", () => game.stats(ids.roleId, ids.zoneId));
    await capture("history", () => game.history(ids.roleId, ids.zoneId));
  } catch (error) {
    for (const key of ["profile", "stats", "history"]) {
      if (!result.errors[key]) result.errors[key] = error.message;
    }
  } finally {
    if (game) game.close();
  }
  const [heroMap] = await Promise.all([heroMapPromise, topupPromise]);
  enrichProfile(result.profile, result.stats);
  if (result.stats && heroMap) {
    enrichStats(result.stats, heroMap);
    await enrichGameStats(result.stats, { heroMap }).catch(() => {
    });
  }
  const gotAny = Boolean(result.profile || result.stats);
  result.found = gotAny;
  if (gotAny) {
    result.status = result.errors.profile || result.errors.stats ? "partial" : "ok";
    result.message = null;
  } else {
    result.status = "not_found";
    result.message = `Akun MLBB ${ids.roleId} (${ids.zoneId}) tidak ditemukan di server Moonton.`;
  }
  return result;
};
var HERO_NAMES = {
  1: "Miya",
  2: "Balmond",
  3: "Saber",
  4: "Alice",
  5: "Nana",
  6: "Tigreal",
  7: "Alucard",
  8: "Karina",
  9: "Akai",
  10: "Franco",
  11: "Bane",
  12: "Bruno",
  13: "Clint",
  14: "Rafaela",
  15: "Eudora",
  16: "Zilong",
  17: "Fanny",
  18: "Layla",
  19: "Minotaur",
  20: "Lolita",
  21: "Hayabusa",
  22: "Freya",
  23: "Gord",
  24: "Natalia",
  25: "Kagura",
  26: "Chou",
  27: "Sun",
  28: "Alpha",
  29: "Ruby",
  30: "Yin Sun Shin",
  31: "Moskov",
  32: "Johnson",
  33: "Cyclops",
  34: "Estes",
  35: "Hilda",
  36: "Aurora",
  37: "Lapu-Lapu",
  38: "Vexana",
  39: "Roger",
  40: "Karrie",
  41: "Gatotkaca",
  42: "Harley",
  43: "Irithel",
  44: "Grock",
  45: "Argus",
  46: "Odette",
  47: "Lancelot",
  48: "Diggie",
  49: "Hylos",
  50: "Zhask",
  51: "Helcurt",
  52: "Pharsa",
  53: "Lesley",
  54: "Jawhead",
  55: "Angela",
  56: "Gusion",
  57: "Valir",
  58: "Martis",
  59: "Uranus",
  60: "Hanabi",
  61: "Chang'e",
  62: "Kaja",
  63: "Selena",
  64: "Aldous",
  65: "Claude",
  66: "Vale",
  67: "Leomord",
  68: "Lunox",
  69: "Hanzo",
  70: "Belerick",
  71: "Kimmy",
  72: "Thamuz",
  73: "Harith",
  74: "Minsitthar",
  75: "Kadita",
  76: "Faramis",
  77: "Badang",
  78: "Khufra",
  79: "Granger",
  80: "Guinevere",
  81: "Esmeralda",
  82: "Terizla",
  83: "X.Borg",
  84: "Ling",
  85: "Dyrroth",
  86: "Lylia",
  87: "Baxia",
  88: "Masha",
  89: "Wanwan",
  90: "Silvanna",
  91: "Cecilion",
  92: "Carmilla",
  93: "Atlas",
  94: "Popol and Kupa",
  95: "Yu Zhong",
  96: "Luo Yi",
  97: "Benedetta",
  98: "Khaleed",
  99: "Barats",
  100: "Brody",
  101: "Yve",
  102: "Mathilda",
  103: "Paquito",
  104: "Gloo",
  105: "Beatrix",
  106: "Phoveus",
  107: "Natan",
  108: "Aulus",
  109: "Aamon",
  110: "Valentina",
  111: "Edith",
  112: "Floryn",
  113: "Yin",
  114: "Melissa",
  115: "Xavier",
  116: "Julian",
  117: "Fredrinn",
  118: "Joy",
  119: "Novaria",
  120: "Arlott",
  121: "Ixia",
  122: "Nolan",
  123: "Cici",
  124: "Chip",
  125: "Zhuxin",
  126: "Suyou",
  127: "Lukas",
  128: "Kalea",
  129: "Zetian",
  130: "Obsidia",
  131: "Sora",
  132: "Marcel",
  133: "Hirara",
  134: "Dori"
};
var heroName = (id) => HERO_NAMES[id] || `Hero ${id}`;
var SKIN_NAMES = {
  11: [1, "Moonlight Archer"],
  12: [1, "Burning Bow"],
  13: [1, "Christmas Carnival"],
  14: [1, "Captain Thorns"],
  15: [1, "Honor"],
  16: [1, "Modena Butterfly"],
  17: [1, "Sweet Fantasy"],
  18: [1, "Suzuhime"],
  19: [1, "Jungle Ranger"],
  21: [2, "Bloody Beast"],
  22: [2, "Power Source"],
  23: [2, "Ghoul's Fury"],
  24: [2, "Savage Hunter"],
  25: [2, "God Of Mountains"],
  26: [2, "Savage Pointguard"],
  27: [2, "Bioroid"],
  28: [2, "Infernal Warlord"],
  29: [2, "Razor Edge"],
  31: [3, "Wandering Sword"],
  32: [3, "Golden Flash"],
  33: [3, "Force Warrior"],
  34: [3, "Codename Storm"],
  35: [3, "Fullmetal Ronin"],
  36: [3, "s A B E R Regulator"],
  37: [3, "Onimaru"],
  38: [3, "Silver Edge"],
  39: [3, "Iron Hound"],
  41: [4, "Queen Of Blood"],
  42: [4, "Spirit Woman"],
  43: [4, "Wizardry Teacher"],
  44: [4, "Divine Owl"],
  45: [4, "Steam Glider"],
  46: [4, "Jade Empress"],
  47: [4, "Darknet Temptress"],
  48: [4, "Dreaming Monarch"],
  51: [5, "Sweet Leonin"],
  52: [5, "Clockwork Maid"],
  53: [5, "Graveyard Party"],
  54: [5, "Slumber Party"],
  55: [5, "Wind Fairy"],
  56: [5, "Mecha Baby"],
  57: [5, "Sundress"],
  58: [5, "Aqua Pura"],
  59: [5, "Cyclone Clash"],
  61: [6, "Warrior Of Dawn"],
  62: [6, "Dark Guardian"],
  63: [6, "Fallen Guard"],
  64: [6, "Wyrmslayer"],
  65: [6, "Lightborn Defender"],
  66: [6, "Steel Guardian"],
  67: [6, "Gold Baron"],
  68: [6, "Galactic Marshal"],
  69: [6, "Pasha Of Justice"],
  71: [7, "Demon Hunter"],
  72: [7, "Lone Hero"],
  73: [7, "Fiery Inferno"],
  74: [7, "Child Of The Fall"],
  75: [7, "Viscount"],
  76: [7, "Romantic Fantasy"],
  77: [7, "Obsidian Blade"],
  78: [7, "Empire Agent"],
  79: [7, "Lightborn Striker"],
  81: [8, "Shadow Blade"],
  82: [8, "Phantom Blade"],
  83: [8, "Christmas Carnival"],
  84: [8, "Black Pearl"],
  85: [8, "Spider Lily"],
  86: [8, "Doom Duelist"],
  87: [8, "Leona"],
  88: [8, "Gemini Halo"],
  89: [8, "Blood Moon"],
  91: [9, "Panda Warrior"],
  92: [9, "Summer Party"],
  93: [9, "Monk"],
  94: [9, "Akazonae Samurai"],
  95: [9, "Imperial Assassin"],
  96: [9, "Stream Recluse"],
  97: [9, "Street Enforcer"],
  98: [9, "Kung Fu Panda"],
  99: [9, "Pumpkin Brawler"],
  101: [10, "Frozen Warrior"],
  102: [10, "Masterchef"],
  103: [10, "Apocalypse"],
  104: [10, "Locomotive"],
  105: [10, "Wheatfield Nightmare"],
  106: [10, "Valhalla Ruler"],
  107: [10, "Blazing Axe"],
  108: [10, "Bone Crusher"],
  109: [10, "King Of Hell"],
  111: [11, "Frozen King"],
  112: [11, "Castle Master"],
  113: [11, "Deep Sea Monster"],
  114: [11, "Warlord"],
  115: [11, "Underworld Outlaw"],
  116: [11, "Soul Defiler"],
  117: [11, "Lord Of Scalding Seas"],
  121: [12, "The Protector"],
  122: [12, "Vanguard Elite"],
  123: [12, "Best Dj"],
  124: [12, "Street Football"],
  125: [12, "The Falcon"],
  126: [12, "Firebolt"],
  127: [12, "Street Hype"],
  128: [12, "Halo Striker"],
  129: [12, "Neymar Jr"],
  131: [13, "West Justice"],
  132: [13, "Sun'n Sand"],
  133: [13, "Guns And Roses"],
  134: [13, "Rock And Roll"],
  135: [13, "Badminton Champion"],
  136: [13, "Witch Hunter"],
  137: [13, "Shadow Omen"],
  138: [13, "Operator Cl"],
  139: [13, "Crimson Blast"],
  141: [14, "Wings Of Holiness"],
  142: [14, "Fertility Goddess"],
  143: [14, "Flower Fairy"],
  144: [14, "Biomedic"],
  145: [14, "s A B E R Savior"],
  146: [14, "Star Chaser"],
  147: [14, "Angelic Sonata"],
  148: [14, "Seraphic Selfie"],
  149: [14, "Bloom Of Abundance"],
  151: [15, "Lightning Weaver"],
  152: [15, "Flame Red Lips"],
  153: [15, "Christmas Carnival"],
  154: [15, "Emerald Enchantress"],
  155: [15, "Vivo Selfie Goddess"],
  156: [15, "Countess Scarlet"],
  157: [15, "Cosmic Voyage"],
  158: [15, "Atomic Pop Eudora"],
  161: [16, "Spear Of Dragon"],
  162: [16, "Elite Warrior"],
  163: [16, "Glorious General"],
  164: [16, "Eastern Warrior"],
  165: [16, "Blazing Lancer"],
  166: [16, "Changbanpo Commander"],
  167: [16, "Christmas Carnival"],
  168: [16, "Loyal Spear"],
  169: [16, "Summer Waves"],
  171: [17, "Blade Dancer"],
  172: [17, "Campus Youth"],
  173: [17, "Punk Princess"],
  174: [17, "Skylark"],
  175: [17, "Royal Cavalry"],
  176: [17, "Lifeguard"],
  177: [17, "Lightborn Ranger"],
  178: [17, "Christmas Carnival"],
  179: [17, "Imperial Warrior"],
  181: [18, "Energy Gunner"],
  182: [18, "Green Flash"],
  183: [18, "Bunny Babe"],
  184: [18, "Cannon And Roses"],
  185: [18, "Blue Spectre"],
  186: [18, "Classic Malefic Gunner"],
  187: [18, "s A B E R Breacher"],
  188: [18, "Blazing Gun"],
  189: [18, "Miss Hikari"],
  191: [19, "Son Of Minos"],
  192: [19, "Bursting Yama"],
  193: [19, "Orbiter"],
  194: [19, "Sacred Hammer"],
  195: [19, "Taurus"],
  196: [19, "Dreadnought"],
  197: [19, "Nether Overseer"],
  201: [20, "Steel Elf"],
  202: [20, "Soldier In Training"],
  203: [20, "Impish Trickster"],
  204: [20, "Lion Dance"],
  205: [20, "Special Op"],
  206: [20, "Genki Slam"],
  207: [20, "Starwatcher"],
  208: [20, "Astro Mallet"],
  209: [20, "Angelic Fan"],
  211: [21, "Crimson Shadow"],
  212: [21, "Spacetime Shadow"],
  213: [21, "Future Enforcer"],
  214: [21, "Sushi Master"],
  215: [21, "Experiment 21"],
  216: [21, "Shadow Of Obscurity"],
  217: [21, "Biological Weapon"],
  218: [21, "Shura"],
  219: [21, "Techie Ninja"],
  221: [22, "Valkyrie"],
  222: [22, "Dark Rose"],
  223: [22, "Dragon Hunter"],
  224: [22, "Beach Sweetheart"],
  225: [22, "War Angel"],
  226: [22, "Gladiator"],
  227: [22, "Christmas Carnival"],
  228: [22, "Raven Shogun"],
  229: [22, "s A B E R Manhunter"],
  231: [23, "Professor Of The Mystics"],
  232: [23, "Professor Of Hell"],
  233: [23, "Christmas Carnival"],
  234: [23, "Conqueror"],
  235: [23, "No 1 Controller"],
  236: [23, "New Baron"],
  237: [23, "Cyber Hacker"],
  238: [23, "Imperator Vitalis"],
  241: [24, "Bright Claw"],
  242: [24, "Glass Blade"],
  243: [24, "Phantom Dancer"],
  244: [24, "Deadly Mamba"],
  245: [24, "Midnight Raven"],
  246: [24, "Grim Strangler"],
  247: [24, "Cyber Spectre"],
  248: [24, "Warrioress Paragon"],
  249: [24, "Soul Huntress"],
  251: [25, "Onmyouji Master"],
  252: [25, "Flower Season"],
  253: [25, "Cherry Witch"],
  254: [25, "Summer Festival"],
  255: [25, "Dragon Maiden"],
  256: [25, "Rainy Walk"],
  257: [25, "Water Lily"],
  258: [25, "Exorcist Kagura"],
  259: [25, "Beyond The Clouds Kagura"],
  261: [26, "Kung Fu Boy"],
  262: [26, "Hip Hop Boy"],
  263: [26, "Dragon Boy"],
  264: [26, "King Of Muay Thai"],
  265: [26, "Furious Tiger"],
  266: [26, "Iori Yagami"],
  267: [26, "Go Ballistic"],
  268: [26, "Thunderfist"],
  269: [26, "s T U'n Chou"],
  271: [27, "Monkey King"],
  272: [27, "Battle Buddha"],
  273: [27, "Rock Star"],
  274: [27, "Street Legend"],
  275: [27, "Simian Curse"],
  276: [27, "Celestial Outlaw"],
  277: [27, "Spring Blessings"],
  278: [27, "Wicked Flames"],
  281: [28, "Blade Of Enmity"],
  282: [28, "Onimusha Commander"],
  283: [28, "Fierce Dragon"],
  284: [28, "Sea Gladiator"],
  285: [28, "Crimson Warrior"],
  286: [28, "General Void"],
  287: [28, "Star Enforcer"],
  288: [28, "Mecha King Perseus"],
  289: [28, "Revenant Of Roses"],
  291: [29, "Little Red Hood"],
  292: [29, "Cat Girl"],
  293: [29, "Hidden Orchid Butterfly"],
  294: [29, "Edelweiss"],
  295: [29, "Lady Zombie"],
  296: [29, "Pirate Parrot"],
  297: [29, "Prismatic Plume"],
  298: [29, "Mecha Maiden"],
  299: [29, "Soul Reaper"],
  301: [30, "Paenlong Legend"],
  302: [30, "Major General"],
  303: [30, "Apocalypse Agent"],
  304: [30, "Roguish Ranger"],
  305: [30, "Astral Wanderer"],
  306: [30, "Azure Sentry"],
  307: [30, "Fleet Warden"],
  308: [30, "Surging Torrent"],
  309: [30, "Wavebreaker"],
  311: [31, "Spear Of Quiescence"],
  312: [31, "Spear Of Bone Dragon"],
  313: [31, "Snake Eye Commander"],
  314: [31, "Yasha"],
  315: [31, "Javelin Champion"],
  316: [31, "Twilight Dragon"],
  317: [31, "Decapitator"],
  318: [31, "Blood Spear"],
  319: [31, "Doom Incarnate"],
  321: [32, "Wild Engine"],
  322: [32, "Fire Chief"],
  323: [32, "s A B E R Automata"],
  324: [32, "Jeepney Racer"],
  325: [32, "Wreck King"],
  326: [32, "Death Ride"],
  327: [32, "Optimus Prime"],
  328: [32, "Starblazer"],
  329: [32, "Sovereign Of Realms"],
  331: [33, "Starsoul Magician"],
  332: [33, "Exorcist"],
  333: [33, "Super Adventurer"],
  334: [33, "s A B E R Enforcer"],
  335: [33, "Deep Sea Rescuer"],
  336: [33, "Zombie Bambino"],
  337: [33, "Master Yoda"],
  338: [33, "Straw Doll"],
  339: [33, "Yokai Warlock"],
  341: [34, "Moon Elf King"],
  342: [34, "Holy Priest"],
  343: [34, "Galaxy Dominator"],
  344: [34, "White Crane"],
  345: [34, "Crow Bishop"],
  346: [34, "Rattan Dragon"],
  347: [34, "Blacklist International"],
  348: [34, "Arcane Magistrate"],
  349: [34, "Sparkle Estes"],
  351: [35, "Power Of Megalith"],
  352: [35, "Power Of Wildness"],
  353: [35, "Flower Of The Wastes"],
  354: [35, "Sacred Guard"],
  355: [35, "Aries"],
  356: [35, "Bass Craze"],
  357: [35, "Guardian Battalion"],
  361: [36, "Maiden Of The Glacier"],
  362: [36, "Nature's Throne"],
  363: [36, "Heartbreak Empress"],
  364: [36, "Foxy Lady"],
  365: [36, "Aquarius"],
  366: [36, "Kula Diamond"],
  367: [36, "Veil Of The Celestials"],
  368: [36, "Candle's Vigil"],
  371: [37, "Courageous Blade"],
  372: [37, "Ancestral Blade"],
  373: [37, "Imperial Champion"],
  374: [37, "Vulcan"],
  375: [37, "Special Force"],
  376: [37, "Son Of The Wild"],
  377: [37, "Adlaw's Chosen"],
  381: [38, "Shimmer Of Hope"],
  382: [38, "Lucent Beacon"],
  383: [38, "Sanguine Rose"],
  384: [38, "Cursed Shackle"],
  385: [38, "Circus Magician"],
  386: [38, "The Sun Empress"],
  387: [38, "Twisted Fairytale"],
  391: [39, "Dire Wolf Hunter"],
  392: [39, "Dark Gent"],
  393: [39, "Dr Beast"],
  394: [39, "Anubis"],
  395: [39, "Phantom Hunter"],
  396: [39, "Cyborg Werewolf"],
  397: [39, "Phantom Ranger"],
  398: [39, "Fiend Hunter"],
  399: [39, "Grimlock"],
  401: [40, "Lost Star"],
  402: [40, "Rising Star"],
  403: [40, "Bladed Mantis"],
  404: [40, "Dragon Queen"],
  405: [40, "Jester"],
  406: [40, "Hawkwatch"],
  407: [40, "Gill Girl"],
  408: [40, "Neon Lightwheel"],
  409: [40, "Wheel Of Justice"],
  411: [41, "Mighty Legend"],
  412: [41, "Mighty Guardian"],
  413: [41, "Arhat King"],
  414: [41, "Sentinel"],
  415: [41, "Spark"],
  417: [41, "Tide Preserver"],
  418: [41, "Nutcracker Monarch"],
  419: [41, "Solar Spark"],
  421: [42, "Mage Genius"],
  422: [42, "Naughty Joker"],
  423: [42, "Royal Magister"],
  424: [42, "Referee"],
  425: [42, "Great Inventor"],
  426: [42, "V E'n O M Octopus"],
  427: [42, "Dream Caster"],
  428: [42, "Pulsar Prodigy"],
  429: [42, "Star Magician"],
  431: [43, "Jungle Heart"],
  432: [43, "Silver Cyclone"],
  433: [43, "Hellfire"],
  434: [43, "Nightarrow"],
  435: [43, "Sagittarius"],
  436: [43, "Astral Wanderer"],
  437: [43, "Monster Sp Rider"],
  438: [43, "Checkered Knight"],
  441: [44, "Fortress Titan"],
  442: [44, "Grave Guardian"],
  443: [44, "Castle Guard"],
  444: [44, "V E'n O M Monitor Lizard"],
  445: [44, "Iceland Golem"],
  446: [44, "Codename Rhino"],
  447: [44, "Ancient Golem"],
  448: [44, "Wasteland Psycho"],
  451: [45, "Dark Angel"],
  452: [45, "Light Of Dawn"],
  453: [45, "Dark Draconic"],
  454: [45, "Catastrophe"],
  456: [45, "Darth Vader"],
  457: [45, "Winged Nightmare"],
  459: [45, "Raiden Maru"],
  461: [46, "Swan Princess"],
  462: [46, "Black Swan"],
  463: [46, "Christmas Carnival"],
  464: [46, "Mermaid Princess"],
  465: [46, "Butterfly Goddess"],
  466: [46, "Virgo"],
  467: [46, "Auspicious Charm"],
  468: [46, "Sage Of The Currents"],
  469: [46, "Wisdom Of The Stars"],
  471: [47, "Blade Of Roses"],
  472: [47, "Masked Knight"],
  473: [47, "Christmas Carnival"],
  474: [47, "Royal Matador"],
  475: [47, "Dark Earl"],
  476: [47, "Pisces"],
  477: [47, "Floral Knight"],
  478: [47, "Swordmaster"],
  479: [47, "Bren Esports"],
  481: [48, "Timekeeper"],
  482: [48, "Pigeoneer"],
  483: [48, "Constellation"],
  484: [48, "Circus Clown"],
  485: [48, "Fairytaler"],
  486: [48, "Underwood Steward"],
  491: [49, "Grand Warden"],
  492: [49, "Abyssal Shaman"],
  493: [49, "Phantom Seer"],
  494: [49, "Jungle Watcher"],
  495: [49, "Iron Steed"],
  496: [49, "Bloodhoof Marauder"],
  498: [49, "Lord Of The Tundra"],
  501: [50, "The King Of Swarms"],
  502: [50, "Crystallized Predator"],
  503: [50, "Bone Flamen"],
  504: [50, "Cancer"],
  505: [50, "Extraterrestrial"],
  506: [50, "Death's Shadow"],
  511: [51, "Shadowbringer"],
  512: [51, "Exoracial Executer"],
  513: [51, "Ice Scythe"],
  514: [51, "Evolved Predator"],
  515: [51, "Scorpio"],
  516: [51, "Dream Prowler"],
  518: [51, "Kaiju Of The Deep"],
  521: [52, "Wings Of Vengeance"],
  522: [52, "Wings Of Heaven"],
  523: [52, "Peafowl's Dance"],
  524: [52, "Indigo Aviatrix"],
  525: [52, "Enchanting Witch"],
  526: [52, "Empress Phoenix"],
  527: [52, "Samba Muse"],
  528: [52, "Peony Bloom"],
  529: [52, "Hierophant"],
  531: [53, "Deadly Sniper"],
  532: [53, "Royal Musketeer"],
  533: [53, "General Rosa"],
  534: [53, "Cheergunner"],
  535: [53, "Stellaris Ghost"],
  536: [53, "Dangerous Love"],
  537: [53, "Angelic Agent"],
  538: [53, "Lethal Lady"],
  539: [53, "Falcon Mistress"],
  541: [54, "Steel Sweetheart"],
  542: [54, "Girl Scout"],
  543: [54, "Space Explorer"],
  544: [54, "Foo Quarterback"],
  545: [54, "The Nutcracker"],
  546: [54, "Samurai Mech"],
  547: [54, "Candy Bear"],
  548: [54, "Cyber Ranger"],
  549: [54, "Victory Loader"],
  551: [55, "Bunnylove"],
  552: [55, "Dove Love"],
  553: [55, "Shanghai Maiden"],
  554: [55, "V E'n O M Vespid"],
  555: [55, "Scream Doll"],
  556: [55, "Summer Vibes"],
  557: [55, "Floral Elf"],
  558: [55, "Heartstring"],
  559: [55, "Cyber Cherubin"],
  561: [56, "Holy Blade"],
  562: [56, "Moonlight Sonata"],
  563: [56, "Hairstylist"],
  564: [56, "Cyber Ops"],
  565: [56, "Dangerous Liaison"],
  566: [56, "V E'n O M Emperor Scorpion"],
  567: [56, "K"],
  568: [56, "Cosmic Gleam"],
  569: [56, "Night Owl"],
  571: [57, "Son Of Flames"],
  572: [57, "Pale Flame"],
  573: [57, "Shikigami Sumonner"],
  574: [57, "Dictator"],
  575: [57, "Draconic Flame"],
  576: [57, "Demonlord"],
  577: [57, "Infernal Blaze"],
  578: [57, "Phoenix Ikki"],
  579: [57, "Leo Ikki"],
  581: [58, "Ashura King"],
  582: [58, "Tyrant"],
  583: [58, "Searing Maw"],
  584: [58, "God Of War"],
  585: [58, "Capricorn"],
  586: [58, "Deathrock"],
  587: [58, "Levi"],
  588: [58, "Darkwater Terror"],
  589: [58, "Warlord King"],
  591: [59, "Aethereal Defender"],
  592: [59, "Ancient Soul"],
  593: [59, "Mech Protector"],
  594: [59, "Video Game Dominator"],
  595: [59, "Pinball Machine"],
  596: [59, "Celestial Bastion"],
  597: [59, "Earthen Relic"],
  601: [60, "Scarlet Flower"],
  602: [60, "Resplendent Iris"],
  603: [60, "Viper"],
  604: [60, "V E'n O M Nephila"],
  605: [60, "Fiery Moth"],
  606: [60, "Rakshesha"],
  607: [60, "Field Op"],
  608: [60, "Riverland Phoenix"],
  609: [60, "Moonlit Ninja"],
  611: [61, "Moon Palace Immortal"],
  612: [61, "Moonstruck"],
  613: [61, "Crimson Moon"],
  614: [61, "Floral Elfo"],
  615: [61, "Lunar Magic"],
  616: [61, "Strawberry Parfait"],
  617: [61, "Vine Cradle"],
  618: [61, "Moon Artist"],
  619: [61, "New Moon"],
  621: [62, "Nazar King"],
  622: [62, "Commandment"],
  623: [62, "Kaminari"],
  624: [62, "Horror Whiplash"],
  625: [62, "Skyblocker"],
  626: [62, "Crow Magician"],
  627: [62, "Inferno Taskmaster"],
  631: [63, "Abyssal Witch"],
  632: [63, "Wasp Queen"],
  633: [63, "Virus"],
  634: [63, "Gemini Shadow"],
  635: [63, "Double Identity"],
  636: [63, "Thunder Flash"],
  637: [63, "Gothic Curse"],
  638: [63, "s T U'n Selena"],
  639: [63, "Lady Vengeance"],
  641: [64, "Contractor"],
  642: [64, "Red Mantle"],
  643: [64, "Death"],
  644: [64, "The Insentient"],
  645: [64, "King Of Supremacy"],
  646: [64, "Blazing Force"],
  647: [64, "Realm Watcher"],
  648: [64, "Starscream"],
  649: [64, "Mistbender Aldous"],
  651: [65, "Master Thief"],
  652: [65, "Golden Bullet"],
  653: [65, "Plunderous Pirate"],
  654: [65, "Mecha Dragon"],
  655: [65, "Lifeguard"],
  656: [65, "Christmas Carnival"],
  657: [65, "Earth's Mightiest"],
  658: [65, "Blazing Trace"],
  659: [65, "Bad Bro"],
  661: [66, "Windtalker"],
  662: [66, "Cerulean Winds"],
  663: [66, "Blizzard Storm"],
  664: [66, "Kannagi"],
  665: [66, "Soaring Devata"],
  666: [66, "Supernal Tempest"],
  667: [66, "Keeper Of The Winds"],
  668: [66, "Concerto Of Light"],
  669: [66, "Gaara"],
  671: [67, "Sworn Sword"],
  672: [67, "Hell Knight"],
  673: [67, "Frostborn Paladin"],
  674: [67, "Triumph Eagle"],
  675: [67, "Inferno Soul"],
  676: [67, "Jack O Lantern"],
  677: [67, "Shadow Knight"],
  678: [67, "Diavel v4 Rider"],
  679: [67, "Nightmare Count"],
  681: [68, "Twilight Goddess"],
  682: [68, "Bloody Mary"],
  683: [68, "Cosmic Harmony"],
  684: [68, "Ash Blossom"],
  685: [68, "Libra"],
  686: [68, "Butterfly Seraphim"],
  687: [68, "Eyes Of Eternity"],
  688: [68, "Dawn Revelation"],
  689: [68, "Divine Goddess"],
  691: [69, "Akuma Ninja"],
  692: [69, "The Pale Phantom"],
  693: [69, "Undead King"],
  694: [69, "Insidious Tutor"],
  695: [69, "Soulfire Netherlord"],
  696: [69, "Fangs Of Slaughter"],
  701: [70, "Guard Of Nature"],
  702: [70, "Tiger's Claw"],
  703: [70, "Torch Guardian"],
  704: [70, "The Deep One"],
  705: [70, "Emerald Guardian"],
  706: [70, "Arbiter Of Stars"],
  707: [70, "Smouldering Fortress"],
  711: [71, "Hoverjet Outrider"],
  712: [71, "Steam Researcher"],
  713: [71, "Bio Frontier"],
  714: [71, "Astrocat"],
  715: [71, "Charge Leader"],
  716: [71, "Frost Wing"],
  717: [71, "First Order Jet Trooper"],
  718: [71, "Rising Nova"],
  719: [71, "High Seas Cadet"],
  721: [72, "Lord Lava"],
  722: [72, "Lord Of Wraith"],
  723: [72, "Liquid Fire"],
  724: [72, "Abyssal Reaper"],
  725: [72, "General Kai"],
  726: [72, "Sanctified Flame"],
  727: [72, "The Annihilator"],
  731: [73, "Time Traveler"],
  732: [73, "Savannah Cat"],
  733: [73, "Stardust"],
  734: [73, "Fashion Expert"],
  735: [73, "Lightborn Inspirer"],
  736: [73, "Evos Legends"],
  737: [73, "Psychic"],
  738: [73, "Christmas Carnival"],
  739: [73, "Killua"],
  741: [74, "Courageous Warrior"],
  742: [74, "King Of War"],
  743: [74, "Gilded King"],
  745: [74, "War Lion"],
  746: [74, "Sol Invictus"],
  747: [74, "Symbol Of Valor"],
  751: [75, "Ocean Goddess"],
  752: [75, "Atlantean Princess"],
  753: [75, "White Robin"],
  754: [75, "Anthem Of Tides"],
  755: [75, "Hydromancer"],
  756: [75, "Heart Of The Sea"],
  757: [75, "Maiden Of The Tide"],
  761: [76, "Soul Binder"],
  762: [76, "Dark Necro"],
  763: [76, "Royal Magus"],
  764: [76, "Summer Sparks"],
  765: [76, "Infernal Magister"],
  766: [76, "Enigmatic Wayfarer"],
  771: [77, "Tribal Warrior"],
  772: [77, "Ironfists"],
  773: [77, "Susanoo"],
  774: [77, "Leo"],
  775: [77, "Steel Arms"],
  776: [77, "Fist Of Zen"],
  777: [77, "Pegasus Seiya"],
  778: [77, "Sagittarius Seiya"],
  779: [77, "Quantum Commando"],
  781: [78, "Desert Tyrant"],
  782: [78, "Desert Owl"],
  783: [78, "Apophis"],
  784: [78, "Gentleman Thief"],
  785: [78, "Volcanic Overlord"],
  786: [78, "Dreadful Clown"],
  787: [78, "Iron Hook"],
  788: [78, "Cursed Scroll"],
  791: [79, "Death Chanter"],
  792: [79, "Bardic Whisper"],
  793: [79, "Doomsday Terminator"],
  794: [79, "Biosoldier"],
  795: [79, "Lightborn Overrider"],
  796: [79, "Agent Z"],
  797: [79, "Starfall Knight"],
  798: [79, "Megatron"],
  799: [79, "Hellbringer"],
  801: [80, "Ms Violet"],
  802: [80, "Fleur De Bleau"],
  803: [80, "Athena Asamiya"],
  804: [80, "Lotus"],
  805: [80, "Amethyst Dance"],
  806: [80, "Lady Crane"],
  807: [80, "Sakura Wishes"],
  808: [80, "Summer Breeze"],
  809: [80, "Psion Of Tomorrow"],
  811: [81, "Astrologer"],
  812: [81, "Ruddy Dusk"],
  813: [81, "Poison Vine"],
  814: [81, "Lady Thief"],
  815: [81, "Cleopatra"],
  816: [81, "Blazing Shadow"],
  817: [81, "The Foreseer"],
  818: [81, "Light Envoy"],
  819: [81, "Astral Muse"],
  821: [82, "Executioner"],
  822: [82, "Abyss Guard"],
  823: [82, "Flare"],
  824: [82, "Hammer Giant"],
  825: [82, "Rustwreck"],
  826: [82, "Flames Of Judgement"],
  827: [82, "Soulblight Tyrant"],
  831: [83, "Firaga Armor"],
  832: [83, "Blue Storm"],
  833: [83, "Moto Drifter"],
  834: [83, "Graffiti Fashion"],
  835: [83, "Tesla Maniac"],
  836: [83, "Bumblebee"],
  837: [83, "Pecados Rioter"],
  841: [84, "Cyan Finch"],
  842: [84, "Fiery Dance"],
  843: [84, "Street Punk"],
  844: [84, "Night Shade"],
  845: [84, "Cosmo Guard"],
  846: [84, "Serene Plume"],
  847: [84, "M World Ling"],
  848: [84, "Lord Shen"],
  851: [85, "Prince Of The Abyss"],
  852: [85, "Scalebore"],
  853: [85, "Orochi Chris"],
  854: [85, "Ruins Scavenger"],
  856: [85, "V E'n O M Cobra"],
  857: [85, "Naraka Flame"],
  858: [85, "Gon"],
  861: [86, "Little Witch"],
  862: [86, "School Idol"],
  863: [86, "Star Student"],
  864: [86, "Future Star"],
  865: [86, "Haunted Doll"],
  866: [86, "Neobeast Lylia"],
  867: [86, "Magitech Arsenal"],
  869: [86, "Phantasmal Revelry"],
  871: [87, "Mystic Tortoise"],
  872: [87, "Wild Totem"],
  873: [87, "Badass Roller"],
  874: [87, "Ba Tender"],
  875: [87, "Black Tortoise"],
  876: [87, "Dauntless Shield"],
  877: [87, "Aegis Of Honor"],
  881: [88, "Wild Oats Fist"],
  882: [88, "Winter Guard"],
  883: [88, "Combat Maiden"],
  884: [88, "Dragon Armor"],
  885: [88, "Spirited Gauntlet"],
  886: [88, "Rogue Talon"],
  887: [88, "Mai Shiranui"],
  891: [89, "Agile Tiger"],
  892: [89, "Darting Star"],
  893: [89, "Shoujo Commander"],
  894: [89, "Teen Pop"],
  895: [89, "Pixel Blast"],
  896: [89, "E Girl"],
  897: [89, "M World Wanwan"],
  898: [89, "Flying Swallow"],
  899: [89, "Summer Splash"],
  901: [90, "Imperial Knightess"],
  902: [90, "Hallowed Lance"],
  903: [90, "Midnight Justice"],
  904: [90, "Pure Heroine"],
  905: [90, "Queen Frost"],
  906: [90, "Future Cop"],
  907: [90, "Verdant Lancer"],
  908: [90, "Alluring Mystique"],
  909: [90, "Classroom Charm"],
  911: [91, "Embrace Of Night"],
  912: [91, "Wisteria Count"],
  913: [91, "The Illusionist"],
  914: [91, "Phantom Count"],
  915: [91, "Stargazer"],
  916: [91, "Crimson Wings"],
  917: [91, "Hisoka"],
  921: [92, "Shadow Of Twilight"],
  922: [92, "Wisteria Countess"],
  923: [92, "Magician Girl"],
  924: [92, "Phantom Countess"],
  925: [92, "Astral Arcana"],
  931: [93, "Ocean Gladiator"],
  932: [93, "Reactor Core"],
  933: [93, "Fuel Turbine"],
  934: [93, "Space Mech"],
  935: [93, "Rune Of Sentinel"],
  936: [93, "Mecha Infernus"],
  937: [93, "Sunken Curse"],
  938: [93, "Maelstrom Lurker"],
  941: [94, "Icefield Companions"],
  942: [94, "Hunting Pals"],
  943: [94, "Tribal Howl"],
  944: [94, "Trouble Makers"],
  945: [94, "Soundwave Ravage"],
  946: [94, "Spirit Of The Brush"],
  947: [94, "Proto Hunter"],
  951: [95, "Black Dragon"],
  952: [95, "Emerald Dragon"],
  953: [95, "Biohazard"],
  954: [95, "Blood Serpent"],
  955: [95, "Exorcist Yu Zhong"],
  957: [95, "Dragon's Shade"],
  958: [95, "Cosmic Dragon"],
  961: [96, "Yin Yang Geomancer"],
  962: [96, "Yin Yang Mage"],
  963: [96, "Tenko"],
  964: [96, "Dawning Fortune"],
  965: [96, "Siren Priestess"],
  966: [96, "Elysium Guardian"],
  967: [96, "Oracle Of Sol"],
  968: [96, "Starborne Matron"],
  969: [96, "Starborne Matron"],
  971: [97, "Shadow Ranger"],
  972: [97, "Honor Blade"],
  973: [97, "Street Thrasher"],
  974: [97, "Death Oath"],
  975: [97, "Moonblade"],
  976: [97, "Panigale v4s Rider"],
  977: [97, "Quantum Edge"],
  978: [97, "Phantom Mirage"],
  981: [98, "Desert Scimitar"],
  982: [98, "Prince Of Sand"],
  983: [98, "Crescent Scimitar"],
  984: [98, "Wave Strider"],
  985: [98, "Desert Salamander"],
  991: [99, "Dino Rider"],
  992: [99, "Armored Lizard"],
  993: [99, "Toy Rex"],
  994: [99, "Baratstein"],
  995: [99, "War Chief"],
  996: [99, "Sunken Predator"],
  1001: [100, "The Lone Star"],
  1002: [100, "Nameless Stray"],
  1003: [100, "s T U'n Brody"],
  1004: [100, "Lethal Fang"],
  1005: [100, "Ore Chemist"],
  1006: [100, "Quantum Grip"],
  1007: [100, "Apbren"],
  1008: [100, "Neobeast Brody"],
  1011: [101, "Astrowarden"],
  1012: [101, "Forest Hymn"],
  1013: [101, "Ruin Protectress"],
  1014: [101, "Flame Lotus"],
  1021: [102, "Swift Plume"],
  1022: [102, "Unrestrained Delight"],
  1023: [102, "Floral Crown"],
  1024: [102, "Dream Groove"],
  1025: [102, "Arcane Verdict"],
  1026: [102, "Dreambound Pixie"],
  1031: [103, "The Heavenly Fist"],
  1032: [103, "Death Blow"],
  1033: [103, "Manny Pacquiao"],
  1034: [103, "Underground Boxer"],
  1035: [103, "Fulgent Punch"],
  1036: [103, "Fist Of Light"],
  1037: [103, "Blazing Tiger"],
  1038: [103, "Terry Bogard"],
  1039: [103, "Fist Of Glory"],
  1041: [104, "Swamp Spirits"],
  1042: [104, "Verdant Enchanter"],
  1043: [104, "Jellyman"],
  1044: [104, "Patrick"],
  1045: [104, "Abominable Snowgloo"],
  1051: [105, "Dawnbreak Soldier"],
  1052: [105, "X Factor"],
  1053: [105, "Blitz Attack"],
  1054: [105, "Space Agent"],
  1055: [105, "Light Chaser"],
  1056: [105, "Stellar Briliance"],
  1057: [105, "Vibrant Fiesta"],
  1061: [106, "Chains Of Sin"],
  1062: [106, "Monolith Watcher"],
  1064: [106, "Matrix Maverick"],
  1071: [107, "Spacetime Walker"],
  1072: [107, "Time Wielder"],
  1073: [107, "Chaos Hunter"],
  1074: [107, "Captain Chrono"],
  1075: [107, "Tidal Lord"],
  1076: [107, "Temporal Vortex"],
  1077: [107, "Archon Of Knowledge"],
  1078: [107, "Sanguine Steward"],
  1081: [108, "Warrior Of Ferocity"],
  1082: [108, "Berserker"],
  1083: [108, "Barren Pioneer"],
  1084: [108, "War Lion"],
  1085: [108, "Ironmane Reaver"],
  1091: [109, "Duke Of Shards"],
  1092: [109, "Night's Edge"],
  1093: [109, "Noble Crest"],
  1094: [109, "Cyber Assassin"],
  1095: [109, "Vessel Of Deceit"],
  1097: [109, "Soul Reaver"],
  1101: [110, "Prophetess Of The Night"],
  1102: [110, "Twilight Charmer"],
  1103: [110, "Archmagister"],
  1104: [110, "Cyber Agent"],
  1105: [110, "Celestial Judicator"],
  1106: [110, "Dark Nexus"],
  1107: [110, "Grand Gala"],
  1111: [111, "Ancient Guard"],
  1112: [111, "Celestial Safeguard"],
  1113: [111, "Ancient Warden"],
  1114: [111, "Red Bastion"],
  1115: [111, "Beyond The Clouds Edith"],
  1116: [111, "Prismatic Sentinel"],
  1121: [112, "The Budding Hope"],
  1122: [112, "Springtide"],
  1123: [112, "Fluffy Dream"],
  1124: [112, "Paw Power"],
  1125: [112, "Yatai Waitress"],
  1126: [112, "Melody Of Light"],
  1127: [112, "Herald Of Autumn"],
  1131: [113, "Martial Genius"],
  1132: [113, "Fists Of Valor"],
  1133: [113, "M World Yin"],
  1134: [113, "Yuji Itadori"],
  1135: [113, "Eternal Guardian"],
  1136: [113, "Eren"],
  1141: [114, "Cursed Needle"],
  1142: [114, "Twinge Weaver"],
  1143: [114, "Nobara Kugisaki"],
  1144: [114, "Nightwalker"],
  1145: [114, "Sparkle Melissa"],
  1146: [114, "Umbra Bloom"],
  1151: [115, "Defier Of Light"],
  1152: [115, "Verdict Of Light"],
  1153: [115, "Satoru Gojo"],
  1154: [115, "Hardlight Artificer"],
  1155: [115, "Beyond The Clouds Xavier"],
  1156: [115, "Sunborn Monarch"],
  1161: [116, "Scarlet Raven"],
  1162: [116, "Silent Edge"],
  1163: [116, "Megumi Fushiguro"],
  1166: [116, "Meowkin Tracker"],
  1167: [116, "Kurapika"],
  1168: [116, "Itachi Uchiha"],
  1171: [117, "Rogue Appraiser"],
  1172: [117, "Regal Renegade"],
  1173: [117, "Jewel Connoisseur"],
  1174: [117, "Neobeast Fredrinn"],
  1175: [117, "Sparkle Fredrinn"],
  1176: [117, "Royal Marshal"],
  1181: [118, "Flash Of Miracle"],
  1182: [118, "Feline Ranger"],
  1184: [118, "Royal Protector"],
  1185: [118, "Exostar Scout"],
  1191: [119, "Star Rebel"],
  1192: [119, "Dark Star"],
  1193: [119, "Sugar Glaze"],
  1194: [119, "Dragonsworn"],
  1201: [120, "Lone Lancer"],
  1202: [120, "Wandering Spear"],
  1203: [120, "Fury Of The Deep"],
  1204: [120, "Aeon Of Twilight"],
  1211: [121, "Archlight Outlaw"],
  1212: [121, "Shifting Sand"],
  1213: [121, "Dynamic Streak"],
  1221: [122, "Cosmic Wayfinder"],
  1222: [122, "Voidwalker"],
  1223: [122, "Fashion Mogul"],
  1224: [122, "The Navigator"],
  1231: [123, "Buoyant Performer"],
  1232: [123, "Whimsical Carnival"],
  1233: [123, "Circus Reverie"],
  1234: [123, "P Ace Cici"],
  1241: [124, "Phase Technician"],
  1242: [124, "Nexus Engineer"],
  1243: [124, "Badlands Hiatus"],
  1251: [125, "Beacon Of Spirits"],
  1252: [125, "Ethereal Serenity"],
  1253: [125, "Emberwisp Mystic"],
  1261: [126, "Mask Of The Immortal"],
  1262: [126, "Venerated Vigilance"],
  1263: [126, "Sasuke Uchiha"],
  1265: [126, "Frostblade Duelist"],
  1271: [127, "Beast Of Light"],
  1272: [127, "Ardent Roar"],
  1273: [127, "Naruto Uzumaki"],
  1281: [128, "Surging Wave"],
  1282: [128, "Shimmering Waves"],
  1283: [128, "Sakura Haruno"],
  1284: [128, "Tideborn Sailor"],
  1291: [129, "Celestial Empress"],
  1292: [129, "Heavenly Splendor"],
  1294: [129, "Elysian Luminance"],
  1301: [130, "Sovereign Of Dark's End"],
  1302: [130, "Undying Remnants"],
  1304: [130, "Imperatrix Arashi"],
  1311: [131, "Shifting Cloud"],
  1312: [131, "Azure Cloud"],
  1321: [132, "Soul Photographer"],
  1322: [132, "Split Shadows"],
  1331: [133, "Fallen Scarlet"],
  1332: [133, "Gilded Embers"],
  100110: [1, "Moon Priestess"],
  100111: [1, "Doom Catalyst"],
  100112: [1, "Atomic Pop Miya"],
  100114: [1, "Nightowl Huntress"],
  100115: [1, "Arrow Of Springs"],
  100210: [2, "Ironhide Berserker"],
  100510: [5, "Mistbender Nana"],
  100610: [6, "Celestial General"],
  100710: [7, "Obi Wan Kenobi"],
  100711: [7, "Demon's Bane"],
  100811: [8, "Keyforged Champion"],
  100910: [9, "Marvelous Maestro"],
  101010: [10, "Quantum Vanguard"],
  101011: [10, "Captain Of The Lost"],
  101210: [12, "The Purifier"],
  101310: [13, "Captain Of The Reefs"],
  101311: [13, "Scarlet Musketeer"],
  101312: [13, "Dragon's Maw"],
  101313: [13, "Vessel Of Ruin"],
  101510: [15, "Midnight's Allure"],
  101610: [16, "Empyrean Paladin"],
  101611: [16, "Storm Rider"],
  101612: [16, "Dragon Of Prosperity"],
  101613: [16, "Ascendant Of Flame"],
  101710: [17, "Blade Of Kibou"],
  101711: [17, "Heart Afloat"],
  101712: [17, "Mikasa"],
  101713: [17, "Galactic Starhawk"],
  101714: [17, "P Ace Fanny"],
  101810: [18, "Twilight Waltz"],
  101811: [18, "Paranormal Operative"],
  101812: [18, "The Beacon"],
  101813: [18, "Prismatic Rhythm"],
  102110: [21, "Exorcist Hayabusa"],
  102111: [21, "Kakashi Hatake"],
  102112: [21, "Kitsune's Shadow"],
  102210: [22, "Galactic Vanquisher"],
  102510: [25, "Jade Blossom"],
  102511: [25, "Lady Parasol"],
  102512: [25, "Feast Of Eternity"],
  102610: [26, "Dragon Shiryu"],
  102611: [26, "Libra Shiryu"],
  102612: [26, "Echo"],
  102614: [26, "Starforger's Glory"],
  102710: [27, "Celestial Rebel"],
  102810: [28, "Edict Of The Sands"],
  102910: [29, "Crescent Dervish"],
  102911: [29, "Neon Edge"],
  103110: [31, "Violet Spear"],
  103111: [31, "Infernal Wrymlord"],
  103310: [33, "Spongebob"],
  103810: [38, "Eternal Vow"],
  104010: [40, "Ice Talon"],
  104011: [40, "Breath Of Naraka"],
  104210: [42, "Dreaming Koi"],
  104410: [44, "Tremor Of The Deep"],
  104610: [46, "Song Of Devotion"],
  104710: [47, "Empyrean Flame"],
  104711: [47, "Marques Of Blades"],
  104712: [47, "Guardian Of The Shrine"],
  104713: [47, "Blade Of Devotion"],
  105210: [52, "Neon Shingetsu"],
  105211: [52, "Neobeast Pharsa"],
  105310: [53, "Hawk Eyed Sniper"],
  105311: [53, "Deadeye Spectre"],
  105312: [53, "Meowkin Hunter"],
  105313: [53, "Duchess Of Tides"],
  105410: [54, "Proto Guardian"],
  105510: [55, "Avatar Of Time"],
  105511: [55, "Strings Of Fate"],
  105512: [55, "Wind Up Courier"],
  105610: [56, "Soul Revelation"],
  105611: [56, "Dimension Walker"],
  105613: [56, "Desert Spider"],
  105614: [56, "Minato Namikaze"],
  105710: [57, "Arcane Seeker"],
  105711: [57, "Kyo Kusanagi"],
  105810: [58, "Wild Renegade"],
  106010: [60, "Vessel Of Rage"],
  106011: [60, "Chic Glamour"],
  106012: [60, "Neonscape Icon"],
  106013: [60, "Twin Crescent"],
  106110: [61, "Tech Tensai"],
  106111: [61, "Moonglow Troupe"],
  106112: [61, "Golden Osmanthus"],
  106311: [63, "Curse Of Cinder"],
  106312: [63, "Silverbolt Raiko"],
  106410: [64, "Fathom Terror"],
  106510: [65, "Heart Aflame"],
  106511: [65, "Challenger's Spark"],
  106512: [65, "Cosmic Blaze"],
  106610: [66, "Windborne Waltz"],
  106710: [67, "Auspicious Blaze"],
  106810: [68, "Nature's Harmony"],
  106811: [68, "Quantum Polarity"],
  107110: [71, "Starbound Sentry"],
  107910: [79, "Exorcist Granger"],
  107911: [79, "Alluring Enigma"],
  107912: [79, "Thunder Ascendant"],
  107913: [79, "Cosmic Finality"],
  108010: [80, "Elegant Butterfly"],
  108410: [84, "Neobeast Ling"],
  109010: [90, "Meowkin Warden"],
  1010510: [105, "Sky Force Maverick"]
};
var skinNameFor = (skinId, heroId) => {
  const n = Number(skinId);
  if (!Number.isFinite(n) || !n) return null;
  const hero = Number(heroId);
  for (const key of [String(n), String(n - 1e3)]) {
    const entry = SKIN_NAMES[key];
    if (entry && (!hero || entry[0] === hero)) return entry[1];
  }
  return null;
};
var gameMatchDetails = async (session, roleId, zoneId, battleIds) => {
  if (!(session instanceof GameSession)) throw new MlbbError("pass a session from guestLogin()");
  const ids = parseTarget(roleId, zoneId);
  return session.matchDetails(ids.roleId, ids.zoneId, battleIds);
};
var matchDetailsFor = async (target, options = {}) => {
  const ids = parseTarget(target);
  const session = await guestLogin(options);
  try {
    const battles = await session.history(ids.roleId, ids.zoneId);
    if (!battles.length) {
      return { roleId: ids.roleId, zoneId: ids.zoneId, battles: [], details: [] };
    }
    const details = await session.matchDetails(ids.roleId, ids.zoneId, battles);
    return { roleId: ids.roleId, zoneId: ids.zoneId, battles, details };
  } finally {
    session.close();
  }
};
var ROLE_EMBLEM_DEFS = [
  ["tank", "Tank", "Tank"],
  ["fighter", "Fighter", "Fighter"],
  ["assassin", "Assassin", "Assassin"],
  ["mage", "Mage", "Mage"],
  ["marksman", "Marksman", "MM"],
  ["support", "Support", "Support"]
].map(([key, name, shortName]) => ({
  key,
  name,
  shortName,
  icon: `https://mlbbdex.com/visuels/emblemes/${key}-emblem.webp`
}));
var lookupMapEntry = (map, key) => {
  if (!map) return null;
  if (map instanceof Map) {
    if (map.has(Number(key))) return map.get(Number(key));
    if (map.has(String(key))) return map.get(String(key));
    return null;
  }
  if (typeof map === "object") {
    if (Object.prototype.hasOwnProperty.call(map, key)) return map[key];
    if (Object.prototype.hasOwnProperty.call(map, String(key))) return map[String(key)];
  }
  return null;
};
var lookupSkinInfo = (skinCache, heroSlug, skinId) => {
  if (!heroSlug || !skinId || !skinCache) return { name: null, image: null, rarity: null };
  const decoded = decodeSkinId(skinId);
  if (!decoded || !decoded.catalogId) return { name: null, image: null, rarity: null };
  const entry = lookupMapEntry(skinCache.heroes || skinCache, heroSlug);
  const sk = entry?.skins?.[decoded.catalogId] || null;
  const base = sk?.name || null;
  return {
    name: base ? decoded.isPainted ? `${base} (Painted)` : base : null,
    image: sk?.image || null,
    rarity: sk?.rarity || null
  };
};
var enrichGameStats = async (stats, options = {}) => {
  if (!stats || typeof stats !== "object") return stats;
  const heroMap = options.heroMap || {};
  const equipmentMap = options.equipmentMap || {};
  const skinCache = options.skinCache || null;
  const resolveHero = (id) => lookupMapEntry(heroMap, id);
  if (Array.isArray(stats.heroes)) {
    stats.heroes = stats.heroes.map((h) => {
      const info = resolveHero(h.heroId);
      const slug = info?.slug || (info?.name ? String(info.name).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") : null);
      const skInfo = lookupSkinInfo(skinCache, slug, h.skinId);
      return {
        ...h,
        heroName: info?.name || null,
        heroSlug: slug,
        heroIcon: info?.head || info?.icon || null,
        roles: Array.isArray(info?.roles) ? info.roles : Array.isArray(h.roles) ? h.roles : [],
        skinName: skInfo.name,
        skinImage: skInfo.image
      };
    });
    const topLimit = Math.max(1, Number(options.topHeroesLimit) || 10);
    stats.topHeroes = [...stats.heroes].filter((h) => h.matches > 0).sort((a, b) => b.matches - a.matches || b.winRate - a.winRate).slice(0, topLimit);
    const roleBuckets = new Map(ROLE_EMBLEM_DEFS.map((def) => [def.key, {
      key: def.key,
      name: def.name,
      shortName: def.shortName,
      icon: def.icon,
      matches: 0,
      wins: 0,
      losses: 0,
      heroCount: 0,
      winRate: 0,
      sharePct: 0
    }]));
    let totalHeroMatches = 0;
    for (const h of stats.heroes) {
      if (!h || h.matches <= 0) continue;
      const primaryRole = String(h.roles?.[0] || "").toLowerCase().replace(/[^a-z]/g, "");
      const bucket = roleBuckets.get(primaryRole);
      if (!bucket) continue;
      bucket.matches += h.matches;
      bucket.wins += h.wins || 0;
      bucket.losses += h.losses || Math.max(0, h.matches - (h.wins || 0));
      bucket.heroCount += 1;
      totalHeroMatches += h.matches;
    }
    const roleList = Array.from(roleBuckets.values()).map((r) => ({
      ...r,
      winRate: r.matches > 0 ? Number((r.wins / r.matches * 100).toFixed(1)) : 0,
      sharePct: totalHeroMatches > 0 ? Number((r.matches / totalHeroMatches * 100).toFixed(1)) : 0
    })).sort((a, b) => b.matches - a.matches || b.winRate - a.winRate);
    if (roleList[0] && roleList[0].matches > 0) roleList[0].isPrimary = true;
    stats.roleEmblems = roleList;
  }
  if (Array.isArray(stats.matches)) {
    stats.matches = stats.matches.map((m) => {
      const heroId = m.detail?.heroId;
      const info = heroId ? resolveHero(heroId) : null;
      const items = (m.detail?.equipment || []).map((eqId) => {
        const id = Number(eqId);
        if (!Number.isFinite(id) || id <= 0) return null;
        const eq = lookupMapEntry(equipmentMap, id);
        return eq ? { id: eq.id ?? id, name: eq.name, icon: eq.icon ?? null } : { id, name: `Item#${id}`, icon: null };
      }).filter(Boolean);
      return {
        ...m,
        heroId: heroId || null,
        heroName: info?.name || null,
        heroSlug: info?.slug || null,
        heroIcon: info?.head || info?.icon || null,
        items
      };
    });
    stats.recentMatches = stats.matches.map((m) => ({
      battleId: m.battleId,
      result: m.result,
      won: m.won,
      mode: typeof m.mode === "string" ? m.mode : m.mode?.name || null,
      pvpType: m.pvpType,
      heroId: m.heroId,
      heroName: m.heroName,
      heroIcon: m.heroIcon,
      kda: m.kda?.text || null,
      kdaRatio: m.kda?.ratio ?? null,
      kills: m.detail?.kills ?? 0,
      deaths: m.detail?.deaths ?? 0,
      assists: m.detail?.assists ?? 0,
      gold: m.detail?.money ?? 0,
      heroDamage: m.detail?.heroDamage ?? 0,
      towerDamage: m.detail?.towerDamage ?? 0,
      takenDamage: m.detail?.takenDamage ?? 0,
      heroLevel: m.detail?.heroLevel ?? 0,
      duration: m.duration,
      durationText: m.durationText,
      time: m.time,
      timeIso: m.timeIso,
      timeWib: m.timeWib,
      items: m.items
    }));
  }
  return stats;
};
var findBadgeEntry = (map, name) => {
  if (!map || !name) return null;
  const norm = normalizeHeroKey(name);
  if (map[norm]) return map[norm];
  for (const [key, value] of Object.entries(map)) {
    if (normalizeHeroKey(key) === norm) return value;
  }
  return null;
};
var attachProfileVisualBadges = (profile, badgeData = {}) => {
  if (!profile) return profile;
  const collectorEmblems = badgeData.collectorEmblems || {};
  const rankEmblems = badgeData.rankEmblems || {};
  const avatarBorders = badgeData.avatarBorders || {};
  if (profile.collection) {
    for (const tier of [profile.collection.tier, profile.collection.skinTier]) {
      if (!tier || !tier.name) continue;
      const emb = findBadgeEntry(collectorEmblems, tier.name);
      if (emb?.url) tier.badgeUrl = emb.url;
    }
  }
  for (const rankObj of [profile.rank, profile.highestRank]) {
    if (!rankObj || !rankObj.name) continue;
    const emb = findBadgeEntry(rankEmblems, rankObj.name);
    if (emb?.url) rankObj.badgeUrl = emb.url;
  }
  const isCelestialTier = Number(profile.level || 0) >= 100 || Number(profile.highestMythicStars || 0) >= 25 || Number(profile.collection?.level || 0) >= 26;
  const chosenBorder = isCelestialTier ? findBadgeEntry(avatarBorders, "celestial") || findBadgeEntry(avatarBorders, "legend") : findBadgeEntry(avatarBorders, "legend") || findBadgeEntry(avatarBorders, "celestial");
  if (chosenBorder?.url) {
    profile.avatarBorderUrl = chosenBorder.url;
    if (profile.avatar && typeof profile.avatar === "object") {
      profile.avatar.borderUrl = chosenBorder.url;
      profile.avatar.borderStyle = isCelestialTier ? "celestial" : "legend";
    }
  }
  return profile;
};
var enrichProfileBadges = async (profile, options = {}) => {
  if (!profile) return profile;
  const badgeData = options.badgeData || {
    collectorEmblems: {},
    rankEmblems: {},
    avatarBorders: {}
  };
  return attachProfileVisualBadges(profile, badgeData);
};
var stak_default = {
  guestLogin,
  closeSession,
  gameProfile,
  gameStats,
  gameHistory,
  gameMatchDetails,
  playerStats,
  fullStats,
  stalk,
  matchDetailsFor,
  fetchHeroMap,
  fetchTopupStatus,
  fetchPlayStoreInfo,
  enrichStats,
  enrichGameStats,
  enrichProfileBadges,
  rankOf,
  heroName,
  skinNameFor,
  PVP_MODE_NAMES,
  PLAY_STORE_URL,
  GAME_PROTOCOL_AVAILABLE,
  MlbbError
};
var stringify = (value) => JSON.stringify(value, (_key, item) => typeof item === "bigint" ? String(item) : item, 2);
var printSummary = (res) => {
  const p = res.profile;
  const s = res.stats;
  const t = res.topup;
  const name = p?.name || t?.nickname || "(unknown)";
  console.log(`=== ${name} | ID: ${res.roleId} (${res.zoneId}) ===`);
  if (p) {
    const squad = p.team?.name || p.nameDisplay?.title || "-";
    console.log(`Level      : ${p.level} | Country: ${(p.countryCode || "-").toUpperCase()} | Credit: ${p.creditScore}`);
    console.log(`Rank       : ${p.rank?.fullName || "-"} (lvl ${p.rankLevel}, highest ${p.highestRankLevel})`);
    console.log(`Squad      : [${p.team?.tag || p.nameDisplay?.tag || ""}] ${squad} | Bio: ${p.signature || "-"}`);
    console.log(`Collection : Lv.${p.collection?.level ?? "-"} (${p.collection?.points ?? 0} pts) | Heroes: ${p.heroCount} | Skins: ${p.skinCount}`);
    console.log(`Social     : ${p.followers} followers | ${p.following ?? "-"} following | ${p.likes} likes`);
    if (p.seasonAchievement?.equipped) {
      const eq = p.seasonAchievement.equipped;
      console.log(`Style      : ${eq.displayName} / ${eq.lane} (board ${eq.boardId})`);
    }
  }
  if (s) {
    console.log(`Overall    : ${s.totalMatches} matches | ${s.wins}W/${s.losses}L (${s.winRate}% WR) | MVP: ${s.mvp} | KDA: ${s.avg?.kda}`);
    console.log(`Kills      : Double ${s.kills?.double} | Triple ${s.kills?.triple} | Maniac ${s.kills?.quadra} | Savage ${s.kills?.penta}`);
    if (s.byMode?.ranked) {
      const r = s.byMode.ranked;
      console.log(`Ranked     : ${r.matches} matches | ${r.wins}W (${r.winRate}% WR) | MVP: ${r.mvp} | KDA: ${r.avg?.kda}`);
    }
    if (s.byMode?.classic) {
      const c = s.byMode.classic;
      console.log(`Classic    : ${c.matches} matches | ${c.wins}W (${c.winRate}% WR) | MVP: ${c.mvp} | KDA: ${c.avg?.kda}`);
    }
    if (s.topHeroes?.length) {
      console.log("\nTop Heroes:");
      for (const h of s.topHeroes.slice(0, 5)) {
        console.log(`  - ${String(h.heroName || h.hero).padEnd(16)} ${String(h.matches).padStart(4)} match | ${String(h.winRate).padStart(5)}% WR (${h.wins}W)`);
      }
    }
    if (s.matches?.length) {
      console.log("\nRecent Matches (top 5):");
      for (const m of s.matches.slice(0, 5)) {
        const d = m.detail || {};
        const wl = m.won === true ? "WIN " : m.won === false ? "LOSE" : "----";
        const mode = m.mode ? ` (${m.mode})` : "";
        console.log(`  - [${wl}]${mode} ${String(d.heroName || d.hero || `Hero#${d.heroId}`).padEnd(15)} ${d.kills}/${d.deaths}/${d.assists} | Gold ${d.money} | Dmg ${d.heroDamage}`);
      }
    }
  }
  if (t?.verified) {
    const bonus = t.firstTopup2x.map((x) => `${x.title}=${x.available ? "tersedia" : "terpakai"}`).join(", ");
    console.log(`
Top-Up 2x  : ${bonus || "-"}`);
    if (t.smileZone !== null) console.log(`SmileOne   : zone=${t.smileZone}, price_mult=${t.smilePriceMultiplier}`);
  }
  const errKeys = Object.keys(res.errors || {});
  if (errKeys.length) console.log("\nErrors     :", JSON.stringify(res.errors));
};
var main = async () => {
  const argv = process.argv.slice(2);
  let includeStore = false;
  let includeRaw = false;
  let summaryMode = false;
  let fullMode = false;
  let detailMode = false;
  let selfMode = false;
  let outPath = null;
  let lang = "id";
  let help = false;
  const positional = [];
  for (let i = 0; i < argv.length; i += 1) {
    const a = argv[i];
    if (a === "--full") fullMode = true;
    else if (a === "--detail") detailMode = true;
    else if (a === "--self") selfMode = true;
    else if (a === "--store") includeStore = true;
    else if (a === "--raw") includeRaw = true;
    else if (a === "--summary" || a === "-s") summaryMode = true;
    else if (a === "--out" || a === "-o") outPath = argv[++i];
    else if (a === "--lang" || a === "-l") lang = argv[++i] || "id";
    else if (a === "--help" || a === "-h") help = true;
    else if (!a.startsWith("-")) positional.push(a);
  }
  if (help || !positional.length && !selfMode && !includeStore) {
    console.error("usage: node stak.mjs <roleId> [zoneId] [--full] [--detail] [--summary] [--out file.json] [--store] [--raw] [--lang id|en]");
    console.error("       node stak.mjs detail <roleId> [zoneId]");
    console.error("       node stak.mjs --self");
    return;
  }
  const options = { lang };
  try {
    if (selfMode) {
      const session = await guestLogin(options);
      try {
        const { account, zoneId } = session.auth;
        const out = { roleId: account, zoneId, profile: null, stats: null, errors: {} };
        try {
          out.profile = await session.profile(account, zoneId);
        } catch (error) {
          out.errors.profile = error.message;
        }
        try {
          out.stats = await session.stats(account, zoneId);
        } catch (error) {
          out.errors.stats = error.message;
        }
        enrichProfile(out.profile, out.stats);
        console.log(stringify(out));
      } finally {
        session.close();
      }
      return;
    }
    const subcommand = String(positional[0] || "").toLowerCase();
    if (subcommand === "detail" || subcommand === "match") {
      detailMode = true;
      positional.shift();
    }
    const target = positional.length > 1 ? `${positional[0]} ${positional[1]}` : positional[0];
    if (!target && !includeStore) {
      console.error("missing roleId");
      process.exitCode = 1;
      return;
    }
    let result = {};
    if (target) {
      if (detailMode) result = await matchDetailsFor(target, options);
      else if (fullMode) result = await fullStats(target, void 0, options);
      else result = await stalk(target, options);
    }
    if (includeStore) {
      result.store = await fetchPlayStoreInfo("com.mobile.legends");
    }
    if (!includeRaw && target && !detailMode) {
      if (result.profile) {
        delete result.profile.raw;
        delete result.profile.tags;
      }
      if (result.stats) {
        delete result.stats.raw;
        delete result.stats.profile;
      }
    }
    if (outPath) {
      const resolved = import_node_path.default.resolve(outPath);
      import_node_fs.default.mkdirSync(import_node_path.default.dirname(resolved), { recursive: true });
      import_node_fs.default.writeFileSync(resolved, JSON.stringify(result, null, 2), "utf8");
      console.log(`[OK] Saved to ${resolved}`);
    }
    if (summaryMode && !detailMode) {
      printSummary(result);
    } else if (!outPath) {
      console.log(stringify(result));
    }
  } catch (error) {
    console.error(error.stack || String(error));
    process.exitCode = 1;
  }
};
var isMain = process.argv[1] && import_meta.url === (0, import_node_url.pathToFileURL)(import_node_path.default.resolve(process.argv[1])).href;
if (isMain) main();
// Annotate the CommonJS export names for ESM import in node:
0 && (module.exports = {
  GAME_PROTOCOL_AVAILABLE,
  HERO_NAMES,
  MlbbError,
  PLAY_STORE_URL,
  PVP_MODE_NAMES,
  SKIN_NAMES,
  closeSession,
  enrichGameStats,
  enrichProfileBadges,
  enrichStats,
  fetchHeroMap,
  fetchPlayStoreInfo,
  fetchTopupStatus,
  fullStats,
  gameHistory,
  gameMatchDetails,
  gameProfile,
  gameStats,
  guestLogin,
  heroName,
  matchDetailsFor,
  playerStats,
  rankOf,
  skinNameFor,
  stalk
});
