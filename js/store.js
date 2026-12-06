/* Saving progress on this device (localStorage), plus backup / restore. */
(function () {
  const fresh = () => ({
    v: 1,
    jv: 1,         // journey layout of this save (see data/journey.js)
    profile: { name: '', friends: ['Sam', 'Ava'], pet: 'Biscuit', interests: ['animals'] },
    settings: { grade: 'K', lockGrade: false, goal: 20, wiltDays: 7, pin: '', sound: true, anim: true },
    subject: 'math',
    coins: 0, stars: 0,
    streak: { days: 0, last: '' },
    today: { date: '', n: 0, goalHit: false },
    perks: { hint: 1, skip: 1 }, dblLeft: 0, owned: {},
    sk: {},        // per skill: { st: stars per journey stage, s: % of stages done, n: answered, c: right first time, t: last practised (ms) }
    mist: {},      // mistake kind -> count
    answered: 0, correct: 0, best: 0,
    avatar: { skin: '#f2c7a5', hair: 'short', hairColor: '#2b1a10', shirt: '#3fa9f5', hat: '', glasses: '', outfit: '', extra: '' },
    recent: {},    // per skill: recently asked questions, so they don't repeat
    sheets: []     // worksheets: { code, day, made, key, graded: null | { at, right, answered, total, coins } }
  });

  // Fill anything missing from older saves with defaults; ignore values of the wrong type.
  function merge(base, o) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return base;
    for (const k in base) {
      if (!(k in o)) continue;
      const bv = base[k], ov = o[k];
      if (bv && typeof bv === 'object' && !Array.isArray(bv) && Object.keys(bv).length) base[k] = merge(bv, ov);
      else if (Array.isArray(bv) ? Array.isArray(ov) : (typeof ov === typeof bv && ov !== null)) base[k] = ov;
    }
    return base;
  }

  NS.store = {
    KEY: 'number-sprouts-v1',          // internal name kept from the app's first version so saved progress carries over
    fresh, merge,
    load() { let raw = null; try { raw = JSON.parse(localStorage.getItem(this.KEY)); } catch (e) {} return merge(fresh(), raw); },
    save(S) { try { localStorage.setItem(this.KEY, JSON.stringify(S)); return true; } catch (e) { return false; } },
    exportJSON: S => JSON.stringify({ app: 'number-sprouts', exported: new Date().toISOString(), state: S }),
    importJSON(text) {
      let o; try { o = JSON.parse(text); } catch (e) { throw new Error('That file could not be read.'); }
      if (!o || o.app !== 'number-sprouts' || !o.state) throw new Error('That is not a Sprouts backup file.');
      return merge(fresh(), o.state);
    },
    reset() { try { localStorage.removeItem(this.KEY); } catch (e) {} return fresh(); }
  };
})();
