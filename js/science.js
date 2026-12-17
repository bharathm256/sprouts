/*
  SCIENCE QUESTION GENERATOR  –  NS.GEN.sci(L, focus, p, ctx)
  Uses the animal table in data/science.js. A science question looks like:
    { q: question, a: answer (lower-case word), subj: 'science', mode: 'choice', choices: [words], pics: { word: emoji },
      key: unique id for no-repeat picking, pic: emoji the question is about (optional), say: read aloud, h: a science fact,
      op: { k: 'sci', kind, f, trait, who, tips } for the mistake detective (tips: a short tip for each wrong choice), v: "Show me" picture }
  Level 1 names the animal; 2 sounds and moves; 3 babies and homes; 4 food and body covering; 5 groups and day or night.
*/
(function () {
  const { R } = NS, D = NS.SCIENCE;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const art = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
  const cap = s => s[0].toUpperCase() + s.slice(1);

  // parse the table: tr[field] = { p: [asked values], s: [true but never asked] }
  const animals = D.animals.map(line => {
    const [w, e, rest] = line.split('|'), tr = {};
    rest.split(';').forEach(fld => {
      const [k, v] = fld.split(':'), t = tr[k] = { p: [], s: [] };
      v.split(',').forEach(x => (x.endsWith('?') ? t.s : t.p).push(x.replace('?', '')));
    });
    return { w, e, tr };
  });
  const byW = {};
  animals.forEach(a => { byW[a.w] = a; });
  const prim = (w, f) => (byW[w] && byW[w].tr[f] ? byW[w].tr[f].p : []);
  const has = (w, f, v) => !!(byW[w] && byW[w].tr[f]) && (byW[w].tr[f].p.includes(v) || byW[w].tr[f].s.includes(v));
  const picOf = w => (byW[w] ? byW[w].e : D.foods[w]);
  const alike = (a, b) => D.alike.some(g => g.includes(a) && g.includes(b));
  NS.SCI = { animals, has, prim, picOf };

  const MOVES = ['fly', 'swim', 'hop', 'crawl'], COVERS = ['fur', 'feathers', 'scales'], GROUPS = ['bird', 'fish', 'bug', 'mammal'], TIMES = ['night', 'day'];
  const specs = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  const add = (L, kind, f, trait, a, who) => specs[L].push({ L, kind, f, trait, a, who, key: ['sci', kind.slice(3).toLowerCase(), who || trait || '', a].filter(Boolean).join(':') });
  animals.forEach(an => {
    add(1, 'sciName', null, null, an.w);
    prim(an.w, 's').forEach(s => add(2, 'sciSound', 's', s, an.w));
    prim(an.w, 'm').filter(m => MOVES.includes(m)).forEach(m => add(2, 'sciMove', 'm', m, an.w));
    prim(an.w, 'b').forEach(b => add(3, 'sciBaby', 'b', b, an.w));
    prim(an.w, 'h').forEach(h => add(3, 'sciHome', 'h', h, an.w));
    prim(an.w, 'f').forEach(f => add(4, 'sciFood', 'f', f, f, an.w));
    prim(an.w, 'c').filter(c => COVERS.includes(c)).forEach(c => add(4, 'sciCover', 'c', c, an.w));
    prim(an.w, 'g').filter(g => GROUPS.includes(g)).forEach(g => add(5, 'sciGroup', 'g', g, an.w));
    prim(an.w, 't').forEach(t => add(5, 'sciTime', 't', t, an.w));
  });
  // food questions are "What does a cow eat?": the answer is the food, so the key names the animal and the food
  specs[4].forEach(sp => { if (sp.kind === 'sciFood') sp.key = `sci:food:${sp.who}:${sp.a}`; });
  NS.SCI.specs = specs;

  const text = (sp) => {
    const { kind, trait: t, a, who } = sp;
    if (kind === 'sciName') return [`Tap the ${a}.`, `This is ${art(a)}.`];
    if (kind === 'sciSound') return [`Which animal says ${t}?`, `${cap(art(a))} says ${t}.`];
    if (kind === 'sciMove') return [`Which one can ${t}?`, `${cap(art(a))} ${D.verbs[t]}.`];
    if (kind === 'sciBaby') return [`${cap(art(t))} grows up to be which animal?`, `${cap(art(t))} grows up to be ${art(a)}.`];
    if (kind === 'sciHome') return [`Which animal lives ${D.homes[t]}?`, `${cap(art(a))} lives ${D.homes[t]}.`];
    if (kind === 'sciFood') return [`What does ${art(who)} eat?`, `${cap(art(who))} eats ${a}.`];
    if (kind === 'sciCover') return [`Which animal has ${t}?`, `${cap(art(a))} has ${D.covers[t]}.`];
    if (kind === 'sciGroup') return [`Which one is ${D.groups[t]}?`, `${cap(art(a))} is ${D.groups[t]}.`];
    return [`Which animal is awake ${t === 'night' ? 'at night' : 'in the day'}?`, `${cap(art(a))} is awake ${t === 'night' ? 'at night' : 'in the day'}.`];
  };
  const clueFor = sp => D.clues[['sciMove', 'sciCover', 'sciGroup', 'sciTime'].includes(sp.kind) ? sp.trait : sp.kind];

  // what is true about the wrong pick d, then a clue toward the right answer
  const tip = (sp, d) => {
    let m;
    if (sp.kind === 'sciName') m = `That is ${art(d)}.`;
    else if (sp.kind === 'sciSound') m = `${cap(art(d))} says ${prim(d, 's')[0]}.`;
    else if (sp.kind === 'sciMove') m = `${cap(art(d))} ${D.verbs[prim(d, 'm')[0]]}.`;
    else if (sp.kind === 'sciBaby') m = `${cap(art(d))}'s baby is called ${art(prim(d, 'b')[0])}.`;
    else if (sp.kind === 'sciHome') m = `${cap(art(d))} lives ${D.homes[prim(d, 'h')[0]]}.`;
    else if (sp.kind === 'sciFood') m = `${cap(d)} is food for ${art(animals.find(x => prim(x.w, 'f').includes(d)).w)}.`;
    else if (sp.kind === 'sciCover') m = `${cap(art(d))} has ${D.covers[prim(d, 'c')[0]]}.`;
    else if (sp.kind === 'sciGroup') m = `${cap(art(d))} is ${D.groups[prim(d, 'g')[0]]}.`;
    else m = `${cap(art(d))} is awake ${prim(d, 't')[0] === 'night' ? 'at night' : 'in the day'}.`;
    return `${m} ${clueFor(sp)}`;
  };

  function build(sp, L) {
    const n = L === 1 ? 3 : 4;
    const cands = sp.kind === 'sciFood' ? Object.keys(D.foods).filter(x => !has(sp.who, 'f', x))
      : sp.kind === 'sciName' ? animals.map(x => x.w).filter(x => x !== sp.a)
      : animals.map(x => x.w).filter(x => !has(x, sp.f, sp.trait) && prim(x, sp.f).length);
    const picked = [sp.a];
    shuffle(cands).forEach(c => { if (picked.length < n && !picked.some(x => alike(x, c))) picked.push(c); });
    const [q, fact] = text(sp), pics = {};
    picked.forEach(w => { pics[w] = picOf(w); });
    const tips = {};
    picked.slice(1).forEach(w => { tips[w] = tip(sp, w); });
    const o = { k: 'sci', kind: sp.kind, f: sp.f, trait: sp.trait, who: sp.who, tips };
    return {
      subj: 'science', mode: 'choice', q, say: q, a: sp.a, choices: shuffle(picked), pics, key: sp.key, h: fact, op: o,
      pic: sp.who ? picOf(sp.who) : '', v: { t: 'word', word: sp.a, pic: picOf(sp.a), rule: fact }
    };
  }

  NS.GEN.sci = (L, f, p, ctx) => {
    // never repeat: pick from questions not asked recently; if all were asked, use one from the older half
    const pool = specs[L], recent = (ctx && ctx.recent) || [], age = i => recent.indexOf(pool[i].key);
    const idx = pool.map((_, i) => i), fresh = idx.filter(i => age(i) < 0);
    const oldest = idx.slice().sort((a, b) => age(a) - age(b)).slice(0, Math.max(1, Math.floor(idx.length / 2)));
    const from = fresh.length ? fresh : oldest;
    return build(pool[from[R(0, from.length - 1)]], L);
  };
})();
