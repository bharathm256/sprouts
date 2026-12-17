/* Sprouts – screens and interaction. */
(function () {
  const { esc, fmt, R } = NS, LG = NS.logic, V = NS.vis;
  const DEMO = /[?&]demo=1/.test(location.search);
  if (DEMO) NS.store.KEY = 'number-sprouts-demo';   // demo never touches real progress

  const GRADES = NS.CURRICULUM;                      // grade ids and names (the same for every subject)
  const ALL = NS.allSkills();
  const byId = id => ALL.find(s => s.id === id);
  const $ = id => document.getElementById(id);

  let S = NS.store.load();
  if (DEMO && !S.profile.name) S = demoState();
  fixup();
  let tab = S.profile.name ? 'learn' : 'welcome', P = null;
  let parentOK = false, pmsg = '', forgot = null, resetAsk = false, jResetAsk = false, wGrade = 'K';

  const save = () => NS.store.save(S);
  NS.fxSettings = () => S.settings;
  let pview = 'settings', wsOpen = null, gradeCode = null, gradeRes = null, J = null, SD = null;
  const DRIVE = !DEMO && NS.drive.available();
  let drv = {}, drvBusy = false;
  const JR = NS.journey, lvl = id => JR.levelFor(S.sk[id]), today = () => LG.dayKey(Date.now());
  // bring older saves up to date (journeys, avatar, recent questions)
  function fixup() {
    Object.values(S.sk).forEach(r => { NS.journey.migrate(r); NS.journey.upgradeLayout(r, S.jv || 1); r.s = NS.journey.percent(r); });
    S.jv = NS.JOURNEY.layout; S.avatar = Object.assign({}, NS.avatar.DEFAULT, S.avatar || {}); S.recent = S.recent || {}; }
  const rec = id => S.sk[id] || (S.sk[id] = { s: 0, n: 0, c: 0, t: 0 });
  const sc = id => (S.sk[id] ? S.sk[id].s : 0);
  const wilt = id => LG.wilt(S.sk[id], Date.now(), S.settings.wiltDays);
  const subj = () => NS.SUBJECTS.find(x => x.id === S.subject) || NS.SUBJECTS[0];
  const grade = () => subj().grades.find(g => g.id === S.settings.grade) || subj().grades[0];

  /* ---------- artwork ---------- */
  const PET = ['#ff5f3d', '#ff8fb3', '#8f6bff', '#ffb01f', '#3fa9f5'];
  function plant(st, i = 0, w = 64, wl = 0) {
    const top = 70 - st * 12, leaf = wl === 2 ? '#b3a046' : wl ? '#8cbf4f' : '#2fbf6c', stem = wl === 2 ? '#8a7a33' : '#1f8f4f', pc = wl === 2 ? '#b98b6e' : PET[i % 5];
    let g = '';
    if (st === 0) g += '<ellipse cx="32" cy="72" rx="5" ry="4" fill="#5b3a24"/>';
    else {
      g += `<path d="M32 74V${top}" stroke="${stem}" stroke-width="4" stroke-linecap="round"/><path d="M32 66c10 0 14-5 14-11-9 0-14 4-14 11z" fill="${leaf}"/>`;
      if (st >= 2) g += `<path d="M32 56c-10 0-14-5-14-11 9 0 14 4 14 11z" fill="${leaf}"/>`;
      if (st === 3) g += `<ellipse cx="32" cy="${top - 4}" rx="6" ry="8" fill="${pc}"/>`;
      if (st === 4) {
        for (let k = 0; k < 6; k++) { const a = k * Math.PI / 3; g += `<circle cx="${32 + Math.cos(a) * 9}" cy="${top - 6 + Math.sin(a) * 9}" r="7" fill="${pc}"/>`; }
        g += `<circle cx="32" cy="${top - 6}" r="6" fill="${wl === 2 ? '#c9a23a' : '#ffc21a'}"/>`;
      }
    }
    return `<svg width="${w}" height="${Math.round(w * 84 / 64)}" viewBox="0 0 64 84" aria-hidden="true"><ellipse cx="32" cy="76" rx="24" ry="6" fill="#8a5a3b"/><g transform="rotate(${wl * 18} 32 74)">${g}</g></svg>`;
  }
  const coin = (z = 18) => `<svg width="${z}" height="${z}" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="#ffc21a" stroke="#c98d00" stroke-width="2"/><path d="M10 5v10" stroke="#c98d00" stroke-width="2.4" stroke-linecap="round"/></svg>`;
  const LENS = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true" style="flex:none"><circle cx="11" cy="11" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M17 17l8 8" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>';
  const DROP = '<svg width="22" height="28" viewBox="0 0 22 28" aria-hidden="true"><path d="M11 2C7 9 3 13 3 18a8 8 0 0 0 16 0c0-5-4-9-8-16z" fill="#1f8fe0"/></svg>';
  const LOCK = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="10" width="16" height="12" rx="3" fill="currentColor"/><path d="M8 10V7a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" stroke-width="2.5"/></svg>';
  const SPEAKER = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const MUTED = '<svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z" fill="currentColor"/><path d="M16 9l6 6M22 9l-6 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  const MATHI = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#23a85f"/><text x="14" y="19" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="13" fill="#fff">123</text></svg>';
  const ABCI = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#ff5f3d"/><text x="14" y="19" text-anchor="middle" font-family="Baloo 2,sans-serif" font-weight="800" font-size="13" fill="#fff">abc</text></svg>';
  const SCII = '<svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true"><rect width="28" height="28" rx="8" fill="#3fa9f5"/><path d="M11 6h6M12.5 6v6L8 21a1.6 1.6 0 0 0 1.5 2h9a1.6 1.6 0 0 0 1.5-2l-4.5-9V6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/><circle cx="12.5" cy="19" r="1.5" fill="#fff"/><circle cx="16" cy="16.5" r="1" fill="#fff"/></svg>';
  const SUBJI = { math: MATHI, spelling: ABCI, science: SCII };
  const MOON = '<svg width="26" height="26" viewBox="0 0 24 24" aria-hidden="true" style="flex:none"><path d="M20 15.5A8.5 8.5 0 0 1 8.5 4a8.5 8.5 0 1 0 11.5 11.5z" fill="#ffc21a" stroke="#c98d00" stroke-width="1.2"/><circle cx="19" cy="5" r="1.3" fill="#ffc21a"/></svg>';
  const LOGO = '<svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="19" fill="#fff"/><path d="M20 32V18" stroke="#23a85f" stroke-width="4" stroke-linecap="round"/><path d="M20 22c-8 0-11-5-11-10 7 0 11 4 11 10zM20 19c0-7 4-11 12-11 0 6-4 11-12 11z" fill="#23a85f"/></svg>';
  const ICON = {
    hint: '<svg width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="20" r="13" fill="#ffc21a"/><rect x="18" y="31" width="12" height="9" rx="3" fill="#8a9bb0"/><path d="M20 22l4 4 4-4" stroke="#c98d00" stroke-width="2.5" fill="none"/></svg>',
    skip: '<svg width="48" height="48" viewBox="0 0 48 48"><circle cx="24" cy="24" r="20" fill="#3fa9f5"/><path d="M15 16l10 8-10 8zM25 16l10 8-10 8z" fill="#fff"/></svg>',
    dbl: '<svg width="48" height="48" viewBox="0 0 48 48"><circle cx="18" cy="26" r="13" fill="#ffc21a" stroke="#c98d00" stroke-width="2.5"/><circle cx="30" cy="20" r="13" fill="#ffd54f" stroke="#c98d00" stroke-width="2.5"/><text x="30" y="26" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#7a5600">2×</text></svg>',
    fly: '<svg width="48" height="48" viewBox="0 0 48 48"><ellipse cx="16" cy="18" rx="10" ry="12" fill="#ff8fb3"/><ellipse cx="32" cy="18" rx="10" ry="12" fill="#8f6bff"/><ellipse cx="17" cy="34" rx="7" ry="8" fill="#ff8fb3"/><ellipse cx="31" cy="34" rx="7" ry="8" fill="#8f6bff"/><rect x="22" y="12" width="4" height="28" rx="2" fill="#2b2b3a"/></svg>',
    pond: '<svg width="48" height="48" viewBox="0 0 48 48"><ellipse cx="24" cy="28" rx="21" ry="12" fill="#3fa9f5"/><path d="M24 28a8 5 0 1 0 8-4l-8 4z" fill="#23a85f"/><circle cx="16" cy="25" r="3" fill="#ff8fb3"/></svg>',
    hat: '<svg width="48" height="48" viewBox="0 0 48 48"><ellipse cx="24" cy="32" rx="21" ry="7" fill="#d79b4a"/><path d="M12 31c0-14 6-19 12-19s12 5 12 19z" fill="#e9b25f"/><rect x="12" y="25" width="24" height="5" fill="#ff5f3d"/></svg>'
  };
  const avatar = () => NS.avatar.svg(S.avatar, 'happy', { crop: 'head', size: 40 });

  const SHOP = NS.SHOP_ITEMS;

  /* ---------- top bar ---------- */
  function top() {
    const kidTabs = tab !== 'welcome';
    const cur = ['practice', 'journey', 'stagedone'].includes(tab) ? 'learn' : tab;
    $('top').innerHTML = `<div class="brand">${LOGO}<span>Sprouts${DEMO ? ' <small>demo</small>' : ''}</span></div>
      ${kidTabs ? `<nav class="tabs">${[['learn', 'Learn'], ['avatar', 'My avatar'], ['garden', 'My garden'], ['shop', 'Shop']].map(([k, n]) => `<button class="tab" data-tab="${k}" aria-current="${cur === k}">${n}</button>`).join('')}</nav>
      <div class="stats"><span class="pill" title="Days in a row">${LG.streakShown(S, Date.now())}-day streak</span><span class="pill" title="Stars">★ ${S.stars}</span><span class="pill" title="Coins">${coin()} ${S.coins}</span><button class="avbtn" data-tab="avatar" aria-label="My avatar">${avatar()}</button>
      <button class="pbtn" data-mute aria-label="${S.settings.sound ? 'Turn sound off' : 'Turn sound on'}" title="Sound">${S.settings.sound ? SPEAKER : MUTED}</button>
      <button class="pbtn" data-tab="parent" aria-label="Parent corner" title="Parent corner" aria-current="${cur === 'parent'}">${LOCK}</button></div>` : ''}`;
  }

  /* ---------- welcome ---------- */
  function welcome() {
    $('view').innerHTML = `<div class="welcome">${plant(4, 0, 80)}
      <h1>Welcome to Sprouts!</h1>
      <form id="welcome" class="form">
        <label for="w-name">What's your name?</label>
        <input id="w-name" maxlength="20" required autocomplete="off">
        <span class="lbl">Which grade are you in?</span>
        <div class="grades">${GRADES.map(g => `<button type="button" class="gr" data-wgrade="${g.id}" aria-pressed="${wGrade === g.id}">${g.id}</button>`).join('')}</div>
        <button class="buy big" type="submit">Let's grow!</button>
      </form>
      ${DRIVE ? '<p class="soft">Already use Sprouts on another device?</p><button class="back" data-gsignin="welcome">Restore from Google Drive</button><p id="drive-note" role="status">' + driveNote() + '</p>' : ''}
      <p class="soft">Grown-ups: tap the lock at the top later to add a PIN, friends' names and interests for story problems.</p><p class="soft"><a href="privacy.html">Privacy policy</a></p></div>`;
  }

  /* ---------- learn ---------- */
  function waterBanner() {
    const wl = ALL.filter(x => wilt(x.id)); if (!wl.length) return '';
    return `<div class="waterban">${wl.slice(0, 4).map(x => plant(4, ALL.indexOf(x), 40, wilt(x.id))).join('')}
      <div style="flex:1;min-width:200px"><b class="disp" style="font-size:22px">${wl.length} flower${wl.length > 1 ? 's need' : ' needs'} water</b>
      <div class="meta">Not practised for a while: ${wl.map(x => esc(x.name)).join(', ')}</div></div>
      <button class="buy w" data-water>${DROP} Water ${wl.length > 1 ? 'them' : 'it'} · 5 questions</button></div>`;
  }
  const gradePicker = () => S.settings.lockGrade || subj().grades.length < 2 ? '' :
    `<div class="grades">${GRADES.map(g => `<button class="gr" data-grade="${g.id}" aria-pressed="${S.settings.grade === g.id}" aria-label="${esc(g.name)}">${g.id}</button>`).join('')}</div>`;
  function learn() {
    LG.rollToday(S, Date.now());
    const G = grade(), nx = G.skills.find(x => JR.done(S.sk[x.id]) < JR.total() && !JR.waiting(S.sk[x.id], today())), t = S.today, goal = S.settings.goal;
    $('view').innerHTML = `
      <div class="row">
        ${NS.SUBJECTS.map(x => `<button class="subj${S.subject === x.id ? ' on' : ''}" data-subject="${x.id}">${SUBJI[x.id]} ${x.name}</button>`).join('')}
        ${['Reading'].map(n => `<button class="subj off" disabled>${n} <small>soon</small></button>`).join('')}
      </div>
      ${waterBanner()}
      <div class="head">
        <div><h2>${esc(G.name)} ${subj().name.toLowerCase()}</h2>${gradePicker()}</div>
        <div class="goal"><div class="row" style="justify-content:space-between;font-weight:800"><span>Today's goal${t.goalHit ? ' ✓' : ''}</span><span>${Math.min(t.n, goal)} / ${goal} questions</span></div><div class="bar" style="margin-top:8px"><i style="width:${Math.min(100, t.n / goal * 100)}%"></i></div></div>
      </div>
      <div class="skills">${G.skills.map((x, i) => {
        const r = S.sk[x.id], s = sc(x.id), w = wilt(x.id), dn = JR.done(r), N = JR.total();
        const wt = JR.waiting(r, today());
        const tag = w ? '<span class="tag water">Needs water</span>' : dn >= N ? '<span class="tag done">Complete</span>' : wt ? '<span class="tag wait">Done for today</span>' : x === nx ? '<span class="tag">Up next</span>' : '';
        return `<button class="sk ${x === nx ? 'next' : ''}" data-skill="${x.id}">${plant(LG.stage(s), i, 64, w)}<span>${tag}<b>${esc(x.name)}</b><span class="meta">${dn >= N ? 'All stages done' : wt ? `Stage ${dn + 1} opens tomorrow` : `Stage ${dn + 1} of ${N}`}<br><b class="stc">★ ${JR.starCount(r)}</b></span><span class="bar" style="display:block;margin-top:6px;height:8px"><i style="width:${s}%"></i></span></span></button>`;
      }).join('')}</div>`;
  }

  /* ---------- garden ---------- */
  function garden() {
    const G = grade(), mast = ALL.filter(x => sc(x.id) >= 100).length;
    const ms = Object.entries(S.mist).sort((a, b) => b[1] - a[1]).slice(0, 4), mx = ms.length ? ms[0][1] : 1;
    $('view').innerHTML = `
      <div class="head" style="margin-top:0"><h2>${esc(G.name)} ${subj().name.toLowerCase()} garden</h2>${gradePicker()}</div>
      <div class="garden"><div class="sunball"></div>
        ${S.owned.fly ? `<div class="deco" style="left:12%;top:30px">${ICON.fly}</div><div class="deco" style="left:30%;top:60px;transform:scale(.7) rotate(-15deg)">${ICON.fly}</div>` : ''}
        ${S.owned.pond ? `<div class="deco" style="left:3%;bottom:14px;transform:scale(1.8);transform-origin:left bottom">${ICON.pond}</div>` : ''}
        ${G.skills.map((x, i) => `<div class="plot">${plant(LG.stage(sc(x.id)), i, 84, wilt(x.id))}<span>${esc(x.name)}<br>${wilt(x.id) ? 'needs water' : sc(x.id)}</span></div>`).join('')}
      </div>
      ${waterBanner()}
      <div class="statgrid">
        <div class="stat"><b>${S.answered}</b><small>questions answered</small></div>
        <div class="stat"><b>${S.answered ? Math.round(S.correct / S.answered * 100) : 0}%</b><small>right first time</small></div>
        <div class="stat"><b>${mast} / ${ALL.length}</b><small>skills in bloom</small></div>
        <div class="stat"><b>${S.best}</b><small>best run in a row</small></div>
      </div>
      <div class="two">
        <div><h3>Tricky spots</h3><div class="soft">Found by the mistake detective</div>${tricky(ms, mx)}</div>
        <div><h3>${subj().name} badges</h3><div class="badges">${subj().grades.map(g => {
          const on = g.skills.every(x => sc(x.id) >= 100);
          return `<div class="badge ${on ? 'on' : ''}"><svg width="54" height="54" viewBox="0 0 58 58" aria-hidden="true"><circle cx="29" cy="29" r="26" fill="${on ? '#ffc21a' : 'none'}" stroke="${on ? '#c98d00' : 'currentColor'}" stroke-width="3" stroke-dasharray="${on ? 0 : '5 5'}"/><text x="29" y="38" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="${on ? '#7a5600' : 'currentColor'}">${g.id}</text></svg>${on ? 'Earned' : 'Locked'}</div>`;
        }).join('')}</div></div>
      </div>`;
  }
  const tricky = (ms, mx) => ms.length
    ? `<div class="tricky">${ms.map(([k, n]) => `<span>${esc(NS.MISTAKE_NAMES[k] || k)}</span><div class="bar"><i style="width:${n / mx * 100}%"></i></div><span>${n}×</span>`).join('')}</div>`
    : '<p>No patterns yet. Nice work!</p>';

  /* ---------- shop ---------- */
  function shop() {
    const card = (x, mine) => {
      const isAv = x.cat === 'avatar', own = x.cat !== 'perk' && S.owned[x.id];
      const have = x.id === 'dbl' ? ` Active for ${S.dblLeft} more.` : x.cat === 'perk' ? ` You have ${S.perks[x.id]}.` : '';
      const pic = isAv ? `<span class="tryon">${NS.avatar.svg(Object.assign({}, S.avatar, { [x.slot]: x.id }), 'happy', { size: 56 })}</span>` : (ICON[x.id] || '');
      const btn = !own ? `<button class="buy" data-buy="${x.id}" ${S.coins < x.price ? 'disabled' : ''}>${coin(16)} ${x.price}</button>`
        : isAv ? (S.avatar[x.slot] === x.id ? '<button class="back" disabled>Wearing it</button>' : `<button class="back" data-look="${x.slot}:${x.id}">Wear it</button>`)
        : '<button class="buy" disabled>Owned</button>';
      const ltd = mine && x.season ? '<span class="tag wait">Limited edition</span><br>' : '';
      return `<div class="item">${pic}<div>${ltd}<b class="disp" style="font-size:20px">${esc(x.name)}</b><p>${esc(x.desc)}${have}</p>${btn}</div></div>`;
    };
    const sec = (list, title, mine, note, cls) => `<h3 style="margin:18px 0 10px">${title}</h3>${note || ''}<div class="shop${cls || ''}">${list.map(x => card(x, mine)).join('')}</div>`;
    const P = LG.shopSections(S, Date.now()), xm = NS.SHOP_SEASONS.christmas;
    $('view').innerHTML = `<div class="head" style="margin-top:0"><h2>Spend your coins</h2><span class="pill sunpill">${coin()} ${S.coins} coins</span></div>
      ${P.christmas.length ? `<div class="xmas">${sec(P.christmas, xm.title, false, `<p class="soft" style="margin:-4px 0 10px"><b>${xm.note}</b></p>`)}</div>` : ''}
      ${P.avatar.length ? sec(P.avatar, 'Dress up your avatar') : ''}${P.garden.length ? sec(P.garden, 'Garden') : ''}${P.perk.length ? sec(P.perk, 'Power-ups') : ''}
      ${sec(P.mine, 'My things', true, P.mine.length ? '' : '<p class="soft" style="margin:-4px 0 10px">Things you buy will show up here.</p>')}
      <p class="soft" style="margin-top:18px">New items are coming soon. Keep growing!</p>`;
  }

  /* ---------- practice ---------- */
  function makeQ(id, focus, level) {
    const sk = byId(id), recent = S.recent[id] || (S.recent[id] = []);
    const q = NS.pickFresh(() => NS.GEN[sk.gen](level, focus, sk.p || {}, { profile: S.profile, recent }), recent);
    NS.remember(recent, q);
    return q;
  }
  function newQ() {
    if (P.review) P.id = P.review[P.n % P.review.length];
    let f = null;
    if (P.focus && P.focus.left > 0) { f = P.focus.k; P.focus.left--; } else P.focus = null;
    if (P.n > 0) { P.mood = 'happy'; P.bubble = ''; P.anim = false; }
    P.q = makeQ(P.id, f, P.level || lvl(P.id)); P.q.f = f;
    P.in = ''; P.fb = null; P.done = false; P.tries = 0; P.out = []; P.n++;
  }
  function next() { if (P.review && P.rq >= 5) return finishReview(); if (P.stage != null && P.answered >= P.total) return finishStage(); newQ(); render(); }
  const NEXT_DELAY = { num: 3000, word: 3500 };   // ms to wait after a right answer before the next question
  const shownHTML = s => [...s].map(ch => (ch === '_' ? '<i class="gap"></i>' : esc(ch))).join('');
  function practice() {
    const x = byId(P.id), s = sc(P.id), q = P.q, fb = P.fb, word = typeof q.a === 'string';
    const head = P.review
      ? `<div class="mastery">${DROP}<div style="flex:1"><div class="mt">Watering the garden · ${esc(x.name)}</div><div class="bar"><i style="width:${P.rq / 5 * 100}%;background:var(--water)"></i></div></div><span class="num" style="color:var(--water)">${P.rq} / 5</span></div>`
      : `<div class="mastery">${plant(Math.min(4, 1 + Math.floor(P.stage / 5)), ALL.indexOf(x), 34)}<div style="flex:1"><div class="mt">${esc(x.name)} · Stage ${P.stage + 1}: ${esc(JR.stages()[P.stage].name)}</div><div class="sdots big">${Array.from({ length: P.total }, (_, k) => `<i class="${P.marks[k] || (k === P.answered ? 'cur' : '')}"></i>`).join('')}</div></div><span class="num">${P.answered}/${P.total}</span></div>`;
    const hear = word && NS.fx.canSay() ? `<button class="hear" data-hear>${SPEAKER} Hear it</button>` : '';
    const choice = word && q.mode === 'choice';
    let prompt = '', input = '', pad = '';
    if (word) {
      prompt = `<div class="sprompt">${q.pic ? `<span class="pic">${q.pic}</span>` : ''}<div class="sbody">
          ${q.shown ? `<div class="shown">${shownHTML(q.shown)}</div>` : ''}
          ${q.sentence ? `<div class="sent">${esc(q.sentence).replace('____', '<i class="blank"></i>')}</div>` : ''}${hear}</div></div>`;
    } else if (q.show) prompt = `<div class="qpic">${V.render(q.show, { inQuestion: 1 })}</div>`;
    if (choice) {
      input = `<div class="choices">${q.choices.map((c, i) => {
        const out = P.out.includes(c), right = P.done && c === q.a;
        return `<button class="choice${q.pics ? ' pic' : ''}${out ? ' out' : ''}${right ? ' correct' : ''}" data-choice="${i}" ${q.pics ? `aria-label="${esc((q.names && q.names[c]) || c)}" ` : ''}${out || P.done ? 'disabled' : ''}>${q.pics ? NS.picHtml(q.pics[c]) : esc(c)}</button>`;
      }).join('')}</div>`;
    } else {
      input = `<div class="ans"><span style="font-weight:800">Answer</span><div class="box${word ? ' wordbox' : ''}${P.in ? ' filled' : ''}" aria-live="polite">${P.in ? esc(P.in) : '&nbsp;'}</div></div>`;
      const keys = word ? q.keys.concat(['⌫']) : ['1', '2', '3', '4', '5', '6', '7', '8', '9', '⌫', '0'];
      pad = `<div class="pad${word ? ' letters' : ''}">${keys.map(k => `<button class="key${k === '0' ? ' zero' : ''}" data-key="${esc(k)}" aria-label="${k === '⌫' ? 'Delete' : esc(k)}">${esc(k)}</button>`).join('')}<button class="key check" data-check ${!P.in || P.done ? 'disabled' : ''}>Check</button></div>`;
    }
    $('view').innerHTML = `
      <div class="pbar"><button class="back" data-tab="learn">← Skills</button>${head}</div>
      <div class="practice${choice ? ' wide' : ''}">
        <div class="qcard"><div class="qmain">
          <div class="qmeta"><span class="chip g">Grade ${x.g}</span><span class="chip g">${NS.subjectName(x.subj)}</span><span class="chip">${P.stage != null ? `Stage ${P.stage + 1}` : `Level ${lvl(P.id)}`}</span><span class="chip g">Question ${P.stage != null ? `${Math.min(P.n, P.total)} of ${P.total}` : P.n}</span>${q.f ? `<span class="chip d">Mistake practice: ${esc(NS.MISTAKE_NAMES[q.f])}</span>` : ''}${S.dblLeft ? `<span class="chip">2× coins: ${S.dblLeft} left</span>` : ''}</div>
          <div class="q ${q.word || word ? 'word' : ''}">${esc(q.q)}</div>
          ${prompt}
          ${input}
          ${fb ? `<div class="fb ${fb[0]}" role="status">${fb[0] === 'det' ? LENS : ''}<div>${fb[1]}</div></div>` : ''}
          ${fb && (fb[0] === 'det' || fb[0] === 'retry') ? `<div class="row">${choice && q.subj !== 'science' ? '' : '<button class="buy" data-retry>Try again</button>'}<button class="back" data-reveal>Show me the answer</button></div>` : ''}
          ${fb && fb[0] === 'ok' ? '<button class="buy" data-next style="align-self:flex-start">Next ›</button>' : ''}
          ${fb && fb[0] === 'no' ? V.render(q.v) + `<button class="buy" data-next style="align-self:flex-start">${P.review && P.rq >= 5 ? 'Finish watering' : 'Next question'}</button>` : ''}
        </div><div class="buddy ${P.mood || 'happy'}${P.anim ? ' anim' : ''}" id="buddy">${buddyHTML()}</div></div>
        <div class="side">
          ${pad}
          <div class="perks"><button class="perk" data-perk="hint" ${!S.perks.hint || P.done ? 'disabled' : ''}>Hint · ${S.perks.hint}</button><button class="perk" data-perk="skip" ${!S.perks.skip || P.done ? 'disabled' : ''}>Skip · ${S.perks.skip}</button></div>
          <div class="streakline">${P.run} in a row${P.run >= 3 ? ' · keep going!' : ''}</div>
        </div>
      </div>`;
    P.anim = false;
    if (word && P.spoke !== q) { P.spoke = q; NS.fx.say(q.say); }
  }
  function check() {
    if (!P || !P.in || P.done) return;
    const q = P.q, word = typeof q.a === 'string', given = P.in, r = rec(P.id), was = r.s, now = Date.now();
    const ok = word ? NS.norm(given) === q.a : Math.abs(parseFloat(given) - q.a) < 1e-6;
    if (!ok && P.tries === 0) {                                    // first miss: detective + retry
      P.tries = 1;
      const d = NS.diagAny(q, given);
      if (d) { S.mist[d.k] = (S.mist[d.k] || 0) + 1; if (NS.FOCUS[d.k] && !P.review) P.focus = { k: d.k, left: 3 }; }
      P.fb = d ? ['det', `<b>Mistake detective:</b> ${esc(d.m)}${NS.FOCUS[d.k] && !P.review ? ' The next few questions will practise this.' : ''}`]
               : ['retry', `Not quite, <b>${esc(given)}</b> isn't right. Have another go!`];
      if (word && q.mode === 'choice') P.out.push(given);
      P.in = ''; save(); render(); NS.fx.oops(false); react(false, false); return;
    }
    P.done = true; S.answered++; r.n++; r.t = now;
    if (P.review) P.rq++;
    if (P.stage != null) P.answered++;
    const goalNow = LG.markPractice(S, now);
    if (ok) {
      const first = P.tries === 0;
      if (first) { S.correct++; r.c++; P.run++; S.best = Math.max(S.best, P.run); if (P.review) P.got++; } else P.run = 0;
      if (P.stage != null) { P.pts += first ? 2 : 1; if (first) P.right++; P.marks.push(first ? 'ok' : 'ok2'); }
      const c = LG.coins(P.level || lvl(P.id), first, P.run, S.dblLeft > 0);
      P.coins = (P.coins || 0) + c;
      if (S.dblLeft) S.dblLeft--;
      S.coins += c;
      P.fb = ['ok', `${first ? 'Correct!' : 'You got it on the second try!'} +${c} coins${first && P.run % 5 === 0 ? ' (5 in a row bonus!)' : ''}`];
      toast(`${coin(16)} +${c}`);
      // pause so the child can enjoy the moment (a Next button lets them go sooner)
      setTimeout(() => { if (tab === 'practice' && P && P.q === q && P.done && !document.querySelector('.modal')) next(); }, word ? NEXT_DELAY.word : NEXT_DELAY.num);
    } else {
      P.run = 0;
      if (P.stage != null) P.marks.push('no');
      P.fb = ['no', `${word ? 'It is' : 'The answer is'} <b>${esc((q.names && q.names[q.a]) || fmt(q.a))}</b>. ${esc(q.h)}`];
    }
    if (goalNow) { S.coins += 25; setTimeout(() => { NS.fx.sound('coin'); toast('Daily goal done! +25 coins'); }, 700); }
    save(); render();
    if (ok) NS.fx.correct(P.tries === 0); else NS.fx.oops(true);
    react(ok, true);
  }
  function startReview() {
    const ids = ALL.filter(x => wilt(x.id)).map(x => x.id);
    if (!ids.length) return;
    P = { review: ids, id: ids[0], n: 0, run: 0, rq: 0, got: 0, mood: 'happy', bubble: 'Time to water!', anim: true }; newQ(); go('practice');
  }
  function finishReview() {
    const ids = P.review, got = P.got, good = got >= 4;
    if (good) ids.forEach(id => { rec(id).t = Date.now(); });
    if (good) S.coins += 30;
    save(); P = null; go('learn');
    if (good) NS.fx.bloom(); else NS.fx.sound('second');
    modal(good ? 'Garden watered!' : 'Almost there',
      good ? `${got} of 5 right first time. Your flowers are fresh again. +30 coins.` : `${got} of 5 right first time. Your flowers still need a little more water. Try again soon!`,
      good ? '' : plant(3, 1, 110));
  }

  /* ---------- parent corner ---------- */
  function parent() {
    const v = $('view'), msg = pmsg ? `<p class="${pmsg.startsWith('!') ? 'err' : 'okmsg'}" role="status">${esc(pmsg.replace(/^!/, ''))}</p>` : '';
    if (!parentOK) {
      if (!S.settings.pin) {
        v.innerHTML = `<div class="card narrow"><h2>Parent corner</h2><p>Create a 4-digit PIN so only grown-ups can change settings.</p>
          <form id="pin-create" class="form"><label for="pin1">New PIN</label><input id="pin1" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off">
          <label for="pin2">Type it again</label><input id="pin2" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off">${msg}
          <button class="buy" type="submit">Save PIN</button></form></div>`;
        return;
      }
      v.innerHTML = `<div class="card narrow"><h2>Parent corner</h2>
        <form id="pin-enter" class="form"><label for="pin">Enter your PIN</label><input id="pin" type="password" inputmode="numeric" maxlength="4" required autocomplete="off">${msg}
        <div class="row"><button class="buy" type="submit">Unlock</button><button type="button" class="back" data-forgot>Forgot PIN?</button></div></form>
        ${forgot ? `<form id="pin-forgot" class="form" style="margin-top:18px"><label for="fq">Grown-up check: what is ${forgot[0]} × ${forgot[1]}?</label><input id="fq" inputmode="numeric" required autocomplete="off"><button class="buy" type="submit">Remove PIN</button></form>` : ''}</div>`;
      return;
    }
    if (pview === 'sheets') { v.innerHTML = parentNav() + msg + sheetsView(); return; }
    const st = S.settings, pr = S.profile, now = Date.now();
    const ms = Object.entries(S.mist).sort((a, b) => b[1] - a[1]).slice(0, 5), mx = ms.length ? ms[0][1] : 1;
    const rel = t => { if (!t) return '—'; const d = Math.floor((now - t) / NS.DAY); return d <= 0 ? 'today' : d === 1 ? 'yesterday' : `${d} days ago`; };
    const shown = ALL.filter(x => x.g === st.grade || (S.sk[x.id] && S.sk[x.id].n));
    v.innerHTML = `${parentNav()}${msg}
      <div class="pgrid">
        <section class="card"><h3>About your child</h3>
          <form id="prof" class="form">
            <label for="p-name">Name</label><input id="p-name" value="${esc(pr.name)}" maxlength="20" required>
            <label for="p-friends">Friends' names, for story problems (comma separated)</label><input id="p-friends" value="${esc(pr.friends.join(', '))}">
            <label for="p-pet">Pet or favourite toy's name</label><input id="p-pet" value="${esc(pr.pet)}" maxlength="20">
            <span class="lbl">Interests (story problems use these)</span>
            <div class="chips">${Object.entries(NS.WORD.interests).map(([k, x]) => `<button type="button" class="chipbtn" data-int="${k}" aria-pressed="${pr.interests.includes(k)}">${esc(x.label)}</button>`).join('')}</div>
            <label for="p-grade">Grade</label><select id="p-grade">${GRADES.map(g => `<option value="${g.id}" ${g.id === st.grade ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select>
            <label class="checkline"><input type="checkbox" id="p-lock" ${st.lockGrade ? 'checked' : ''}> Only show this grade to my child</label>
            <label for="p-goal">Daily goal</label><select id="p-goal">${[10, 15, 20, 30, 40].map(n => `<option value="${n}" ${n === st.goal ? 'selected' : ''}>${n} questions a day</option>`).join('')}</select>
            <label for="p-wilt">Flowers start to wilt after</label><select id="p-wilt">${[5, 7, 10, 14].map(n => `<option value="${n}" ${n === st.wiltDays ? 'selected' : ''}>${n} days without practice</option>`).join('')}</select>
            <label class="checkline"><input type="checkbox" id="p-sound" ${st.sound ? 'checked' : ''}> Sounds</label>
            <label class="checkline"><input type="checkbox" id="p-anim" ${st.anim ? 'checked' : ''}> Celebration animations (confetti, wobbles)</label>
            <button class="buy" type="submit">Save changes</button>
          </form>
        </section>
        <section class="card"><h3>Progress report</h3>
          <p class="soft">${S.answered} questions · ${S.answered ? Math.round(S.correct / S.answered * 100) : 0}% right first time · best run ${S.best} · today ${S.today.date === LG.dayKey(now) ? S.today.n : 0} of ${st.goal}</p>
          <div class="scroll"><table class="stack"><thead><tr><th>Skill</th><th>Stages</th><th>Questions</th><th>Right 1st try</th><th>Last practised</th></tr></thead><tbody>
            ${shown.map(x => { const r = S.sk[x.id] || { s: 0, n: 0, c: 0, t: 0 }; return `<tr><td data-l="Skill">${x.g} · ${x.subj !== 'math' ? NS.subjectName(x.subj) + ': ' : ''}${esc(x.name)}${wilt(x.id) ? ' <span class="tag water">wilting</span>' : ''}</td><td data-l="Stages">${JR.done(r)}/${JR.total()} · ★${JR.starCount(r)}</td><td data-l="Questions">${r.n}</td><td data-l="Right 1st try">${r.n ? Math.round(r.c / r.n * 100) + '%' : '—'}</td><td data-l="Last practised">${rel(r.t)}</td></tr>`; }).join('')}
          </tbody></table></div>
          <h3 style="margin-top:16px">Tricky spots</h3>${tricky(ms, mx)}
        </section>
        <div class="pcol">
        ${DRIVE ? `<section class="card" id="drive-card">${driveCard()}</section>` : ''}
        <section class="card"><h3>Backup & reset</h3>
          <p class="soft">Progress is saved on this device. Download a backup now and then, especially before clearing browser data.</p>
          <div class="row"><button class="buy" data-export>Download backup</button><label class="back filelbl" for="p-import">Restore from backup</label><input id="p-import" type="file" accept=".json,application/json" hidden></div>
          <h3 style="margin-top:18px">Restart journeys</h3>
          <p class="soft">Puts every skill back to Stage 1 and clears journey stars. Keeps the name, avatar, coins, shop items, streak and settings.</p>
          <div class="row">${jResetAsk
            ? '<span class="err" style="margin:0">Restart every journey from Stage 1?</span><button class="buy danger" data-jreset2>Yes, restart</button><button class="back" data-jreset0>Cancel</button>'
            : '<button class="back danger-o" data-jreset>Restart journeys…</button>'}</div>
          <div class="row" style="margin-top:14px">${resetAsk
            ? '<span class="err" style="margin:0">Erase all progress, coins and settings?</span><button class="buy danger" data-reset2>Yes, erase everything</button><button class="back" data-reset0>Cancel</button>'
            : '<button class="back danger-o" data-reset>Erase all progress…</button>'}</div>
          <h3 style="margin-top:18px">Change PIN</h3>
          <form id="pin-change" class="form inline"><label for="pin-new">New 4-digit PIN</label><input id="pin-new" type="password" inputmode="numeric" pattern="[0-9]{4}" maxlength="4" required autocomplete="off"><button class="buy" type="submit">Change PIN</button></form>
        </section>
        </div>
      </div>`;
  }

  /* ---------- Google Drive sync ---------- */
  function driveNote() {
    const bad = ['error', 'offline', 'signin'].includes(drv.kind);
    return drv.msg ? `<span class="${bad ? 'err' : 'okmsg'}">${esc(drv.msg)}</span>` : '';
  }
  function driveCard() {
    const m = NS.drive.meta(), h = '<h3>Google Drive sync</h3>';
    if (!m.on) return `${h}<p class="soft">Optional. Keeps a copy of everything in the Parent corner backup (name, progress, avatar, settings and PIN) in your own Google Drive, so you can carry on from another device. Sprouts can't see your other files. <a href="privacy.html">Privacy policy</a></p>
      ${driveNote()}<div class="row"><button class="buy" data-gsignin="parent">Connect Google Drive</button></div>`;
    if (drv.kind === 'busy') return `${h}<p role="status">Syncing…</p>`;
    if (drv.kind === 'ask') {
      const box = (t, x, when, f, label) => `<p><b>${t}</b><br>${esc(x.name)} · ${x.stages} stages passed · ★ ${x.stars} · ${x.coins} coins · ${x.answered} questions answered${when ? `<br><span class="soft">Saved ${esc(new Date(when).toLocaleString())}</span>` : ''}</p><button class="buy" data-gkeep="${f}">${label}</button>`;
      return `${h}<p class="err">This device and Google Drive have different progress. Which one do you want to keep? The other will be replaced.</p>
        ${box('This device', NS.drive.summary(S), 0, 'push', 'Keep this device')}${box('Google Drive', NS.drive.summary(drv.remote.state), drv.remote.at, 'pull', 'Keep Google Drive')}`;
    }
    return `${h}<p class="soft">${m.at ? `Last synced ${esc(new Date(m.at).toLocaleString())}.` : 'Connected.'}${m.base && m.base !== NS.drive.print(S) ? ' <b>There is newer progress to sync.</b>' : ''} Sprouts only syncs when you tap the button. <a href="privacy.html">Privacy policy</a></p>
      ${driveNote()}<div class="row"><button class="buy" data-gsync>Sync now</button><button class="back" data-gout>Disconnect</button></div>`;
  }
  function drivePaint() {
    if ($('drive-card')) $('drive-card').innerHTML = driveCard();
    if ($('drive-note')) $('drive-note').innerHTML = driveNote();
  }
  // runs only when a grown-up taps a Drive button; nothing syncs by itself
  async function driveSync(force) {
    if (!DRIVE || !NS.drive.on() || drvBusy) return;
    drvBusy = true; drv = { kind: 'busy', msg: 'Syncing…' }; drivePaint();
    try {
      const r = await NS.drive.sync({ force, get: () => S,
        canPull: () => !P && !gradeCode,                 // never swap progress in the middle of a question or a worksheet
        pull: state => {
          const pin = S.settings.pin; S = state; fixup(); if (!S.settings.pin) S.settings.pin = pin;
          NS.store.save(S); wsOpen = null; SD = null;
          if (tab === 'welcome' || tab === 'stagedone') tab = 'learn';
        } });
      drv = r.did === 'ask' ? { kind: 'ask', remote: r.remote } : r.did === 'off' ? {}
        : { kind: 'ok', msg: { push: 'Saved to Google Drive.', pull: 'Progress loaded from Google Drive.', same: 'Everything is up to date.', none: 'No Sprouts progress in this Google Drive yet.', later: 'Newer progress is waiting in Google Drive. Tap Sync now.' }[r.did] };
      if (r.did === 'pull') render();
    } catch (e) { drv = { kind: e.kind || 'error', msg: e.message }; }
    drvBusy = false; drivePaint();
  }
  // back from Google's sign-in page (Silk can come back without reloading, so this runs on several events)
  function driveReturn() {
    const r = DRIVE && NS.drive.takeReturn();
    if (!r) return;
    if (r.from === 'parent') { P = null; parentOK = true; pview = 'settings'; tab = 'parent'; }   // sign-in was started from the unlocked Parent corner
    drv = r.error ? { kind: 'error', msg: r.error } : {};
    render();
    if ($('drive-card')) $('drive-card').scrollIntoView({ block: 'center' });
    if (!r.error) driveSync();
  }

  /* ---------- worksheets (parent corner) ---------- */
  const findSheet = code => S.sheets.find(s => s.code === code);
  const sheetSecs = s => NS.sheets.questions(s.code, S.profile);
  function parentNav() {
    return `<div class="head" style="margin-top:0"><h2>Parent corner</h2><div class="row">
      <div class="seg">${[['settings', 'Settings & report'], ['sheets', 'Worksheets']].map(([k, n]) => `<button data-pview="${k}" aria-pressed="${pview === k}">${n}</button>`).join('')}</div>
      <button class="back" data-lock>Done · lock</button></div></div>`;
  }
  function sheetRow(s) {
    const items = NS.sheets.decode(s.code).items, names = items.map(it => byId(it.id).name + (it.stage != null ? ` (Stage ${it.stage + 1})` : '')).join(', '), total = items.reduce((a, it) => a + it.n, 0);
    return `<div class="wsrow"><div><b>${esc(NS.sheets.dayLabel(s.day))}</b><div class="soft">${esc(names)} · ${total} questions${s.graded ? ` · <span class="okmsg">${s.graded.right} / ${s.graded.total} right, +${s.graded.coins} coins</span>` : ''}</div></div>
      <div class="row">${s.graded ? '' : `<button class="buy" data-grade-sheet="${s.code}">Enter answers</button>`}<button class="back" data-preview="${s.code}">${s.graded ? 'View' : 'Print'}</button>${s.graded ? '' : `<button class="back" data-delsheet="${s.code}">Delete</button>`}</div></div>`;
  }
  function sheetsView() {
    if (gradeCode) return gradeView();
    const todayKey = today(), open = S.sheets.filter(s => !s.graded), done = S.sheets.filter(s => s.graded).slice(-6).reverse();
    const prev = wsOpen && findSheet(wsOpen);
    return `<div class="pgrid">
      <section class="card"><h3>Make a worksheet</h3>
        <form id="ws-make" class="form">
          <label for="ws-day">Date</label><input id="ws-day" type="date" value="${todayKey}">
          <p class="soft" style="margin:0">Each skill prints <b>all the questions of its next journey stage</b>, the same as in the app. Entering the answers plays that stage: pass it and the next stage opens the following day (one new stage per skill per day).</p>
          <span class="lbl">Skills: pick one or more</span>
          ${NS.SUBJECTS.map(sb => sb.grades.map(g => `<div class="wsgrade"><span class="soft">${sb.name} · ${esc(g.name)}</span><div class="chips">${g.skills.map(x => {
            const r = S.sk[x.id], i = JR.current(r);
            if (i >= JR.total()) return `<button type="button" class="chipbtn" disabled>${esc(x.name)} <small>all done</small></button>`;
            const sg = JR.stages()[i];
            return `<button type="button" class="chipbtn" data-wsk="${x.id}" aria-pressed="false">${esc(x.name)} <small>Stage ${i + 1} · ${sg.questions} Qs${JR.waiting(r, today()) ? ' · for tomorrow' : ''}</small></button>`;
          }).join('')}</div></div>`).join('')).join('')}
          <label class="checkline"><input type="checkbox" id="ws-key"> Add an answer key page for me</label>
          <button class="buy" type="submit">Make worksheet</button>
        </form></section>
      <section class="card"><h3>Enter answers</h3>
        ${open.length ? `<div class="wslist">${open.slice().reverse().map(sheetRow).join('')}</div>` : '<p class="soft">No worksheets waiting. Make one first.</p>'}
        <form id="ws-code" class="form" style="margin-top:16px"><label for="ws-codein">Printed on another device? Type the sheet code from the bottom of the page</label>
          <div class="row"><input id="ws-codein" autocomplete="off" autocapitalize="characters" spellcheck="false" style="flex:1;min-width:160px" placeholder="e.g. 0K3F9A-0A38"><button class="back" type="submit">Open</button></div></form>
        ${done.length ? `<h3 style="margin-top:18px">Already checked</h3><div class="wslist">${done.map(sheetRow).join('')}</div>` : ''}
      </section></div>
      ${prev ? `<section class="card" id="ws-prev" style="margin-top:16px"><div class="head" style="margin:0 0 10px"><h3 style="margin:0">Worksheet preview</h3><div class="row"><button class="buy" data-print="${prev.code}">Print</button><button class="back" data-closeprev>Close</button></div></div>
        <p class="soft">If the tablet can't print, open Sprouts on a computer, make a sheet there and print it, then type its code here to enter the answers.</p>
        <div class="wsprev">${NS.sheets.html(prev, sheetSecs(prev), S.profile)}</div></section>` : ''}`;
  }
  const nm = (q, c) => (q.names && q.names[c]) || NS.fmt(c);   // an answer id as the words to show
  function gradeView() {
    const s = findSheet(gradeCode), secs = sheetSecs(s), who = esc(S.profile.name || 'your child');
    if (gradeRes) {
      const g = gradeRes, pct = g.right / g.total;
      return `<section class="card"><div class="result-top">${plant(pct === 1 ? 4 : pct >= 0.5 ? 3 : 2, 1, 80)}<div><h2 class="disp" style="font-size:40px">${g.right} of ${g.total} right!</h2>
        <p style="margin:4px 0 0;font-size:18px;font-weight:700">+${g.coins} coins${g.star ? ' and a star' : ''} for ${who}.${g.answered < g.total ? ` ${g.total - g.answered} left blank.` : ''}</p></div></div>
        ${g.notes && g.notes.length ? `<div class="stagenotes">${g.notes.map(n => `<div class="snote ${n.ok ? 'ok' : ''}"><b>${esc(n.label)}</b>${n.stars ? ` <span class="jstars inl">${[0, 1, 2].map(k => `<i class="${k < n.stars ? 'on' : ''}">★</i>`).join('')}</span>` : ''}<span>${esc(n.text)}</span></div>`).join('')}</div>` : ''}
        <div class="gradegrid">${g.rows.map(r => `<div class="gq ${r.blank ? 'blank' : r.ok ? 'right' : 'wrong'}"><span class="ws-n">${r.n}</span><span class="gqt">${esc(NS.sheets.label(r.q))}</span><span class="gqa">${r.blank ? 'blank' : r.ok ? '✓ ' + esc(nm(r.q, r.given)) : `✗ ${esc(nm(r.q, r.given))} <small>(answer ${nm(r.q, r.q.a)})</small>`}</span></div>`).join('')}</div>
        <div class="row" style="margin-top:16px"><button class="buy" data-cancelgrade>Done</button></div></section>`;
    }
    let i = 0;
    return `<section class="card"><div class="head" style="margin:0 0 6px"><h3 style="margin:0">Enter ${who}'s answers</h3><button class="back" data-cancelgrade>Back</button></div>
      <p class="soft">${esc(NS.sheets.dayLabel(s.day))} · sheet ${esc(s.code)}. Type what was written in each box. Leave it empty if it wasn't answered.</p>
      <form id="ws-grade" class="form">${secs.map((sec, si) => `<h3 style="margin-top:10px">${si + 1}. ${esc(sec.skill.name)}</h3><div class="gradegrid">${sec.qs.map(q => { i++; return `<label class="gq" for="ga-${i}"><span class="ws-n">${i}</span><span class="gqt">${esc(NS.sheets.label(q))}</span>${typeof q.a !== 'string' ? `<input id="ga-${i}" inputmode="numeric" pattern="[0-9]*" maxlength="5" autocomplete="off">`
        : q.mode === 'choice' ? `<select id="ga-${i}"><option value="">blank</option>${q.choices.map(c => `<option${q.pics ? ` value="${esc(c)}"` : ''}>${esc(q.pics && !q.pics[c].startsWith('<svg') ? q.pics[c] + ' ' + ((q.names && q.names[c]) || c) : c)}</option>`).join('')}</select>`
        : `<input id="ga-${i}" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" maxlength="16" class="txt">`}</label>`; }).join('')}</div>`).join('')}
      <button class="buy big" type="submit">Check answers</button></form></section>`;
  }
  function applySheet(s, secs, res) {
    const t = NS.sheets.creditTime(S, s.day, Date.now());
    let coins = 0, bloomed = 0;
    res.rows.forEach(row => {
      if (row.blank) return;
      const sec = secs[row.si], r = rec(sec.skill.id), was = r.s;
      S.answered++; r.n++; r.t = Math.max(r.t || 0, t);
      if (row.ok) { S.correct++; r.c++; coins += LG.coins(sec.L, true, 0, false); }
      else { const d = NS.diagAny(row.q, row.given); if (d) S.mist[d.k] = (S.mist[d.k] || 0) + 1; }
      if (LG.markPractice(S, t)) coins += 25;
    });
    // stage sheets play that journey stage (paper has one try: 2 points per right answer)
    const notes = [], day = LG.dayKey(t);
    secs.forEach((sec, si) => {
      if (sec.stage == null) return;
      const rows = res.rows.filter(x => x.si === si), right = rows.filter(x => x.ok).length, r = rec(sec.skill.id);
      const sg = JR.stages()[sec.stage], label = `${sec.skill.name}, Stage ${sec.stage + 1}${sg ? ` (${sg.name})` : ''}`;
      if (!JR.unlocked(r, sec.stage, day)) {
        notes.push({ label, ok: false, text: JR.waiting(r, day) && sec.stage === JR.current(r)
          ? 'already moved up a stage that day, so this sheet counts as practice. Print this stage again tomorrow to move on.'
          : 'that stage isn\'t open yet, so this sheet counts as practice.' });
        return;
      }
      const f = JR.finish(r, sec.stage, right * 2, rows.length * 2, day);
      const bonus = f.newStars * 5 + (f.firstPass ? 20 : 0) + (f.allDone ? 50 : 0);
      S.stars += f.newStars; coins += bonus;
      notes.push({ label, ok: f.passed, stars: f.stars, text: !f.passed ? `${right} of ${rows.length} right. Half right passes the stage. Try it again!`
        : f.firstPass ? `passed! ${right} of ${rows.length} right.${sec.stage + 1 < JR.total() ? ' The next stage opens tomorrow.' : ' Every stage done!'}`
        : `${right} of ${rows.length} right. Best stars kept.` });
    });
    let star = false;
    if (res.answered && res.right === res.total) { S.stars++; star = true; coins += 25; }
    else if (res.total && res.right / res.total >= 0.8) coins += 25;
    S.coins += coins;
    s.graded = { at: Date.now(), right: res.right, answered: res.answered, total: res.total, coins };
    return Object.assign({ coins, star, bloomed, notes }, res);
  }

  /* ---------- journey map ---------- */
  const pickOne = a => a[Math.floor(Math.random() * a.length)];
  const PRAISE = ['Woohoo!', 'You did it!', 'Yes! Super!', 'Awesome!', 'High five!', 'So smart!'];
  const CHEER = ['You can do it!', "Let's try again!", "That's okay, keep going!", 'Mistakes help us grow!', "You've got this!"];
  function journey() {
    const x = byId(J), r = S.sk[J], cur = JR.current(r), st = JR.starsOf(r), N = JR.total(), wait = JR.waiting(r, today());
    const rows = N + (NS.JOURNEY.moreComing ? 1 : 0), H = 132, top0 = 64, height = top0 + (rows - 1) * H + 120;
    const X = i => 50 + 30 * Math.sin(i * 1.25), Y = i => top0 + i * H;
    const curve = n => Array.from({ length: n }, (_, i) => i ? `Q${(X(i - 1) + X(i)) / 2 + (i % 2 ? 8 : -8)} ${(Y(i - 1) + Y(i)) / 2} ${X(i)} ${Y(i)}` : `M${X(0)} ${Y(0)}`).join(' ');
    const nodes = JR.stages().map((sg, i) => {
      const state = st[i] > 0 ? 'done' : i === cur ? (wait ? 'wait' : 'cur') : 'locked';
      return `<div class="jnode ${state}" style="left:${X(i)}%;top:${Y(i)}px">
        ${i === Math.min(cur, N - 1) ? `<div class="jav">${NS.avatar.svg(S.avatar, cur >= N ? 'yay' : 'happy', { size: 56 })}</div>` : ''}
        <button class="jbtn" ${state === 'locked' || state === 'wait' ? 'disabled' : `data-stage="${i}"`} aria-label="Stage ${i + 1}, ${esc(sg.name)}${state === 'locked' ? ', locked' : state === 'wait' ? ', opens tomorrow' : ''}">${state === 'locked' ? LOCK : state === 'wait' ? MOON : i + 1}</button>
        <div class="jlab"><b>${esc(sg.name)}</b><span class="jstars">${[0, 1, 2].map(k => `<i class="${k < (st[i] || 0) ? 'on' : ''}">★</i>`).join('')}</span><small>${state === 'wait' ? 'Opens tomorrow' : `${sg.questions} questions`}</small></div></div>`;
    }).join('');
    const more = NS.JOURNEY.moreComing ? `<div class="jnode soon" style="left:${X(N)}%;top:${Y(N)}px"><div class="jbtn">?</div><div class="jlab"><b>More stages</b><small>coming soon!</small></div></div>` : '';
    $('view').innerHTML = `<div class="pbar"><button class="back" data-tab="learn">← Skills</button>
        <div class="jhead"><h2>${esc(x.name)}</h2><span class="soft">${NS.subjectName(x.subj)} · Grade ${x.g} · ★ ${JR.starCount(r)} of ${N * 3}</span></div>
        ${cur >= N ? '<span class="tag done" style="font-size:16px;padding:6px 14px">All stages done!</span>' : wait ? `<span class="waitnote">${MOON} Great work today! Stage ${cur + 1} opens tomorrow.</span>` : `<button class="buy big" data-stage="${cur}">${cur ? 'Continue' : 'Start'}: Stage ${cur + 1}</button>`}</div>
      <div class="jmap" style="height:${height}px">
        <svg class="jpath" viewBox="0 0 100 ${height}" preserveAspectRatio="none" aria-hidden="true"><path d="${curve(rows)}" class="all"/>${cur > 0 ? `<path d="${curve(Math.min(cur, N - 1) + 1)}" class="done"/>` : ''}</svg>
        ${nodes}${more}</div>`;
    const c = document.querySelector('.jnode.cur, .jnode.wait');
    if (c && cur > 1) c.scrollIntoView({ block: 'center' });
  }
  function startStage(i) {
    const sg = JR.stages()[i];
    if (!JR.unlocked(S.sk[J], i, today())) return;
    P = { id: J, stage: i, level: sg.level, total: sg.questions, n: 0, run: 0, answered: 0, pts: 0, right: 0, coins: 0, marks: [],
      mood: 'happy', bubble: pickOne(["Let's go!", 'Ready? Let\'s grow!', 'You can do it!']), anim: true };
    newQ(); go('practice');
  }
  function finishStage() {
    const r = rec(P.id), sg = JR.stages()[P.stage];
    const res = JR.finish(r, P.stage, P.pts, P.total * 2, today());
    const bonus = res.newStars * 5 + (res.firstPass ? 20 : 0) + (res.allDone ? 50 : 0);
    S.stars += res.newStars; S.coins += bonus;
    SD = Object.assign(res, { id: P.id, stage: P.stage, right: P.right, total: P.total, coins: P.coins + bonus, name: sg.name });
    save(); P = null; go('stagedone');
    if (res.allDone || res.stars === 3) NS.fx.bloom(); else if (res.passed) NS.fx.correct(true); else NS.fx.sound('second');
  }
  function stagedone() {
    const x = byId(SD.id), N = JR.total(), nextI = SD.stage + 1, canNext = SD.passed && nextI < N && JR.unlocked(S.sk[SD.id], nextI, today());
    const tomorrow = SD.passed && nextI < N && !canNext;
    const title = SD.allDone ? 'Skill complete!' : SD.passed ? `Stage ${SD.stage + 1} complete!` : 'Almost there!';
    $('view').innerHTML = `<div class="sdone ${SD.passed ? 'win' : 'try'}">
      <div class="sdav anim ${SD.passed ? 'yay' : 'cheer'}">${NS.avatar.svg(S.avatar, SD.passed ? 'yay' : 'cheer', { size: 150 })}</div>
      <div class="sdbody"><h1>${title}</h1>
        <div class="bigstars">${[0, 1, 2].map(k => `<i class="${k < SD.stars ? 'on' : ''}" style="animation-delay:${0.25 + k * 0.35}s">★</i>`).join('')}</div>
        <p class="sdline">${esc(x.name)} · ${esc(SD.name)} · ${SD.right} of ${SD.total} right first try</p>
        <p class="sdline">${coin(22)} +${SD.coins} coins${SD.newStars ? ` · ★ +${SD.newStars}` : ''}${SD.allDone ? ' · skill bonus +50!' : ''}</p>
        ${tomorrow ? `<p class="sdline waitnote">${MOON} Stage ${nextI + 1} opens tomorrow. Come back then to keep climbing!</p>` : ''}
        ${SD.passed ? (SD.allDone ? '<p class="sdline">Your flower is in full bloom. More stages are coming soon!</p>' : '') : '<p class="sdline">Get half the points to pass this stage. Mistakes help us grow. Try again!</p>'}
        <div class="row">${canNext ? `<button class="buy big" data-stage="${nextI}">Next stage ›</button>` : ''}
          <button class="${canNext ? 'back' : 'buy big'}" data-stage="${SD.stage}">${SD.passed ? 'Play again' : 'Try again'}</button>
          <button class="back" data-tab="journey">Journey map</button></div></div></div>`;
  }
  // the avatar beside the question: reacts to answers
  const buddyHTML = () => `${P.bubble ? `<div class="bubble">${esc(P.bubble)}</div>` : ''}${NS.avatar.svg(S.avatar, P.mood || 'happy', { size: 104 })}`;
  function buddy(mood, text) {
    if (!P) return;
    P.mood = mood; P.bubble = text;
    const el = $('buddy'); if (!el) return;
    el.className = 'buddy ' + mood; el.innerHTML = buddyHTML(); void el.offsetWidth; el.className = 'buddy anim ' + mood;
  }
  function react(ok, final) {
    const q = P && P.q;
    if (ok) return buddy('yay', pickOne(PRAISE));
    buddy('sad', final ? 'Aww…' : 'Oh no…');
    setTimeout(() => { if (P && P.q === q) buddy('cheer', final ? "That's okay! Now we know it." : pickOne(CHEER)); }, 1100);
  }

  /* ---------- my avatar ---------- */
  let avMood = 'happy';
  function avatarView() {
    const A = S.avatar, B = NS.AVATAR_BASICS, owned = SHOP.filter(x => x.cat === 'avatar' && S.owned[x.id]);
    const sw = (key, vals, label, draw) => `<div class="pick"><span class="lbl">${label}</span><div class="swatches">${vals.map(v => `<button class="sw${A[key] === v ? ' on' : ''}" data-look="${key}:${v}" aria-label="${label}">${draw(v)}</button>`).join('')}</div></div>`;
    const dot = v => `<i style="background:${v}"></i>`;
    const slots = [['hat', 'Hats'], ['glasses', 'Glasses'], ['outfit', 'Outfits'], ['extra', 'Things to hold']];
    $('view').innerHTML = `<div class="avpage">
      <div class="avstage"><div class="avbig anim ${avMood}">${NS.avatar.svg(A, avMood, { size: 200 })}</div><button class="back" data-pose>Strike a pose!</button></div>
      <div class="avside"><h2>My avatar</h2>
        ${sw('skin', B.skin, 'Skin', dot)}
        ${sw('hair', B.hair, 'Hair', v => NS.avatar.svg(Object.assign({}, A, { hair: v, hat: '' }), 'happy', { crop: 'head', size: 40 }))}
        ${sw('hairColor', B.hairColor, 'Hair colour', dot)}
        ${sw('shirt', B.shirt, 'Shirt', dot)}
        <h3 style="margin-top:14px">My wardrobe</h3>
        ${owned.length ? slots.map(([slot, label]) => {
          const its = owned.filter(x => x.slot === slot); if (!its.length) return '';
          return `<div class="pick"><span class="lbl">${label}</span><div class="swatches">${[{ id: '', name: 'None' }].concat(its).map(it => `<button class="sw wide${(A[slot] || '') === it.id ? ' on' : ''}" data-look="${slot}:${it.id}">${it.id ? NS.avatar.svg(Object.assign({}, A, { [slot]: it.id }), 'happy', { crop: slot === 'hat' || slot === 'glasses' ? 'head' : '', size: 40 }) : ''}<span>${esc(it.name)}</span></button>`).join('')}</div></div>`;
        }).join('') : '<p class="soft">Nothing here yet. Earn coins on your journeys and visit the Shop for hats, glasses, capes and more!</p>'}
        <button class="buy" data-tab="shop" style="margin-top:8px">Go to the Shop</button></div></div>`;
  }

  /* ---------- shell ---------- */
  function toast(t) { const e = document.createElement('div'); e.className = 'toast'; e.innerHTML = t; document.body.appendChild(e); setTimeout(() => e.remove(), 1400); }
  function modal(h, t, pic) {
    const e = document.createElement('div'); e.className = 'modal';
    e.innerHTML = `<div class="mbox" role="dialog" aria-modal="true">${pic || plant(4, 2, 110)}<h2>${h}</h2><p>${t}</p><button class="buy big" data-close>Yay!</button></div>`;
    document.body.appendChild(e);
  }
  function go(t) { tab = t; pmsg = ''; render(); window.scrollTo(0, 0); }
  let santaLook = '';
  function render() {
    const skin = LG.skin(NS.SKINS, Date.now());
    if (skin) document.documentElement.dataset.skin = skin; else delete document.documentElement.dataset.skin;
    // Santa scene: redrawn only when the look changes, so the gift animation keeps going
    const want = skin === 'christmas' ? JSON.stringify(S.avatar) : '';
    if (want !== santaLook) { santaLook = want; $('xsanta').innerHTML = want ? NS.avatar.santa(S.avatar) : ''; }
    document.documentElement.dataset.tab = tab;
    top(); ({ welcome, learn, garden, shop, practice, parent, journey, stagedone, avatar: avatarView })[tab]();
  }

  document.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const d = b.dataset;
    if ('close' in d) { b.closest('.modal').remove(); if (tab === 'practice' && P && P.done) next(); return; }
    if ('mute' in d) { S.settings.sound = !S.settings.sound; save(); top(); NS.fx.sound('tap'); return; }
    if (d.tab) { if (d.tab !== 'parent') { parentOK = false; resetAsk = false; jResetAsk = false; } if (d.tab !== 'practice') P = null; forgot = null; return go(d.tab); }
    if (d.wgrade) { wGrade = d.wgrade; document.querySelectorAll('[data-wgrade]').forEach(x => x.setAttribute('aria-pressed', x === b)); return; }
    if (d.subject) { S.subject = d.subject; save(); return render(); }
    if (d.grade) { S.settings.grade = d.grade; save(); return render(); }
    if (d.skill) { J = d.skill; return go('journey'); }
    if (d.stage != null) return startStage(+d.stage);
    if (d.look != null) { const [k, v] = d.look.split(':'); S.avatar[k] = v; save(); NS.fx.sound('tap'); avMood = 'yay'; render(); setTimeout(() => { avMood = 'happy'; }, 50); return; }
    if ('pose' in d) { avMood = { happy: 'yay', yay: 'cheer', cheer: 'sad', sad: 'happy' }[avMood]; NS.fx.sound(avMood === 'sad' ? 'wrong' : 'right'); return render(); }
    if ('water' in d) return startReview();
    if (d.buy) {
      const x = SHOP.find(i => i.id === d.buy);
      if (!LG.canBuy(S, x, Date.now())) { if (!LG.onSale(x, Date.now())) toast('Sorry, this Christmas special has finished.'); return render(); }
      S.coins -= x.price;
      if (x.id === 'dbl') S.dblLeft += 5; else if (x.cat === 'perk') S.perks[x.id]++; else { S.owned[x.id] = 1; if (x.cat === 'avatar') S.avatar[x.slot] = x.id; }
      save(); NS.fx.sound('coin'); toast(`Bought ${esc(x.name)}!`); render();
      return;
    }
    // parent corner
    if (d.int) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
    if ('forgot' in d) { forgot = [R(12, 19), R(12, 19)]; pmsg = ''; return render(); }
    if ('lock' in d) { parentOK = false; gradeCode = null; gradeRes = null; wsOpen = null; return go('learn'); }
    if (d.pview) { pview = d.pview; gradeCode = null; gradeRes = null; pmsg = ''; return render(); }
    if (d.wsk) { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); return; }
    if (d.preview) { wsOpen = d.preview; pmsg = ''; render(); const p = $('ws-prev'); if (p) p.scrollIntoView({ behavior: 'smooth' }); return; }
    if ('closeprev' in d) { wsOpen = null; return render(); }
    if (d.print) { const s = findSheet(d.print); $('print').innerHTML = NS.sheets.html(s, sheetSecs(s), S.profile); setTimeout(() => window.print(), 60); return; }
    if (d.gradeSheet) { gradeCode = d.gradeSheet; gradeRes = null; wsOpen = null; pmsg = ''; render(); window.scrollTo(0, 0); return; }
    if ('cancelgrade' in d) { gradeCode = null; gradeRes = null; pmsg = ''; return render(); }
    if (d.delsheet) { S.sheets = S.sheets.filter(s => s.code !== d.delsheet); if (wsOpen === d.delsheet) wsOpen = null; save(); return render(); }
    if ('export' in d) {
      const blob = new Blob([NS.store.exportJSON(S)], { type: 'application/json' }), a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = `sprouts-backup-${LG.dayKey(Date.now())}.json`;
      document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
      pmsg = 'Backup downloaded. Keep the file somewhere safe.'; return render();
    }
    if (d.gsignin) { NS.drive.signIn(d.gsignin); return; }
    if ('gsync' in d) { if (NS.drive.token()) driveSync(); else NS.drive.signIn('parent'); return; }
    if (d.gkeep) { if (NS.drive.token()) driveSync(d.gkeep); else NS.drive.signIn('parent'); return; }
    if ('gout' in d) { NS.drive.disconnect(); drv = { kind: 'ok', msg: 'Disconnected. The copy in Google Drive was kept.' }; return drivePaint(); }
    if ('jreset' in d) { jResetAsk = true; return render(); }
    if ('jreset0' in d) { jResetAsk = false; return render(); }
    if ('jreset2' in d) { NS.journey.restartAll(S); save(); jResetAsk = false; pmsg = 'All journeys are back at Stage 1.'; return render(); }
    if ('reset' in d) { resetAsk = true; return render(); }
    if ('reset0' in d) { resetAsk = false; return render(); }
    if ('reset2' in d) { NS.drive.disconnect(); drv = {}; S = NS.store.reset(); fixup(); save(); resetAsk = false; parentOK = false; P = null; return go('welcome'); }
    // practice
    if (!P || tab !== 'practice') return;
    if (d.key && !P.done) {
      NS.fx.sound('tap');
      P.in = d.key === '⌫' ? P.in.slice(0, -1) : typeof P.q.a === 'string' ? (P.in + d.key).slice(0, 16) : (P.in + d.key).replace(/^0+(?=\d)/, '').slice(0, 4);
      return render();
    }
    if (d.choice != null && !P.done) { P.in = P.q.choices[+d.choice]; return check(); }
    if ('hear' in d) { NS.fx.say(P.q.say, true); return; }
    if ('check' in d) return check();
    if ('next' in d) return next();
    if ('retry' in d) { P.fb = null; P.in = ''; return render(); }
    if ('reveal' in d) { P.in = ' '; P.tries = 1; check(); P.in = ''; return render(); }
    if (d.perk && S.perks[d.perk] > 0 && !P.done) {
      S.perks[d.perk]--;
      if (d.perk === 'skip') { newQ(); P.n--; } else P.fb = ['hint', esc(P.q.h)];
      save(); render();
    }
  });

  document.addEventListener('submit', e => {
    e.preventDefault();
    const f = e.target.id, val = id => ($(id) ? $(id).value.trim() : '');
    if (f === 'welcome') {
      const n = val('w-name'); if (!n) return;
      S.profile.name = n.slice(0, 20); S.settings.grade = wGrade; save(); return go('learn');
    }
    if (f === 'pin-create') {
      const a = val('pin1'), b = val('pin2');
      if (!/^\d{4}$/.test(a)) { pmsg = '!The PIN must be 4 digits.'; return render(); }
      if (a !== b) { pmsg = '!The two PINs do not match.'; return render(); }
      S.settings.pin = a; save(); parentOK = true; pmsg = 'PIN saved.'; return render();
    }
    if (f === 'pin-enter') {
      if (val('pin') === S.settings.pin) { parentOK = true; forgot = null; pmsg = ''; } else pmsg = '!That PIN is not right.';
      return render();
    }
    if (f === 'pin-forgot') {
      if (+val('fq') === forgot[0] * forgot[1]) { S.settings.pin = ''; save(); forgot = null; pmsg = 'PIN removed. Make a new one.'; }
      else pmsg = '!Not quite. Try again.';
      return render();
    }
    if (f === 'pin-change') {
      const a = val('pin-new'); if (!/^\d{4}$/.test(a)) { pmsg = '!The PIN must be 4 digits.'; return render(); }
      S.settings.pin = a; save(); pmsg = 'PIN changed.'; window.scrollTo(0, 0); return render();
    }
    if (f === 'ws-make') {
      const ids = [...document.querySelectorAll('[data-wsk][aria-pressed="true"]')].map(x => x.dataset.wsk);
      if (!ids.length) { pmsg = '!Pick at least one skill.'; window.scrollTo(0, 0); return render(); }
      const day = val('ws-day') || LG.dayKey(Date.now());
      const items = ids.map(id => { const i = JR.current(S.sk[id]), sg = JR.stages()[i]; return { id, stage: i, L: sg.level, n: sg.questions }; });
      const code = NS.sheets.encode({ seed: Math.floor(Math.random() * 2e9), items });
      S.sheets.push({ code, day, made: Date.now(), key: $('ws-key').checked, graded: null });
      if (S.sheets.length > 40) S.sheets = S.sheets.slice(-40);
      save(); wsOpen = code; pmsg = 'Worksheet ready. Check the preview, then tap Print.'; render();
      const p = $('ws-prev'); if (p) p.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (f === 'ws-code') {
      let dec; try { dec = NS.sheets.decode(val('ws-codein')); } catch (err) { pmsg = '!' + err.message; return render(); }
      let s = findSheet(dec.code);
      if (s && s.graded) { pmsg = '!That worksheet was already checked.'; return render(); }
      if (!s) { s = { code: dec.code, day: LG.dayKey(Date.now()), made: Date.now(), key: false, graded: null }; S.sheets.push(s); save(); }
      gradeCode = s.code; gradeRes = null; pmsg = ''; return render();
    }
    if (f === 'ws-grade') {
      const s = findSheet(gradeCode), secs = sheetSecs(s), total = secs.reduce((a, x) => a + x.qs.length, 0);
      const answers = Array.from({ length: total }, (_, i) => val('ga-' + (i + 1)));
      if (answers.every(a => a === '')) { pmsg = '!Type at least one answer first.'; return render(); }
      gradeRes = applySheet(s, secs, NS.sheets.grade(secs, answers)); pmsg = ''; save(); render(); window.scrollTo(0, 0);
      const pct = gradeRes.right / gradeRes.total;
      if (pct >= 0.8) NS.fx.bloom(); else if (pct >= 0.5) NS.fx.correct(true); else NS.fx.sound('second');
      return;
    }
    if (f === 'prof') {
      const n = val('p-name'); if (!n) { pmsg = '!Please enter a name.'; return render(); }
      S.profile.name = n.slice(0, 20);
      S.profile.friends = val('p-friends').split(',').map(x => x.trim().slice(0, 20)).filter(Boolean).slice(0, 8);
      S.profile.pet = val('p-pet').slice(0, 20) || 'Biscuit';
      S.profile.interests = [...document.querySelectorAll('[data-int][aria-pressed="true"]')].map(x => x.dataset.int);
      S.settings.grade = val('p-grade'); S.settings.lockGrade = $('p-lock').checked;
      S.settings.goal = +val('p-goal'); S.settings.wiltDays = +val('p-wilt');
      S.settings.sound = $('p-sound').checked; S.settings.anim = $('p-anim').checked;
      save(); pmsg = 'Saved.'; window.scrollTo(0, 0); return render();
    }
  });

  document.addEventListener('change', e => {
    if (e.target.id !== 'p-import' || !e.target.files[0]) return;
    const rd = new FileReader();
    rd.onload = () => {
      try { const pin = S.settings.pin; S = NS.store.importJSON(rd.result); fixup(); if (!S.settings.pin) S.settings.pin = pin; save(); pmsg = 'Backup restored.'; }
      catch (err) { pmsg = '!' + err.message; }
      render();
    };
    rd.readAsText(e.target.files[0]);
  });

  document.addEventListener('keydown', e => {
    if (tab !== 'practice' || !P || P.done || document.querySelector('.modal')) return;
    const word = typeof P.q.a === 'string';
    if (word && P.q.mode === 'choice') return;
    if (!word && /^[0-9]$/.test(e.key)) P.in = (P.in + e.key).replace(/^0+(?=\d)/, '').slice(0, 4);
    else if (word && /^[a-z']$/i.test(e.key) && (P.q.keys.includes(e.key.toLowerCase()) || e.key === "'")) P.in = (P.in + e.key.toLowerCase()).slice(0, 16);
    else if (e.key === 'Backspace') P.in = P.in.slice(0, -1);
    else if (e.key === 'Enter') return check();
    else return;
    render();
  });

  function demoState() {
    const D = NS.store.fresh(), ago = d => Date.now() - d * NS.DAY;
    Object.assign(D, { coins: 320, stars: 3, answered: 186, correct: 161, best: 11, streak: { days: 4, last: LG.dayKey(ago(1)) }, mist: { carry: 4, borrow: 2, off1: 2, three: 1 } });
    D.profile = { name: 'Maya', friends: ['Sam', 'Ava', 'Leo'], pet: 'Biscuit', interests: ['dinosaurs', 'space'] };
    D.settings.grade = '1';
    D.avatar = { skin: '#d9a27a', hair: 'curly', hairColor: '#2b1a10', shirt: '#ff5f3d', hat: 'party' }; D.owned = { party: 1 };
    D.sk = { 'k-count': { s: 100, n: 20, c: 19, t: ago(3) }, 'k-more': { s: 100, n: 18, c: 17, t: ago(16) }, 'k-add': { s: 100, n: 22, c: 20, t: ago(9) },
      'g1-add': { s: 100, n: 25, c: 22, t: ago(8) }, 'g1-sub': { s: 64, n: 15, c: 12, t: ago(1) }, 'g1-missing': { s: 20, n: 4, c: 3, t: ago(1) } };
    return D;
  }

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) navigator.serviceWorker.register('sw.js').catch(() => {});
  // progress changed in another tab or window (sign-in can come back in a new one): use it instead of overwriting it
  window.addEventListener('storage', e => {
    if (e.key !== NS.store.KEY || !e.newValue || P || gradeCode) return;
    S = NS.store.load(); fixup(); wsOpen = null;
    if (tab === 'welcome' && S.profile.name) tab = 'learn';
    if (tab !== 'parent' && tab !== 'stagedone') render();
  });
  render();
  driveReturn();
  window.addEventListener('hashchange', driveReturn);
  window.addEventListener('pageshow', driveReturn);
})();
