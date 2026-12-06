/*
  QUESTION GENERATORS
  Each generator is  (L, focus, p, ctx) => question
    L      level 1..5 (from mastery: 0-19 -> 1, 20-39 -> 2 ...)
    focus  a mistake kind to practise ('carry', 'borrow') or null
    p      the skill's settings from data/curriculum.js
    ctx    { profile } for story problems
  A question is
    { q: text, a: answer (number), h: hint,
      op:   the numbers behind it, for the mistake detective,
      v:    picture explanation shown after a wrong answer,
      show: picture shown inside the question (optional),
      word: 1 if q is a sentence (smaller font) }
*/
(function () {
  const { R, pick, lv } = NS;
  const line = (from, hops) => ({ t: 'line', from, hops });
  const G = NS.GEN = {};

  /* ---------- Kindergarten ---------- */
  G.countDots = L => {
    const n = R(2, lv(5, 20, L));
    return { q: 'How many dots?', a: n, show: { t: 'dots', n }, h: 'Touch each dot once as you count.', v: { t: 'count', n } };
  };
  G.oneMore = L => {
    const dir = pick(['more', 'less']), n = R(dir === 'less' ? 1 : 0, lv(5, 19, L)), a = dir === 'more' ? n + 1 : n - 1;
    return { q: `What is 1 ${dir} than ${n}?`, word: 1, a, op: { k: 'more', n, dir },
      h: dir === 'more' ? `Count up one from ${n}.` : `Count back one from ${n}.`, v: line(n, [dir === 'more' ? 1 : -1]) };
  };
  G.bigger = L => {
    const m = lv(5, 20, L), a = R(0, m); let b; do b = R(0, m); while (b === a);
    return { q: `Which number is bigger: ${a} or ${b}?`, word: 1, a: Math.max(a, b), op: { k: 'bigger', a, b },
      h: 'The bigger number comes later when you count.', v: { t: 'compare', a, b } };
  };
  G.add = (L, f, p) => {
    const m = lv(p.max[0], p.max[1], L), a = R(0, m - 1), b = R(1, m - a);
    return { q: `${a} + ${b} = ?`, a: a + b, op: { k: 'add', a, b },
      h: m > 10 ? 'Try making 10 first, then add what is left.' : `Start at ${a} and count up ${b}.`, v: line(a, [b]) };
  };
  G.sub = (L, f, p) => {
    const m = lv(p.max[0], p.max[1], L), a = R(2, m), b = R(1, a);
    return { q: `${a} − ${b} = ?`, a: a - b, op: { k: 'sub', a, b }, h: `Count back ${b} from ${a}.`, v: line(a, [-b]) };
  };
  G.make10 = L => {
    const a = R(L < 3 ? 3 : 1, 9);
    return { q: `${a} + ? = 10`, a: 10 - a, op: { k: 'miss', a, c: 10 }, h: 'How many more to fill all 10 boxes of the ten frame?',
      v: { t: 'tenframe', a }, show: L <= 2 ? { t: 'tenframe', a } : null };
  };

  /* ---------- Grade 1 ---------- */
  G.missing = L => {
    const c = R(5, lv(10, 20, L)), a = R(1, c - 1);
    if (L >= 4 && NS.rand() < 0.5)
      return { q: `${c} − ? = ${a}`, a: c - a, op: { k: 'missSub', a, c }, h: `Count back from ${c} to ${a}. How many hops?`, v: line(c, [a - c]) };
    return { q: `${a} + ? = ${c}`, a: c - a, op: { k: 'miss', a, c }, h: `Hop from ${a} up to ${c} and count the hops.`, v: line(a, [c - a]) };
  };
  G.addThree = L => {
    const m = lv(4, 9, L); let a, b, c;
    do { a = R(1, m); b = R(1, m); c = R(1, m); } while (a + b + c > 20);
    return { q: `${a} + ${b} + ${c} = ?`, a: a + b + c, op: { k: 'three', a, b, c },
      h: 'Add two numbers first, then add the third. Look for two that make 10!',
      v: { t: 'steps', s: [`${a} + ${b} = ${a + b}`, `${a + b} + ${c} = ${a + b + c}`] } };
  };
  G.tensOnes = L => {
    const n = R(11, lv(30, 99, L)), pl = pick(['tens', 'ones']), a = pl === 'tens' ? Math.floor(n / 10) : n % 10;
    return { q: `How many ${pl} are in ${n}?`, word: 1, a, op: { k: 'place', n, pl },
      h: 'The left digit tells the tens. The right digit tells the ones.', v: { t: 'blocks1', n }, show: L <= 2 ? { t: 'blocks1', n } : null };
  };
  G.addTens = L => {
    if (L <= 2) {
      const a = 10 * R(1, 8), b = 10 * R(1, 9 - a / 10);
      return { q: `${a} + ${b} = ?`, a: a + b, op: { k: 'tens', n: a, d: b }, h: `${a / 10} tens + ${b / 10} tens = ${(a + b) / 10} tens.`, v: { t: 'blocks', a, b, o: '+' } };
    }
    const n = R(11, 89), plus = L === 3 ? true : L === 4 ? false : NS.rand() < 0.5;
    const d = L === 5 ? 10 * R(1, Math.max(1, Math.floor(plus ? (99 - n) / 10 : n / 10))) : 10;
    return { q: `${n} ${plus ? '+' : '−'} ${d} = ?`, a: plus ? n + d : n - d, op: { k: 'tens', n, d: plus ? d : -d },
      h: `Only the tens digit changes. The ones digit stays ${n % 10}.`, v: { t: 'blocks', a: n, b: d, o: plus ? '+' : '-' } };
  };

  /* ---------- Grade 2 ---------- */
  G.add2d = (L, f) => {
    let a, b;
    do { a = R(10, L < 5 ? 59 : 99); b = R(10, L < 5 ? 39 : 99); }
    while (f === 'carry' ? a % 10 + b % 10 < 10 : L < 3 && a % 10 + b % 10 >= 10);
    return { q: `${a} + ${b} = ?`, a: a + b, op: { k: 'add', a, b }, h: 'Add the ones first, then the tens. Carry a ten if the ones make 10 or more.', v: { t: 'blocks', a, b, o: '+' } };
  };
  G.sub2d = (L, f) => {
    let a, b;
    do { a = R(20, 99); b = R(10, a - 1); } while (f === 'borrow' ? a % 10 >= b % 10 : L < 3 && a % 10 < b % 10);
    return { q: `${a} − ${b} = ?`, a: a - b, op: { k: 'sub', a, b }, h: 'Subtract the ones, then the tens. Borrow a ten if you need to.', v: { t: 'blocks', a, b, o: '-' } };
  };
  G.skip = L => {
    const s = pick(L < 2 ? [10] : L < 3 ? [5, 10] : L < 4 ? [2, 5, 10] : L < 5 ? [5, 10, 100] : [2, 5, 10, 100]);
    const st = s === 100 ? 100 * R(0, 5) : s * R(0, L + 3) + (L >= 4 && s === 10 ? R(1, 9) : 0);
    const seq = [0, 1, 2, 3].map(i => st + i * s);
    return { q: `${seq.join(', ')}, ?`, a: st + 4 * s, op: { k: 'skip', s, last: seq[3] }, h: `Each number is ${s} more than the one before.`, v: line(st, [s, s, s, s]) };
  };
  G.place = L => {
    if (L >= 4 && NS.rand() < 0.5) {
      const h = R(1, 9), t = R(0, 9), o = R(0, 9), n = h * 100 + t * 10 + o;
      return { q: `What number has ${h} hundreds, ${t} tens and ${o} ones?`, word: 1, a: n, op: { k: 'compose', h, t, o },
        h: 'Write the hundreds digit, then the tens digit, then the ones digit.', v: { t: 'place', n } };
    }
    const n = R(L < 2 ? 10 : 100, L < 2 ? 99 : 999), pl = pick(n > 99 ? ['ones', 'tens', 'hundreds'] : ['ones', 'tens']);
    const a = +String(n).split('').reverse()[['ones', 'tens', 'hundreds'].indexOf(pl)];
    return { q: `Which digit is in the ${pl} place of ${n}?`, word: 1, a, op: { k: 'place', n, pl }, h: 'Ones are on the right, then tens, then hundreds.', v: { t: 'place', n, pl } };
  };
  G.arrays = L => {
    const r = R(2, lv(3, 5, L)), c = R(2, lv(3, 5, L));
    return { q: `${r} rows with ${c} stars in each row. How many stars in all?`, word: 1, a: r * c, op: { k: 'mul', a: r, b: c },
      h: `Count by ${c}s, once for each row.`, v: { t: 'array', r, c }, show: L <= 3 ? { t: 'array', r, c } : null };
  };
  G.money = L => {
    const types = L < 2 ? [10, 1] : L < 4 ? [10, 5, 1] : [25, 10, 5, 1];
    let list, tot;
    do {
      list = [];
      types.forEach(t => { const n = R(0, t === 25 ? 2 : t === 10 ? lv(2, 4, L) : t === 5 ? 2 : lv(3, 6, L)); for (let i = 0; i < n; i++) list.push(t); });
      tot = list.reduce((x, y) => x + y, 0);
    } while (list.length < 2 || tot > 99);
    let s = 0; const run = list.map(c => (s += c));
    return { q: 'How many cents are these coins worth?', word: 1, a: tot, op: { k: 'coins', n: list.length },
      h: 'Start with the biggest coins and count on. Quarter 25¢, dime 10¢, nickel 5¢, penny 1¢.', show: { t: 'coins', list }, v: { t: 'coins', list, run } };
  };

  /* ---------- Story problems (from data/word-problems.js) ---------- */
  G.story = (L, f, p, ctx) => NS.fillStory(pick(NS.WORD.templates.filter(t => t.bank === p.bank)), L, ctx.profile);

  const HINTS = {
    'a+b': 'Things are put together, so add.',
    'a-b': 'Some are taken away, or you are finding the difference, so subtract.',
    'a+b+c': 'Add all three numbers. Add two first, then the third.',
    'a+b-c': 'Two steps: first add, then take away.',
    'a-b-c': 'Two steps: take away the first amount, then the second.',
    'a*b': 'Count by the number in each row, once for every row.'
  };
  NS.fillStory = (t, L, prof) => {
    const sc = r => R(r[0], r[0] + Math.round((r[1] - r[0]) * (0.5 + L / 10)));
    let a = sc(t.a), b = t.b ? sc(t.b) : 0, c = t.c ? sc(t.c) : 0, ans, steps;
    switch (t.ans) {
      case 'a+b': ans = a + b; break;
      case 'a+b+c': ans = a + b + c; steps = [`${a} + ${b} = ${a + b}`, `${a + b} + ${c} = ${ans}`]; break;
      case 'a-b': if (a < b) [a, b] = [b, a]; if (a === b) a++; ans = a - b; break;
      case 'a+b-c': if (c > a + b) c = a + b - 1; ans = a + b - c; steps = [`${a} + ${b} = ${a + b}`, `${a + b} − ${c} = ${ans}`]; break;
      case 'a-b-c': if (b + c >= a) a = b + c + R(1, 5); ans = a - b - c; steps = [`${a} − ${b} = ${a - b}`, `${a - b} − ${c} = ${ans}`]; break;
      case 'a*b': ans = a * b; break;
      default: throw new Error('Unknown answer rule: ' + t.ans);
    }
    const W = NS.WORD.interests, ints = (prof.interests || []).filter(k => W[k]);
    const pack = W[pick(ints.length ? ints : ['animals'])];
    const fr = (prof.friends || []).filter(Boolean).length ? prof.friends.filter(Boolean) : ['Sam', 'Ava'];
    const f1 = pick(fr); let f2 = pick(fr); for (let i = 0; i < 20 && fr.length > 1 && f2 === f1; i++) f2 = pick(fr);
    const map = { name: prof.name || 'Alex', friend: f1, friend2: f2 === f1 ? 'Kim' : f2, pet: prof.pet || 'Biscuit', thing: pick(pack.things), place: pack.place, a, b, c };
    const q = t.text.replace(/\{(\w+)\}/g, (m, k) => (k in map ? map[k] : m));
    let op = null, v;
    if (t.ans === 'a+b' || t.ans === 'a-b') {
      const plus = t.ans === 'a+b';
      op = { k: plus ? 'add' : 'sub', a, b };
      v = Math.max(a, ans) <= 24 ? line(a, [plus ? b : -b]) : { t: 'blocks', a, b, o: plus ? '+' : '-' };
    } else if (t.ans === 'a+b+c') { op = { k: 'three', a, b, c }; v = { t: 'steps', s: steps }; }
    else if (t.ans === 'a*b') { op = { k: 'mul', a, b }; v = { t: 'array', r: a, c: b }; }
    else v = { t: 'steps', s: steps };
    return { q, word: 1, a: ans, op, h: t.hint || HINTS[t.ans], v };
  };
})();
