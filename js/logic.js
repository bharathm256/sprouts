/* Rules for mastery, coins, streaks and wilting. Pure functions so they can be tested. */
(function () {
  const DAY = NS.DAY, pad = n => String(n).padStart(2, '0');
  const dayKey = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };

  // true when s is a real "MM-DD" date (02-29 is allowed)
  const mmdd = s => {
    const m = typeof s === 'string' && /^(\d\d)-(\d\d)$/.exec(s);
    return !!m && +m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][+m[1] - 1];
  };

  const L = NS.logic = {
    dayKey,
    // id of the first switched-on skin whose MM-DD range includes today (year ignored), or ''
    skin: (list, now) => {
      if (!Array.isArray(list)) return '';
      const d = new Date(now), md = `${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
      for (const k of list) {
        if (!k || typeof k !== 'object' || k.on !== true || typeof k.id !== 'string' || !k.id || !mmdd(k.start) || !mmdd(k.end)) continue;
        if (k.start <= k.end ? md >= k.start && md <= k.end : md >= k.start || md <= k.end) return k.id;
      }
      return '';
    },
    level: s => Math.min(5, 1 + Math.floor(s / 20)),                 // mastery 0-19 -> level 1 ... 80-100 -> level 5
    stage: s => (s <= 0 ? 0 : s < 30 ? 1 : s < 60 ? 2 : s < 100 ? 3 : 4), // seed, sprout, leaves, bud, flower
    // right answer: big jumps early, small jumps near 100 (like IXL). Second try earns half.
    gain: (was, first) => { const g = was < 40 ? 14 : was < 70 ? 10 : was < 90 ? 6 : 4; return Math.min(100, was + (first ? g : Math.ceil(g / 2))); },
    // wrong answer: small drop early, bigger drop near mastery
    loss: was => Math.max(0, was - (was < 50 ? 4 : was < 90 ? 7 : 10)),
    coins: (level, first, run, dbl) => {
      let c = 5 + level * 2;
      if (!first) c = Math.ceil(c / 2);
      if (dbl) c *= 2;
      if (first && run > 0 && run % 5 === 0) c += 20;                  // 5-in-a-row bonus
      return c;
    },
    // 0 = fresh, 1 = drooping, 2 = brown. Only mastered skills wilt.
    wilt: (rec, now, days) => {
      if (!rec || rec.s < 100 || !rec.t) return 0;
      const d = (now - rec.t) / DAY;
      return d >= days * 2 ? 2 : d >= days ? 1 : 0;
    },
    rollToday: (S, now) => { const k = dayKey(now); if (S.today.date !== k) S.today = { date: k, n: 0, goalHit: false }; },
    // call once per answered question; returns true the moment today's goal is reached
    markPractice: (S, now) => {
      const k = dayKey(now);
      if (S.streak.last !== k) { S.streak.days = S.streak.last === dayKey(now - DAY) ? S.streak.days + 1 : 1; S.streak.last = k; }
      L.rollToday(S, now);
      S.today.n++;
      if (!S.today.goalHit && S.today.n >= S.settings.goal) { S.today.goalHit = true; return true; }
      return false;
    },
    // shop: seasonal items can only be bought from the season's first to last day (device date, any year)
    onSale: (item, now) => {
      const se = item.season && NS.SHOP_SEASONS[item.season];
      if (!item.season) return true;
      if (!se) return false;
      const md = dayKey(now).slice(5);
      return md >= se.from && md <= se.to;
    },
    canBuy: (S, item, now) => L.onSale(item, now) && S.coins >= item.price && !(item.cat !== 'perk' && S.owned[item.id]),
    // sorts shop items into sections: christmas (seasonal, on sale, not owned), avatar, garden, perk, mine (owned avatar/garden)
    shopSections: (S, now) => {
      const r = { christmas: [], avatar: [], garden: [], perk: [], mine: [] };
      NS.SHOP_ITEMS.forEach(x => {
        if (x.cat === 'perk') r.perk.push(x);
        else if (S.owned[x.id]) r.mine.push(x);
        else if (!L.onSale(x, now)) return;
        else if (x.season) r.christmas.push(x);
        else r[x.cat].push(x);
      });
      return r;
    },
    streakShown: (S, now) => (S.streak.last === dayKey(now) || S.streak.last === dayKey(now - DAY) ? S.streak.days : 0)
  };
})();
