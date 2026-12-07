/*
  Optional Google Drive sync (off until a parent connects it), only when a parent taps a button. No server: the browser talks to Drive directly.
  Progress is one backup file in Drive's hidden app folder; Sprouts cannot see any other file.
  Sign-in sends this tab to Google and back (popups get stuck in Silk). The permission lasts about an hour.
*/
(function () {
  const CLIENT_ID = '754439124206-jgdqd9rrkdm7lf7vf5he8ksommvg26gf.apps.googleusercontent.com';   // public by design, not a password
  const SCOPE = 'https://www.googleapis.com/auth/drive.appdata', NAME = 'sprouts-progress.json';
  const FILES = 'https://www.googleapis.com/drive/v3/files', UPLOAD = 'https://www.googleapis.com/upload/drive/v3/files';
  const META = 'sprouts-drive', STATE = 'sprouts-drive-state', TOKEN = 'sprouts-drive-token';

  const read = (box, k) => { try { return JSON.parse(box.getItem(k)) || {}; } catch (e) { return {}; } };
  const fail = (kind, msg) => Object.assign(new Error(msg), { kind });
  // same text whatever order the keys were saved in
  const canon = x => Array.isArray(x) ? '[' + x.map(canon).join() + ']'
    : x && typeof x === 'object' ? '{' + Object.keys(x).filter(k => x[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + canon(x[k])).join() + '}'
    : JSON.stringify(x === undefined ? null : x);

  const D = NS.drive = {
    /* ----- pure rules (tested) ----- */
    // short fingerprint of the progress; "today" and the open subject are left out because looking around changes them
    print(S) {
      const t = canon(Object.assign({}, S, { today: 0, subject: 0 }));
      let a = 0xdeadbeef, b = 0x41c6ce57;
      for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
      return (a >>> 0).toString(36) + '-' + (b >>> 0).toString(36) + '-' + t.length;
    },
    // what to do, given fingerprints of this device, of Drive, and of the last sync here
    decide({ local, remote, base, empty }) {
      if (!remote) return empty ? 'none' : 'push';
      if (local === remote) return 'same';
      if (empty) return 'pull';
      if (remote === base) return 'push';      // only this device changed
      if (local === base) return 'pull';       // only Drive changed
      return 'ask';                            // both changed: a grown-up picks
    },
    summary: S => ({ name: S.profile.name, stages: Object.values(S.sk).reduce((n, r) => n + NS.journey.done(r), 0), stars: S.stars, coins: S.coins, answered: S.answered }),

    /* ----- this device ----- */
    available: () => location.protocol === 'https:' || location.hostname === 'localhost',   // Google requires one of these
    meta: () => read(localStorage, META),      // { on, id, base, at }
    setMeta(o) { try { localStorage.setItem(META, JSON.stringify(Object.assign(D.meta(), o))); } catch (e) {} },
    on: () => !!D.meta().on,
    token() { const t = read(sessionStorage, TOKEN); return t.exp > Date.now() ? t.token : ''; },
    dropToken() { sessionStorage.removeItem(TOKEN); },
    disconnect() { localStorage.removeItem(META); localStorage.removeItem(STATE); D.dropToken(); },

    /* ----- sign-in ----- */
    home: () => location.origin + location.pathname.replace(/index\.html$/, ''),
    signIn(from) {
      const state = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => b.toString(16).padStart(2, '0')).join('');
      localStorage.setItem(STATE, JSON.stringify({ state, from }));
      location.href = 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: CLIENT_ID, redirect_uri: D.home(), response_type: 'token', scope: SCOPE, state });
    },
    // back from Google? Returns null, { from } or { from, error }
    takeReturn() {
      const p = new URLSearchParams(location.hash.slice(1));
      if (!p.has('state') || !(p.has('access_token') || p.has('error'))) return null;
      history.replaceState(null, '', D.home());          // take the permission out of the address bar
      const want = read(localStorage, STATE);
      localStorage.removeItem(STATE);
      if (!want.state || want.state !== p.get('state')) return { error: 'Sign-in did not finish. Please try again.' };
      const from = want.from;
      if (p.has('error')) return { from, error: p.get('error') === 'access_denied' ? 'Google sign-in was cancelled.' : 'Google sign-in did not work (' + p.get('error') + ').' };
      if (!(p.get('scope') || '').split(' ').includes(SCOPE)) return { from, error: 'Please tick the box that lets Sprouts save to Drive, then try again.' };
      sessionStorage.setItem(TOKEN, JSON.stringify({ token: p.get('access_token'), exp: Date.now() + ((+p.get('expires_in') || 3600) - 60) * 1000 }));
      D.setMeta({ on: true });
      return { from };
    },

    /* ----- talking to Drive ----- */
    async call(url, opt) {
      const token = D.token();
      if (!token) throw fail('signin', 'Sign in again to sync.');
      opt = Object.assign({ cache: 'no-store' }, opt);
      opt.headers = Object.assign({ Authorization: 'Bearer ' + token }, opt.headers);
      let r; try { r = await fetch(url, opt); } catch (e) { throw fail('offline', 'Could not reach Google Drive. Check the internet connection.'); }
      if (r.status === 401) { D.dropToken(); throw fail('signin', 'Sign in again to sync.'); }
      if (!r.ok) throw fail('error', `Google Drive had a problem (${r.status}). Try again later.`);
      return r;
    },
    async fetchRemote() {
      const q = new URLSearchParams({ spaces: 'appDataFolder', q: `name='${NAME}'`, orderBy: 'modifiedTime desc', pageSize: 1, fields: 'files(id,modifiedTime)' });
      const f = (await (await D.call(FILES + '?' + q)).json()).files[0];
      if (!f) return null;
      const text = await (await D.call(`${FILES}/${f.id}?alt=media`)).text();
      return { id: f.id, at: Date.parse(f.modifiedTime), state: NS.store.importJSON(text) };   // throws if damaged: never overwrite it
    },
    async put(id, text) {
      if (id) { await D.call(`${UPLOAD}/${id}?uploadType=media`, { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: text }); return id; }
      const cut = 'sprouts-' + Math.random().toString(36).slice(2), part = s => `--${cut}\r\nContent-Type: application/json; charset=UTF-8\r\n\r\n${s}\r\n`;
      const r = await D.call(UPLOAD + '?uploadType=multipart&fields=id', { method: 'POST', headers: { 'Content-Type': 'multipart/related; boundary=' + cut },
        body: part(JSON.stringify({ name: NAME, parents: ['appDataFolder'] })) + part(text) + `--${cut}--` });
      return (await r.json()).id;
    },
    // get() = progress now; canPull() = safe to swap it now; pull(state) = swap it; force = 'push' | 'pull' after a grown-up chose
    async sync({ get, canPull, pull, force }) {
      const R = await D.fetchRemote();
      if (!D.on()) return { did: 'off' };                // disconnected or erased while waiting
      const S = get(), m = D.meta(), local = D.print(S), remote = R && D.print(R.state);
      // a different Drive file means a different Google account, so the last sync says nothing about it
      const act = (R && force) || D.decide({ local, remote, base: R && R.id === m.id ? m.base : '', empty: !S.profile.name });
      if (act === 'ask') return { did: 'ask', remote: R };
      if (act === 'none') return { did: 'none' };
      if (act === 'pull') {
        if (!canPull()) return { did: 'later' };
        pull(R.state);
        D.setMeta({ id: R.id, base: remote, at: Date.now() });
        return { did: 'pull' };
      }
      const id = act === 'push' ? await D.put(R && R.id, NS.store.exportJSON(S)) : R.id;
      if (D.on()) D.setMeta({ id, base: local, at: Date.now() });
      return { did: act };
    }
  };
})();
