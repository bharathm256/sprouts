# Sprouts – handoff notes for Claude

Read this first. `README.md` has the parent-facing instructions (testing checklist, install, worksheets).

## What this is
An offline web app (PWA) that a parent built with Claude for **their own child** to practise **Math, Spelling and Science,
grades K–2** (Science so far: Kindergarten Animals, Living things, Plants, Five senses and my body, and Weather, seasons and sky), on an **Amazon Fire tablet** (Silk browser). No accounts, no server, no ads, no tracking. All
progress lives in the device's `localStorage` (plus an optional copy in the parent's own Google Drive). Formerly named "Number Sprouts", renamed **Sprouts**.

- **Live:** https://bharathm256.github.io/sprouts/ (GitHub Pages, `main` branch, repo root)
- **Repo:** https://github.com/bharathm256/sprouts (public; the owner agreed. No personal data in the code)
- The user is a parent, not a developer. Explain in plain language and keep them in control of decisions.
  Refer to the child as "your kid" or by role. Never guess the child's name or pronouns.

## Architecture (plain JS, no build step, no frameworks)
Everything hangs off one global `NS`. Scripts load in this order (`index.html`, `sw.js`, `tests/run-tests.sh` and
`tests/tests.html` all list the files, so **add new files to all four**):

| File | Role |
|---|---|
| `js/core.js` | helpers: `NS.R`/`pick` use `NS.rand` (swappable → seeded worksheets), `esc`, `picHtml` (emoji escaped, our own `<svg` drawings passed through), `fmt`, `lv` |
| `data/curriculum.js` | math skills per grade (ids, generator, Common Core std) |
| `data/word-problems.js` | story-problem templates + interest packs (parent picks interests) |
| `data/spelling.js` | spelling curriculum (CCSS RF/L K–2, Dolch sight words) + word lists `word\|emoji\|sentence` |
| `data/science.js` | science curriculum (Kindergarten Animals + Living things + Plants + Five senses and my body + Weather, seasons and sky, NGSS K-LS1-1 and K-ESS2-1) + the animal trait table (`word\|emoji\|fields`) + the living-things tables (`NS.SCIENCE.living`) + the plants tables (`NS.SCIENCE.plants`, incl. four inline SVG plant-part drawings) + the senses tables (`NS.SCIENCE.senses`: body parts, senses, describing words, which-two-senses scenarios, healthy and safe) + the weather tables (`NS.SCIENCE.weather`: kinds of weather, what to wear, the four seasons (read from the plants data), day, night and sun, storm safety, 4-day weather charts) |
| `js/generators.js` | math question generators `NS.GEN[x](level, focus, p, ctx)` |
| `js/spelling.js` | `NS.GEN.spell` – choice / chunk / tiles / keyboard by level; realistic misspellings; no-repeat picking via `ctx.recent` |
| `js/science.js` | `NS.GEN.sci` – tap-a-picture questions for Animals (trait table), Living things, Plants, Five senses and Weather, seasons and sky (`p.topic`, `D.living`, `D.plants`, `D.senses`, `D.weather`); the weather topic's level-5 charts are 4 weather emoji in `q.pic`; level-4 senses answers are pair ids (`seehear`) and the question carries `q.names` (`{ id: 'see and hear' }`) so the app shows readable words; `q.key` for no-repeat picking; one shared `art()` that uses `NS.SCIENCE.noArt` (words with no "a"), `plural` and `display` (tv → TV); a detective tip for every wrong pick |
| `js/subjects.js` | `NS.SUBJECTS` (order: math, spelling, science – worksheet codes index skills in this order, so new subjects go LAST), `NS.allSkills`, `NS.norm`, `NS.sameAnswer` |
| `data/journey.js` | **20 stages** per skill (4 per difficulty level), `layout: 2` |
| `data/shop.js` | shop items (perk / avatar / garden) + avatar colour options |
| `js/journey.js` | journey rules (stars, unlock, **one new stage per skill per day** via `rec.pd`), `restartAll`, migrations, `pickFresh`/`remember` (no repeats) |
| `js/avatar.js` | SVG kid avatar, moods `happy/yay/sad/cheer`, item drawings (`ITEMS`), `NS.avatar.santa` (Christmas scene) |
| `js/detective.js` | mistake detective: `NS.diag` (math), `NS.diagWord` (spelling), `NS.diagSci` (science, one `sci…` kind per question type in `NS.MISTAKE_NAMES`, incl. the weather ones), `NS.diagAny` |
| `js/visuals.js` | "Show me" pictures (number line, base-ten blocks, ten frame, coins, word tiles…) |
| `data/skins.js` | seasonal skins (`NS.SKINS`: id, `MM-DD` start/end, on/off); `NS.logic.skin` picks one by the tablet's date |
| `js/logic.js` | coins, streak, daily goal, wilting (pure, tested) |
| `js/store.js` | save/load/backup. **`merge()` only keeps keys present in `fresh()`** → new saved fields MUST be added to `fresh()` |
| `js/worksheets.js` | printable sheets; seeded by a **sheet code** so any device regenerates identical questions; stage sheets (`-S` codes) |
| `js/drive.js` | optional Google Drive sync: redirect sign-in (popups hang in Silk), `decide()` rules, hidden `appDataFolder` file |
| `js/fx.js` | Web Audio sounds, confetti/poppers, `say()` text-to-speech (en-US) |
| `js/app.js` | all screens: welcome, learn, journey map, practice (+buddy avatar), stage result, avatar, garden, shop, parent corner (settings/report, worksheets, backup, restart journeys) |
| `css/app.css` | styles incl. print CSS for worksheets |

