/*
  SCIENCE QUESTION GENERATOR  –  NS.GEN.sci(L, focus, p, ctx)
  Five topics, chosen by p.topic: 'animals' (the default) uses the animal table in data/science.js; 'living' uses D.living (living things
  and what they need); 'plants' uses D.plants; 'senses' uses D.senses; 'weather' uses D.weather. A science question looks like:
    { q: question, a: answer (lower-case word), subj: 'science', mode: 'choice', choices: [words], pics: { word: emoji },
      key: unique id for no-repeat picking, pic: emoji the question is about (optional; the weather chart on level 5 of weather), say: read aloud, h: a science fact,
      op: { k: 'sci', kind, f, trait, who, tips } for the mistake detective (tips: a short tip for each wrong choice), v: "Show me" picture,
      names: { id: readable words } only when an answer id is not a plain word (level 4 of senses) }
  Animals, level 1 names the animal; 2 sounds and moves; 3 babies and homes; 4 food and body covering; 5 groups and day or night.
  Living things, level 1 alive or not alive; 2 the same with tricky pictures; 3 what animals need; 4 what plants need; 5 what happens when a need is missing.
  Plants, level 1 names plants; 2 plant parts (SVG drawings); 3 seed to plant; 4 food from plants; 5 where plants grow and plants in each season.
  Five senses, level 1 body parts; 2 which sense or body part; 3 describing words (loud, hot, soft, sweet); 4 which two senses; 5 staying healthy and safe.
  Weather, level 1 names the weather; 2 what to wear or bring; 3 the four seasons; 4 day and night, sun and shade; 5 storm safety and a 4-day weather chart.
*/
(function () {
  const { R } = NS, D = NS.SCIENCE;
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  // no "a" before words in D.noArt; D.display spells a few words for reading (tv -> TV)
  const art = w => (D.noArt.includes(w) ? '' : (/^[aeiou]/.test(w) ? 'an ' : 'a ')) + (D.display[w] || w);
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
    else if (sp.kind === 'sciFood') m = `${cap(d)} ${D.plural.includes(d) ? 'are' : 'is'} food for ${art(animals.find(x => prim(x.w, 'f').includes(d)).w)}.`;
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

  // ---------- topic: living things ----------
  const LV = D.living, the = w => (LV.the.includes(w) ? 'the ' + w : art(w));
  const things = LV.things.map(l => { const [w, e, al, lv, r] = l.split('|'); return { w, e, alive: al === '1', tricky: lv === 't', r }; });
  const stuff = LV.stuff.map(l => { const [w, e, r] = l.split('|'); return { w, e, r }; });
  const tBy = {}, sBy = {};
  things.forEach(t => { tBy[t.w] = t; });
  stuff.forEach(t => { sBy[t.w] = t; });
  const lpic = w => (LV.needs[w] || (tBy[w] && tBy[w].e) || sBy[w].e);
  const lAlike = (a, b) => LV.alike.some(g => g.includes(a) && g.includes(b));
  const livingSpecs = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  const ladd = (L, kind, key, sp) => livingSpecs[L].push(Object.assign({ L, kind, key }, sp));
  things.forEach(t => {
    const ask = t.alive ? 'yes' : 'no';
    ladd(t.tricky ? 2 : 1, 'sciAlive', `sci:alive:${ask}:${t.w}`, { a: t.w, ask });
  });
  LV.animals.forEach(w => Object.keys(LV.animalNeed).forEach(n => ladd(3, 'sciAnimalNeed', `sci:aneed:${w}:${n}`, { a: n, who: w })));
  LV.plants.forEach(w => Object.keys(LV.plantFact).forEach(n => ladd(4, 'sciPlantNeed', `sci:pneed:${w}:${n}`, { a: n, who: w })));
  LV.plants.forEach(w => Object.keys(LV.plantMissing).forEach(n => ladd(5, 'sciMissing', `sci:missing:${n}:${w}`, { a: 'wilted', who: w, cause: n })));
  LV.missing.forEach(l => { const [who, q, a, fact] = l.split('|'); ladd(5, 'sciMissing', `sci:missing:${a}:${who}`, { a, who, q, fact }); });
  NS.SCI.livingSpecs = livingSpecs;

  // what is true about a thing, e.g. "A dog is alive. It eats, drinks, breathes and grows."
  const thingFact = w => `${cap(the(w))} is ${tBy[w].alive ? '' : 'not '}alive. It ${tBy[w].r}.`;

  function buildLiving(sp, L) {
    const n = L === 1 ? 3 : 4, a = sp.a, who = sp.who;
    let cands, q, fact, tip;
    if (sp.kind === 'sciAlive') {
      const alive = sp.ask === 'yes';
      cands = things.filter(t => t.alive !== alive && (alive ? (L === 1 ? !t.tricky : t.tricky) : (L === 1 ? !t.tricky : true))).map(t => t.w);
      q = alive ? 'Which one is alive?' : 'Which one is not alive?'; fact = thingFact(a);
      tip = d => `${thingFact(d)} ${LV.clues[alive ? 'sciAlive' : 'sciNotAlive']}`;
    } else {
      cands = stuff.map(t => t.w);
      tip = d => `${cap(art(d))} ${sBy[d].r}, but it does not keep a living thing alive. ${LV.clues[sp.kind === 'sciPlantNeed' ? 'sciPlantNeed' : 'sciAnimalNeed']}`;
      if (sp.kind === 'sciAnimalNeed') {
        q = { food: `${cap(art(who))} is hungry. What does it need?`, water: `${cap(art(who))} is thirsty. What does it need?`,
          air: `What does ${art(who)} breathe in to stay alive?`, shelter: `Where can ${art(who)} stay safe from the rain and cold?` }[a];
        fact = `${cap(art(who))} needs ${LV.animalNeed[a]}.`;
      } else if (sp.kind === 'sciPlantNeed') {
        q = { water: `${cap(art(who))} is thirsty. What does it need?`, sunlight: `${cap(art(who))} is stuck in a dark room. What does it need?`,
          air: `What does ${art(who)} take in through its leaves?` }[a];
        fact = `${cap(art(who))} ${LV.plantFact[a]}`;
      } else if (sp.q) {
        q = sp.q; fact = sp.fact;
        tip = d => `${cap(art(d))} ${sBy[d].r}, but it does not keep a living thing alive. ${LV.clues.sciAnimalNeed}`;
      } else {
        // a plant that is missing something: the wilted plant is the right pick, the healthy plants are wrong
        cands = LV.healthy.filter(x => x !== who);
        q = sp.cause === 'water' ? `This ${who} has no water. What will happen to it?` : `This ${who} is kept in the dark with no sunlight. What will happen to it?`;
        fact = `${cap(art(who))} ${LV.plantMissing[sp.cause]}`;
        tip = d => `${cap(art(d))} has all it needs, so it stays healthy. ${LV.clues.sciMissing}`;
      }
    }
    const picked = [a];
    shuffle(cands).forEach(c => { if (picked.length < n && !picked.some(x => lAlike(x, c))) picked.push(c); });
    const pics = {}, tips = {};
    picked.forEach(w => { pics[w] = a === 'wilted' && w === a ? '🥀' : lpic(w); });
    picked.slice(1).forEach(w => { tips[w] = tip(w); });
    return {
      subj: 'science', mode: 'choice', q, say: q, a, choices: shuffle(picked), pics, key: sp.key, h: fact,
      op: { k: 'sci', kind: sp.kind, f: null, trait: null, who, tips }, pic: who ? lpic(who) : '', v: { t: 'word', word: a, pic: pics[a], rule: fact }
    };
  }

  // ---------- topic: plants ----------
  const PL = D.plants, split = l => l.split('|');
  const pnames = {}; PL.names.forEach(l => { const [w, e] = split(l); pnames[w] = e; });
  const pAlike = (a, b) => PL.alike.some(g => g.includes(a) && g.includes(b));
  const sequences = {}; PL.grow.forEach(l => { const [id, st] = split(l); sequences[id] = st.split(','); });
  const foods = PL.foods.map(l => { const [w, e, k] = split(l), tr = { p: [], s: [] }; k.split(',').forEach(x => (x.endsWith('?') ? tr.s : tr.p).push(x.replace('?', ''))); return { w, e, tr }; });
  const fBy = {}; foods.forEach(f => { fBy[f.w] = f; });
  const where = PL.where.map(l => { const [w, e, at, a] = split(l); return { w, e, at, asked: a === 'a' }; });
  const seasons = PL.seasons.map(l => { const [w, e, r] = split(l); return { w, e, r }; });
  const wBy = {}, sBy2 = {}; where.forEach(x => { wBy[x.w] = x; }); seasons.forEach(x => { sBy2[x.w] = x; });
  const ORDER = ['first', 'second', 'third', 'last'];
  const plantSpecs = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  const padd = (L, kind, key, sp) => plantSpecs[L].push(Object.assign({ L, kind, key }, sp));
  PL.names.forEach(l => { const w = split(l)[0]; padd(1, 'sciPlantName', `sci:pname:${w}`, { a: w, q: `Tap the ${w}.`, fact: `This is ${art(w)}.` }); });
  Object.keys(PL.parts).forEach(w => padd(2, 'sciPart', `sci:part:tap:${w}`, { a: w, q: `Tap the ${w}.`, fact: PL.partInfo[w], tap: true }));
  PL.partQs.forEach((l, i) => { const [w, q] = split(l); padd(2, 'sciPart', `sci:part:do${i}:${w}`, { a: w, q, fact: PL.partInfo[w] }); });
  Object.keys(sequences).forEach(id => {
    const st = sequences[id], list = `First ${st.join(', then ')}.`, one = (name, a, q) => padd(3, 'sciGrow', `sci:grow:${id}:${name}`, { a, q, fact: `${cap(art(a))} comes ${ORDER[st.indexOf(a)]}. ${list}`, seq: id });
    one('first', st[0], 'What comes first?'); one('last', st[3], 'What comes last?');
    for (let i = 0; i < 3; i++) one(`next:${st[i]}`, st[i + 1], `What comes next after ${art(st[i])}?`);
    for (let i = 1; i < 4; i++) one(`before:${st[i]}`, st[i - 1], `What comes before ${art(st[i])}?`);
    PL.growQs.map(split).filter(x => x[0] === id).forEach((x, i) => one(`x${i}`, x[2], x[1]));
  });
  const ASKED = { 'fruit': 'Which one is a fruit?', 'vegetable': 'Which one is a vegetable?', 'seed': 'Which one is a seed we eat?', 'root': 'Which one is a root we eat?' };
  foods.forEach(f => f.tr.p.forEach(k => padd(4, 'sciPlantFood', `sci:pfood:${k}:${f.w}`, { a: f.w, q: ASKED[k], kindOf: k, fact: `${cap(art(f.w))} is ${PL.foodKinds[k]}.` })));
  where.filter(x => x.asked).forEach(x => padd(5, 'sciPlantWhere', `sci:where:${x.w}`, { a: x.w, q: `Which plant grows ${x.at}?`, fact: `${cap(art(x.w))} grows ${x.at}.` }));
  PL.seasonQs.forEach((l, i) => { const [w, q] = split(l); padd(5, 'sciSeason', `sci:season:${i}:${w}`, { a: w, q, fact: sBy2[w].r }); });
  NS.SCI.plantSpecs = plantSpecs;

  function buildPlants(sp, L) {
    const n = L === 1 ? 3 : 4, a = sp.a;
    let cands, picOfW, tip;
    if (sp.kind === 'sciPlantName') {
      cands = PL.names.map(l => split(l)[0]).filter(x => x !== a); picOfW = w => pnames[w];
      tip = d => `That is ${art(d)}. ${PL.clues.sciPlantName}`;
    } else if (sp.kind === 'sciPart') {
      cands = Object.keys(PL.parts).filter(x => x !== a); picOfW = w => PL.parts[w];
      tip = d => `${PL.partInfo[d]} ${PL.clues[sp.tap ? 'sciPartTap' : 'sciPart']}`;
    } else if (sp.kind === 'sciGrow') {
      cands = sequences[sp.seq].filter(x => x !== a); picOfW = w => PL.growEmoji[w];
      tip = d => `${cap(art(d))} comes ${ORDER[sequences[sp.seq].indexOf(d)]}. ${PL.clues.sciGrow}`;
    } else if (sp.kind === 'sciPlantFood') {
      cands = foods.filter(f => !f.tr.p.includes(sp.kindOf) && !f.tr.s.includes(sp.kindOf)).map(f => f.w); picOfW = w => fBy[w].e;
      tip = d => `${cap(art(d))} is ${PL.foodKinds[fBy[d].tr.p[0]]}. ${PL.clues[sp.kindOf]}`;
    } else if (sp.kind === 'sciPlantWhere') {
      cands = where.filter(x => x.w !== a).map(x => x.w); picOfW = w => wBy[w].e;
      tip = d => `${cap(art(d))} grows ${wBy[d].at}. ${PL.clues.sciPlantWhere}`;
    } else {
      cands = seasons.map(x => x.w).filter(x => x !== a); picOfW = w => sBy2[w].e;
      tip = d => `${sBy2[d].r} ${PL.clues.sciSeason}`;
    }
    const picked = [a];
    shuffle(cands).forEach(c => { if (picked.length < n && !picked.some(x => pAlike(x, c))) picked.push(c); });
    const pics = {}, tips = {};
    picked.forEach(w => { pics[w] = picOfW(w); });
    picked.slice(1).forEach(w => { tips[w] = tip(w); });
    return {
      subj: 'science', mode: 'choice', q: sp.q, say: sp.q, a, choices: shuffle(picked), pics, key: sp.key, h: sp.fact,
      op: { k: 'sci', kind: sp.kind, f: null, trait: null, who: undefined, tips }, pic: '', v: { t: 'word', word: a, pic: pics[a], rule: sp.fact }
    };
  }

  // ---------- topic: five senses and my body ----------
  const SN = D.senses, spl = l => l.split('|'), lcFirst = t => t[0].toLowerCase() + t.slice(1);
  const sAlike = (a, b) => SN.alike.some(g => g.includes(a) && g.includes(b));
  const bodyParts = SN.body.map(spl).map(([w, e, r]) => ({ w, e, r })), bodyBy = {}; bodyParts.forEach(x => { bodyBy[x.w] = x; });
  const senseList = SN.senses.map(spl).map(([w, body, e, r]) => ({ w, body, e, r })), senseBy = {}, senseOfBody = {};
  senseList.forEach(x => { senseBy[x.w] = x; senseOfBody[x.body] = x; });
  const feelThings = SN.feel.map(spl).map(([w, e, ph, qs]) => ({ w, e, ph, qs: qs.split(',') })), fBy2 = {}; feelThings.forEach(x => { fBy2[x.w] = x; });
  const oppo = w => { const g = SN.feelPairs.find(p => p.includes(w)); return g[1 - g.indexOf(w)]; };
  const safeThings = {}; SN.safe.map(spl).forEach(([w, e, r]) => { safeThings[w] = { e, r }; });
  const pairId = ids => SN.senseOrder.filter(x => ids.includes(x)).join('');
  const pairName = ids => SN.senseOrder.filter(x => ids.includes(x)).join(' and ');
  const pairPic = ids => SN.senseOrder.filter(x => ids.includes(x)).map(x => senseBy[x].e).join('');
  const senseSpecs = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  // one question: the right id, the wrong ids to choose from, a picture and a tip for each id, and an optional readable name for each id
  const sadd = (L, kind, key, a, q, fact, ids, pics, tips, names) => senseSpecs[L].push({ L, kind, key, a, q, fact, cands: ids.filter(x => x !== a), pics, tips, names });
  const bodyIds = bodyParts.map(x => x.w), bodyPics = {}, bodyTips = {};
  bodyParts.forEach(x => { bodyPics[x.w] = x.e; bodyTips[x.w] = `${x.r} ${SN.clues.sciBody}`; });
  bodyIds.forEach(w => sadd(1, 'sciBody', `sci:body:tap:${w}`, w, `Tap the ${w}.`, bodyBy[w].r, bodyIds, bodyPics, bodyTips));
  SN.bodyQs.forEach((l, i) => { const [w, q] = spl(l); sadd(1, 'sciBody', `sci:body:do${i}:${w}`, w, q, bodyBy[w].r, bodyIds, bodyPics, bodyTips); });
  const partIds = senseList.map(x => x.body), kindIds = senseList.map(x => x.w), partPics = {}, partTips = {}, kindPics = {}, kindTips = {};
  senseList.forEach(x => {
    partPics[x.body] = kindPics[x.w] = x.e; partTips[x.body] = kindTips[x.w] = `${x.r}. ${SN.clues.sciSense}`;
  });
  SN.senseQs.forEach((l, i) => {
    const [t, a, q] = spl(l), body = t === 'body', fact = `${senseList.find(x => (body ? x.body : x.w) === a).r}.`;
    sadd(2, 'sciSense', `sci:sense:${t}${i}:${a}`, a, q, fact, body ? partIds : kindIds, body ? partPics : kindPics, body ? partTips : kindTips);
  });
  feelThings.forEach(x => x.qs.forEach(w => {
    const ids = feelThings.filter(y => y.qs.includes(oppo(w))).map(y => y.w), pics = {}, tips = {};
    ids.concat(x.w).forEach(id => { pics[id] = fBy2[id].e; });
    ids.forEach(id => { tips[id] = `${cap(fBy2[id].ph)} is ${oppo(w)}. ${SN.clues.sciFeel}`; });
    sadd(3, 'sciFeel', `sci:feel:${w}:${x.w}`, x.w, `Which one is ${w}?`, `${cap(x.ph)} is ${w}.`, ids.concat(x.w), pics, tips);
  }));
  SN.twoQs.forEach(l => {
    const [id, q, right, unused, fact] = spl(l), a = pairId(right.split(',')), pics = {}, tips = {}, names = {}, ids = [];
    SN.senseOrder.forEach((x, i) => SN.senseOrder.slice(i + 1).forEach(y => {
      const pr = [x, y], pid = pairId(pr);
      // a wrong pair must hold a sense that plays no part, so it can never be a fair answer too
      if (pid === a || pr.some(z => unused.split(',').includes(z))) {
        ids.push(pid); pics[pid] = pairPic(pr); names[pid] = pairName(pr);
        if (pid !== a) tips[pid] = `${senseBy[x].r}, and ${lcFirst(senseBy[y].r)}. ${SN.clues.sciTwoSenses}`;
      }
    }));
    sadd(4, 'sciTwoSenses', `sci:two:${id}`, a, q, fact, ids, pics, tips, names);
  });
  SN.safeQs.forEach((l, i) => {
    const [a, q, wrong] = spl(l), ids = wrong.split(','), pics = { [a]: safeThings[a].e }, tips = {};
    ids.forEach(w => { pics[w] = safeThings[w].e; tips[w] = `${safeThings[w].r} ${SN.clues.sciSafe}`; });
    sadd(5, 'sciSafe', `sci:safe:${i}:${a}`, a, q, safeThings[a].r, ids.concat(a), pics, tips);
  });
  NS.SCI.senseSpecs = senseSpecs;

  function buildSenses(sp, L) {
    const n = L === 1 ? 3 : 4, picked = [sp.a];
    shuffle(sp.cands).forEach(c => { if (picked.length < n && !picked.some(x => sAlike(x, c))) picked.push(c); });
    const pics = {}, tips = {}, names = {};
    picked.forEach(w => { pics[w] = sp.pics[w]; if (sp.names) names[w] = sp.names[w]; });
    picked.slice(1).forEach(w => { tips[w] = sp.tips[w]; });
    const o = {
      subj: 'science', mode: 'choice', q: sp.q, say: sp.q, a: sp.a, choices: shuffle(picked), pics, key: sp.key, h: sp.fact,
      op: { k: 'sci', kind: sp.kind, f: null, trait: null, who: undefined, tips }, pic: '', v: { t: 'word', word: sp.names ? '' : sp.a, pic: pics[sp.a], rule: sp.fact }
    };
    if (sp.names) o.names = names;
    return o;
  }

  // ---------- topic: weather, seasons and sky ----------
  const WD = D.weather, wAlike = (a, b) => WD.alike.some(g => g.includes(a) && g.includes(b));
  const weathers = WD.names.map(spl).map(([w, e, r]) => ({ w, e, r })), weatherBy = {}; weathers.forEach(x => { weatherBy[x.w] = x; });
  const numbers = WD.numbers.map(spl).map(([w, e]) => ({ w, e })), numPics = {}, numIds = numbers.map(x => x.w); numbers.forEach(x => { numPics[x.w] = x.e; });
  const lineTable = lines => { const t = {}; lines.map(spl).forEach(([w, e, r]) => { t[w] = { e, r }; }); return t; };
  const wearBy = lineTable(WD.wear), skyBy = lineTable(WD.sky), stormBy = lineTable(WD.storm);
  const weatherSpecs = { 1: [], 2: [], 3: [], 4: [], 5: [] };
  // one question like a senses one, plus an optional picture the question is about (the weather chart)
  const wadd = (L, kind, key, a, q, fact, ids, pics, tips, pic) => weatherSpecs[L].push({ L, kind, key, a, q, fact, cands: ids.filter(x => x !== a), pics, tips, pic });
  const weatherIds = weathers.map(x => x.w), weatherPics = {}, weatherTips = {};
  weathers.forEach(x => { weatherPics[x.w] = x.e; weatherTips[x.w] = `${x.r} ${WD.clues.sciWeather}`; });
  weatherIds.forEach(w => wadd(1, 'sciWeather', `sci:wname:tap:${w}`, w, `Tap the ${w} one.`, weatherBy[w].r, weatherIds, weatherPics, weatherTips));
  WD.nameQs.forEach((l, i) => { const [w, q] = spl(l); wadd(1, 'sciWeather', `sci:wname:do${i}:${w}`, w, q, weatherBy[w].r, weatherIds, weatherPics, weatherTips); });
  // levels 2, 4 and 5 (storms): the right id, a question and three wrong ids, all from one table of ids with a picture and a line
  const pickQs = (L, kind, prefix, qs, by, clue) => qs.forEach((l, i) => {
    const [a, q, wrong] = spl(l), ids = wrong.split(','), pics = { [a]: by[a].e }, tips = {};
    ids.forEach(w => { pics[w] = by[w].e; tips[w] = `${by[w].r} ${clue}`; });
    wadd(L, kind, `sci:${prefix}:${i}:${a}`, a, q, by[a].r, ids.concat(a), pics, tips);
  });
  pickQs(2, 'sciWear', 'wear', WD.wearQs, wearBy, WD.clues.sciWear);
  // the seasons, their pictures and facts are read from the Plants data
  const seasonIds = seasons.map(x => x.w), seasonPics = {}; seasons.forEach(x => { seasonPics[x.w] = x.e; });
  const seasonTips = clue => { const t = {}; seasons.forEach(x => { t[x.w] = `${x.r} ${clue}`; }); return t; };
  WD.seasonOrder.forEach((s, i, o) => {
    const next = o[(i + 1) % o.length], prev = o[(i + o.length - 1) % o.length];
    wadd(3, 'sciSeasons', `sci:wseason:after:${s}`, next, `What season comes after ${s}?`, `${sBy2[next].r} ${cap(next)} comes after ${s}.`, seasonIds, seasonPics, seasonTips(WD.clues.sciSeasonOrder));
    wadd(3, 'sciSeasons', `sci:wseason:before:${s}`, prev, `What season comes before ${s}?`, `${sBy2[prev].r} ${cap(prev)} comes before ${s}.`, seasonIds, seasonPics, seasonTips(WD.clues.sciSeasonOrder));
  });
  WD.seasonQs.forEach((l, i) => { const [a, q] = spl(l); wadd(3, 'sciSeasons', `sci:wseason:do${i}:${a}`, a, q, sBy2[a].r, seasonIds, seasonPics, seasonTips(WD.clues.sciSeasons)); });
  pickQs(4, 'sciSky', 'sky', WD.skyQs, skyBy, WD.clues.sciSky);
  pickQs(5, 'sciStorm', 'storm', WD.stormQs, stormBy, WD.clues.sciStorm);
  // charts: 4 days of weather emoji; the question is about counting them
  const bare = t => t.replace(/️/g, '');
  const chartDays = {}, chartPic = {};
  WD.charts.map(spl).forEach(([id, e]) => {
    chartPic[id] = e; chartDays[id] = [];
    for (let rest = bare(e); rest;) { const x = weathers.find(y => rest.startsWith(bare(y.e))); chartDays[id].push(x.w); rest = rest.slice(bare(x.e).length); }
  });
  const count = (id, w) => chartDays[id].filter(x => x === w).length;
  WD.chartQs.forEach(l => {
    const [id, kind, w] = spl(l), days = chartDays[id], intro = 'The chart shows 4 days.', clue = WD.clues.sciChart, tips = {}, key = `sci:chart:${id}:${kind}${w ? ':' + w : ''}`;
    if (kind === 'most') {
      const top = weatherIds.slice().sort((x, y) => count(id, y) - count(id, x))[0];
      weatherIds.forEach(d => { tips[d] = `${cap(d)} was on ${count(id, d)} of the 4 days. ${clue}`; });
      wadd(5, 'sciChart', key, top, `${intro} Which weather did the chart show the most?`, `${cap(top)} was on ${count(id, top)} of the 4 days, more than any other weather.`, weatherIds, weatherPics, tips, chartPic[id]);
    } else if (kind === 'count') {
      const n = count(id, w);
      numbers.forEach((x, i) => { tips[x.w] = `${i + 1} is not the number of ${w} days. ${clue}`; });
      wadd(5, 'sciChart', key, numIds[n - 1], `${intro} How many days were ${w}?`, `The chart shows ${n} ${w} ${n === 1 ? 'day' : 'days'}.`, numIds, numPics, tips, chartPic[id]);
    } else {
      const n = days.indexOf(w) + 1;
      numbers.forEach((x, i) => { tips[x.w] = `Day ${i + 1} was ${days[i]}, not ${w}. ${clue}`; });
      wadd(5, 'sciChart', key, numIds[n - 1], `${intro} Which day was ${w}? Count from the left.`, `Day ${n} was ${w}.`, numIds, numPics, tips, chartPic[id]);
    }
  });
  NS.SCI.weatherSpecs = weatherSpecs;

  function buildWeather(sp, L) {
    const n = L === 1 ? 3 : 4, picked = [sp.a];
    shuffle(sp.cands).forEach(c => { if (picked.length < n && !picked.some(x => wAlike(x, c))) picked.push(c); });
    const pics = {}, tips = {};
    picked.forEach(w => { pics[w] = sp.pics[w]; });
    picked.slice(1).forEach(w => { tips[w] = sp.tips[w]; });
    return {
      subj: 'science', mode: 'choice', q: sp.q, say: sp.q, a: sp.a, choices: shuffle(picked), pics, key: sp.key, h: sp.fact,
      op: { k: 'sci', kind: sp.kind, f: null, trait: null, who: undefined, tips }, pic: sp.pic || '', v: { t: 'word', word: sp.a, pic: pics[sp.a], rule: sp.fact }
    };
  }

  NS.GEN.sci = (L, f, p, ctx) => {
    const topic = p && p.topic, living = topic === 'living', plants = topic === 'plants', senses = topic === 'senses', weather = topic === 'weather';
    const pool = (weather ? weatherSpecs : senses ? senseSpecs : plants ? plantSpecs : living ? livingSpecs : specs)[L];
    const build1 = weather ? buildWeather : senses ? buildSenses : plants ? buildPlants : living ? buildLiving : build;
    // never repeat: pick from questions not asked recently; if all were asked, use one from the older half
    const recent = (ctx && ctx.recent) || [], age = i => recent.indexOf(pool[i].key);
    const idx = pool.map((_, i) => i), fresh = idx.filter(i => age(i) < 0);
    const oldest = idx.slice().sort((a, b) => age(a) - age(b)).slice(0, Math.max(1, Math.floor(idx.length / 2)));
    const from = fresh.length ? fresh : oldest;
    return build1(pool[from[R(0, from.length - 1)]], L);
  };
})();
