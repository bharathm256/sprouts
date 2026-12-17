/*
  MISTAKE DETECTIVE
  NS.diag(question, wrongAnswer) -> { k: kind, m: message } or null
  It looks at the numbers behind the question (q.op) and checks for common mistake patterns.
*/
(function () {
  NS.MISTAKE_NAMES = {
    carry: 'Carrying', borrow: 'Borrowing', op: 'Mixing up + and −', compare: 'Comparing numbers', three: 'Adding three numbers',
    tens: 'Adding and taking tens', coins: 'Coin values', fact: 'Counting groups', place: 'Place value', skip: 'Skip counting',
    off1: 'Off by one', swap: 'Swapped digits',
    // spelling
    order: 'Letter order', silente: 'Magic e', apostrophe: 'Apostrophes', suffix: 'Rules for endings', digraph: 'sh, ch, th, wh, ck',
    blend: 'Blends', missing: 'Missing sounds', vowel: 'Vowel sounds', reversal: 'b / d mix-ups', team: 'Vowel teams', rctrl: 'Bossy r',
    ck: 'c or k', homophone: 'Sound-alike words', sight: 'Tricky words', sound: 'Hearing sounds', close: 'One letter off', compound: 'Compound words',
    // science
    sciName: 'Animal names', sciSound: 'Animal sounds', sciMove: 'How animals move', sciBaby: 'Animal babies', sciHome: 'Animal homes',
    sciFood: 'What animals eat', sciCover: 'Fur, feathers and scales', sciGroup: 'Animal groups', sciTime: 'Day and night animals',
    sciAlive: 'Alive or not alive', sciAnimalNeed: 'What animals need', sciPlantNeed: 'What plants need', sciMissing: 'When a need is missing',
    sciPlantName: 'Plant names', sciPart: 'Plant parts', sciGrow: 'Seed to plant', sciPlantFood: 'Food from plants', sciPlantWhere: 'Where plants grow', sciSeason: 'Plants in each season',
    sciBody: 'Body parts', sciSense: 'The five senses', sciFeel: 'Describing words', sciTwoSenses: 'Using two senses', sciSafe: 'Healthy and safe',
    sciWeather: 'Kinds of weather', sciWear: 'Dressing for the weather', sciSeasons: 'The four seasons', sciSky: 'Day, night and sunshine', sciStorm: 'Storm safety', sciChart: 'Weather charts'
  };
  NS.FOCUS = { carry: 1, borrow: 1 };   // kinds that trigger 3 follow-up "mistake practice" questions

  const digits = x => String(x).split('').reverse().map(Number);
  const r = (k, m) => ({ k, m });

  /* ---------- spelling ---------- */
  const VOW = 'aeiou', VOWEL_WORD = { a: 'apple', e: 'egg', i: 'itch', o: 'octopus', u: 'up' };
  const HOMOPHONES = [['to', 'too', 'two'], ['there', 'their', "they're"], ['by', 'buy', 'bye'], ['write', 'right', 'rite'], ['your', "you're"],
    ['see', 'sea'], ['no', 'know'], ['for', 'four'], ['our', 'are'], ['made', 'maid'], ['been', 'bean'], ['here', 'hear'], ['were', 'where']];
  const isSub = (g, w) => { let j = 0; for (const c of w) if (c === g[j]) j++; return j === g.length; };
  NS.diagWord = (q, given) => {
    const w = q.a, g = NS.norm(given), o = q.op || {};
    if (!g || g === w) return null;
    if (o.k === 'letter') {
      if ('bdpq'.includes(g) && 'bdpq'.includes(w)) return r('reversal', `${g} and ${w} look alike! Check which way the letter faces.`);
      if ('ck'.includes(g) && 'ck'.includes(w)) return r('ck', `c and k can make the same sound. ${o.word} uses ${w}.`);
      if (VOW.includes(g) && VOW.includes(w)) return r('vowel', `Say it slowly: ${o.word}. The middle sound is ${w}, as in ${VOWEL_WORD[w]}.`);
      return r('sound', `Say it slowly: ${o.word}. Listen for the ${o.pos} sound.`);
    }
    if (o.k === 'chunk') return r(o.cat || 'team', `Listen again: ${o.word}. Which letters make that sound?`);
    if (o.k === 'part') return r('compound', `${o.a} + ${g} doesn't make the picture. Which word goes with ${o.a}?`);
    if (o.k === 'contraction' && g.replace(/'/g, '') === w.replace(/'/g, '')) return r('apostrophe', g.includes("'")
      ? `The apostrophe goes where letters were left out: ${o.full} → ${w}.` : 'A contraction needs an apostrophe ( \' ) where letters are left out.');
    if (o.k === 'suffix' && g === o.base + o.suf && o.rule !== 'plain' && o.rule !== 'es') return r('suffix', NS.SPELL_RULES[o.rule]);
    if (o.k === 'suffix' && o.rule === 'es' && g === o.base + 's') return r('suffix', NS.SPELL_RULES.es);
    if (HOMOPHONES.some(h => h.includes(g) && h.includes(w))) return r('homophone', `"${g}" sounds the same but is a different word. This sentence needs "${w}".`);
    if (w.length > 2 && [...g].sort().join('') === [...w].sort().join('')) return r('order', 'All the right letters, but some are mixed up. Say the word slowly and write the sounds in order.');
    if (o.sight) return r('sight', 'This is a tricky word that doesn\'t follow the rules. Look at it, say it, cover it, write it, check it!');
    if (w.endsWith('e') && g === w.slice(0, -1)) return r('silente', 'Don\'t forget the magic e at the end! It makes the vowel say its name.');
    for (const t of ['igh', 'ai', 'ay', 'ee', 'ea', 'oa', 'ow', 'oo', 'ou', 'oi', 'oy', 'ew', 'ue']) if (w.includes(t) && !g.includes(t)) return r('team', `Listen for the vowel team "${t}" in ${w}.`);
    for (const t of ['sh', 'ch', 'th', 'wh', 'ck']) if (w.includes(t) && !g.includes(t)) return r('digraph', `"${t}" is two letters that make one sound together.`);
    for (const t of ['ar', 'or', 'er', 'ir', 'ur']) if (w.includes(t) && !g.includes(t)) return r('rctrl', `Bossy r! This word uses "${t}".${'eiu'.includes(t[0]) ? ' er, ir and ur sound alike, so remember which one.' : ''}`);
    if (g.length === w.length - 1 && isSub(g, w)) {
      let i = 0; while (g[i] === w[i]) i++;
      const cons = c => c && !VOW.includes(c);
      if (cons(w[i]) && (cons(w[i - 1]) || cons(w[i + 1]))) return r('blend', `Listen for every sound in ${w}. In a blend you hear both letters.`);
      return r('missing', 'You left out a letter. Say the word slowly and check each sound.');
    }
    if (g.length === w.length) {
      const d = [...w].map((c, i) => (c !== g[i] ? i : -1)).filter(i => i >= 0);
      if (d.length === 1) {
        const a = g[d[0]], b = w[d[0]];
        if (VOW.includes(a) && VOW.includes(b)) return r('vowel', `Check the vowel sound. ${w} has "${b}", as in ${VOWEL_WORD[b]}.`);
        if ('bdpq'.includes(a) && 'bdpq'.includes(b)) return r('reversal', `${a} and ${b} look alike! Check which way the letter faces.`);
        if ('ck'.includes(a) && 'ck'.includes(b)) return r('ck', `c and k can make the same sound. ${w} uses ${b}.`);
        return r('close', 'So close! Just one letter is different.');
      }
    }
    return null;
  };
  /* ---------- science: the generator wrote a tip for every wrong picture (q.op.tips) ---------- */
  NS.diagSci = (q, given) => {
    const g = NS.norm(given), o = q.op || {};
    return g && g !== q.a && o.tips && o.tips[g] ? r(o.kind, o.tips[g]) : null;
  };
  NS.diagAny = (q, given) => (q.subj === 'science' ? NS.diagSci(q, given) : typeof q.a === 'string' ? NS.diagWord(q, given) : NS.diag(q, parseFloat(given)));

  NS.diag = (q, v) => {
    const o = q.op || {}, A = q.a;
    if (!Number.isFinite(v) || v === A) return null;
    switch (o.k) {
      case 'add':
        if (o.a % 10 + o.b % 10 >= 10 && v === A - 10) return r('carry', 'Looks like you forgot to carry the 1. The ones add up to 10 or more, so one ten moves over to the tens.');
        if (v === Math.abs(o.a - o.b)) return r('op', 'You subtracted, but this one is adding (+).');
        break;
      case 'sub': {
        const borrow = o.a % 10 < o.b % 10;
        if (borrow) {
          const da = digits(o.a), db = digits(o.b); let nb = 0;
          da.forEach((d, i) => (nb += Math.abs(d - (db[i] || 0)) * 10 ** i));
          if (v === nb) return r('borrow', 'You took the smaller digit away from the bigger one. When the top ones digit is smaller, borrow a ten first.');
          if (v === A + 10) return r('borrow', 'You borrowed a ten but forgot to take it away from the tens.');
        }
        if (v === o.a + o.b) return r('op', 'You added, but this one is taking away (−).');
        break;
      }
      case 'more':
        if (o.dir === 'more' && v === o.n - 1) return r('op', 'That is 1 less. 1 more is the next number when you count up.');
        if (o.dir === 'less' && v === o.n + 1) return r('op', 'That is 1 more. 1 less is the number just before when you count.');
        break;
      case 'bigger':
        if (v === Math.min(o.a, o.b)) return r('compare', 'That is the smaller number. The bigger number comes later when you count.');
        break;
      case 'miss':
        if (v === o.a + o.c) return r('op', `You added both numbers. What do you add to ${o.a} to make ${o.c}?`);
        if (v === o.c) return r('op', `${o.c} is the total. Find the part that is missing.`);
        if (v === o.a) return r('op', `${o.a} is the number you start with. How many more to reach ${o.c}?`);
        break;
      case 'missSub':
        if (v === o.a + o.c) return r('op', `You added. How many do you take from ${o.c} to leave ${o.a}?`);
        break;
      case 'three':
        if ([o.a + o.b, o.a + o.c, o.b + o.c].includes(v)) return r('three', 'Looks like you added only two of the numbers. Add all three.');
        break;
      case 'tens':
        if (Math.abs(v - (o.n + (o.d > 0 ? 1 : -1))) === 0 && Math.abs(o.d) === 10) return r('tens', 'Adding or taking away 10 changes the tens digit, not the ones digit.');
        if (Math.abs(v - A) % 10 === 0 && Math.abs(v - A) <= 20 && v !== A) return r('tens', 'Count the tens again. Only the tens digit changes.');
        break;
      case 'coins':
        if (v === o.n) return r('coins', 'You counted the coins. Count what each coin is worth instead: dime 10¢, nickel 5¢, penny 1¢.');
        break;
      case 'mul':
        if (v === o.a + o.b) return r('op', `You added the rows and columns. Count every one: ${o.a} rows of ${o.b}.`);
        if ([A - o.a, A + o.a, A - o.b, A + o.b].includes(v)) return r('fact', 'So close! That is one row too many or too few.');
        break;
      case 'place': {
        const names = ['ones', 'tens', 'hundreds'], i = digits(o.n).indexOf(v);
        if (i >= 0 && names[i] !== o.pl) return r('place', `${v} is in the ${names[i]} place. Count from the right: ones, tens, hundreds.`);
        break;
      }
      case 'compose':
        if (v === o.h + o.t + o.o) return r('place', 'You added the digits. Write them side by side: hundreds, then tens, then ones.');
        break;
      case 'skip':
        if (v === o.last + 1) return r('skip', `You counted by 1s. Each step here grows by ${o.s}.`);
        break;
    }
    if (Math.abs(v - A) === 1) return r('off1', 'Off by one! Count again carefully.');
    const sv = String(v), sa = String(A);
    if (sv.length > 1 && sv !== sa && sv.split('').reverse().join('') === sa) return r('swap', 'You swapped the digits around. Check which digit is the tens and which is the ones.');
    return null;
  };
})();