Key product rules (decided with the user):
- **Journeys:** 20 stages per skill (Seed → Forest). Points: first try 2, second try 1. 50% = 1★ pass, 70% = 2★, 90% = 3★.
  Passing a stage for the first time locks the next one **until tomorrow** (per skill). Replays are always allowed.
- **Retry:** first wrong answer → mistake detective tip + Try again / Show me the answer. Second wrong → answer + "Show me" picture.
- **No repeats:** every word/question is used before it comes back (`S.recent[skillId]`, cap 60).
  "Spell short words" and sight-word skills use their whole lists (`all: true`).
- **Read-aloud:** the word is spoken **once**, inside its sentence (the user disliked "pen. I write with a pen. pen.").
- **Next question delay:** 3 s math / 3.5 s spelling after a right answer, plus a "Next ›" button (`NEXT_DELAY` in app.js).
- **Worksheets:** each chosen skill prints **all questions of its next stage**; entering answers plays that stage
  (paper = 2 points per right answer), respecting one-new-stage-per-day. Old (non-stage) codes still work as practice.
- **Avatar** reacts on every question (jump on right; sad then "You can do it!" on wrong). Shop items are worn by the avatar.
- **Seasonal skins:** `data/skins.js` lists skins by `MM-DD` range; `render()` sets `data-skin` on `<html>` from the tablet's date and the look is CSS in `app.css` under `[data-skin="…"]`. Right/wrong/button colours and worksheets never change with a skin. Nothing is saved. The Christmas skin has a large background tree (`#xtree` in `index.html`, fixed bottom-right, behind everything, hidden on My garden via `data-tab` set in `render()`) and a Santa scene (`#xsanta`, fixed bottom-left, filled by `render()` from `NS.avatar.santa(S.avatar)`, same layering, hidden on My garden and in print); any new text placed directly on the page background must stay readable over it (give it a solid page-coloured backing under `[data-skin="christmas"]`).
- **Shop seasons:** items with `season` (Christmas, 1–31 Dec, device date, `NS.SHOP_SEASONS`) can only be *bought* in season;
  owned ones stay usable all year and live under "My things". Season never affects wearing or the garden.
