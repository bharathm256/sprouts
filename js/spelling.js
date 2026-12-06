/*
  SPELLING QUESTION GENERATOR  –  NS.GEN.spell(L, focus, p)
  Uses the word lists in data/spelling.js. A spelling question looks like:
    { q: instruction, a: answer (lower-case text), subj: 'spelling',
      mode: 'choice' (tap one of q.choices) | 'letters' (type with q.keys tiles),
      pic: emoji, shown: pattern like "sh__p" or "hop + ing", sentence: "The ____ sails on the sea.",
      say: what the tablet reads aloud, h: hint, op: details for the mistake detective, v: "Show me" picture }
*/
(function () {
  const { R } = NS;
  const V = 'aeiou', ABC = 'abcdefghijklmnopqrstuvwxyz';
  const shuffle = arr => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = R(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const blankOut = (w, s, e) => w.slice(0, s) + '_'.repeat(e - s) + w.slice(e);
  const showSentence = s => s.replace('_', '____');
  const fillSentence = (s, w) => s.replace('_', s.startsWith('_') ? w[0].toUpperCase() + w.slice(1) : w);

  const RULES = {
    plain: 'Just add the ending to the end of the word.',
    es: 'Words that end in s, x, sh or ch add -es.',
    double: 'Short vowel and one consonant at the end? Double the last letter before adding the ending: hop → hopping.',
    drope: 'Word ends in a silent e? Drop the e before adding -ing or -ed: bake → baking.',
    yies: 'Word ends in a consonant + y? Change the y to i, then add -es or -ed: baby → babies.'
  };
  NS.SPELL_RULES = RULES;

  function parse(str, kind) {
    const f = str.split('|');
    if (kind === 'sight') return { word: f[0], sent: f[1], miss: (f[2] || '').split(',').filter(Boolean) };
    if (kind === 'suffix') {
      const [lhs, ans] = f[0].split('='), [base, suf] = lhs.split('+');
      return { base, suf, word: ans || base + suf, sent: f[1], rule: f[2] || (suf === 'es' ? 'es' : 'plain') };
    }
    if (kind === 'compound') { const [a, b] = f[0].split('+'); return { a, b, word: a + b, pic: f[1], sent: f[2] }; }
    if (kind === 'contraction') { const [full, word] = f[0].split('='); return { full, word, sent: f[1] }; }
    return { word: f[0], pic: f[1], sent: f[2] };
  }
  NS.parseSpell = parse;

  // Believable misspellings, best first: mistakes kids really make with this skill's pattern, then common sound swaps,
  // then other near-misses.
  const ALT = {
    ai: ['ay', 'a', 'ia'], ay: ['ai', 'a', 'ae'], ee: ['ea', 'e', 'ie'], ea: ['ee', 'e', 'ae'], oa: ['ow', 'o', 'ao'],
    igh: ['ie', 'i', 'ihg'], oo: ['u', 'ew', 'ue'], ou: ['ow', 'u', 'oo'], ow: ['ou', 'o', 'oa'], oi: ['oy', 'o', 'io'], oy: ['oi', 'o', 'yo'],
    ew: ['oo', 'ue', 'u'], ue: ['oo', 'ew', 'u'],
    ar: ['or', 'er', 'r'], or: ['ar', 'er', 'r'], er: ['ur', 'ir', 'r'], ir: ['ur', 'er', 'r'], ur: ['er', 'ir', 'r'],
    sh: ['ch', 's', 'th'], ch: ['sh', 'c', 'tch'], th: ['f', 't', 'sh'], wh: ['w', 'h', 'hw'], ck: ['k', 'c', 'kc']
  };
  const LONG = { a: 'ai', e: 'ee', i: 'ie', o: 'oa', u: 'ue' };
  function misspell(w, cat) {
    const t1 = [], t2 = [], t3 = [], seen = new Set([w]);
    const add = (arr, x) => { if (x && !seen.has(x) && /^[a-z']+$/.test(x)) { seen.add(x); arr.push(x); } };
    const rep = (a, b) => { const i = w.indexOf(a); return i >= 0 ? w.slice(0, i) + b + w.slice(i + a.length) : null; };
    const firstOf = list => list.map(t => [w.indexOf(t), t]).filter(x => x[0] >= 0).sort((x, y) => x[0] - y[0] || y[1].length - x[1].length)[0];
    const group = { digraph: ['sh', 'ch', 'th', 'wh', 'ck'], team: ['igh', 'ai', 'ay', 'ee', 'ea', 'oa', 'oo', 'ou', 'ow', 'oi', 'oy', 'ew', 'ue'], rctrl: ['ar', 'or', 'er', 'ir', 'ur'] }[cat];
    if (group) { const f = firstOf(group); if (f) { ALT[f[1]].forEach(b => add(t1, rep(f[1], b))); if (cat === 'rctrl') add(t1, rep(f[1], f[1][1] + f[1][0])); } }
    if (cat === 'blend') for (let i = 0; i < w.length - 1; i++) if (!V.includes(w[i]) && !V.includes(w[i + 1])) {
      add(t1, w.slice(0, i) + w.slice(i + 1)); add(t1, w.slice(0, i + 1) + w.slice(i + 2));
      if (w[i + 2] && V.includes(w[i + 2])) add(t1, w.slice(0, i + 1) + w[i + 2] + w[i + 1] + w.slice(i + 3));
    }
    if (cat === 'silente') {
      const m = w.match(/^(.*?)([aeiou])([^aeiou]+)e$/);
      add(t1, w.slice(0, -1));
      if (m) { add(t1, m[1] + LONG[m[2]] + m[3]); add(t1, m[1] + m[2] + 'e' + m[3]); }
    }
    if (cat === 'vowel') { const vi = [...w].findIndex(c => V.includes(c)); for (const v of V) if (v !== w[vi]) add(t1, w.slice(0, vi) + v + w.slice(vi + 1)); }
    [['ck', 'k'], ['c', 'k'], ['k', 'c'], ['x', 'cks'], ['ee', 'ea'], ['ai', 'ay'], ['oa', 'ow'], ['er', 'ur']].forEach(([a, b]) => add(t2, rep(a, b)));
    if (w.endsWith('e') && w.length > 3) add(t2, w.slice(0, -1));
    const vi = [...w].findIndex(c => V.includes(c));
    if (vi >= 0) for (const v of V) if (v !== w[vi]) add(t3, w.slice(0, vi) + v + w.slice(vi + 1));
    for (let i = 1; i < w.length - 1; i++) add(t3, w.slice(0, i) + w[i + 1] + w[i] + w.slice(i + 2));
    for (let i = 1; i < w.length; i++) add(t3, w.slice(0, i) + w.slice(i + 1));
    add(t3, w + w[w.length - 1]);
    return shuffle(t1).concat(shuffle(t2), shuffle(t3));
  }
  NS.misspell = misspell;

  function distractors(e, kind, n, cat) {
    const w = e.word, out = [], add = x => { if (x && x !== w && !out.includes(x)) out.push(x); };
    if (kind === 'sight') shuffle(e.miss).forEach(add);
    if (kind === 'suffix') {
      add(e.base + e.suf);                                                  // the "just stick it on" mistake
      if (e.rule === 'drope') add(e.base.slice(0, -1) + e.base.slice(-2, -1) + e.suf);
      if (e.rule === 'yies') { add(e.base + (e.suf === 'es' ? 's' : e.suf)); add(e.base.slice(0, -1) + 'ys'); }
      if (e.rule === 'plain' || e.rule === 'es') { add(e.base + e.base.slice(-1) + e.suf); add(e.base + (e.suf === 'es' ? 's' : 'e' + e.suf)); }
      add(w.replace(/ing$/, 'in')); add(w.replace(/ed$/, w.endsWith('ped') || w.endsWith('ked') ? 't' : 'd')); add(w.replace(/ies$/, 'ys'));
    }
    if (kind === 'contraction') {
      const i = w.indexOf("'"), bare = w.replace("'", '');
      add(bare); add(bare.slice(0, i - 1) + "'" + bare.slice(i - 1)); add(bare.slice(0, i + 1) + "'" + bare.slice(i + 1));
    }
    misspell(w, cat).forEach(add);
    return out.slice(0, n);
  }

  function findChunk(w, patterns) {
    let best = null;
    patterns.forEach(pt => { const i = w.indexOf(pt); if (i >= 0 && (!best || i < best[0] || (i === best[0] && pt.length > best[1] - best[0]))) best = [i, i + pt.length]; });
    return best;
  }
  function highlight(e, p) {
    const w = e.word;
    if (p.patterns) { const c = findChunk(w, p.patterns); return c ? [c] : []; }
    if (p.cat === 'silente') { const vi = [...w.slice(0, -1)].map((c, i) => (V.includes(c) ? i : -1)).filter(i => i >= 0).pop(); return [[vi, vi + 1], [w.length - 1, w.length]]; }
    if (p.kind === 'suffix') { let k = 0; while (k < e.base.length && e.base[k] === w[k]) k++; return [[k, w.length]]; }
    if (p.kind === 'compound') return [[e.a.length, w.length]];
    if (p.kind === 'contraction') { const i = w.indexOf("'"); return [[i, i + 1]]; }
    return [];
  }
  function keysFor(w, L) {
    const apos = w.includes("'") ? ["'"] : [];
    if (L >= 5) return ABC.split('').concat(apos);
    const letters = [...new Set(w.replace(/'/g, '').split(''))];
    const extra = shuffle(ABC.split('').filter(c => !letters.includes(c))).slice(0, L === 3 ? 2 : 5);
    return shuffle(letters.concat(extra)).concat(apos);
  }

  NS.GEN.spell = (L, f, p, ctx) => {
    const list = NS.SPELL[p.list];
    // which words this level may use: whole list for p.all skills, otherwise easier words first
    const upto = p.all ? list.length : Math.min(list.length, Math.max(6, Math.ceil(list.length * (0.5 + 0.5 * (L - 1) / 4))));
    // never repeat: pick from words not asked recently; if every word was asked, use the one asked longest ago
    const recent = (ctx && ctx.recent) || [], age = i => recent.indexOf('w:' + parse(list[i], p.kind === 'letter' ? 'word' : p.kind).word);
    const idx = Array.from({ length: upto }, (_, i) => i), fresh = idx.filter(i => age(i) < 0);
    const oldest = idx.slice().sort((a, b) => age(a) - age(b)).slice(0, Math.max(1, Math.floor(upto / 2)));   // all asked: the older half, shuffled
    const pool = fresh.length ? fresh : oldest, pickI = pool[R(0, pool.length - 1)];
    const e = parse(list[pickI], p.kind), w = e.word;
    const base = { subj: 'spelling', pic: e.pic || '', h: p.tip };

    /* Kindergarten letter-sound skills: first / last / middle vowel */
    if (p.kind === 'letter') {
      const i = p.pos === 'first' ? 0 : p.pos === 'last' ? w.length - 1 : [...w].findIndex(c => V.includes(c));
      const a = w[i], where = p.pos === 'vowel' ? 'middle' : p.pos;
      const pool = (p.pos === 'vowel' ? V : 'bcdfghjklmnprstvwxz').split('').filter(c => c !== a);
      const n = p.pos === 'vowel' ? (L <= 2 ? 3 : 5) : (L <= 2 ? 3 : L <= 4 ? 5 : 0);
      const q = Object.assign(base, {
        q: `What is the ${where} sound?`, a, shown: blankOut(w, i, i + 1), say: `What is the ${where} sound in ${w}?`,
        op: { k: 'letter', word: w, pos: where },
        v: { t: 'word', word: w, hi: [[i, i + 1]], pic: e.pic, rule: `${w} ${where === 'first' ? 'starts with' : where === 'last' ? 'ends with' : 'has this vowel in the middle:'} ${a}.` }
      });
      if (n) { q.mode = 'choice'; q.choices = shuffle([a].concat(shuffle(pool).slice(0, n - 1))); }
      else { q.mode = 'letters'; q.keys = ABC.split(''); }
      return q;
    }

    const pre = p.kind === 'suffix' ? `${e.base} + ${e.suf} →` : p.kind === 'contraction' ? `${e.full} →` : p.kind === 'compound' ? `${e.a} + ${e.b} →` : '';
    const rule = p.kind === 'suffix' ? RULES[e.rule] : p.tip;
    const q = Object.assign(base, {
      a: w, sentence: e.sent ? showSentence(e.sent) : '',
      // the word is spoken once, inside its sentence (contractions: the two words, then the sentence)
      say: p.kind === 'contraction' ? `${e.full}. ${fillSentence(e.sent, w)}` : e.sent ? fillSentence(e.sent, w) : `${w}.`,
      shown: p.kind === 'suffix' ? `${e.base} + ${e.suf}` : p.kind === 'contraction' ? e.full : '',
      op: p.kind === 'suffix' ? { k: 'suffix', base: e.base, suf: e.suf, rule: e.rule }
        : p.kind === 'contraction' ? { k: 'contraction', full: e.full }
        : { k: 'word', cat: p.cat || (p.kind === 'compound' ? 'compound' : ''), sight: p.kind === 'sight' },
      v: { t: 'word', word: w, hi: highlight(e, p), pic: e.pic, pre, rule }
    });
    if (p.kind === 'suffix') q.h = RULES[e.rule];

    // Compound words, levels 1-2: pick the missing second word
    if (p.kind === 'compound' && L <= 2) {
      const others = [...new Set(list.map(s => parse(s, 'compound').b).filter(b => b !== e.b))];
      return Object.assign(q, { mode: 'choice', a: e.b, q: 'Which word finishes the compound word?', shown: `${e.a} + ____`,
        choices: shuffle([e.b].concat(shuffle(others).slice(0, L === 1 ? 2 : 3))), op: { k: 'part', a: e.a, word: w },
        say: `${e.a} plus what word makes ${w}?` });
    }
    const chunk = p.patterns && findChunk(w, p.patterns);
    if (L === 2 && chunk) {
      const c = w.slice(chunk[0], chunk[1]);
      const others = shuffle(p.patterns.filter(x => x !== c)).sort((x, y) => Math.abs(x.length - c.length) - Math.abs(y.length - c.length));
      return Object.assign(q, { mode: 'choice', a: c, q: 'Which letters are missing?', shown: blankOut(w, chunk[0], chunk[1]),
        choices: shuffle([c].concat(others.slice(0, 2))), op: { k: 'chunk', cat: p.cat, word: w } });
    }
    if (L <= 2) {
      return Object.assign(q, { mode: 'choice', q: 'Which spelling is right?', choices: shuffle([w].concat(distractors(e, p.kind, L === 1 ? 2 : 3, p.cat))) });
    }
    return Object.assign(q, {
      mode: 'letters', keys: keysFor(w, L),
      q: p.kind === 'suffix' ? 'Add the ending. Spell the new word.' : p.kind === 'contraction' ? 'Write the contraction.' : p.kind === 'compound' ? 'Spell the compound word.' : 'Spell the word.'
    });
  };
})();
