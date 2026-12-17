/* Automated checks for Sprouts. Run with tests/run-tests.sh (Mac) or open tests/tests.html in a browser. */
(function () {
  const results = NS.testResults = [];
  const test = (name, fn) => { try { fn(); results.push({ name, ok: true }); } catch (e) { results.push({ name, ok: false, err: String(e && e.message || e) }); } };
  const ok = (c, m) => { if (!c) throw new Error(m || 'assertion failed'); };
  const eq = (a, b, m) => { if (a !== b) throw new Error(`${m || ''} expected ${JSON.stringify(b)}, got ${JSON.stringify(a)}`); };

  const profile = { name: 'Maya', friends: ['Sam', 'Ava', 'Leo'], pet: 'Biscuit', interests: ['dinosaurs', 'space'] };
  const ALL = NS.allSkills();
  const checkSpell = (q, s, L) => {
    const where = `${s.id} L${L} "${q.a}"`;
    ok(typeof q.a === 'string' && /^[a-z']+$/.test(q.a), 'bad answer ' + where);
    ok(q.h && q.say && q.v, 'missing hint, read-aloud text or picture: ' + where);
    ok(!/undefined|NaN/.test(JSON.stringify(q)), 'undefined in ' + where);
    if (q.mode === 'choice') {
      ok(q.choices.includes(q.a), 'answer not among choices ' + where);
      eq(new Set(q.choices).size, q.choices.length, 'duplicate choices ' + where);
      ok(q.choices.length >= 3, 'too few choices ' + where);
    } else {
      eq(q.mode, 'letters', where);
      [...q.a].forEach(ch => ok(q.keys.includes(ch), `tile "${ch}" missing for ${where}`));
      const visible = [q.shown, q.sentence].join(' ').toLowerCase();
      if (q.a.length >= 3) ok(!new RegExp(`(^|[^a-z'])${q.a}($|[^a-z'])`).test(visible), 'answer visible on screen: ' + where + ' / ' + visible);
    }
    if (q.sentence) eq((q.sentence.match(/____/g) || []).length, 1, 'one blank ' + where);
    ok(NS.vis.render(q.v).includes('wtiles'), 'show-me picture ' + where);
    const said = (q.say.toLowerCase().match(new RegExp(`(^|[^a-z'])${q.v.word.replace("'", "\\'")}(?=$|[^a-z'])`, 'g')) || []).length;
    eq(said, 1, `the word should be spoken exactly once: "${q.say}"`);
    eq(NS.diagWord(q, q.a), null, 'detective must stay quiet on a right answer');
  };
  const checkSci = (q, s, L) => {
    const where = `${s.id} L${L} "${q.q}"`;
    ok(typeof q.a === 'string' && /^[a-z]+$/.test(q.a), 'bad answer ' + where);
    eq(q.subj, 'science', where); eq(q.mode, 'choice', where);
    ok(q.choices.includes(q.a), 'answer not among choices ' + where);
    eq(new Set(q.choices).size, q.choices.length, 'duplicate choices ' + where);
    eq(q.choices.length, L === 1 ? 3 : 4, 'number of choices ' + where);
    q.choices.forEach(c => ok(q.pics[c], `no emoji for ${c}: ${where}`));
    ok(q.say && q.h && q.key && q.v, 'missing read-aloud text, fact, key or picture: ' + where);
    ok(!/undefined|NaN/.test(JSON.stringify(q)), 'undefined in ' + where);
    ok(NS.vis.render(q.v).includes('wtiles'), 'show-me picture ' + where);
    eq(NS.diagAny(q, q.a), null, 'detective must stay quiet on a right answer');
  };
  const gen = (s, L, f) => NS.GEN[s.gen](L, f || null, s.p || {}, { profile });
  const N = 400;

  /* ---------- curriculum ---------- */
  test('curriculum has grades K, 1 and 2 in math and spelling', () => { eq(NS.CURRICULUM.map(g => g.id).join(','), 'K,1,2'); eq(NS.SPELLING_CURRICULUM.map(g => g.id).join(','), 'K,1,2'); });
  test('math skills stay first so old worksheet codes keep working', () =>
    eq(NS.allSkills().slice(0, 21).map(s => s.id).join(), NS.CURRICULUM.flatMap(g => g.skills.map(s => s.id)).join()));
  test('every spelling skill names a Common Core standard', () =>
    NS.SPELLING_CURRICULUM.forEach(g => g.skills.forEach(s => ok(/^(RF|L)\.(K|1|2)\.\d/.test(s.std) && s.std.includes('.' + g.id + '.'), s.id + ' ' + s.std))));
  test('spelling word lists: every entry is well-formed', () => {
    const uses = {};
    NS.SPELLING_CURRICULUM.forEach(g => g.skills.forEach(s => (uses[s.p.list] = uses[s.p.list] || []).push(s.p)));
    Object.entries(NS.SPELL).forEach(([list, entries]) => {
      ok(uses[list], 'list not used by any skill: ' + list);
      eq(new Set(entries.map(x => x.split('|')[0])).size, entries.length, 'duplicate word in ' + list);
      entries.forEach(str => uses[list].forEach(p => {
        const e = NS.parseSpell(str, p.kind === 'letter' ? 'word' : p.kind);
        ok(/^[a-z']+$/.test(e.word), `${list}: bad word in "${str}"`);
        if (e.sent) eq((e.sent.match(/_/g) || []).length, 1, `${list}: sentence needs exactly one _ : ${str}`);
        if (p.patterns) ok(p.patterns.some(pt => e.word.includes(pt)), `${list}: "${e.word}" has none of the patterns`);
        if (p.cat === 'silente') ok(/[aeiou][^aeiou]e$/.test(e.word), `${list}: ${e.word} should be vowel-consonant-e`);
        if (p.kind === 'letter') eq(e.word.length, 3, 'short-vowel words have 3 letters: ' + e.word);
        if (e.miss) { ok(e.miss.length >= 3, 'needs 3 misspellings: ' + str); e.miss.forEach(m => ok(m !== e.word, 'misspelling equals word ' + str)); }
        if (p.kind === 'suffix') ok(NS.SPELL_RULES[e.rule], 'unknown rule in ' + str);
      }));
    });
  });
  test('spelling levels: 1-2 are tap choices, 3-4 letter tiles, 5 the full alphabet', () => {
    ['sp-k-cvc', 'sp-1-digraph', 'sp-2-suffix', 'sp-2-contract'].forEach(id => {
      const s = ALL.find(x => x.id === id);
      for (let i = 0; i < 50; i++) {
        eq(gen(s, 1).mode, 'choice', id); eq(gen(s, 2).mode, 'choice', id);
        const t3 = gen(s, 3), t5 = gen(s, 5);
        eq(t3.mode, 'letters'); ok(t3.keys.length < 20, 'few tiles at level 3'); ok(t5.keys.length >= 26, 'full alphabet at level 5');
      }
    });
  });
  test('every skill has a unique id and an existing generator', () => {
    const ids = new Set();
    ALL.forEach(s => { ok(NS.GEN[s.gen], `${s.id}: no generator "${s.gen}"`); ok(!ids.has(s.id), 'duplicate id ' + s.id); ids.add(s.id); });
  });

  /* ---------- every generator, every level ---------- */
  ALL.forEach(s => test(`${s.id}: ${N * 5} questions are valid (answer, hint, pictures)`, () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < N; i++) {
      const q = gen(s, L);
      ok(typeof q.q === 'string' && q.q.length > 2, 'missing question text');
      if (s.subj === 'spelling') { checkSpell(q, s, L); continue; }
      if (s.subj === 'science') { checkSci(q, s, L); continue; }
      ok(Number.isInteger(q.a) && q.a >= 0, `bad answer ${q.a} for "${q.q}"`);
      ok(q.a < 10000, 'answer too long for the keypad: ' + q.a);
      ok(q.h, 'missing hint for ' + q.q);
      ok(!/undefined|NaN|\{\w+\}/.test(q.q), 'unfilled text: ' + q.q);
      if (q.v) { const h = NS.vis.render(q.v); ok(h.length > 20 && !/undefined|NaN/.test(h), `picture broken (${q.v.t}) for "${q.q}"`); }
      if (q.show) { const h = NS.vis.render(q.show, { inQuestion: 1 }); ok(h && !/undefined|NaN/.test(h), 'question picture broken for ' + q.q); }
      eq(NS.diag(q, q.a), null, 'detective must stay quiet on a right answer');
    }
  }));

  test('sums shown on screen match the stored answer', () => {
    let checked = 0;
    ALL.forEach(s => { for (let L = 1; L <= 5; L++) for (let i = 0; i < 200; i++) {
      const q = gen(s, L), m = q.q.match(/^(\d+)((?: [+−] (?:\d+|\?))+) = (\?|\d+)$/);
      if (!m) continue;
      const toks = q.q.replace(' = ', ' = ').split(' ');
      // replace "?" with the answer and check both sides balance
      const nums = toks.map(t => (t === '?' ? q.a : t));
      const eqAt = nums.indexOf('='); let lhs = +nums[0];
      for (let k = 1; k < eqAt; k += 2) lhs = nums[k] === '+' ? lhs + +nums[k + 1] : lhs - +nums[k + 1];
      eq(lhs, +nums[eqAt + 1], `"${q.q}" with answer ${q.a}:`); checked++;
    } });
    ok(checked > 1000, 'too few arithmetic questions checked: ' + checked);
  });

  test('levels get harder: level 5 numbers are bigger than level 1', () => {
    ['k-add', 'g1-add', 'g1-sub', 'g2-add', 'k-count', 'g2-arrays'].forEach(id => {
      const s = ALL.find(x => x.id === id), max = L => Math.max(...Array.from({ length: 300 }, () => gen(s, L).a));
      ok(max(5) > max(1), `${id}: level 5 max ${max(5)} not above level 1 max ${max(1)}`);
    });
  });
  test('two-digit addition: levels 1-2 never need carrying, level 3+ sometimes does', () => {
    const s = ALL.find(x => x.id === 'g2-add'); let carry3 = 0;
    for (let i = 0; i < 500; i++) { const q = gen(s, 2); ok(q.op.a % 10 + q.op.b % 10 < 10, 'carry at level 2: ' + q.q); }
    for (let i = 0; i < 500; i++) { const q = gen(s, 3); if (q.op.a % 10 + q.op.b % 10 >= 10) carry3++; }
    ok(carry3 > 50, 'level 3 should include carrying');
  });
  test('two-digit subtraction: levels 1-2 never need borrowing', () => {
    const s = ALL.find(x => x.id === 'g2-sub');
    for (let i = 0; i < 500; i++) { const q = gen(s, 2); ok(q.op.a % 10 >= q.op.b % 10, 'borrow at level 2: ' + q.q); }
  });
  test('mistake practice: "carry" and "borrow" focus always give that kind of question', () => {
    const add = ALL.find(x => x.id === 'g2-add'), sub = ALL.find(x => x.id === 'g2-sub');
    for (let i = 0; i < 300; i++) {
      const a = gen(add, 1, 'carry'); ok(a.op.a % 10 + a.op.b % 10 >= 10, 'no carry in ' + a.q);
      const b = gen(sub, 1, 'borrow'); ok(b.op.a % 10 < b.op.b % 10, 'no borrow in ' + b.q);
    }
  });

  /* ---------- mistake detective ---------- */
  const cases = [
    ['forgot to carry', { a: 61, op: { k: 'add', a: 37, b: 24 } }, 51, 'carry'],
    ['smaller from bigger', { a: 19, op: { k: 'sub', a: 52, b: 33 } }, 21, 'borrow'],
    ['borrowed but kept the ten', { a: 19, op: { k: 'sub', a: 52, b: 33 } }, 29, 'borrow'],
    ['subtracted instead of added', { a: 85, op: { k: 'add', a: 37, b: 48 } }, 11, 'op'],
    ['added instead of subtracted', { a: 4, op: { k: 'sub', a: 9, b: 5 } }, 14, 'op'],
    ['1 less instead of 1 more', { a: 8, op: { k: 'more', n: 7, dir: 'more' } }, 6, 'op'],
    ['picked the smaller number', { a: 9, op: { k: 'bigger', a: 4, b: 9 } }, 4, 'compare'],
    ['added only two of three', { a: 15, op: { k: 'three', a: 4, b: 5, c: 6 } }, 9, 'three'],
    ['+10 changed the ones', { a: 47, op: { k: 'tens', n: 37, d: 10 } }, 38, 'tens'],
    ['counted coins not cents', { a: 36, op: { k: 'coins', n: 5 } }, 5, 'coins'],
    ['added rows and columns', { a: 12, op: { k: 'mul', a: 3, b: 4 } }, 7, 'op'],
    ['gave the ones digit for tens', { a: 4, op: { k: 'place', n: 47, pl: 'tens' } }, 7, 'place'],
    ['added digits instead of composing', { a: 347, op: { k: 'compose', h: 3, t: 4, o: 7 } }, 14, 'place'],
    ['make 10: added both', { a: 3, op: { k: 'miss', a: 7, c: 10 } }, 17, 'op'],
    ['skip counted by 1', { a: 25, op: { k: 'skip', s: 5, last: 20 } }, 21, 'skip'],
    ['off by one', { a: 12, op: {} }, 13, 'off1'],
    ['swapped digits', { a: 42, op: {} }, 24, 'swap'],
    ['random wrong answer', { a: 42, op: {} }, 90, null]
  ];
  cases.forEach(([name, q, v, k]) => test(`detective: ${name}`, () => { const d = NS.diag(q, v); eq(d ? d.k : null, k); if (d) ok(NS.MISTAKE_NAMES[d.k], 'no label for ' + d.k); }));

  const scases = [
    ['forgot magic e', { a: 'cake', op: { k: 'word', cat: 'silente' } }, 'cak', 'silente'],
    ['missing h in sh', { a: 'ship', op: { k: 'word' } }, 'sip', 'digraph'],
    ['dropped a blend letter', { a: 'frog', op: { k: 'word' } }, 'fog', 'blend'],
    ['letters mixed up', { a: 'rain', op: { k: 'word' } }, 'rian', 'order'],
    ['vowel team missing', { a: 'boat', op: { k: 'word' } }, 'bot', 'team'],
    ['wrong short vowel', { a: 'cat', op: { k: 'word' } }, 'cot', 'vowel'],
    ['b/d reversal', { a: 'bed', op: { k: 'word' } }, 'ded', 'reversal'],
    ['bossy r', { a: 'bird', op: { k: 'word' } }, 'burd', 'rctrl'],
    ['no apostrophe', { a: "don't", op: { k: 'contraction', full: 'do not' } }, 'dont', 'apostrophe'],
    ['apostrophe in the wrong place', { a: "don't", op: { k: 'contraction', full: 'do not' } }, "do'nt", 'apostrophe'],
    ['forgot to double', { a: 'hopping', op: { k: 'suffix', base: 'hop', suf: 'ing', rule: 'double' } }, 'hoping', 'suffix'],
    ['forgot y to i', { a: 'babies', op: { k: 'suffix', base: 'baby', suf: 'es', rule: 'yies' } }, 'babyes', 'suffix'],
    ['kept the silent e', { a: 'baking', op: { k: 'suffix', base: 'bake', suf: 'ing', rule: 'drope' } }, 'bakeing', 'suffix'],
    ['sound-alike word', { a: 'their', op: { k: 'word', sight: true } }, 'there', 'homophone'],
    ['tricky word', { a: 'said', op: { k: 'word', sight: true } }, 'sed', 'sight'],
    ['c for k', { a: 'k', op: { k: 'letter', word: 'kid', pos: 'first' } }, 'c', 'ck'],
    ['wrong middle vowel', { a: 'u', op: { k: 'letter', word: 'sun', pos: 'middle' } }, 'o', 'vowel'],
    ['capitals and spaces are fine', { a: 'ship', op: { k: 'word' } }, ' Ship ', null]
  ];
  scases.forEach(([name, q, v, k]) => test(`spelling detective: ${name}`, () => { const d = NS.diagWord(q, v); eq(d ? d.k : null, k); if (d) ok(NS.MISTAKE_NAMES[d.k], 'no label for ' + d.k); }));

  /* ---------- story problems ---------- */
  test('every story template fills cleanly for every interest and level', () => {
    const banks = new Set(ALL.filter(s => s.gen === 'story').map(s => s.p.bank));
    NS.WORD.templates.forEach((t, ti) => {
      ok(banks.has(t.bank), `template ${ti} uses bank "${t.bank}" that no skill uses`);
      Object.keys(NS.WORD.interests).forEach(int => { for (let L = 1; L <= 5; L++) for (let i = 0; i < 40; i++) {
        const q = NS.fillStory(t, L, Object.assign({}, profile, { interests: [int] }));
        ok(!/\{|\}|undefined|NaN/.test(q.q), `template ${ti}: ${q.q}`);
        ok(Number.isInteger(q.a) && q.a >= 0, `template ${ti}: answer ${q.a}`);
        ok(/\b1 [a-z]+s\b/.test(q.q) === false || !/\{thing\}/.test(t.text), `template ${ti} produced "1 ...s": ${q.q}`);
      } });
    });
  });
  test('story problems use the child\'s name, friends and interests', () => {
    const s = ALL.find(x => x.id === 'g1-story'); let name = 0, friend = 0, dino = 0;
    for (let i = 0; i < 300; i++) { const q = gen(s, 3).q; if (q.includes('Maya')) name++; if (/Sam|Ava|Leo/.test(q)) friend++; if (/dinosaur|fossil|star|rocket|planet|space/.test(q)) dino++; }
    ok(name > 100 && friend > 50 && dino > 50, `name ${name}, friend ${friend}, interests ${dino}`);
  });
  test('story problems work with an empty profile', () => {
    NS.WORD.templates.forEach(t => { const q = NS.fillStory(t, 3, { name: '', friends: [], pet: '', interests: [] }); ok(!/undefined|\{/.test(q.q), q.q); });
  });

  /* ---------- mastery, coins, streaks, wilting ---------- */
  const LG = NS.logic;
  test('mastery: 0 to 100 takes 12 right answers in a row', () => { let s = 0, n = 0; while (s < 100) { s = LG.gain(s, true); n++; } eq(n, 12); });
  test('mastery stays between 0 and 100', () => { eq(LG.loss(2), 0); eq(LG.gain(99, true), 100); eq(LG.gain(99, false), 100); });
  test('mastery: second-try answers earn about half', () => ok(LG.gain(0, false) - 0 === 7));
  const shopItem = id => NS.SHOP_ITEMS.find(x => x.id === id), clockAt = (y, m, d, h, mi, se) => new Date(y, m - 1, d, h, mi, se).getTime();
  test('shop: Christmas items are on sale 1 to 31 December only, in any year', () => {
    [2026, 2031].forEach(y => ['santa', 'antlers', 'candycane'].forEach(id => {
      ok(!LG.onSale(shopItem(id), clockAt(y, 11, 30, 23, 59, 59)), id + ' 30 Nov'); ok(LG.onSale(shopItem(id), clockAt(y, 12, 1, 0, 0, 0)), id + ' 1 Dec');
      ok(LG.onSale(shopItem(id), clockAt(y, 12, 31, 23, 59, 59)), id + ' 31 Dec'); ok(!LG.onSale(shopItem(id), clockAt(y + 1, 1, 1, 0, 0, 0)), id + ' 1 Jan');
    }));
    [clockAt(2026, 7, 4, 12, 0, 0), clockAt(2026, 1, 1, 0, 0, 0)].forEach(t => ['party', 'hint', 'pond'].forEach(id => ok(LG.onSale(shopItem(id), t), id)));
  });
  test('shop: can-buy needs the season, enough coins, and not already owning an avatar or garden item', () => {
    const S = NS.store.fresh(), dec = clockAt(2026, 12, 10, 9, 0, 0), jul = clockAt(2026, 7, 10, 9, 0, 0);
    S.coins = 500; ok(LG.canBuy(S, shopItem('santa'), dec)); ok(!LG.canBuy(S, shopItem('santa'), jul), 'out of season');
    S.coins = 99; ok(!LG.canBuy(S, shopItem('santa'), dec), 'short of coins'); ok(LG.canBuy(S, shopItem('candycane'), dec));
    S.coins = 500; S.owned.santa = 1; S.owned.pond = 1; ok(!LG.canBuy(S, shopItem('santa'), dec), 'owned hat'); ok(!LG.canBuy(S, shopItem('pond'), jul), 'owned garden');
    S.perks.hint = 5; ok(LG.canBuy(S, shopItem('hint'), jul), 'perks repeat');
  });
  test('shop: sections follow the season and what is owned', () => {
    const S = NS.store.fresh(), dec = clockAt(2026, 12, 10, 9, 0, 0), jan = clockAt(2027, 1, 1, 0, 0, 0), ids = l => l.map(x => x.id).join(',');
    let P = LG.shopSections(S, dec);
    eq(ids(P.christmas), 'santa,antlers,candycane'); ok(!P.avatar.some(x => x.season) && !P.garden.some(x => x.season)); eq(P.mine.length, 0);
    P = LG.shopSections(S, jan); eq(P.christmas.length, 0); ok(![].concat(P.avatar, P.garden, P.perk, P.mine).some(x => x.season), 'hidden out of season');
    S.owned.santa = 1; S.owned.party = 1;
    [dec, jan].forEach(t => {
      P = LG.shopSections(S, t); eq(ids(P.mine), 'party,santa');
      ok(![].concat(P.christmas, P.avatar, P.garden).some(x => S.owned[x.id]), 'owned not for sale');
      eq(ids(P.perk), 'hint,skip,dbl');
    });
    eq(ids(LG.shopSections(S, dec).christmas), 'antlers,candycane');
  });
  test('levels follow mastery', () => { eq(LG.level(0), 1); eq(LG.level(19), 1); eq(LG.level(20), 2); eq(LG.level(85), 5); eq(LG.level(100), 5); });
  test('coins: base, second try, double, 5-in-a-row bonus', () => { eq(LG.coins(1, true, 1, false), 7); eq(LG.coins(1, false, 0, false), 4); eq(LG.coins(1, true, 1, true), 14); eq(LG.coins(1, true, 5, false), 27); });

  const at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();
  const fresh = () => NS.store.fresh();
  test('streak: days in a row count up, a missed day starts again at 1', () => {
    const S = fresh();
    LG.markPractice(S, at(2026, 1, 1)); LG.markPractice(S, at(2026, 1, 1, 18)); eq(S.streak.days, 1);
    LG.markPractice(S, at(2026, 1, 2)); eq(S.streak.days, 2);
    LG.markPractice(S, at(2026, 1, 3)); eq(S.streak.days, 3);
    eq(LG.streakShown(S, at(2026, 1, 4)), 3, 'still shown the next day');
    eq(LG.streakShown(S, at(2026, 1, 6)), 0, 'gone after a missed day');
    LG.markPractice(S, at(2026, 1, 6)); eq(S.streak.days, 1);
  });
  test('streak works across month and year ends', () => { const S = fresh(); LG.markPractice(S, at(2026, 12, 31)); LG.markPractice(S, at(2027, 1, 1)); eq(S.streak.days, 2); });
  test('daily goal: fires once, resets the next day', () => {
    const S = fresh(); S.settings.goal = 3; const hits = [];
    for (let i = 0; i < 5; i++) hits.push(LG.markPractice(S, at(2026, 2, 1)));
    eq(hits.join(','), 'false,false,true,false,false'); eq(S.today.n, 5);
    LG.markPractice(S, at(2026, 2, 2)); eq(S.today.n, 1); eq(S.today.goalHit, false);
  });
  test('wilting: only mastered skills wilt, after N days and 2N days', () => {
    const now = at(2026, 3, 20), r = d => ({ s: 100, t: now - d * NS.DAY });
    eq(LG.wilt(r(2), now, 7), 0); eq(LG.wilt(r(7), now, 7), 1); eq(LG.wilt(r(14), now, 7), 2);
    eq(LG.wilt({ s: 90, t: now - 30 * NS.DAY }, now, 7), 0); eq(LG.wilt(undefined, now, 7), 0);
  });

  /* ---------- worksheets ---------- */
  const WS = NS.sheets;
  const items = [{ id: 'k-make10', L: 2, n: 6 }, { id: 'g1-story', L: 3, n: 8 }, { id: 'g2-money', L: 5, n: 10 }];
  test('worksheet code: encode then decode gives the same skills', () => {
    const code = WS.encode({ seed: 123456789, items }), d = WS.decode(code);
    eq(d.seed, 123456789); eq(JSON.stringify(d.items), JSON.stringify(items));
    eq(WS.decode(' ' + code.toLowerCase().replace('-', ' - ') + ' ').code, code, 'typed loosely');
  });
  test('worksheet code: mistyped codes are rejected kindly', () => {
    ['', 'HELLO', '123456-ZZ9Z', '123456-0A6', '123456-0A0A', '123456-0A91'].forEach(c => {
      let msg = ''; try { WS.decode(c); } catch (e) { msg = e.message; } ok(/does not look right/.test(msg), `"${c}" was accepted`);
    });
  });
  test('worksheet: same code gives the same answers on any device (different profiles)', () => {
    const code = WS.encode({ seed: 987654, items });
    const a = WS.questions(code, profile), b = WS.questions(code, { name: 'Zed', friends: ['Ann'], pet: 'Rex', interests: ['cars'] });
    const ans = secs => secs.map(x => x.qs.map(q => q.a).join(',')).join('|');
    eq(ans(a), ans(b)); eq(ans(a), ans(WS.questions(code, profile)), 'repeatable');
    eq(a.map(x => x.qs.length).join(','), '6,8,10');
  });
  test('worksheet: different codes give different questions', () => {
    const q = seed => WS.questions(WS.encode({ seed, items: [{ id: 'g2-add', L: 3, n: 10 }] }), profile)[0].qs.map(x => x.q).join();
    ok(q(1) !== q(2));
  });
  test('worksheet: no repeated questions within a skill', () => {
    [['g1-add', 3], ['g2-add', 4], ['g2-sub', 2], ['g1-three', 3]].forEach(([id, L]) => {
      for (let seed = 1; seed < 40; seed++) {
        const qs = WS.questions(WS.encode({ seed, items: [{ id, L, n: 10 }] }), profile)[0].qs.map(x => x.q);
        eq(new Set(qs).size, qs.length, `${id} seed ${seed}: ${qs}`);
      }
    });
  });
  test('worksheet: making a sheet leaves normal practice random', () => {
    WS.questions(WS.encode({ seed: 5, items }), profile); eq(NS.rand, Math.random);
  });
  test('worksheet: every skill at every level prints cleanly', () => {
    ALL.forEach(s => { for (let L = 1; L <= 5; L++) {
      const sheet = { code: WS.encode({ seed: L * 77, items: [{ id: s.id, L, n: 12 }] }), day: '2026-12-05', key: true };
      const h = WS.html(sheet, WS.questions(sheet.code, profile), profile);
      ok(!/undefined|NaN/.test(h), `${s.id} L${L}`); ok(h.includes(sheet.code), 'code printed'); ok(h.includes('Answer key'), 'key page');
      ok(h.includes('class="ws-n">12<'), 'all 12 numbered');
    } });
  });
  test('worksheet: sheet shows the child name and a friendly date', () => {
    const sheet = { code: WS.encode({ seed: 3, items }), day: '2026-12-05' }, h = WS.html(sheet, WS.questions(sheet.code, profile), profile);
    ok(h.includes("Maya's Math Sprouts"), 'name'); ok(h.includes('Saturday, December 5'), 'date: ' + WS.dayLabel('2026-12-05')); ok(!h.includes('Answer key'), 'no key unless asked');
  });
  test('worksheet: spelling sheet has a read-aloud page and marks written words', () => {
    const sheet = { code: WS.encode({ seed: 42, items: [{ id: 'sp-1-digraph', L: 3, n: 6 }, { id: 'sp-k-sight', L: 1, n: 4 }] }), day: '2026-12-05' };
    const secs = WS.questions(sheet.code, profile), h = WS.html(sheet, secs, profile);
    ok(h.includes('Read these aloud'), 'read-aloud page'); ok(!h.includes('Answer key'), 'no key unless asked');
    secs[0].qs.forEach(q => ok(h.includes(NS.esc(q.say)), 'read-aloud text for ' + q.a));
    ok(h.includes('Circle the right spelling'), 'paper instruction for choices');
    const answers = secs.flatMap(sec => sec.qs.map((q, i) => (i === 0 ? q.a.toUpperCase() : i === 1 ? 'zzz' : q.a)));
    const g = WS.grade(secs, answers); eq(g.right, 8); eq(g.total, 10);
  });
  test('worksheet marking: right, wrong, blank and messy answers', () => {
    const secs = [{ qs: [{ q: '2 + 3 = ?', a: 5 }, { q: '9 − 4 = ?', a: 5 }, { q: '4 + 4 = ?', a: 8 }, { q: '1 + 1 = ?', a: 2 }, { q: '7 + 0 = ?', a: 7 }] }];
    const g = WS.grade(secs, ['5', ' 4 ', '', '2.0', '07']);
    eq(g.right, 2); eq(g.answered, 4); eq(g.total, 5);
    eq(g.rows.map(r => r.blank ? 'b' : r.ok ? 'y' : 'n').join(''), 'ynbny');
  });
  test('worksheet credit: counts on the sheet\'s day when that keeps the streak in order', () => {
    const S = fresh(), now = at(2026, 12, 5, 9);
    S.streak.last = '2026-12-03'; S.today.date = '2026-12-03';
    eq(WS.creditTime(S, '2026-12-04', now), at(2026, 12, 4, 12), 'yesterday sheet -> yesterday');
    S.streak.last = '2026-12-05'; S.today.date = '2026-12-05';
    eq(WS.creditTime(S, '2026-12-04', now), now, 'already practised today -> today');
    eq(WS.creditTime(S, '2026-12-09', now), now, 'future date -> today');
    eq(WS.creditTime(S, 'nonsense', now), now);
  });

  /* ---------- journey ---------- */
  const JR = NS.journey;
  test('journey: stars from points (50% pass, 70% two stars, 90% three stars)', () => {
    eq(JR.stars(5, 12), 0); eq(JR.stars(6, 12), 1); eq(JR.stars(9, 12), 2); eq(JR.stars(11, 12), 3); eq(JR.stars(12, 12), 3);
  });
  test('journey: stages unlock one at a time and best stars are kept', () => {
    const r = {}; eq(JR.current(r), 0); ok(JR.unlocked(r, 0)); ok(!JR.unlocked(r, 1), 'stage 2 locked at start');
    let res = JR.finish(r, 0, 5, 12); eq(res.passed, false); eq(JR.current(r), 0, 'failing keeps you on stage 1');
    res = JR.finish(r, 0, 12, 12); eq(res.stars, 3); eq(res.newStars, 3); eq(res.firstPass, true); ok(JR.unlocked(r, 1));
    res = JR.finish(r, 0, 6, 12); eq(res.newStars, 0); eq(r.st[0], 3, 'replaying worse keeps best stars');
    eq(r.s, Math.round(100 / JR.total()));
  });
  test('journey: finishing every stage completes the skill once', () => {
    const r = {}; let last;
    for (let i = 0; i < JR.total(); i++) last = JR.finish(r, i, 8, 12);
    eq(last.allDone, true); eq(r.s, 100); eq(JR.current(r), JR.total());
    eq(JR.finish(r, 0, 12, 12).allDone, false, 'not again on a replay');
    eq(JR.levelFor(r), JR.stages()[JR.total() - 1].level);
  });
  test('journey: old mastery scores become passed stages', () => {
    const up = s => JR.done(JR.upgradeLayout(JR.migrate({ s }), 1));
    eq(up(100), 5); eq(up(64), 3); eq(up(0), 0);
    const r = { st: [3, 1] }; JR.migrate(r); eq(r.st.join(), '3,1', 'already migrated stays');
  });
  test('journey: restart puts every skill back at Stage 1 and keeps the rest', () => {
    const S = fresh(); S.coins = 500; S.avatar.hat = 'crown'; S.owned.crown = 1; S.stars = 9;
    S.sk.a = { st: [3, 2, 1], s: 60, n: 30, c: 25, t: 5 }; S.sk.b = { st: [3, 3, 3, 3, 3], s: 100, n: 50, c: 48, t: 5 };
    JR.restartAll(S);
    eq(JR.current(S.sk.a), 0); eq(JR.current(S.sk.b), 0); eq(S.sk.b.s, 0); eq(S.stars, 0);
    eq(S.coins, 500); eq(S.avatar.hat, 'crown'); eq(S.owned.crown, 1); eq(S.sk.a.n, 30, 'question history kept for the report');
  });
  test('journey: 20 stages, getting harder step by step', () => {
    eq(JR.total(), 20); let prev = 1;
    JR.stages().forEach(s => { ok(s.level >= prev && s.level <= prev + 1, 'levels climb gently at ' + s.name); prev = s.level; });
    eq(new Set(JR.stages().map(s => s.name)).size, 20, 'unique names');
  });
  test('journey: only one new stage per skill per day', () => {
    const r = {}, d1 = '2026-12-05', d2 = '2026-12-06';
    ok(JR.unlocked(r, 0, d1)); JR.finish(r, 0, 12, 12, d1);
    eq(JR.current(r), 1); ok(JR.waiting(r, d1), 'waits after passing'); ok(!JR.unlocked(r, 1, d1), 'stage 2 not today');
    ok(JR.unlocked(r, 0, d1), 'replaying stage 1 today is fine');
    JR.finish(r, 0, 6, 12, d1); ok(JR.waiting(r, d1), 'replay does not change the wait');
    ok(JR.unlocked(r, 1, d2), 'stage 2 opens the next day');
    const r2 = {}; JR.finish(r2, 0, 4, 12, d1); ok(!JR.waiting(r2, d1), 'failing does not use up the day'); ok(JR.unlocked(r2, 0, d1));
  });
  test('journey: saves from the 5-stage layout keep their place', () => {
    const r = JR.upgradeLayout({ st: [3, 2, 1] }, 1);
    eq(JR.done(r), 3, 'one-for-one, never more'); eq(r.st.join(), '3,2,1');
    eq(JR.done(JR.upgradeLayout({ st: [3, 3, 3, 3, 3] }, 1)), 5, 'finishing the old path is not 20 stages');
    const keep = { st: [1, 1] }; JR.upgradeLayout(keep, 2); eq(keep.st.join(), '1,1', 'new layout untouched');
  });
  test('journey: restart also clears the one-per-day wait', () => {
    const S = fresh(); S.sk.a = {}; JR.finish(S.sk.a, 0, 12, 12, '2026-12-05'); JR.restartAll(S); ok(!JR.waiting(S.sk.a, '2026-12-05'));
  });
  test('worksheet: stage sheets carry the stage in the code, old codes still work', () => {
    const items = [{ id: 'g1-add', stage: 4, L: 2, n: 8 }, { id: 'sp-1-team', stage: 19, L: 5, n: 12 }];
    const code = WS.encode({ seed: 777, items }), d = WS.decode(code);
    ok(/-S/.test(code)); items.forEach((it, i) => ['id', 'stage', 'L', 'n'].forEach(k => eq(d.items[i][k], it[k], k)));
    const secs = WS.questions(code, profile); eq(secs[0].stage, 4); eq(secs[1].qs.length, 12);
    eq(new Set(secs[1].qs.map(q => q.v.word)).size, 12, 'no repeated words on a stage sheet');
    const h = WS.html({ code, day: '2026-12-05' }, secs, profile); ok(h.includes('Stage 5: Stem'), 'stage name printed'); ok(h.includes('Stage 20: Forest'));
    eq(WS.decode('0K3F9A-0A38').items[0].stage, undefined, 'old code still decodes');
  });
  test('worksheet: every skill can print every stage', () => {
    ALL.forEach(s => JR.stages().forEach((sg, i) => {
      const code = WS.encode({ seed: i * 31 + 7, items: [{ id: s.id, stage: i, L: sg.level, n: sg.questions }] });
      const secs = WS.questions(code, profile); eq(secs[0].qs.length, sg.questions);
      ok(!/undefined|NaN/.test(WS.html({ code, day: '2026-12-05' }, secs, profile)), `${s.id} stage ${i + 1}`);
    }));
  });
  test('journey: stage data is valid', () => JR.stages().forEach((s, i) => { ok(s.name && s.level >= 1 && s.level <= 5 && s.questions >= 4 && s.questions <= 20, 'stage ' + i); }));
  test('journey: releasing a new stage later keeps old progress and re-opens the path', () => {
    const r = {}; for (let i = 0; i < JR.total(); i++) JR.finish(r, i, 12, 12);
    NS.JOURNEY.stages.push({ name: 'Test', level: 5, questions: 10 });
    try { eq(JR.current(r), JR.total() - 1, 'new stage is next'); ok(JR.percent(r) < 100); eq(JR.starsOf(r).length, JR.total() - 1); }
    finally { NS.JOURNEY.stages.pop(); }
  });

  /* ---------- no repeated questions ---------- */
  ALL.filter(s => s.subj === 'spelling').forEach(s => test(`${s.id}: a stage never repeats a word`, () => {
    JR.stages().forEach(stg => {
      for (let run = 0; run < 25; run++) {
        const recent = [], words = [];
        for (let i = 0; i < stg.questions; i++) { const q = NS.pickFresh(() => gen(s, stg.level), recent); NS.remember(recent, q); words.push(q.v.word); }
        eq(new Set(words).size, words.length, `L${stg.level}: ${words}`);
      }
    });
  }));
  ['sp-k-cvc', 'sp-k-sight', 'sp-1-sight', 'sp-2-sight'].forEach(id => test(`${id}: every word is used once before any word repeats`, () => {
    const s = ALL.find(x => x.id === id), list = NS.SPELL[s.p.list];
    for (let L = 1; L <= 5; L++) for (let round = 0; round < 3; round++) {
      const recent = [], words = [];
      for (let i = 0; i < list.length * 2; i++) {
        const q = NS.GEN[s.gen](L, null, s.p, { profile, recent }); NS.remember(recent, q); words.push(q.v.word);
      }
      eq(new Set(words.slice(0, list.length)).size, list.length, `L${L}: first ${list.length} questions must be all different`);
      ok(words.slice(0, Math.floor(list.length / 2)).includes(words[list.length]), 'then it starts again with words asked longest ago');
      eq(new Set(words.slice(list.length, list.length + Math.floor(list.length / 2))).size, Math.floor(list.length / 2), 'and still no quick repeats');
    }
  }));
  test('no repeats: math stages avoid recent questions too', () => {
    const s = ALL.find(x => x.id === 'g1-add'), recent = [], seen = [];
    for (let i = 0; i < 10; i++) { const q = NS.pickFresh(() => gen(s, 3), recent); NS.remember(recent, q); seen.push(q.q); }
    eq(new Set(seen).size, 10, seen.join(' '));
  });
  test('no repeats: when everything was asked, the oldest comes back first', () => {
    let n = 0; const make = () => ({ q: 'q' + (n++ % 3) }), recent = ['q0|""', 'q1|""', 'q2|""'];
    eq(NS.pickFresh(make, recent).q, 'q0');
  });

  /* ---------- avatar & shop ---------- */
  test('shop: items are valid and every avatar item has a drawing', () => {
    const ids = new Set();
    NS.SHOP_ITEMS.forEach(x => {
      ok(!ids.has(x.id), 'duplicate ' + x.id); ids.add(x.id);
      ok(['perk', 'avatar', 'garden'].includes(x.cat) && x.name && x.desc && x.price > 0, 'bad item ' + x.id);
      if (x.cat === 'avatar') { ok(['hat', 'glasses', 'outfit', 'extra'].includes(x.slot), 'slot ' + x.id); ok(NS.avatar.has(x.id), 'no drawing for ' + x.id); }
    });
  });
  test('avatar: every look, item and mood draws without errors', () => {
    const B = NS.AVATAR_BASICS, items = NS.SHOP_ITEMS.filter(x => x.cat === 'avatar');
    ['happy', 'yay', 'sad', 'cheer'].forEach(m => B.hair.forEach(h => items.forEach(it => {
      const look = { skin: B.skin[2], hair: h, hairColor: B.hairColor[1], shirt: B.shirt[3], [it.slot]: it.id };
      [{}, { crop: 'head' }].forEach(o => { const svg = NS.avatar.svg(look, m, o); ok(svg.startsWith('<svg') && !/undefined|NaN/.test(svg), `${m} ${h} ${it.id}`); });
    })));
    ok(!/undefined|NaN/.test(NS.avatar.svg(undefined, 'unknown-mood')), 'defaults');
  });
  test('avatar: Santa scene wears the given look and copes with no look', () => {
    const out = NS.avatar.santa({ shirt: '#12ab34', hat: 'crown' });
    ok(out.includes('<svg') && out.includes('#12ab34') && out.includes(NS.avatar.ITEMS.crown()) && !NS.avatar.santa({ hat: '' }).includes(NS.avatar.ITEMS.crown()), 'look');
    [undefined, {}].forEach(l => { const d = NS.avatar.santa(l); ok(d.includes('<svg') && d.includes(NS.avatar.DEFAULT.shirt) && !/undefined|NaN/.test(d), 'default'); });
  });
  test('saving: avatar and recent questions survive a reload', () => {
    const S = fresh(); S.avatar.hat = 'crown'; S.recent['g1-add'] = ['x'];
    const back = NS.store.merge(fresh(), JSON.parse(JSON.stringify(S)));
    eq(back.avatar.hat, 'crown'); eq(back.recent['g1-add'][0], 'x');
  });

  /* ---------- saving ---------- */
  test('backup: export then restore gives the same progress', () => {
    const S = fresh(); S.profile.name = 'Maya'; S.coins = 321; S.sk['g1-add'] = { s: 64, n: 10, c: 8, t: 5 }; S.mist.carry = 3;
    const back = NS.store.importJSON(NS.store.exportJSON(S));
    eq(JSON.stringify(back), JSON.stringify(S));
  });
  test('backup: a wrong file is rejected with a clear message', () => {
    let msg = ''; try { NS.store.importJSON('{"hello":1}'); } catch (e) { msg = e.message; } ok(/not a Sprouts backup/.test(msg), msg);
    try { NS.store.importJSON('not json'); msg = ''; } catch (e) { msg = e.message; } ok(/could not be read/.test(msg), msg);
  });
  test('old or partial saves are filled in with defaults', () => {
    const S = NS.store.merge(fresh(), { coins: 50, profile: { name: 'Leo' }, settings: { goal: 'oops' } });
    eq(S.coins, 50); eq(S.profile.name, 'Leo'); eq(S.profile.pet, 'Biscuit'); eq(S.settings.goal, 20, 'bad type ignored'); eq(S.settings.wiltDays, 7);
  });

  /* ---------- Google Drive sync ---------- */
  test('drive: fingerprint ignores key order and looking around, but notices progress', () => {
    const S = fresh(); S.sk['g1-add'] = { s: 5, n: 1, c: 1, t: 5 };
    const a = NS.drive.print(S), T = NS.store.importJSON(NS.store.exportJSON(S));
    T.sk['g1-add'] = { t: 5, c: 1, n: 1, s: 5 }; T.subject = 'spelling'; T.today.date = '2030-01-01';
    eq(NS.drive.print(T), a); T.coins++; ok(NS.drive.print(T) !== a, 'coins should change it');
  });
  test('drive: sync never replaces progress when both sides changed', () => {
    const d = (local, remote, base, empty) => NS.drive.decide({ local, remote, base, empty });
    eq(d('a', null, '', false), 'push', 'first sync'); eq(d('a', null, '', true), 'none', 'never upload an empty device');
    eq(d('a', 'b', '', true), 'pull', 'new device'); eq(d('a', 'a', '', false), 'same');
    eq(d('b', 'a', 'a', false), 'push', 'only this device changed'); eq(d('a', 'b', 'a', false), 'pull', 'only Drive changed');
    eq(d('b', 'c', 'a', false), 'ask', 'both changed'); eq(d('a', 'b', '', false), 'ask', 'never synced here');
  });
  test('drive: summary counts passed stages', () => {
    const S = fresh(); S.sk.x = { st: [3, 1, 0] }; S.sk.y = { st: [2] }; eq(NS.drive.summary(S).stages, 3);
  });

  /* ---------- seasonal skins ---------- */
  const sk = (list, y, m, d) => NS.logic.skin(list, new Date(y, m - 1, d, 12).getTime());
  const xm = { id: 'xmas', start: '12-01', end: '12-31', on: true }, ny = { id: 'ny', start: '12-20', end: '01-05', on: true };
  test('skin: first and last day count, the days around them do not', () => {
    eq(sk([xm], 2026, 12, 1), 'xmas'); eq(sk([xm], 2026, 12, 31), 'xmas'); eq(sk([xm], 2026, 11, 30), ''); eq(sk([xm], 2027, 1, 1), '');
    eq(sk([xm], 2030, 12, 15), 'xmas', 'year ignored');
  });
  test('skin: a range can cross New Year', () => {
    eq(sk([ny], 2026, 12, 20), 'ny'); eq(sk([ny], 2026, 12, 31), 'ny'); eq(sk([ny], 2027, 1, 1), 'ny'); eq(sk([ny], 2027, 1, 5), 'ny');
    eq(sk([ny], 2026, 12, 19), ''); eq(sk([ny], 2027, 1, 6), ''); eq(sk([ny], 2027, 6, 1), '');
  });
  test('skin: switched off, empty list and overlaps', () => {
    eq(sk([{ id: 'x', start: '12-01', end: '12-31', on: false }], 2026, 12, 10), ''); eq(sk([], 2026, 12, 10), '');
    eq(sk(null, 2026, 12, 10), ''); eq(sk(undefined, 2026, 12, 10), '');
    eq(sk([{ id: 'a', start: '12-01', end: '12-31', on: true }, { id: 'b', start: '12-05', end: '12-15', on: true }], 2026, 12, 10), 'a', 'first match wins');
  });
  test('skin: faulty entries are skipped without errors', () => {
    const bad = [null, 5, 'x', [], {}, { id: 'a' }, { id: 3, start: '12-01', end: '12-31', on: true }, { id: 'b', start: 'oops', end: '12-31', on: true },
      { id: 'c', start: '12-01', end: '12-31' }, { id: 'd', start: '13-01', end: '12-31', on: true }, { id: 'e', start: '02-30', end: '12-31', on: true },
      { id: 'f', start: '12-01', end: 1231, on: true }, { id: '', start: '12-01', end: '12-31', on: true }];
    eq(sk(bad.concat([xm]), 2026, 12, 10), 'xmas'); eq(sk(bad, 2026, 12, 10), '');
    eq(sk([{ id: 'leap', start: '02-29', end: '03-01', on: true }], 2028, 2, 29), 'leap', '02-29 is a real date');
  });
  test('skin: the shipped list gives christmas in December only', () => {
    eq(sk(NS.SKINS, 2026, 12, 1), 'christmas'); eq(sk(NS.SKINS, 2026, 12, 31), 'christmas'); eq(sk(NS.SKINS, 2026, 11, 30), ''); eq(sk(NS.SKINS, 2027, 1, 1), '');
  });

  /* ---------- science ---------- */
  const SCI = ALL.find(x => x.id === 'sci-k-animals'), SC = NS.SCI, sciStages = lvl => JR.stages().filter(g => g.level === lvl);
  const asked = q => { const o = q.op; return o.kind === 'sciName' ? [q.a] : o.kind === 'sciFood' ? q.choices.filter(c => SC.has(o.who, 'f', c)) : q.choices.filter(c => SC.has(c, o.f, o.trait)); };
  test('science: only grade K, with five skills, added last after math and spelling', () => {
    eq(NS.SCIENCE_CURRICULUM.map(g => g.id).join(','), 'K'); eq(NS.SUBJECTS.map(x => x.id).join(','), 'math,spelling,science');
    eq(ALL.length, 43); eq(ALL[38].id, 'sci-k-animals'); eq(ALL[39].id, 'sci-k-living'); eq(ALL[40].id, 'sci-k-plants'); eq(ALL[ALL.length - 2].id, 'sci-k-senses'); eq(ALL[ALL.length - 1].id, 'sci-k-weather'); eq(ALL[ALL.length - 1].subj, 'science');
    eq(ALL.slice(0, 38).map(x => x.id).join(','), 'k-count,k-more,k-bigger,k-add,k-sub,k-make10,k-story,g1-add,g1-sub,g1-missing,g1-three,g1-tensones,g1-tens,g1-story,g2-add,g2-sub,g2-skip,g2-place,g2-arrays,g2-money,g2-story,sp-k-first,sp-k-last,sp-k-vowel,sp-k-cvc,sp-k-sight,sp-1-digraph,sp-1-blend,sp-1-magice,sp-1-team,sp-1-endings,sp-1-sight,sp-2-team,sp-2-bossyr,sp-2-suffix,sp-2-compound,sp-2-contract,sp-2-sight');
    eq(NS.subjectName('science'), 'Science');
  });
  test('sci-k-animals: exactly one choice has the asked trait', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(SCI, L); eq(asked(q).join(), q.a, `L${L} ${q.q} [${q.choices}]`);
    }
  });
  test('sci-k-animals: no bird with a bat, no spider for bug, no look-alike pictures in one question', () => {
    for (let i = 0; i < 1500; i++) {
      const q = gen(SCI, 2 + (i % 4)), o = q.op;
      if (o.kind === 'sciMove' && o.trait === 'fly') ok(!(q.choices.includes('bat') && q.choices.includes('bird')), 'bat and bird');
      if (o.kind === 'sciGroup' && o.trait === 'bug') ok(!q.choices.some(c => c !== q.a && ['spider', 'snail'].includes(c)), 'spider as a wrong bug');
      NS.SCIENCE.alike.forEach(g => ok(q.choices.filter(c => g.includes(c)).length < 2, 'look-alikes: ' + q.choices));
      eq(new Set(q.choices.map(c => q.pics[c])).size, q.choices.length, 'same picture twice: ' + q.choices);
    }
  });
  test('sci-k-animals: the detective names the mistake for every wrong choice, without giving the answer away', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 400; i++) {
      const q = gen(SCI, L);
      q.choices.filter(c => c !== q.a).forEach(c => {
        const d = NS.diagAny(q, c);
        ok(d && d.m && NS.MISTAKE_NAMES[d.k] && /^sci/.test(d.k) && !NS.FOCUS[d.k], `no tip for ${c}: ${q.q}`);
        ok(!/undefined|NaN/.test(d.m), d.m);
        if (!new RegExp(`\\b${q.a}\\b`, 'i').test(q.q)) ok(!new RegExp(`\\b${q.a}\\b`, 'i').test(d.m), `tip gives away "${q.a}": ${d.m} / ${q.q}`);
      });
    }
  });
  test('sci-k-animals: every level has at least 30 different questions', () => {
    for (let L = 1; L <= 5; L++) { const keys = new Set(); for (let i = 0; i < 4000; i++) keys.add(gen(SCI, L).key); ok(keys.size >= 30, `L${L}: ${keys.size}`); eq(keys.size, SC.specs[L].length, `L${L} reaches every question`); }
  });
  test('sci-k-animals: a stage never repeats a question', () => {
    JR.stages().forEach(stg => { for (let run = 0; run < 25; run++) {
      const recent = [], keys = [];
      for (let i = 0; i < stg.questions; i++) { const q = NS.pickFresh(() => gen(SCI, stg.level), recent); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, keys.length, `L${stg.level}: ${keys}`);
    } });
  });
  test('sci-k-animals: with ctx.recent the first questions are all different', () => {
    for (let L = 1; L <= 5; L++) {
      const recent = [], keys = [], n = Math.min(SC.specs[L].length, 60);
      for (let i = 0; i < n; i++) { const q = NS.GEN.sci(L, null, SCI.p, { recent }); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, n, `L${L}`);
    }
  });
  test('sci-k-animals: question keys are used for no-repeat picking, other questions keep theirs', () => {
    const q = gen(SCI, 3); eq(NS.questionKey(q), q.key);
    eq(NS.questionKey({ q: '2 + 3 = ?', a: 5 }), '2 + 3 = ?|""');
    eq(NS.questionKey({ q: 'x', a: 'cat', v: { t: 'word', word: 'cat' } }), 'w:cat');
  });
  test('sci-k-animals: emoji are old enough for older tablets', () => {
    const OK = new Set([...'🐄🐖🐑🐔🐴🐐🦆🐶🐱🐰🐹🐟🐢🐭🦁🐘🐒🦒🦓🐻🐯🐊🐍🐸🐧🐨🐼🐳🐬🦈🐙🦀🦉🦅🐦🦇🐝🦋🐜🐞🕷🐌🐛🦗🦎🦔🐿🦌🌿🥕🍌🧀🍯🍖🥜🍃🌸🌽🍎'].map(c => c.codePointAt(0)));
    const used = NS.SCIENCE.animals.map(l => l.split('|')[1]).concat(Object.values(NS.SCIENCE.foods));
    used.forEach(e => [...e.replace(/️/g, '')].forEach(c => ok(OK.has(c.codePointAt(0)), 'emoji not on the list: ' + e)));
    [0x1F99C, 0x1F9A8, 0x1FAB9, 0x1F9A2].forEach(c => ok(!used.some(e => e.codePointAt(0) === c), 'too new: ' + c.toString(16)));
  });
  test('worksheet: science stage sheet is repeatable, has a read-aloud page, circles pictures and marks answers', () => {
    const mk = () => WS.encode({ seed: 321, items: [{ id: 'sci-k-animals', L: 1, n: 6, stage: 0 }] });
    eq(mk(), mk());
    const sheet = { code: mk(), day: '2026-12-05', key: true }, secs = WS.questions(sheet.code, profile), h = WS.html(sheet, secs, profile);
    eq(secs[0].qs.length, 6); eq(new Set(secs[0].qs.map(q => q.key)).size, 6);
    eq(WS.html(sheet, WS.questions(sheet.code, profile), profile), h, 'same sheet every time');
    ok(h.includes('Read these aloud') && h.includes('For science,'), 'read-aloud page'); ok(h.includes('Maya\'s Science Sprouts'), 'title');
    secs[0].qs.forEach(q => { ok(h.includes(NS.esc(q.say)), 'read-aloud text'); ok(h.includes(NS.esc(q.q)), 'question text'); q.choices.forEach(c => ok(h.includes(`<i></i>${q.pics[c]}`), 'circle with emoji')); });
    ok(h.includes('ws-choices pics') && h.includes('Answer key'), 'pictures and key'); ok(!h.includes('Circle the right spelling'), 'no spelling wording');
    ok(!/Math/.test(h), 'nothing says Math');
    const g = WS.grade(secs, secs[0].qs.map(q => q.a)); eq(g.right, 6); eq(g.total, 6);
    ok(WS.label(secs[0].qs[0]).includes(secs[0].qs[0].q), 'marking label');
  });
  /* ---------- science: living things ---------- */
  const LIV = ALL.find(x => x.id === 'sci-k-living'), LD = NS.SCIENCE.living, LS = NS.SCI.livingSpecs;
  const lthing = {}; LD.things.forEach(l => { const [w, e, al] = l.split('|'); lthing[w] = al === '1'; });
  const lcorrect = q => {   // the choices that are right according to the data
    const o = q.op;
    if (o.kind === 'sciAlive') return q.choices.filter(c => lthing[c] === (q.q === 'Which one is alive?'));
    if (q.a === 'wilted') return q.choices.filter(c => c === 'wilted');
    return q.choices.filter(c => LD.needs[c]);
  };
  test('animals: question keys of fixed worksheet codes did not change', () => {
    const keys = (L, n) => WS.questions(WS.encode({ seed: 321, items: [{ id: 'sci-k-animals', L, n, stage: 0 }] }), profile)[0].qs.map(q => q.key).join(',');
    eq(keys(1, 6), 'sci:name:pig,sci:name:bat,sci:name:bear,sci:name:hamster,sci:name:ant,sci:name:eagle');
    eq(keys(5, 6), 'sci:group:mammal:pig,sci:group:mammal:bat,sci:group:mammal:monkey,sci:group:mammal:dog,sci:time:day:bee,sci:group:bird:bird');
    eq(keys(3, 8), 'sci:baby:piglet:pig,sci:home:nest:eagle,sci:home:grassland:lion,sci:baby:puppy:dog,sci:home:hive:bee,sci:home:ocean:crab,sci:home:barn:cow,sci:baby:kitten:cat');
    eq(SC.specs[1].length, NS.SCIENCE.animals.length);
  });
  test('sci-k-living: exactly one choice is right by the data, and the answer has a picture', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(LIV, L); eq(lcorrect(q).join(), q.a, `L${L} ${q.q} [${q.choices}]`);
      ok(/^sci:(alive|aneed|pneed|missing):/.test(q.key), q.key); eq(q.say, q.q); eq(q.op.k, 'sci');
    }
  });
  test('sci-k-living: question kinds by level, no look-alike or repeated pictures in one question', () => {
    const kinds = { 1: 'sciAlive', 2: 'sciAlive', 3: 'sciAnimalNeed', 4: 'sciPlantNeed', 5: 'sciMissing' };
    for (let i = 0; i < 1500; i++) {
      const L = 1 + (i % 5), q = gen(LIV, L); eq(q.op.kind, kinds[L], q.q);
      LD.alike.forEach(g => ok(q.choices.filter(c => g.includes(c)).length < 2, 'look-alikes: ' + q.choices));
      eq(new Set(q.choices.map(c => q.pics[c])).size, q.choices.length, 'same picture twice: ' + q.choices);
    }
  });
  test('sci-k-living: the detective names the mistake for every wrong choice, without giving the answer away', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(LIV, L);
      q.choices.filter(c => c !== q.a).forEach(c => {
        const d = NS.diagAny(q, c);
        ok(d && d.m && NS.MISTAKE_NAMES[d.k] && /^sci/.test(d.k) && !NS.FOCUS[d.k], `no tip for ${c}: ${q.q}`);
        ok(!/undefined|NaN/.test(d.m), d.m);
        if (!new RegExp(`\\b${q.a}\\b`, 'i').test(q.q)) ok(!new RegExp(`\\b${q.a}\\b`, 'i').test(d.m), `tip gives away "${q.a}": ${d.m} / ${q.q}`);
      });
    }
    eq(NS.MISTAKE_NAMES.sciAlive, 'Alive or not alive'); eq(NS.MISTAKE_NAMES.sciMissing, 'When a need is missing');
  });
  test('sci-k-living: every level has at least 12 different questions and reaches every one', () => {
    for (let L = 1; L <= 5; L++) {
      const keys = new Set(); for (let i = 0; i < 4000; i++) keys.add(gen(LIV, L).key);
      ok(keys.size >= 12, `L${L}: ${keys.size}`); eq(keys.size, LS[L].length, `L${L} reaches every question`);
      eq(new Set(LS[L].map(x => x.key)).size, LS[L].length, `L${L} keys are unique`);
    }
    const all = [].concat(LS[1], LS[2], LS[3], LS[4], LS[5]).map(x => x.key); eq(new Set(all).size, all.length, 'keys unique across levels');
    const anim = new Set([].concat(SC.specs[1], SC.specs[2], SC.specs[3], SC.specs[4], SC.specs[5]).map(x => x.key)); all.forEach(k => ok(!anim.has(k), 'shares a key with Animals: ' + k));
  });
  test('sci-k-living: a stage never repeats a question', () => {
    JR.stages().forEach(stg => { for (let run = 0; run < 25; run++) {
      const recent = [], keys = [];
      for (let i = 0; i < stg.questions; i++) { const q = NS.pickFresh(() => gen(LIV, stg.level), recent); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, keys.length, `L${stg.level}: ${keys}`);
    } });
  });
  test('sci-k-living: with ctx.recent the first questions are all different', () => {
    for (let L = 1; L <= 5; L++) {
      const recent = [], keys = [], n = Math.min(LS[L].length, 60);
      for (let i = 0; i < n; i++) { const q = NS.GEN.sci(L, null, LIV.p, { recent }); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, n, `L${L}`);
    }
  });
  test('sci-k-living: answers are lower-case letters and the topic switch leaves Animals alone', () => {
    for (let L = 1; L <= 5; L++) LS[L].forEach(sp => ok(/^[a-z]+$/.test(sp.a), sp.a));
    eq(NS.GEN.sci(2, null, {}, { recent: [] }).key.slice(0, 4), 'sci:'); ok(!/^sci:(alive|aneed|pneed|missing):/.test(NS.GEN.sci(3, null, undefined, null).key), 'default is Animals');
    ok(!/^sci:(alive|aneed|pneed|missing):/.test(NS.GEN.sci(3, null, SCI.p, null).key), 'animals topic');
  });
  test('sci-k-living: emoji are old enough for older tablets', () => {
    const OK = new Set([...'🐶🐱🐦🐟🐄🐴🐰🦆🐖🐸🐝🦋🌳🌸🌷⚽🥄✏📖👟🎩🔑🔔🥁⏰🛏🎈☂🌱🍄🌵🌻🌲🌴🌹🐜🐌🐢🐞🧸🔥☀🤖🚗⛄☁🌙🌈✈📺🖍🍬📱🍽💧💨🏠🥀'].map(c => c.codePointAt(0)));
    const used = LD.things.concat(LD.stuff).map(l => l.split('|')[1]).concat(Object.values(LD.needs), ['🥀']);
    used.forEach(e => [...e.replace(/️/g, '')].forEach(c => ok(OK.has(c.codePointAt(0)), 'emoji not on the list: ' + e)));
    [0x1FAA8, 0x1FA91, 0x1FAB4, 0x1FAB1, 0x1FA81].forEach(c => ok(!used.some(e => e.codePointAt(0) === c), 'too new: ' + c.toString(16)));
  });
  test('worksheet: living things stage sheet is repeatable, has a read-aloud page, circles pictures and marks answers', () => {
    const mk = () => WS.encode({ seed: 654, items: [{ id: 'sci-k-living', L: 3, n: 6, stage: 0 }] });
    eq(mk(), mk());
    const sheet = { code: mk(), day: '2026-12-05', key: true }, secs = WS.questions(sheet.code, profile), h = WS.html(sheet, secs, profile);
    eq(secs[0].qs.length, 6); eq(new Set(secs[0].qs.map(q => q.key)).size, 6);
    eq(WS.html(sheet, WS.questions(sheet.code, profile), profile), h, 'same sheet every time');
    ok(h.includes('Read these aloud') && h.includes('For science,'), 'read-aloud page');
    secs[0].qs.forEach(q => { ok(h.includes(NS.esc(q.say)), 'read-aloud text'); q.choices.forEach(c => ok(h.includes(`<i></i>${q.pics[c]}`), 'circle with emoji')); });
    ok(h.includes('ws-choices pics') && h.includes('Answer key'), 'pictures and key');
    const g = WS.grade(secs, secs[0].qs.map(q => q.a)); eq(g.right, 6); eq(g.total, 6);
  });
  /* ---------- science: plants ---------- */
  const PLT = ALL.find(x => x.id === 'sci-k-plants'), PD = NS.SCIENCE.plants, PS = NS.SCI.plantSpecs, pfood = {};
  PD.foods.forEach(l => { const [w, , k] = l.split('|'); pfood[w] = k.replace(/\?/g, '').split(','); });
  const pwhere = {}; PD.where.forEach(l => { const [w, , at] = l.split('|'); pwhere[w] = at; });
  const pgrow = {}; PD.grow.forEach(l => { const [id, st] = l.split('|'); pgrow[id] = st.split(','); });
  const pcorrect = q => {   // the choices that are right according to the data
    const o = q.op, seq = Object.values(pgrow).find(st => q.choices.every(c => st.includes(c)));
    if (o.kind === 'sciPlantName') return q.choices.filter(c => q.q === `Tap the ${c}.`);
    if (o.kind === 'sciPart') return q.choices.filter(c => PD.partQs.includes(`${c}|${q.q}`) || q.q === `Tap the ${c}.`);
    if (o.kind === 'sciGrow') return q.choices.filter(c => c === q.a && seq.includes(c));
    if (o.kind === 'sciPlantFood') return q.choices.filter(c => pfood[c].includes({ 'Which one is a fruit?': 'fruit', 'Which one is a vegetable?': 'vegetable', 'Which one is a seed we eat?': 'seed', 'Which one is a root we eat?': 'root' }[q.q]));
    if (o.kind === 'sciPlantWhere') return q.choices.filter(c => q.q === `Which plant grows ${pwhere[c]}?`);
    return q.choices.filter(c => PD.seasonQs.includes(`${c}|${q.q}`));
  };
  test('sci-k-plants: exactly one choice is right by the data, and the answer has a picture', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(PLT, L); eq(pcorrect(q).join(), q.a, `L${L} ${q.q} [${q.choices}]`);
      ok(/^sci:(pname|part|grow|pfood|where|season):/.test(q.key), q.key); eq(q.say, q.q); eq(q.op.k, 'sci'); ok(q.pics[q.a], 'picture');
      eq(q.choices.length, L === 1 ? 3 : 4); ok(q.pic === '' || !q.pic.startsWith('<svg'), 'q.pic is an emoji or empty');
      if (L === 2) eq(q.choices.slice().sort().join(), 'flower,leaf,root,stem'); if (L === 3) eq(q.choices.slice().sort().join(), pgrow[q.key.split(':')[2]].slice().sort().join());
    }
  });
  test('sci-k-plants: question kinds by level, no look-alike or repeated pictures in one question', () => {
    for (let i = 0; i < 1500; i++) {
      const L = 1 + (i % 5), q = gen(PLT, L), kinds = { 1: ['sciPlantName'], 2: ['sciPart'], 3: ['sciGrow'], 4: ['sciPlantFood'], 5: ['sciPlantWhere', 'sciSeason'] }[L];
      ok(kinds.includes(q.op.kind), q.q);
      PD.alike.forEach(g => ok(q.choices.filter(c => g.includes(c)).length < 2, 'look-alikes: ' + q.choices));
      eq(new Set(q.choices.map(c => q.pics[c])).size, q.choices.length, 'same picture twice: ' + q.choices);
    }
  });
  test('sci-k-plants: the detective names the mistake for every wrong choice, without giving the answer away', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(PLT, L);
      q.choices.filter(c => c !== q.a).forEach(c => {
        const d = NS.diagAny(q, c);
        ok(d && d.m && NS.MISTAKE_NAMES[d.k] && /^sci/.test(d.k) && !NS.FOCUS[d.k], `no tip for ${c}: ${q.q}`);
        ok(!/undefined|NaN/.test(d.m), d.m);
        if (!new RegExp(`\\b${q.a}\\b`, 'i').test(q.q)) ok(!new RegExp(`\\b${q.a}\\b`, 'i').test(d.m), `tip gives away "${q.a}": ${d.m} / ${q.q}`);
      });
    }
    eq(NS.MISTAKE_NAMES.sciPlantName, 'Plant names'); eq(NS.MISTAKE_NAMES.sciPart, 'Plant parts'); eq(NS.MISTAKE_NAMES.sciGrow, 'Seed to plant');
    eq(NS.MISTAKE_NAMES.sciPlantFood, 'Food from plants'); eq(NS.MISTAKE_NAMES.sciPlantWhere, 'Where plants grow'); eq(NS.MISTAKE_NAMES.sciSeason, 'Plants in each season');
  });
  test('sci-k-plants: every level has at least 12 different questions and reaches every one', () => {
    for (let L = 1; L <= 5; L++) {
      const keys = new Set(); for (let i = 0; i < 4000; i++) keys.add(gen(PLT, L).key);
      ok(keys.size >= 12, `L${L}: ${keys.size}`); eq(keys.size, PS[L].length, `L${L} reaches every question`);
      eq(new Set(PS[L].map(x => x.key)).size, PS[L].length, `L${L} keys are unique`);
    }
    const all = [].concat(PS[1], PS[2], PS[3], PS[4], PS[5]).map(x => x.key); eq(new Set(all).size, all.length, 'keys unique across levels');
    const other = new Set([].concat(SC.specs[1], SC.specs[2], SC.specs[3], SC.specs[4], SC.specs[5], LS[1], LS[2], LS[3], LS[4], LS[5]).map(x => x.key)); all.forEach(k => ok(!other.has(k), 'shares a key: ' + k));
  });
  test('sci-k-plants: a stage never repeats a question', () => {
    JR.stages().forEach(stg => { for (let run = 0; run < 25; run++) {
      const recent = [], keys = [];
      for (let i = 0; i < stg.questions; i++) { const q = NS.pickFresh(() => gen(PLT, stg.level), recent); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, keys.length, `L${stg.level}: ${keys}`);
    } });
  });
  test('sci-k-plants: with ctx.recent the first questions are all different', () => {
    for (let L = 1; L <= 5; L++) {
      const recent = [], keys = [], n = Math.min(PS[L].length, 60);
      for (let i = 0; i < n; i++) { const q = NS.GEN.sci(L, null, PLT.p, { recent }); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, n, `L${L}`);
    }
  });
  test('sci-k-plants: answers are lower-case letters and the topic switch leaves Animals and Living things alone', () => {
    for (let L = 1; L <= 5; L++) PS[L].forEach(sp => ok(/^[a-z]+$/.test(sp.a), sp.a));
    for (let i = 0; i < 300; i++) for (let L = 1; L <= 5; L++) { ok(!/^sci:(pname|part|grow|pfood|where|season):/.test(NS.GEN.sci(L, null, SCI.p, null).key), 'animals'); ok(!/^sci:(pname|part|grow|pfood|where|season):/.test(NS.GEN.sci(L, null, LIV.p, null).key), 'living'); }
  });
  test('sci-k-plants: emoji are old enough for older tablets, and the part drawings are safe SVG', () => {
    const OK = new Set([...'🌳🌸🌿🌵🌻🌷🌲🌴🌹🌱☘🌾🌰🍚🍎🍌🍓🍇🍊🍒🍐🍉🥬🥦🥕🌽🥜☀🍂⛄'].map(c => c.codePointAt(0)));
    const used = PD.names.concat(PD.foods, PD.where, PD.seasons).map(l => l.split('|')[1]).concat(Object.values(PD.growEmoji));
    used.forEach(e => [...e.replace(/️/g, '')].forEach(c => ok(OK.has(c.codePointAt(0)), 'emoji not on the list: ' + e)));
    [0x1FAB7, 0x1FAB4, 0x1FAB5, 0x1FAD1, 0x1FADB].forEach(c => ok(!used.some(e => e.codePointAt(0) === c), 'too new: ' + c.toString(16)));
    eq(Object.keys(PD.parts).join(), 'root,stem,leaf,flower');
    Object.values(PD.parts).forEach(v => { ok(typeof v === 'string' && v.startsWith('<svg'), 'svg'); ok(!/<script|href/i.test(v), 'unsafe svg'); });
    eq(new Set(Object.values(PD.parts)).size, 4);
  });
  /* ---------- science: five senses ---------- */
  const SNT = ALL.find(x => x.id === 'sci-k-senses'), SD = NS.SCIENCE.senses, SSP = NS.SCI.senseSpecs, SKEY = /^sci:(body|sense|feel|two|safe):/;
  const sfeel = {}; SD.feel.forEach(l => { const [w, , , qs] = l.split('|'); sfeel[w] = qs.split(','); });
  const sunused = {}; SD.twoQs.forEach(l => { const [id, , , un] = l.split('|'); sunused[`sci:two:${id}`] = un.split(','); });
  const scorrect = q => {   // the choices that are right according to the data
    const o = q.op;
    if (o.kind === 'sciBody') return q.choices.filter(c => q.q === `Tap the ${c}.` || SD.bodyQs.includes(`${c}|${q.q}`));
    if (o.kind === 'sciSense') return q.choices.filter(c => SD.senseQs.some(l => l.endsWith(`|${q.q}`) && l.split('|')[1] === c));
    if (o.kind === 'sciFeel') return q.choices.filter(c => sfeel[c].includes(q.q.replace('Which one is ', '').replace('?', '')));
    if (o.kind === 'sciTwoSenses') return q.choices.filter(c => SD.twoQs.some(l => l.split('|')[1] === q.q && l.split('|')[2].split(',').sort((a, b) => SD.senseOrder.indexOf(a) - SD.senseOrder.indexOf(b)).join('') === c));
    return q.choices.filter(c => SD.safeQs.some(l => l.split('|')[1] === q.q && l.split('|')[0] === c));
  };
  test('sci-k-senses: exactly one choice is right by the data, and every choice has a picture', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(SNT, L); eq(scorrect(q).join(), q.a, `L${L} ${q.q} [${q.choices}]`);
      ok(SKEY.test(q.key), q.key); eq(q.say, q.q); eq(q.subj, 'science'); eq(q.mode, 'choice'); eq(q.op.k, 'sci'); ok(q.h && !q.h.includes('\n'), 'fact');
      q.choices.forEach(c => ok(q.pics[c], 'picture for ' + c)); eq(q.choices.length, L === 1 ? 3 : 4); ok(q.pic === '', 'no q.pic');
      ok(q.v && q.v.t === 'word' && NS.vis.render(q.v).includes('wtiles'), 'show me');
    }
  });
  test('sci-k-senses: question kinds by level, no look-alike or repeated pictures in one question', () => {
    for (let i = 0; i < 1500; i++) {
      const L = 1 + (i % 5), q = gen(SNT, L), kinds = { 1: ['sciBody'], 2: ['sciSense'], 3: ['sciFeel'], 4: ['sciTwoSenses'], 5: ['sciSafe'] }[L];
      ok(kinds.includes(q.op.kind), q.q); ok(q.key.startsWith({ 1: 'sci:body:', 2: 'sci:sense:', 3: 'sci:feel:', 4: 'sci:two:', 5: 'sci:safe:' }[L]), q.key);
      SD.alike.forEach(g => ok(q.choices.filter(c => g.includes(c)).length < 2, 'look-alikes: ' + q.choices));
      eq(new Set(q.choices.map(c => q.pics[c])).size, q.choices.length, 'same picture twice: ' + q.choices);
      if (L === 1) { eq(q.choices.includes('mouth') && q.choices.includes('tongue'), false, 'mouth with tongue'); if (q.q.startsWith('Tap the ')) eq(q.q, `Tap the ${q.a}.`); }
      if (L === 2) { const body = q.choices.every(c => ['eyes', 'ears', 'nose', 'tongue', 'hands'].includes(c)), kind = q.choices.every(c => SD.senseOrder.includes(c)); ok(body !== kind, 'mixed id sets: ' + q.choices); }
    }
    const tap = SSP[1].filter(x => x.q.startsWith('Tap the ')).map(x => x.a);
    ['eyes', 'ear', 'nose', 'mouth', 'hands', 'tongue', 'foot'].forEach(w => ok(tap.includes(w), 'no Tap the ' + w));
  });
  test('sci-k-senses: describing words use the opposite things, and level 5 stays gentle', () => {
    for (let i = 0; i < 1500; i++) {
      const q = gen(SNT, 3), w = q.q.replace('Which one is ', '').replace('?', ''), g = SD.feelPairs.find(p => p.includes(w)), opp = g[1 - g.indexOf(w)];
      q.choices.filter(c => c !== q.a).forEach(c => { ok(sfeel[c].includes(opp) && !sfeel[c].includes(w), `${c} is a wrong pick for ${w}`); });
    }
    JSON.stringify([SD.safe, SD.safeQs, SD.clues]).split(/\W+/).forEach(x => ok(!/^(blood|bleed|hurt|injury|medicine|needle|shot|germs?|sick|ill|burn|burns|pain)$/i.test(x), 'not gentle: ' + x));
  });
  test('sci-k-senses: level 4 pairs have readable names, two body-part pictures and only wrong pairs with a sense that plays no part', () => {
    for (let i = 0; i < 800; i++) {
      const q = gen(SNT, 4), un = sunused[q.key];
      q.choices.forEach(c => { ok(q.names && q.names[c], 'name for ' + c); ok(/^[a-z]+$/.test(c) && !/\s/.test(c)); eq([...q.pics[c]].length, 2, 'two emoji: ' + q.pics[c]); });
      q.choices.filter(c => c !== q.a).forEach(c => ok(un.some(u => c.includes(u)), `wrong pair ${c} has no unused sense in ${q.key}`));
      ok(!q.v.word && q.v.pic === q.pics[q.a], 'show me shows the pair'); ok(!/[a-z]{6,}/.test(NS.vis.render(q.v).replace(/<[^>]*>/g, '').split(q.h)[0]), 'no joined id as tiles');
      ok(NS.picHtml(q.pics[q.a]), 'pic html');
    }
    ['orange', 'firetruck'].forEach(k => ok(SSP[4].some(x => x.key === 'sci:two:' + k), k));
    eq(SSP[4].find(x => x.key === 'sci:two:orange').a, 'smelltaste'); eq(SSP[4].find(x => x.key === 'sci:two:firetruck').names.seehear, 'see and hear');
    for (let L = 1; L <= 5; L++) if (L !== 4) for (let i = 0; i < 100; i++) ok(!gen(SNT, L).names, 'names only on level 4');
    for (let i = 0; i < 300; i++) for (let L = 1; L <= 5; L++) ok(!NS.GEN.sci(L, null, PLT.p, null).names && !NS.GEN.sci(L, null, SCI.p, null).names, 'other topics have no names');
  });
  test('sci-k-senses: the detective names the mistake for every wrong choice, without giving the answer away', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(SNT, L);
      q.choices.filter(c => c !== q.a).forEach(c => {
        const d = NS.diagAny(q, c);
        ok(d && d.m && NS.MISTAKE_NAMES[d.k] && /^sci/.test(d.k) && !NS.FOCUS[d.k], `no tip for ${c}: ${q.q}`);
        ok(!/undefined|NaN/.test(d.m), d.m);
        if (!new RegExp(`\\b${q.a}\\b`, 'i').test(q.q)) ok(!new RegExp(`\\b${q.a}\\b`, 'i').test(d.m), `tip gives away "${q.a}": ${d.m} / ${q.q}`);
      });
    }
    eq(NS.MISTAKE_NAMES.sciBody, 'Body parts'); eq(NS.MISTAKE_NAMES.sciSense, 'The five senses'); eq(NS.MISTAKE_NAMES.sciFeel, 'Describing words');
    eq(NS.MISTAKE_NAMES.sciTwoSenses, 'Using two senses'); eq(NS.MISTAKE_NAMES.sciSafe, 'Healthy and safe');
  });
  test('sci-k-senses: every level has at least 12 different questions and reaches every one', () => {
    for (let L = 1; L <= 5; L++) {
      const keys = new Set(); for (let i = 0; i < 6000; i++) keys.add(gen(SNT, L).key);
      ok(keys.size >= 12, `L${L}: ${keys.size}`); eq(keys.size, SSP[L].length, `L${L} reaches every question`);
      eq(new Set(SSP[L].map(x => x.key)).size, SSP[L].length, `L${L} keys are unique`);
    }
    const all = [].concat(SSP[1], SSP[2], SSP[3], SSP[4], SSP[5]).map(x => x.key); eq(new Set(all).size, all.length, 'keys unique across levels');
    const other = new Set([].concat(SC.specs[1], SC.specs[2], SC.specs[3], SC.specs[4], SC.specs[5], LS[1], LS[2], LS[3], LS[4], LS[5], PS[1], PS[2], PS[3], PS[4], PS[5]).map(x => x.key)); all.forEach(k => ok(!other.has(k), 'shares a key: ' + k));
  });
  test('sci-k-senses: a stage never repeats a question', () => {
    JR.stages().forEach(stg => { for (let run = 0; run < 25; run++) {
      const recent = [], keys = [];
      for (let i = 0; i < stg.questions; i++) { const q = NS.pickFresh(() => gen(SNT, stg.level), recent); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, keys.length, `L${stg.level}: ${keys}`);
    } });
  });
  test('sci-k-senses: with ctx.recent the first questions are all different', () => {
    for (let L = 1; L <= 5; L++) {
      const recent = [], keys = [], n = Math.min(SSP[L].length, 60);
      for (let i = 0; i < n; i++) { const q = NS.GEN.sci(L, null, SNT.p, { recent }); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, n, `L${L}`);
    }
  });
  test('sci-k-senses: answers are lower-case letters and the topic switch leaves the other topics alone', () => {
    for (let L = 1; L <= 5; L++) SSP[L].forEach(sp => { ok(/^[a-z]+$/.test(sp.a), sp.a); sp.cands.forEach(c => ok(/^[a-z]+$/.test(c), c)); });
    for (let i = 0; i < 300; i++) for (let L = 1; L <= 5; L++) { ['animals', 'living', 'plants'].forEach(t => ok(!SKEY.test(NS.GEN.sci(L, null, { topic: t }, null).key), t)); }
  });
  test('sci-k-senses: emoji are old enough for older tablets', () => {
    const OK = new Set([...'👀👂👃👄🤲✋👅🦶🦷🥁🎺🚒⛈📢🐭🐌🤫📖🐟🔥☀🌋🍲🧊🍦⛄❄🧸🐰🧦🧣☁🧱🥥🍍🌵🍬🍰🍯🍪🍋🥒🍏🧼🛁🛌😴🌙🍎🥕🥦🍌💧☕👒⚽👟🚲🚗📺🎮🌈🌸🍭🍩🍟🥤🧃🧤🥾'].map(c => c.codePointAt(0)));
    const used = SD.body.concat(SD.senses, SD.feel, SD.safe).map(l => l.split('|')).map(f => (SD.senses.includes(f.join('|')) ? f[2] : f[1]));
    used.forEach(e => [...e.replace(/️/g, '')].forEach(c => ok(OK.has(c.codePointAt(0)), 'emoji not on the list: ' + e)));
    [0x1FAB6, 0x1FAA8, 0x1FAA5, 0x1FAC1, 0x1FAC0].forEach(c => ok(!used.some(e => e.codePointAt(0) === c), 'too new: ' + c.toString(16)));
  });
  test('worksheet: senses stage sheet with pairs is repeatable, has a read-aloud page, shows readable answers and marks answers', () => {
    const mk = () => WS.encode({ seed: 4242, items: [{ id: 'sci-k-senses', L: 4, n: 6, stage: 0 }] });
    eq(mk(), mk());
    const sheet = { code: mk(), day: '2026-12-05', key: true }, secs = WS.questions(sheet.code, profile), h = WS.html(sheet, secs, profile);
    eq(secs[0].qs.length, 6); eq(new Set(secs[0].qs.map(q => q.key)).size, 6);
    eq(WS.html(sheet, WS.questions(sheet.code, profile), profile), h, 'same sheet every time');
    ok(h.includes('Read these aloud') && h.includes('For science,'), 'read-aloud page'); ok(h.includes('ws-choices pics'), 'pictures in circles');
    ok(secs[0].qs.every(q => h.includes(q.names[q.a])), 'answer key shows readable names');
    const g = WS.grade(secs, secs[0].qs.map(q => q.a)); eq(g.right, 6); eq(g.total, 6);
    const s1 = { code: WS.encode({ seed: 99, items: [{ id: 'sci-k-senses', L: 1, n: 6, stage: 0 }] }), day: '2026-12-05' }, q1 = WS.questions(s1.code, profile);
    eq(WS.grade(q1, q1[0].qs.map(q => q.a)).right, 6);
  });
  /* ---------- science: weather, seasons and sky ---------- */
  const WT = ALL.find(x => x.id === 'sci-k-weather'), WD = NS.SCIENCE.weather, WSP = NS.SCI.weatherSpecs, WKEY = /^sci:(wname|wear|wseason|sky|storm|chart):/;
  const wsp = (L, q) => WSP[L].filter(x => x.q === q);
  const wspl = l => l.split('|'), wbare = t => t.replace(/️/g, '');
  const wdays = e => { const out = []; for (let rest = wbare(e); rest;) { const x = WD.names.map(wspl).find(y => rest.startsWith(wbare(y[1]))); out.push(x[0]); rest = rest.slice(wbare(x[1]).length); } return out; };
  const wcharts = {}; WD.charts.forEach(l => { const [id, e] = wspl(l); wcharts[id] = { e, days: wdays(e) }; });
  const wcorrect = q => {   // the choices that are right according to the data
    const o = q.op, t = q.q.replace('The chart shows 4 days. ', '');
    if (o.kind === 'sciWeather') return q.choices.filter(c => t === `Tap the ${c} one.` || WD.nameQs.includes(`${c}|${t}`));
    if (o.kind === 'sciWear') return q.choices.filter(c => WD.wearQs.some(l => l.split('|')[1] === t && l.split('|')[0] === c));
    if (o.kind === 'sciSeasons') {
      const O = WD.seasonOrder, m = /^What season comes (after|before) (\w+)\?$/.exec(t);
      if (m) return q.choices.filter(c => c === O[(O.indexOf(m[2]) + (m[1] === 'after' ? 1 : 3)) % 4]);
      return q.choices.filter(c => WD.seasonQs.includes(`${c}|${t}`));
    }
    if (o.kind === 'sciSky') return q.choices.filter(c => WD.skyQs.some(l => l.split('|')[1] === t && l.split('|')[0] === c));
    if (o.kind === 'sciStorm') return q.choices.filter(c => WD.stormQs.some(l => l.split('|')[1] === t && l.split('|')[0] === c));
    const ch = Object.values(wcharts).find(x => x.e === q.pic), nums = WD.numbers.map(l => wspl(l)[0]);
    let m = /^How many days were (\w+)\?$/.exec(t);
    if (m) return q.choices.filter(c => nums.indexOf(c) + 1 === ch.days.filter(d => d === m[1]).length);
    m = /^Which day was (\w+)\? Count from the left\.$/.exec(t);
    if (m) return q.choices.filter(c => nums.indexOf(c) === ch.days.indexOf(m[1]));
    return q.choices.filter(c => ch.days.filter(d => d === c).length === Math.max(...WD.names.map(l => ch.days.filter(d => d === wspl(l)[0]).length)));
  };
  const wkinds = { 1: ['sciWeather'], 2: ['sciWear'], 3: ['sciSeasons'], 4: ['sciSky'], 5: ['sciStorm', 'sciChart'] };
  test('sci-k-weather: it is the last skill, with the right standard, and the other skills are untouched', () => {
    eq(WT.name, 'Weather, seasons and sky'); eq(WT.std, 'K-ESS2-1'); eq(WT.p.topic, 'weather'); eq(WT.gen, 'sci'); eq(NS.SCIENCE_CURRICULUM[0].skills.map(x => x.id).join(), 'sci-k-animals,sci-k-living,sci-k-plants,sci-k-senses,sci-k-weather');
  });
  test('sci-k-weather: exactly one choice is right by the data, and every choice has a picture', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(WT, L); eq(wcorrect(q).join(), q.a, `L${L} ${q.q} [${q.choices}]`);
      ok(WKEY.test(q.key), q.key); eq(q.say, q.q); eq(q.subj, 'science'); eq(q.mode, 'choice'); eq(q.op.k, 'sci'); ok(q.h && !q.h.includes('\n'), 'fact');
      q.choices.forEach(c => ok(q.pics[c], 'picture for ' + c)); eq(q.choices.length, L === 1 ? 3 : 4); ok(!q.names, 'no names');
      ok(q.v && q.v.t === 'word' && NS.vis.render(q.v).includes('wtiles'), 'show me');
    }
  });
  test('sci-k-weather: question kinds and keys by level, no look-alike or repeated pictures in one question', () => {
    const pre = { 1: ['sci:wname:'], 2: ['sci:wear:'], 3: ['sci:wseason:'], 4: ['sci:sky:'], 5: ['sci:storm:', 'sci:chart:'] };
    for (let i = 0; i < 1500; i++) {
      const L = 1 + (i % 5), q = gen(WT, L);
      ok(wkinds[L].includes(q.op.kind), q.q); ok(pre[L].some(p => q.key.startsWith(p)), q.key);
      WD.alike.forEach(g => ok(q.choices.filter(c => g.includes(c)).length < 2, 'look-alikes: ' + q.choices));
      eq(new Set(q.choices.map(c => q.pics[c])).size, q.choices.length, 'same picture twice: ' + q.choices);
      if (L === 1 && q.q.startsWith('Tap the ')) eq(q.q, `Tap the ${q.a} one.`);
      if (L === 3) { eq([...q.choices].sort().join(), 'fall,spring,summer,winter'); q.choices.forEach(c => { const s = NS.SCIENCE.plants.seasons.map(wspl).find(x => x[0] === c); eq(q.pics[c], s[1]); }); }
    }
    ['sunny', 'rainy', 'snowy', 'windy', 'cloudy'].forEach(w => ok(WSP[1].some(x => x.q === `Tap the ${w} one.`), 'no Tap the ' + w));
    ok(wsp(1, 'Which weather is good for flying a kite?')[0].a === 'windy' && wsp(1, 'Which weather makes puddles?')[0].a === 'rainy', 'which weather');
    eq(WD.names.map(l => wspl(l)[1]).join(' '), '☀️ 🌧️ ❄️ 🌬️ ☁️');
    eq(wsp(2, 'It is raining. What should you bring?')[0].a, 'umbrella'); eq(WSP[2].find(x => x.q === 'It is raining. What should you bring?').pics.umbrella, '🌂');
    eq(wsp(3, 'What season comes after winter?')[0].a, 'spring'); eq(wsp(3, 'What season comes before spring?')[0].a, 'winter'); eq(wsp(3, 'When do leaves fall?')[0].a, 'fall');
    eq(WSP[3].filter(x => /^What season comes (after|before)/.test(x.q)).length, 8);
    ok(wsp(3, 'What season comes after winter?')[0].fact.endsWith('Spring comes after winter.'), 'order fact');
  });
  test('sci-k-weather: seasons are read from the Plants data, which is unchanged', () => {
    eq(NS.SCIENCE.plants.seasons.join('~'), 'spring|🌸|Spring is rainy and green.~summer|☀️|Summer is hot and sunny.~fall|🍂|Fall is cool and windy.~winter|⛄|Winter is cold and snowy.');
    WSP[3].forEach(sp => ok(sp.fact.startsWith(NS.SCIENCE.plants.seasons.map(wspl).find(x => x[0] === sp.a)[2]), 'plants fact first: ' + sp.fact));
  });
  test('sci-k-weather: level 2, 4 and 5 wrong picks are written in the data, not made up', () => {
    ['wearQs', 'skyQs', 'stormQs'].forEach(k => WD[k].forEach(l => { const f = wspl(l); eq(f[2].split(',').length, 3, l); ok(!f[2].split(',').includes(f[0]), 'answer among wrong ids: ' + l); }));
    ['umbrella|It is raining.'].forEach(x => ok(WD.wearQs.some(l => l.startsWith(x) && wspl(l)[2] === 'sunglasses,sunhat,gloves'), 'rain wrong picks'));
    ok(WD.skyQs.some(l => l.startsWith('moon|Which one do you see in the sky at night?|sun,rainbow')), 'night'); ok(WD.skyQs.some(l => l.startsWith('shade|Where can you cool off on a hot, sunny day?')), 'shade');
    ok(WD.skyQs.some(l => l.startsWith('snowman|What melts in the warm sun?')) && WD.skyQs.some(l => l.startsWith('ice|')), 'melts');
    ok(WD.stormQs.some(l => l.startsWith('house|There is thunder and lightning outside. Where is the best place to be?|beach,boat,pool')), 'storm');
    ['rainy', 'sunny', 'snowy', 'windy'].forEach((w, i) => ok(WD.wearQs.some(l => wspl(l)[1].includes(['raining', 'sunny', 'snowing', 'windy'][i])), 'wear covers ' + w));
  });
  test('sci-k-weather: storm wording is gentle', () => {
    JSON.stringify([WD.storm, WD.stormQs, WD.charts, WD.chartQs, WD.clues, WD.names, WD.nameQs, WD.wear, WD.wearQs, WD.seasonQs, WD.sky, WD.skyQs]).split(/\W+/).forEach(x => ok(!/^(scary|scared|afraid|danger|dangerous|hurt|struck|strike|die|dies|kill|flood|floods|flooded|tornado|hurricane)$/i.test(x), 'not gentle: ' + x));
    WSP[5].forEach(sp => { const t = JSON.stringify([sp.q, sp.fact, sp.tips]); ok(!/scary|afraid|danger|hurt|struck|\bdie\b|kill|flood|tornado|hurricane/i.test(t), 'not gentle: ' + t); });
  });
  test('sci-k-weather: the detective names the mistake for every wrong choice, without giving the answer away', () => {
    for (let L = 1; L <= 5; L++) for (let i = 0; i < 600; i++) {
      const q = gen(WT, L), numsWords = /\b(one|two|three|four)\b/i;
      q.choices.filter(c => c !== q.a).forEach(c => {
        const d = NS.diagAny(q, c);
        ok(d && d.m && NS.MISTAKE_NAMES[d.k] && /^sci/.test(d.k) && !NS.FOCUS[d.k], `no tip for ${c}: ${q.q}`);
        ok(!/undefined|NaN/.test(d.m), d.m); ok(/^[A-Z0-9]/.test(d.m) && /[.!?]$/.test(d.m), 'sentence: ' + d.m);
        if (!new RegExp(`\\b${q.a}\\b`, 'i').test(q.q)) ok(!new RegExp(`\\b${q.a}\\b`, 'i').test(d.m), `tip gives away "${q.a}": ${d.m} / ${q.q}`);
        if (q.op.kind === 'sciChart' && !q.choices.every(x => ['sunny', 'rainy', 'snowy', 'windy', 'cloudy'].includes(x))) ok(!numsWords.test(d.m), 'number word in tip: ' + d.m);
      });
    }
    eq(NS.MISTAKE_NAMES.sciWeather, 'Kinds of weather'); eq(NS.MISTAKE_NAMES.sciWear, 'Dressing for the weather'); eq(NS.MISTAKE_NAMES.sciSeasons, 'The four seasons');
    eq(NS.MISTAKE_NAMES.sciSky, 'Day, night and sunshine'); eq(NS.MISTAKE_NAMES.sciStorm, 'Storm safety'); eq(NS.MISTAKE_NAMES.sciChart, 'Weather charts');
    const old = ['sciName', 'sciSound', 'sciMove', 'sciBaby', 'sciHome', 'sciFood', 'sciCover', 'sciGroup', 'sciTime', 'sciAlive', 'sciAnimalNeed', 'sciPlantNeed', 'sciMissing', 'sciPlantName', 'sciPart', 'sciGrow', 'sciPlantFood', 'sciPlantWhere', 'sciSeason', 'sciBody', 'sciSense', 'sciFeel', 'sciTwoSenses', 'sciSafe'];
    Object.values(wkinds).flat().forEach(k => ok(!old.includes(k), 'kind reused: ' + k));
  });
  test('sci-k-weather: every level has at least 12 different questions and reaches every one, keys are unique everywhere', () => {
    for (let L = 1; L <= 5; L++) {
      const keys = new Set(); for (let i = 0; i < 6000; i++) keys.add(gen(WT, L).key);
      ok(keys.size >= 12, `L${L}: ${keys.size}`); eq(keys.size, WSP[L].length, `L${L} reaches every question`);
      eq(new Set(WSP[L].map(x => x.key)).size, WSP[L].length, `L${L} keys are unique`);
    }
    const all = [].concat(WSP[1], WSP[2], WSP[3], WSP[4], WSP[5]).map(x => x.key); eq(new Set(all).size, all.length, 'keys unique across levels');
    const other = new Set([].concat(SC.specs[1], SC.specs[2], SC.specs[3], SC.specs[4], SC.specs[5], LS[1], LS[2], LS[3], LS[4], LS[5], PS[1], PS[2], PS[3], PS[4], PS[5], SSP[1], SSP[2], SSP[3], SSP[4], SSP[5]).map(x => x.key));
    all.forEach(k => ok(!other.has(k), 'shares a key: ' + k));
    all.forEach(k => ok(!k.startsWith('sci:season:'), 'reuses the plants season prefix: ' + k));
  });
  test('sci-k-weather: a stage never repeats a question', () => {
    JR.stages().forEach(stg => { for (let run = 0; run < 25; run++) {
      const recent = [], keys = [];
      for (let i = 0; i < stg.questions; i++) { const q = NS.pickFresh(() => gen(WT, stg.level), recent); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, keys.length, `L${stg.level}: ${keys}`);
    } });
  });
  test('sci-k-weather: with ctx.recent the first questions are all different', () => {
    for (let L = 1; L <= 5; L++) {
      const recent = [], keys = [], n = Math.min(WSP[L].length, 60);
      for (let i = 0; i < n; i++) { const q = NS.GEN.sci(L, null, WT.p, { recent }); NS.remember(recent, q); keys.push(q.key); }
      eq(new Set(keys).size, n, `L${L}`);
    }
  });
  test('sci-k-weather: answers are lower-case letters and the topic switch leaves the other topics alone', () => {
    for (let L = 1; L <= 5; L++) WSP[L].forEach(sp => { ok(/^[a-z]+$/.test(sp.a), sp.a); sp.cands.forEach(c => ok(/^[a-z]+$/.test(c), c)); });
    for (let i = 0; i < 300; i++) for (let L = 1; L <= 5; L++) { ['animals', 'living', 'plants', 'senses'].forEach(t => { const q = NS.GEN.sci(L, null, { topic: t }, null); ok(!WKEY.test(q.key), t); ok(q.pic === '' || t === 'animals' || t === 'living', 'no chart in ' + t); }); }
  });
  test('sci-k-weather: emoji are old enough for older tablets', () => {
    const OK = new Set([...'☀🌧❄🌬☁🌂🕶👒🧤🧣🧥🥾👡👕🌸🍂⛄🌙⭐🌈🧊🌳🏜🔥🏠⚽📖🚲🛏🛋🏖⛵🏊⛰'].map(c => c.codePointAt(0))), KEYCAPS = /^[1-4]️⃣$/;
    const used = [].concat(WD.names, WD.wear, WD.sky, WD.storm).map(l => wspl(l)[1]).concat(WD.numbers.map(l => wspl(l)[1]), WD.charts.map(l => wspl(l)[1]));
    used.forEach(e => (KEYCAPS.test(e) ? 0 : [...e.replace(/️/g, '')].forEach(c => ok(OK.has(c.codePointAt(0)), 'emoji not on the list: ' + e))));
    [0x1FA81, 0x1FAA8, 0x1FAB5, 0x1F6DD].forEach(c => ok(!used.some(e => e.codePointAt(0) === c), 'too new: ' + c.toString(16)));
  });
  test('sci-k-weather: weather charts have 4 days from the level 1 pictures and the counts match', () => {
    const pics = WD.names.map(l => wspl(l)[1]);
    ok(WD.charts.length >= 4, 'at least 4 charts');
    Object.keys(wcharts).forEach(id => {
      const c = wcharts[id]; eq(c.days.length, 4, id); ok(!c.e.includes('<') && !/\s/.test(c.e), 'plain emoji ' + id);
      const counts = c.days.map(d => c.days.filter(x => x === d).length), top = Math.max(...counts); eq(counts.filter(n => n === top).length, top, 'single most common weather in ' + id);
      eq(c.days.map(d => pics[WD.names.findIndex(l => wspl(l)[0] === d)]).map(wbare).join(''), wbare(c.e));
    });
    const seen = {};
    for (let i = 0; i < 3000; i++) {
      const q = gen(WT, 5);
      if (q.op.kind === 'sciChart') {
        seen[q.key] = 1; ok(q.pic && !q.pic.includes('<'), 'chart pic'); ok(q.q.startsWith('The chart shows 4 days.'), q.q); eq(wdays(q.pic).length, 4);
        const m = /How many days were (\w+)\?/.exec(q.q);
        if (m) { eq(['one', 'two', 'three', 'four'].indexOf(q.a) + 1, wdays(q.pic).filter(d => d === m[1]).length, q.q); eq(q.choices.slice().sort().join(), 'four,one,three,two'); }
        const n = /Which day was (\w+)\? Count from the left/.exec(q.q);
        if (n) eq(wdays(q.pic).filter(d => d === n[1]).length, 1);
      } else eq(q.pic, '', 'no chart on ' + q.q);
    }
    ok(Object.keys(seen).length >= 12, 'chart questions reached: ' + Object.keys(seen).length);
    for (let L = 1; L <= 4; L++) for (let i = 0; i < 100; i++) eq(gen(WT, L).pic, '');
    ok(WSP[5].filter(x => x.kind === 'sciChart').length >= 4 && WSP[5].every(x => x.kind !== 'sciChart' || x.key.split(':')[2] in wcharts), 'chart ids in keys');
  });
  test('worksheet: weather stage sheet with a chart is repeatable, has a read-aloud page, prints the chart and pictures and marks answers', () => {
    const mk = () => WS.encode({ seed: 5151, items: [{ id: 'sci-k-weather', L: 5, n: 8, stage: 0 }] });
    eq(mk(), mk());
    const sheet = { code: mk(), day: '2026-12-05', key: true }, secs = WS.questions(sheet.code, profile), h = WS.html(sheet, secs, profile);
    eq(secs[0].qs.length, 8); eq(new Set(secs[0].qs.map(q => q.key)).size, 8);
    eq(WS.html(sheet, WS.questions(sheet.code, profile), profile), h, 'same sheet every time');
    ok(h.includes('Read these aloud') && h.includes('For science,'), 'read-aloud page'); ok(h.includes('ws-choices pics'), 'pictures in circles');
    const charts = secs[0].qs.filter(q => q.pic); ok(charts.length, 'a chart question on this sheet');
    charts.forEach(q => ok(h.includes(`ws-emoji`) && h.includes(q.pic), 'chart printed: ' + q.pic));
    const g = WS.grade(secs, secs[0].qs.map(q => q.a)); eq(g.right, 8); eq(g.total, 8);
    const s1 = { code: WS.encode({ seed: 99, items: [{ id: 'sci-k-weather', L: 1, n: 6, stage: 0 }] }), day: '2026-12-05' }, q1 = WS.questions(s1.code, profile);
    eq(WS.grade(q1, q1[0].qs.map(q => q.a)).right, 6);
  });
  test('picHtml: drawings pass through and anything else is escaped', () => {
    eq(NS.picHtml('<svg></svg>'), '<svg></svg>'); eq(NS.picHtml('<b>'), '&#60;b&#62;'); eq(NS.picHtml('🌵'), '🌵');
  });
  test('worksheet: plants stage sheet with drawings is repeatable, has a read-aloud page, circles pictures and marks answers', () => {
    const mk = () => WS.encode({ seed: 777, items: [{ id: 'sci-k-plants', L: 2, n: 6, stage: 0 }] });
    eq(mk(), mk());
    const sheet = { code: mk(), day: '2026-12-05', key: true }, secs = WS.questions(sheet.code, profile), h = WS.html(sheet, secs, profile);
    eq(secs[0].qs.length, 6); eq(new Set(secs[0].qs.map(q => q.key)).size, 6);
    eq(WS.html(sheet, WS.questions(sheet.code, profile), profile), h, 'same sheet every time');
    ok(h.includes('Read these aloud') && h.includes('For science,'), 'read-aloud page');
    ok(h.includes('ws-choices pics') && h.includes('<i></i><svg'), 'drawings in circles');
    const g = WS.grade(secs, secs[0].qs.map(q => q.a)); eq(g.right, 6); eq(g.total, 6);
  });
  test('worksheet: a mixed sheet reads both spelling and science aloud and is titled Learning', () => {
    const sheet = { code: WS.encode({ seed: 9, items: [{ id: 'sp-k-sight', L: 1, n: 3 }, { id: 'sci-k-animals', L: 4, n: 3 }] }), day: '2026-12-05' };
    const h = WS.html(sheet, WS.questions(sheet.code, profile), profile);
    ok(h.includes('For spelling and science,'), 'intro'); ok(h.includes('Learning Sprouts'), 'title'); ok(h.includes('spelling words and science questions'), 'tip');
  });
  test('worksheet: old math and spelling codes are unchanged by adding science', () => {
    eq(WS.encode({ seed: 42, items: [{ id: 'sp-1-digraph', L: 3, n: 6 }] }), '000016-' + (ALL.findIndex(x => x.id === 'sp-1-digraph')).toString(36).toUpperCase().padStart(2, '0') + '36');
  });
  const sciSkills = ALL.filter(x => x.gen === 'sci');
  const sciTexts = q => [q.q, q.h, q.v && q.v.rule].concat(Object.values((q.op && q.op.tips) || {})).filter(t => typeof t === 'string');
  test('science wording: no "a corn", no lower-case tv, no "Nuts is"', () => {
    sciSkills.forEach(sk => { for (let L = 1; L <= 5; L++) for (let i = 0; i < 400; i++) {
      sciTexts(gen(sk, L)).forEach(t => {
        ok(!/\b(a|an) (corn|broccoli|lettuce|rice|candy|grass|wheat)\b/i.test(t), 'article: ' + t);
        ok(!/\btv\b/.test(t), 'tv: ' + t); ok(!/\b(Nuts|Leaves) is\b/.test(t), 'plural: ' + t);
      });
    } });
    const D = NS.SCIENCE; ok(D.noArt.includes('rice') && D.display.tv === 'TV' && D.plural.includes('nuts'), 'shared word lists');
  });
  test('science data: 🌾 is only wheat, rice is 🍚', () => {
    const hits = JSON.stringify(NS.SCIENCE).match(/[^"]{0,12}🌾[^"]{0,6}/g) || [];
    eq(hits.length, 1); ok(hits[0].startsWith('wheat|🌾'), hits[0]); ok(NS.SCIENCE.plants.where.some(l => l.startsWith('rice|🍚')), 'rice');
  });
  test('science senses: the two best-drink questions only offer soda, juice and tea as wrong picks', () => {
    const qs = NS.SCIENCE.senses.safeQs.filter(l => l.startsWith('water|')); eq(qs.length, 2);
    qs.forEach(l => eq(l.split('|')[2], 'soda,juice,tea'));
    ['soda', 'juice', 'tea'].forEach(id => ok(NS.SCIENCE.senses.safe.some(l => l.startsWith(id + '|')), id));
  });
  test('science animals: no bug, spider, elephant or shark has smooth skin', () => {
    SC.animals.forEach(a => { if (a.tr.g && (a.tr.g.p.concat(a.tr.g.s).includes('bug') || a.w === 'spider') || ['elephant', 'shark'].includes(a.w)) ok(!(a.tr.c.p.concat(a.tr.c.s)).includes('skin'), a.w + ' has skin'); });
    for (let i = 0; i < 800; i++) sciTexts(gen(SCI, 4)).forEach(t => ok(!/(bee|butterfly|ant|ladybug|spider|caterpillar|cricket|elephant|shark)\b.* has smooth skin/i.test(t), t));
  });
  test('science living: no missing-need question says stuck or box', () => {
    NS.SCIENCE.living.missing.forEach(l => ok(!/stuck|box/i.test(l), l));
    for (let i = 0; i < 300; i++) { const q = gen(LIV, 5); ok(!/stuck|box/i.test(q.q), q.q); }
  });
})();
