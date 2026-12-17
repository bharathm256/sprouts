/* Journey rules (pure functions, tested) and picking questions without repeats. */
(function () {
  const J = NS.journey = {
    stages: () => NS.JOURNEY.stages,
    total: () => NS.JOURNEY.stages.length,
    // stars for a finished stage from points (2 per first-try answer, 1 per second try)
    stars(points, max) { const p = max ? points / max : 0; return p >= 0.9 ? 3 : p >= 0.7 ? 2 : p >= 0.5 ? 1 : 0; },
    starsOf: rec => (rec && Array.isArray(rec.st) ? rec.st : []),
    done: rec => J.starsOf(rec).filter(s => s > 0).length,                               // stages passed
    // index of the stage to play next (first unpassed), or total when everything is passed
    current(rec) { const st = J.starsOf(rec); for (let i = 0; i < J.total(); i++) if (!(st[i] > 0)) return i; return J.total(); },
    // the next stage waits until tomorrow if a new stage was already passed today (today = 'YYYY-MM-DD')
    waiting: (rec, today) => !!(today && rec && rec.pd === today && J.current(rec) < J.total()),
    unlocked: (rec, i, today) => i < J.total() && (i < J.current(rec) || (i === J.current(rec) && !J.waiting(rec, today))),
    percent: rec => Math.round(J.done(rec) / J.total() * 100),
    starCount: rec => J.starsOf(rec).reduce((a, b) => a + (b || 0), 0),
    // difficulty to use outside the journey (review, worksheets): the level of the stage being worked on
    levelFor(rec) { const i = Math.min(J.current(rec), J.total() - 1); return J.stages()[i].level; },
    // record a finished stage; returns what changed
    finish(rec, i, points, max, day) {
      const st = rec.st = J.starsOf(rec).slice(), stars = J.stars(points, max), before = st[i] || 0, wasDone = J.done(rec) === J.total();
      if (before === 0 && stars > 0 && day) rec.pd = day;          // remember the day a new stage was passed
      st[i] = Math.max(before, stars);
      for (let k = 0; k < st.length; k++) if (st[k] == null) st[k] = 0;
      rec.s = J.percent(rec);
      return { stars, newStars: Math.max(0, stars - before), firstPass: before === 0 && stars > 0, passed: stars > 0, allDone: !wasDone && J.done(rec) === J.total() };
    },
    // Parent corner: every skill back to Stage 1. Keeps coins, avatar, items, streak, settings and question history.
    restartAll(S) {
      Object.values(S.sk).forEach(r => { r.st = []; r.s = 0; delete r.pd; });
      S.stars = 0; S.recent = {};
    },
    // Saves from the first 5-stage layout: each old stage passed counts as one new stage (same position, same stars).
    // (Old stages were short, so this is deliberately conservative.)
    upgradeLayout(rec, from) {
      if (from >= 2 || !rec || !Array.isArray(rec.st)) return rec;
      const old = rec.st, k = old.filter((x, i) => i < 5 && x > 0).length;
      rec.st = old.slice(0, k).map(x => x || 1);
      rec.s = J.percent(rec);
      return rec;
    },
    // progress saved before journeys existed (mastery 0-100) becomes passed stages
    migrate(rec) {
      if (!rec || Array.isArray(rec.st)) return rec;
      const n = Math.min(J.total(), Math.floor((rec.s || 0) / 20));
      rec.st = Array.from({ length: n }, () => 2);
      rec.s = J.percent(rec);
      return rec;
    }
  };

  // Make a question, avoiding anything asked recently. recent = list of keys, oldest first.
  NS.questionKey = q => q.key || (q.v && q.v.t === 'word' ? 'w:' + q.v.word : q.q + '|' + JSON.stringify(q.show || ''));
  NS.pickFresh = (make, recent, tries = 80) => {
    let best = null, bestAge = Infinity;
    for (let i = 0; i < tries; i++) {
      const q = make(), at = recent.indexOf(NS.questionKey(q));
      if (at < 0) return q;
      if (at < bestAge) { best = q; bestAge = at; }    // otherwise use the one seen longest ago
    }
    return best;
  };
  NS.remember = (recent, q, cap = 60) => { const k = NS.questionKey(q), i = recent.indexOf(k); if (i >= 0) recent.splice(i, 1); recent.push(k); while (recent.length > cap) recent.shift(); return recent; };
})();
