const TIERS = ['Warrior', 'Elite', 'Master', 'Grandmaster', 'Epic', 'Legend', 'Mythic', 'Mythical Honor', 'Mythical Glory', 'Mythical Immortal'];
const DIVS = {
  Warrior: ['III', 'II', 'I'],
  Elite: ['III', 'II', 'I'],
  Master: ['IV', 'III', 'II', 'I'],
  Grandmaster: ['V', 'IV', 'III', 'II', 'I'],
  Epic: ['V', 'IV', 'III', 'II', 'I'],
  Legend: ['V', 'IV', 'III', 'II', 'I']
};

function progress(c) {
  if (!c) return -1;
  const ti = TIERS.indexOf(c.rank);
  if (ti < 0) return -1;
  const stars = Number(c.stars) || 0;
  if (ti >= 6) return ti * 1000 + stars;
  const d = DIVS[c.rank] || [];
  return ti * 1000 + Math.max(0, d.indexOf(c.division)) * 20 + stars;
}

// Gabungkan WIN/LOSE dari statistik ranked (bisa telat beberapa menit) dengan perubahan rank/bintang profil.
function mergeWinLose(prev, next, statsWin, statsLose) {
  let win = Math.max(0, Math.floor(Number(statsWin) || 0));
  let lose = Math.max(0, Math.floor(Number(statsLose) || 0));
  if (!prev || TIERS.indexOf(prev.rank) < 0) return { win, lose };
  const a = progress(prev);
  const b = progress(next);
  const pw = Math.max(0, Math.floor(Number(prev.win) || 0));
  const pl = Math.max(0, Math.floor(Number(prev.lose) || 0));
  if (b > a && win <= pw) win = pw + 1;
  if (b < a && lose <= pl) lose = pl + 1;
  if (win < pw) win = pw;
  if (lose < pl) lose = pl;
  return { win, lose };
}

module.exports = { progress, mergeWinLose };