- **Backup** (Parent corner) contains everything (progress, avatar, items, coins, settings, PIN). Verified.
- **Google Drive sync:** on demand only (the user's choice) – never sync automatically. If this device and Drive both
  changed, the parent picks which to keep. Sync state is per device (`sprouts-drive` in localStorage), not in the save.

## Conventions / gotchas
- **After changing any app file, bump `VERSION` in `sw.js`** (currently `sprouts-v25`) or tablets keep the cached copy.
- **Don't use CSS `light-dark()`** – older Fire/Silk browsers don't support it (the app is light-theme only).
- Saved data compatibility: never reorder/remove journey stages (progress is by position) – append, or bump
  `NS.JOURNEY.layout` and add a migration in `js/journey.js` (`upgradeLayout`). Never reuse shop item ids.
  Internal storage key stays `number-sprouts-v1` and backup `app` id stays `number-sprouts` (old saves/backups keep working).
- Spelling and science answers are lower-case strings; math answers are numbers. Science questions tap emoji (`q.pics`) and carry a unique `q.key`. Escape anything from the profile with `NS.esc`.
- Story problems must not use he/she pronouns (templates repeat the name instead).
- Emoji are used as spelling pictures (Unicode ≤ 12 preferred for older Fire OS).

## Testing
- `./tests/run-tests.sh` – runs `tests/tests.js` with macOS's built-in JavaScript engine (`osascript -l JavaScript`).
  **Mac only.** On other systems open `tests/tests.html` in a browser. Expect **All 229 tests passed**.
- Tests cover generators (thousands of questions per skill/level), detective cases, spelling lists, no-repeat rules,
  journeys (stars/unlock/daily rule/migrations/restart), avatar drawings, shop data, worksheets (codes, determinism,
  printing every stage), saving/backup. `js/app.js` (DOM) has no unit tests.
- UI was checked by driving the app in headless Chrome with a throwaway `shot.js` injected into a **copy** of the
  project (never committed): `index.html?demo=1` loads sample child "Maya" (separate storage key).
  `--print-to-pdf` needs a generous `--virtual-time-budget` (≈6000) or the PDF comes out blank.
- `./serve.sh` serves on the LAN (port 8000) to try on the tablet before publishing.

## Software factory

`/factory run` builds every open GitHub issue labeled `factory` through
intake → spec → build → gate → review → approve, one PR per issue. State is in
`factory/jobs/` (gitignored); `factory/bin/job` is its only writer. Checks:
`factory/checks.sh`. Dashboard: `cd factory && python3 -m http.server`, then
open http://localhost:8000/dashboard.html.

- **The parent approves every PR.** Merging to `main` publishes to the live site,
  so `.claude/agents/approver.md` always escalates. `concurrency` is 1 because
  most jobs bump `VERSION` in `sw.js`.
- **Every code change for an issue is made in the job's worktree, pushed to its
  `factory/<job-id>` branch and opened as a PR.** Never edit the main checkout or
  push to `main` for one. `factory/bin/guard`, a hook on every factory agent,
  blocks file edits in the main checkout, pushes to any other branch, and merges.
- Fresh checkout: nothing to install. Dev server:
  `python3 -m http.server <port> --bind 127.0.0.1` from the worktree root.
  Validation: `./tests/run-tests.sh` (what `factory/checks.sh` runs).
- If Claude Code moves to a model missing from `prices_usd_per_mtok` in
  `factory/config.json`, the factory stops until its price is added.

Each job works in its own git worktree, a full checkout of the repo at
`.worktrees/<job-id>` (gitignored). A tool run from the repo root that doesn't
read `.gitignore` sees those copies too; exclude `.worktrees/` in its config.

## Deploying
```
./tests/run-tests.sh            # must pass
# bump VERSION in sw.js
git add -A && git commit -m "…" && git push      # GitHub Pages rebuilds in 1–2 minutes
```
Commits use the GitHub noreply identity (set per-repo, not global):
`git config user.name bharathm256` and `git config user.email 58955677+bharathm256@users.noreply.github.com`.
End commit messages with the attribution line the session's system reminder gives.
Ask the user before pushing anything they haven't asked for.

## Open items / ideas (not started)
- **Google Drive:** the Google Cloud app is in *Testing* mode (only listed test users can sign in). Publishing it needs the
  privacy policy (`privacy.html`); keep that page true if what Sprouts stores or sends ever changes. Sync is confirmed working between a laptop and the Fire tablet (Dec 2026).
- **Tamil for age 5+** – parked by the user. Plan discussed: new subject; parent/grandparent **voice recordings** in the
  Parent corner (Fire tablets likely lack Tamil TTS); stages: listen & speak (picture words) → vowels (உயிர்) →
  consonants (மெய்) → உயிர்மெய் grid as a garden → words → sentences/ஆத்திசூடி; finger tracing; tracing worksheets;
  detective for ல/ள/ழ, ன/ண/ந, ர/ற; bundle Noto Sans Tamil; check order against the child's Tamil school syllabus.
  Microphone needs https (GitHub Pages is fine).
- **Unresolved report:** the user saw "20th stage" for math and spelling on their real (non-demo) data after the
  5→20 stage change. A too-generous migration was fixed (old stages now map 1:1). Asked them where they saw it; no
  answer yet. Suggested fix on the device: Parent corner → Restart journeys.
- More journey stages / shop items "later" (data-driven: `data/journey.js`, `data/shop.js` + drawing in `js/avatar.js`).
- Possible: next-question delay as a Parent setting; optional APK via Capacitor (needs Node + Android Studio);
  read-aloud of math questions for K.

## New laptop setup
```
brew install gh                               # macOS (git is built in)
gh auth login --web --git-protocol https      # sign in as bharathm256
gh repo clone bharathm256/sprouts && cd sprouts
git config user.name bharathm256
git config user.email 58955677+bharathm256@users.noreply.github.com
./tests/run-tests.sh
claude                                        # start Claude Code here; it reads this file
```
