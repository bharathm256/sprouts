/*
  CELEBRATIONS & SOUNDS
  Sounds are made on the fly with Web Audio (no sound files, works offline).
  Animations use the Web Animations API and turn off for "reduce motion" or the Parent corner switch.
  NS.fxSettings() must return { sound: bool, anim: bool } (set by app.js).
*/
(function () {
  const on = k => (NS.fxSettings ? NS.fxSettings()[k] !== false : true);
  const reduce = () => !on('anim') || (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const rnd = Math.random;

  /* ---------- sound ---------- */
  let ac = null;
  function audio() {
    if (!on('sound')) return null;
    try {
      ac = ac || new (window.AudioContext || window.webkitAudioContext)();
      if (ac.state === 'suspended') ac.resume();
      return ac;
    } catch (e) { return null; }
  }
  function tone(f, t0, dur, type = 'triangle', vol = 0.16, slideTo) {
    const a = audio(); if (!a) return;
    const o = a.createOscillator(), g = a.createGain(), t = a.currentTime + t0;
    o.type = type; o.frequency.setValueAtTime(f, t);
    if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.015); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g); g.connect(a.destination); o.start(t); o.stop(t + dur + 0.05);
  }
  const C5 = 523.25, E5 = 659.25, G5 = 783.99, C6 = 1046.5, E6 = 1318.5, B5 = 987.77;
  const SOUNDS = {
    right: () => [C5, E5, G5, C6].forEach((f, i) => tone(f, i * 0.07, 0.24)),                        // happy arpeggio
    second: () => [E5, G5].forEach((f, i) => tone(f, i * 0.08, 0.22, 'triangle', 0.13)),
    wrong: () => { tone(392, 0, 0.18, 'sine', 0.15, 330); tone(330, 0.17, 0.3, 'sine', 0.13, 262); },   // gentle "uh-oh"
    coin: () => { tone(B5, 0, 0.08, 'square', 0.05); tone(E6, 0.07, 0.25, 'square', 0.05); },
    tap: () => tone(880, 0, 0.035, 'sine', 0.035),
    bloom: () => {                                                                                    // fanfare
      [C5, E5, G5, C6, E6].forEach((f, i) => tone(f, i * 0.12, 0.3));
      [C5, E5, G5, C6].forEach(f => tone(f, 0.64, 1.0, 'triangle', 0.07));
    }
  };

  /* ---------- animation ---------- */
  const COLORS = ['#ff5f3d', '#ffc21a', '#23a85f', '#3fa9f5', '#8f6bff', '#ff8fb3'];
  const PRAISE = ['Great job!', 'Awesome!', 'You got it!', 'Super!', 'Brilliant!', 'Well done!', 'Amazing!'];
  const STAR = '<svg width="64" height="64" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l2.9 6.3 6.9.7-5.2 4.6 1.5 6.8L12 17l-6.1 3.4 1.5-6.8L2.2 9l6.9-.7z" fill="#ffc21a" stroke="#c98d00" stroke-width="1.2" stroke-linejoin="round"/></svg>';
  const DROOPY = '<svg width="54" height="60" viewBox="0 0 54 60" aria-hidden="true"><ellipse cx="27" cy="55" rx="18" ry="4.5" fill="#8a5a3b"/><path d="M27 54V30q0-6 8-8" stroke="#1f8f4f" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="38" cy="22" rx="12" ry="10" fill="#2fbf6c"/><circle cx="34" cy="21" r="1.8" fill="#15304a"/><circle cx="41" cy="21" r="1.8" fill="#15304a"/><path d="M34 27q3.5-2.5 7 0" stroke="#15304a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M27 42c-8 0-11-4-11-9 7 0 11 3 11 9z" fill="#2fbf6c"/></svg>';

  function layer(ms = 2800) {
    const d = document.createElement('div'); d.className = 'fx'; d.setAttribute('aria-hidden', 'true');
    document.body.appendChild(d); setTimeout(() => d.remove(), ms); return d;
  }
  // n pieces of confetti from (x,y), fired at `angle` degrees (90 = straight up) with some spread
  function burst(d, x, y, n, angle, spread, power) {
    for (let i = 0; i < n; i++) {
      const p = document.createElement('i'), w = 7 + rnd() * 7;
      p.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${rnd() < 0.5 ? w : w * 0.45}px;background:${COLORS[i % COLORS.length]};border-radius:${rnd() < 0.3 ? '50%' : '2px'}`;
      d.appendChild(p);
      const a = (angle + (rnd() - 0.5) * spread) * Math.PI / 180, v = power * (0.55 + rnd() * 0.6);
      const dx = Math.cos(a) * v, dy = -Math.sin(a) * v, fall = 260 + rnd() * 220, r = (rnd() - 0.5) * 900;
      if (p.animate) p.animate([
        { transform: 'translate(0,0) rotate(0deg)', opacity: 1 },
        { transform: `translate(${dx}px,${dy}px) rotate(${r / 2}deg)`, opacity: 1, offset: 0.45 },
        { transform: `translate(${dx * 1.25}px,${dy + fall}px) rotate(${r}deg)`, opacity: 0 }
      ], { duration: 1500 + rnd() * 700, easing: 'cubic-bezier(.15,.7,.4,1)', fill: 'forwards' });
    }
  }
  function word(d, html, cls) { const w = document.createElement('div'); w.className = 'fxword ' + cls; w.innerHTML = html; d.appendChild(w); }

  /* ---------- reading words aloud (the tablet's built-in text-to-speech, works offline) ---------- */
  let voice = null;
  function pickVoice() {
    try {
      const vs = speechSynthesis.getVoices();
      voice = vs.find(v => /en[-_]US/i.test(v.lang) && /female|samantha|joanna|salli|ivy|kendra/i.test(v.name)) || vs.find(v => /en[-_]US/i.test(v.lang)) || vs.find(v => /^en/i.test(v.lang)) || null;
    } catch (e) {}
  }
  if (typeof speechSynthesis !== 'undefined') { pickVoice(); try { speechSynthesis.onvoiceschanged = pickVoice; } catch (e) {} }

  NS.fx = {
    canSay: () => typeof speechSynthesis !== 'undefined' && typeof SpeechSynthesisUtterance !== 'undefined',
    // force = the child tapped "Hear it", so speak even when sounds are muted
    say(text, force) {
      if (!this.canSay() || !text || (!force && !on('sound'))) return;
      try {
        speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(text);
        u.lang = 'en-US'; u.rate = 0.8; u.pitch = 1.05; if (voice) u.voice = voice;
        speechSynthesis.speak(u);
      } catch (e) {}
    },
    sound(k) { try { if (SOUNDS[k]) SOUNDS[k](); } catch (e) {} },
    // right answer: party poppers from both bottom corners + a praise word
    correct(first) {
      this.sound(first ? 'right' : 'second');
      if (reduce()) return;
      const d = layer(), W = innerWidth, H = innerHeight;
      if (first) { burst(d, 0, H, 45, 62, 28, H * 0.95); burst(d, W, H, 45, 118, 28, H * 0.95); }
      else burst(d, W / 2, H * 0.65, 30, 90, 80, H * 0.55);
      word(d, `${STAR}<span>${PRAISE[Math.floor(rnd() * PRAISE.length)]}</span>`, 'yay');
    },
    // wrong answer: card wobbles, a droopy sprout says "Oops!"
    oops(final) {
      this.sound('wrong');
      if (reduce()) return;
      const c = document.querySelector('.qcard');
      if (c && c.animate) c.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-12px)' }, { transform: 'translateX(10px)' }, { transform: 'translateX(-6px)' }, { transform: 'translateX(0)' }], { duration: 420 });
      const d = layer(1900);
      word(d, `${DROOPY}<span>${final ? "Let's look at it together" : 'Oops! Try again'}</span>`, 'oops');
    },
    // skill mastered / great worksheet: big double burst + confetti shower
    bloom() {
      this.sound('bloom');
      if (reduce()) return;
      const d = layer(3400), W = innerWidth, H = innerHeight;
      burst(d, 0, H, 60, 60, 35, H); burst(d, W, H, 60, 120, 35, H);
      setTimeout(() => { burst(d, W * 0.3, H * 0.35, 40, 90, 360, H * 0.35); burst(d, W * 0.7, H * 0.35, 40, 90, 360, H * 0.35); }, 380);
    }
  };
})();
