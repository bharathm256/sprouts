/*
  PRINTABLE WORKSHEETS
  A worksheet is described by a short code, e.g. "0K3F9A-0A38" =
    6-character random seed  -  then 4 characters per skill: skill number (2) + level (1) + question count (1).
  The same code always makes the same questions and answers, on any device, so a sheet can be
  printed on a computer and marked on the tablet.
  (Names in story problems come from the device's profile, but the numbers and answers never change.)
*/
(function () {
  const all = () => NS.allSkills();

  // small, fast seeded random number generator
  function mulberry32(a) {
    return function () { a |= 0; a = (a + 0x6d2b79f5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  NS.withSeed = (seed, fn) => { const old = NS.rand; NS.rand = mulberry32(seed); try { return fn(); } finally { NS.rand = old; } };
  const hash = (...nums) => { let h = 2166136261; nums.forEach(x => { h ^= x; h = Math.imul(h, 16777619); }); return h >>> 0; };

  // instructions for paper (circle instead of tap)
  const paperInstr = q => q.mode !== 'choice' || q.subj === 'science' ? q.q
    : /^What is the (\w+) sound/.test(q.q) ? q.q.replace(/^What is the (\w+) sound\?$/, 'Circle the $1 sound.')
    : /finishes/.test(q.q) ? 'Circle the word that finishes it.'
    : /missing/.test(q.q) ? 'Circle the missing letters.' : 'Circle the right spelling.';

  const W = NS.sheets = {
    // stage sheets (a skill's whole journey stage) add an S and one more character per skill: the stage number
    encode({ seed, items }) {
      const A = all(), staged = items.some(it => it.stage != null);
      if (staged && items.some(it => !(it.stage >= 0 && it.stage < 36))) throw new Error('Every skill needs a stage');
      const parts = items.map(it => {
        const i = A.findIndex(s => s.id === it.id);
        if (i < 0) throw new Error('Unknown skill ' + it.id);
        return i.toString(36).padStart(2, '0') + it.L + it.n.toString(36) + (staged ? it.stage.toString(36) : '');
      });
      return (seed.toString(36).padStart(6, '0').slice(-6) + '-' + (staged ? 'S' : '') + parts.join('')).toUpperCase();
    },
    decode(code) {
      const c = String(code || '').toUpperCase().replace(/[\s_]/g, '');
      const m = c.match(/^([0-9A-Z]{6})-?(?:(S)((?:[0-9A-Z]{2}[1-5][0-9A-Z]{2})+)|((?:[0-9A-Z]{2}[1-5][0-9A-Z])+))$/);
      const bad = () => new Error('That code does not look right. Check it against the bottom of the worksheet.');
      if (!m) throw bad();
      const staged = !!m[2], body = staged ? m[3] : m[4], w = staged ? 5 : 4, A = all(), items = [];
      for (let i = 0; i < body.length; i += w) {
        const ch = body.slice(i, i + w), sk = A[parseInt(ch.slice(0, 2), 36)], n = parseInt(ch[3], 36);
        if (!sk || !(n >= 1 && n <= 20)) throw bad();
        const it = { id: sk.id, L: +ch[2], n };
        if (staged) it.stage = parseInt(ch[4], 36);
        items.push(it);
      }
      return { seed: parseInt(m[1], 36), items, code: m[1] + '-' + (staged ? 'S' : '') + body };
    },
    // -> [{ skill, L, qs: [question...] }]
    questions(code, profile) {
      const { seed, items } = W.decode(code), A = all();
      return items.map((it, si) => {
        const skill = A.find(s => s.id === it.id), seen = new Set(), qs = [];
        for (let qi = 0; qi < it.n; qi++) {
          let q, key, k = 0;
          do {   // avoid repeats; the key ignores names so every device makes the same choice
            q = NS.withSeed(hash(seed, si, qi, k), () => NS.GEN[skill.gen](it.L, null, skill.p || {}, { profile }));
            key = q.key || (q.v && q.v.t === 'word' ? 'w:' + q.v.word : (q.q.match(/\d+/g) || []).join(',') + '|' + q.a + '|' + JSON.stringify(q.show || ''));
            k++;
          } while (seen.has(key) && k < 60);
          seen.add(key); qs.push(q);
        }
        return { skill, L: it.L, stage: it.stage, qs };
      });
    },
    // answers: flat list of strings in question order ('' = not answered)
    grade(secs, answers) {
      const rows = []; let i = 0, right = 0, answered = 0;
      secs.forEach((sec, si) => sec.qs.forEach((q, qi) => {
        const given = String(answers[i++] == null ? '' : answers[i - 1]).trim(), blank = given === '';
        const ok = !blank && NS.sameAnswer(q, given);
        if (!blank) answered++; if (ok) right++;
        rows.push({ si, qi, n: i, q, given, blank, ok });
      }));
      return { rows, right, answered, total: rows.length };
    },
    // Which moment to credit the practice to: the sheet's own day if that keeps streaks in order, else now.
    creditTime(S, day, now) {
      const t = new Date(day + 'T12:00:00').getTime();
      if (!day || !isFinite(t) || t > now) return now;
      if (day >= (S.streak.last || '') && day >= (S.today.date || '')) return t;
      return now;
    },
    // short label so a grown-up can tell questions apart on the marking screen
    label(q) {
      if (q.show && q.show.t === 'coins') return 'Coins: ' + q.show.list.map(c => c + '¢').join(' ');
      if (q.subj === 'science') return [q.pic, q.q].filter(Boolean).join('  ');
      if (typeof q.a === 'string') return [q.pic, q.shown, q.sentence || q.q].filter(Boolean).join('  ');
      return q.q;
    },
    dayLabel(day) {
      const t = new Date(day + 'T12:00:00');
      return isFinite(t) ? t.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : '';
    },

    /* ---------- the printable page ---------- */
    html(sheet, secs, profile) {
      const esc = NS.esc, name = (profile && profile.name) || '';
      const logo = '<svg width="46" height="46" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#23a85f"/><path d="M20 32V18" stroke="#fff" stroke-width="4" stroke-linecap="round"/><path d="M20 22c-8 0-11-5-11-10 7 0 11 4 11 10zM20 19c0-7 4-11 12-11 0 6-4 11-12 11z" fill="#fff"/></svg>';
      const flower = '<svg width="92" height="110" viewBox="0 0 92 110" aria-hidden="true" fill="#fff" stroke="#15304a" stroke-width="2.5"><path d="M46 104V52"/><path d="M46 84c-14 0-20-8-20-17 12 0 20 6 20 17zM46 74c0-12 7-19 20-19 0 10-7 19-20 19z"/>' +
        [0, 1, 2, 3, 4, 5].map(k => { const a = k * Math.PI / 3; return `<ellipse cx="${46 + Math.cos(a) * 17}" cy="${32 + Math.sin(a) * 17}" rx="11" ry="8" transform="rotate(${k * 60} ${46 + Math.cos(a) * 17} ${32 + Math.sin(a) * 17})"/>`; }).join('') +
        '<circle cx="46" cy="32" r="9"/><path d="M20 106h52"/></svg>';
      let n = 0;
      const qHTML = q => {
        n++;
        if (typeof q.a === 'string') {
          const ans = q.mode === 'choice'
            ? `<div class="ws-choices${q.pics ? ' pics' : ''}">${q.choices.map(c => `<span><i></i>${q.pics ? NS.picHtml(q.pics[c]) : esc(c)}</span>`).join('')}</div>`
            : `<div class="ws-letters">${[...q.a].map(ch => (ch === "'" ? '<em>\'</em>' : '<i></i>')).join('')}</div>`;
          const tiles = q.mode === 'letters' && q.keys.length < 20 ? `<div class="ws-tiles">Use these letters: <b>${q.keys.map(esc).join(' ')}</b></div>` : '';
          return `<div class="ws-q sp"><span class="ws-n">${n}</span>${q.pic ? `<span class="ws-emoji">${q.pic}</span>` : ''}<div class="ws-body">` +
            `<div class="ws-text w">${esc(paperInstr(q))}</div>` +
            `${q.shown ? `<div class="ws-shown">${esc(q.shown)}</div>` : ''}${q.sentence ? `<div class="ws-sent">${esc(q.sentence)}</div>` : ''}${tiles}${ans}</div></div>`;
        }
        const text = q.q.replace(/ = \?$/, ' =');
        const wide = q.word && q.q.length > 44;
        return `<div class="ws-q${wide ? ' wide' : ''}"><span class="ws-n">${n}</span><div class="ws-body"><div class="ws-text${q.word ? ' w' : ''}">${esc(text)}</div>${q.show ? `<div class="ws-pic">${NS.vis.render(q.show, { inQuestion: 1 })}</div>` : ''}</div><div class="ws-box"></div></div>`;
      };
      // grown-up page: read-aloud list for spelling, plus the answer key if asked for
      let k = 0;
      const starts = secs.map(sec => { const s0 = k; k += sec.qs.length; return s0; });
      const spell = secs.map((sec, si) => [sec, si]).filter(([sec]) => ['spelling', 'science'].includes(sec.skill.subj));
      const aloudOf = [...new Set(spell.map(([sec]) => sec.skill.subj))];
      const aloud = spell.length ? `<h3>Read these aloud</h3><p class="ws-code" style="text-align:left">For ${aloudOf.join(' and ')}, read each line aloud once (repeat it only if your child asks).</p>
        <ol class="ws-aloud">${spell.map(([sec, si]) => sec.qs.map((q, qi) => `<li value="${starts[si] + qi + 1}">${esc(q.say)}</li>`).join('')).join('')}</ol>` : '';
      const answers = sheet.key ? `<h3>Answer key</h3>${secs.map((sec, si) => `<h3>${si + 1}. ${esc(sec.skill.name)}</h3><div class="ws-keygrid">${sec.qs.map((q, qi) => `<span><b>${starts[si] + qi + 1}.</b> ${esc((q.names && q.names[q.a]) || NS.fmt(q.a))}</span>`).join('')}</div>`).join('')}` : '';
      const key = aloud || answers ? `<div class="ws-page ws-key"><h2>For grown-ups · ${esc(W.dayLabel(sheet.day))}</h2><p class="ws-code" style="text-align:left">Sheet code ${esc(sheet.code)}</p>${aloud}${answers}</div>` : '';
      const subs = new Set(secs.map(x => x.skill.subj)), subjTitle = subs.size > 1 ? 'Learning' : NS.subjectName([...subs][0]);
      const page = `<div class="ws-page">
        <header class="ws-head">${logo}<div><div class="ws-title">${name ? esc(name) + "'s" : 'My'} ${subjTitle} Sprouts</div><div class="ws-sub">Practice sheet · ${esc(W.dayLabel(sheet.day))}</div></div>
          <div class="ws-namebox">Name ____________<br>Finished at ________</div></header>
        <p class="ws-tip">Write your answer in each box. Take your time and check your work!${spell.length ? ` <span class="ws-note">Grown-up: read the ${aloudOf.map(x => (x === 'spelling' ? 'spelling words' : 'science questions')).join(' and ')} aloud from the last page.</span>` : ''}</p>
        ${secs.map((sec, si) => `<section class="ws-sec c${si % 4}"><h3><span class="ws-badge">${si + 1}</span>${esc(sec.skill.name)}<span class="ws-lv">${sec.stage != null ? `Stage ${sec.stage + 1}${NS.JOURNEY.stages[sec.stage] ? ': ' + esc(NS.JOURNEY.stages[sec.stage].name) : ''}` : `Level ${sec.L}`}</span></h3><div class="ws-grid">${sec.qs.map(qHTML).join('')}</div></section>`).join('')}
        <footer class="ws-foot"><div class="ws-color">${flower}<span>All done?<br>Colour the flower!</span></div>
          <div class="ws-code">Grown-ups: Parent corner → Worksheets → Enter answers<br>Sheet code <b>${esc(sheet.code)}</b></div></footer></div>`;
      return `<div class="ws">${page}${key}</div>`;
    }
  };
})();
