/*
  PICTURE EXPLANATIONS ("Show me")
  NS.vis.render(v)                      -> explanation box with picture + sentence
  NS.vis.render(v, { inQuestion: 1 })   -> just the picture, used inside a question
*/
(function () {
  const range = n => Array.from({ length: n }, (_, i) => i);

  function numberLine(v) {
    const pts = [v.from]; v.hops.forEach(h => pts.push(pts[pts.length - 1] + h));
    let lo = Math.min(...pts), hi = Math.max(...pts); const span = hi - lo, unit = span <= 24;
    if (unit) { lo -= 1; hi += 1; } else { const p = span * 0.08; lo -= p; hi += p; }
    const X = n => 30 + (n - lo) / (hi - lo) * 580, Y = 96, end = pts[pts.length - 1];
    let g = `<line x1="18" y1="${Y}" x2="622" y2="${Y}" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>`;
    if (unit) for (let n = Math.ceil(lo); n <= hi; n++) {
      g += `<line x1="${X(n)}" y1="${Y - 6}" x2="${X(n)}" y2="${Y + 6}" stroke="currentColor" stroke-width="2"/>`;
      if (span <= 12 || n % 2 === 0 || pts.includes(n)) g += `<text x="${X(n)}" y="${Y + 28}" text-anchor="middle" font-size="16">${n}</text>`;
    } else pts.forEach(n => (g += `<line x1="${X(n)}" y1="${Y - 8}" x2="${X(n)}" y2="${Y + 8}" stroke="currentColor" stroke-width="3"/><text x="${X(n)}" y="${Y + 28}" text-anchor="middle" font-size="16">${n}</text>`));
    const arc = (a, b, h, lab) => {
      const x1 = X(a), x2 = X(b);
      return `<path d="M${x1} ${Y - 4}Q${(x1 + x2) / 2} ${Y - 4 - h} ${x2} ${Y - 4}" fill="none" stroke="#ff5f3d" stroke-width="3"/><circle cx="${x2}" cy="${Y - 4}" r="4" fill="#ff5f3d"/>` +
        (lab ? `<text x="${(x1 + x2) / 2}" y="${Y - h / 2 - 10}" text-anchor="middle" font-size="16" fill="#ff5f3d">${lab}</text>` : '');
    };
    const one = v.hops.length === 1, h0 = v.hops[0], sign = h => (h > 0 ? '+' : '−') + Math.abs(h);
    if (one && unit && Math.abs(h0) <= 10) {
      const s = Math.sign(h0);
      for (let k = 0; k < Math.abs(h0); k++) g += arc(v.from + k * s, v.from + (k + 1) * s, 26, '');
      g += `<text x="${(X(v.from) + X(end)) / 2}" y="${Y - 42}" text-anchor="middle" font-size="18" fill="#ff5f3d">${sign(h0)}</text>`;
    } else { let c = v.from; v.hops.forEach(h => { g += arc(c, c + h, one ? 60 : 34, sign(h)); c += h; }); }
    g += `<circle cx="${X(v.from)}" cy="${Y}" r="7" fill="#23a85f"/><circle cx="${X(end)}" cy="${Y}" r="8" fill="#ff5f3d"/>`;
    return {
      pic: `<svg viewBox="0 0 640 136" role="img" aria-label="Number line from ${v.from} to ${end}">${g}</svg>`,
      cap: `Start at ${v.from}${one ? `, ${h0 > 0 ? 'hop forward' : 'hop back'} ${Math.abs(h0)}` : `, hop ${v.hops.length} times`}, and you land on ${end}.`
    };
  }

  // base-ten blocks: rods = tens, cubes = ones. xt/xo = how many to cross out, brk = break one ten into ones
  function group(n, c, xt = 0, xo = 0, brk = false) {
    let t = Math.floor(n / 10), o = n % 10; if (brk) { t--; o += 10; }
    return `<div class="grp2">${range(t).map(i => `<span class="rod ${c}${i >= t - xt ? ' x' : ''}"></span>`).join('')}` +
      `<div class="ones">${range(o).map(i => `<span class="cube ${brk && i >= n % 10 ? 'c3' : c}${i >= o - xo ? ' x' : ''}"></span>`).join('')}</div></div>`;
  }
  function blocks(v) {
    const ta = Math.floor(v.a / 10), tb = Math.floor(v.b / 10), oa = v.a % 10, ob = v.b % 10;
    if (v.o === '+') {
      const os = oa + ob;
      return { pic: `<div class="blk">${group(v.a, 'c1')}<span>+</span>${group(v.b, 'c2')}</div>`,
        cap: `Ones: ${oa} + ${ob} = ${os}.${os >= 10 ? ` Swap 10 ones for 1 ten and carry it, leaving ${os - 10} ones.` : ''} Tens: ${ta} + ${tb}${os >= 10 ? ' + 1 carried' : ''}. Total: ${v.a + v.b}.` };
    }
    const brk = oa < ob;
    return { pic: `<div class="blk">${group(v.a, 'c1', tb, ob, brk)}</div>`,
      cap: `${brk ? `Only ${pl(oa, 'one')}, not enough to take away ${ob}. Break 1 ten into 10 ones (yellow). ` : ''}Cross out ${[tb ? pl(tb, 'ten') : '', ob ? pl(ob, 'one') : ''].filter(Boolean).join(' and ')}. ${v.a - v.b} is left.` };
  }
  const pl = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
  const coin = c => `<span class="coin k${c}">${c}¢</span>`;
  const R = {
    dots: v => ({ pic: `<div class="dots">${'<i></i>'.repeat(v.n)}</div>` }),
    count: v => ({ pic: `<div class="dots">${range(v.n).map(i => `<i>${i + 1}</i>`).join('')}</div>`, cap: `The last number you say is how many there are: ${v.n}.` }),
    line: numberLine,
    blocks,
    blocks1: v => ({ pic: `<div class="blk">${group(v.n, 'c1')}</div>`, cap: `${pl(Math.floor(v.n / 10), 'ten')} (sticks) and ${pl(v.n % 10, 'one')} (cubes) make ${v.n}.` }),
    array: v => ({ pic: `<div class="arr" style="grid-template-columns:repeat(${v.c},18px)">${'<i></i>'.repeat(v.r * v.c)}</div>`,
      cap: `${v.r} rows of ${v.c}: ${range(v.r).map(i => (i + 1) * v.c).join(', ')}. That makes ${v.r * v.c}.` }),
    tenframe: v => ({ pic: `<div class="tf">${range(10).map(i => `<i class="${i < v.a ? 'on' : ''}"></i>`).join('')}</div>`, cap: `${v.a} boxes are full and ${10 - v.a} are empty. ${v.a} + ${10 - v.a} = 10.` }),
    compare: v => ({ pic: `<div class="cmp">${[v.a, v.b].map(n => `<div><b>${n}</b><span>${'<i></i>'.repeat(n)}</span></div>`).join('')}</div>`,
      cap: `${Math.max(v.a, v.b)} has more dots, so ${Math.max(v.a, v.b)} is bigger.` }),
    place: v => {
      const d = String(v.n).split(''), nm = ['hundreds', 'tens', 'ones'].slice(3 - d.length);
      return { pic: `<div class="pv">${d.map((x, i) => `<div class="${nm[i] === v.pl ? 'on' : ''}"><b>${x}</b>${nm[i]}</div>`).join('')}</div>` };
    },
    steps: v => ({ pic: `<ol class="steps">${v.s.map(x => `<li>${x}</li>`).join('')}</ol>` }),
    word: v => ({
      pic: `<div class="wshow">${v.pic ? `<span class="wpic">${v.pic}</span>` : ''}${v.pre ? `<span class="wpre">${NS.esc(v.pre)}</span>` : ''}<span class="wtiles">${[...v.word].map((ch, i) => `<b class="${(v.hi || []).some(([s, e]) => i >= s && i < e) ? 'on' : ''}">${NS.esc(ch)}</b>`).join('')}</span></div>`,
      cap: v.rule ? NS.esc(v.rule) : ''
    }),
    coins: v => ({ pic: `<div class="coins">${v.list.map(coin).join('')}</div>`, cap: v.run ? `Count on: ${v.run.join(' → ')} cents.` : '' })
  };

  NS.vis = {
    render(v, opt = {}) {
      if (!v || !R[v.t]) return '';
      const { pic, cap } = R[v.t](v);
      if (opt.inQuestion) return pic;
      return `<div class="showme"><b>Show me</b>${pic}${cap ? `<p>${cap}</p>` : ''}</div>`;
    }
  };
})();
