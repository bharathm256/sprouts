# Sprouts

(Formerly "Number Sprouts". Saved progress and old backup files still work.)

Math, spelling and science practice for kids (Kindergarten, Grade 1, Grade 2) that runs on a Fire tablet. It works offline,
has no accounts or ads, and keeps everything on the tablet (plus your own Google Drive, if you turn that on).

- **Math**: 21 skills; **Spelling**: 17 skills, all aligned to US Common Core; **Science**: Kindergarten Animals, Living things, Plants, Five senses and my body, and Weather, seasons and sky (tap the picture)
- **Journeys**: every skill is a path of 20 stages (Seed → Forest, 4 stages per difficulty level). Finish a stage to unlock the next, earn up to 3 stars each. **One new stage per skill per day**: after passing a stage, the next one opens tomorrow (replaying earlier stages is always allowed). More stages can be released later (`data/journey.js`)
- **Avatar**: build your own kid (skin, hair, shirt) and dress it with shop items. It cheers on the question screen: jumps for joy when right, looks sad when wrong, then cheers you up
- **No repeats**: questions (especially spelling words) aren't repeated within a stage and are spread out over time
- Spelling words are **read aloud** by the tablet's built-in voice (tap *Hear it* to repeat), with a picture and a sentence
- Retry after a wrong answer, a **mistake detective** that spots common slips, and **picture explanations**
- Coins, stars, perks, a shop, daily goal and streak
- A **garden** where mastered skills bloom, and **wilt** if they go unpractised (5-question "watering" review)
- **Celebrations**: confetti "party poppers" and a cheer for right answers, a gentle wobble and "Oops!" for wrong ones, a big burst when a skill blooms
- **Sounds** made by the app itself (no sound files). Speaker button in the top bar mutes them
- **Printable worksheets**: pick one or more skills, print a kid-friendly sheet, then enter the answers to earn coins for that day
- **Parent corner** (PIN): name, friends, pet and interests for story problems, grade lock, daily goal, sounds/animations, progress report, worksheets, backup/restore

## 1. Run the automated tests

```bash
./tests/run-tests.sh
```
This checks every skill at every level (thousands of generated questions), the mistake detective,
story problems, spelling word lists (well-formed, no answer showing on screen, believable wrong choices), scoring, streaks, wilting, journeys (stars, unlocking, releasing new stages), no repeated words, avatar drawings, worksheets (codes, repeatable questions, marking, which day gets the credit) and backup/restore. It should finish with **All 229 tests passed**.
You can also open `tests/tests.html` in any browser.

## 2. Try it on the Mac

Open `index.html` in Chrome (double-click works). To see the tablet layout: right-click → Inspect →
device toolbar (phone/tablet icon) → set the size to **960 × 600** (landscape) or **600 × 960** (portrait).

- `index.html?demo=1` opens a **demo** child ("Maya") with sample progress. Use it for exploring the screens:
  it saves separately, so it never touches real progress.
- Without `?demo=1` you get the real first-run welcome screen.

## 3. Try it on the Fire tablet (same Wi-Fi)

```bash
./serve.sh
```
It prints an address like `http://192.168.1.25:8000` (your Mac's address). Open it in **Silk** on the tablet.
If macOS asks whether Python may accept incoming connections, click **Allow**. Press Ctrl+C to stop.

This is perfect for testing, but it only works while the Mac is serving it, and it won't work offline
(browsers only allow offline apps over https).

## 4. Hand-test checklist

| Try this | You should see |
|---|---|
| First open | Welcome screen asks for name and grade |
| Tap a skill | Its journey map: stages along a path, your avatar standing at the next stage |
| Play a stage | Progress dots fill green (first try), light green (second try) or coral (missed) |
| Answer right | "Correct! +N coins", the avatar jumps with arms up and says "Woohoo!" |
| Answer wrong | The avatar looks sad ("Oh no…"), then gives a thumbs-up: "You can do it!" |
| Finish a stage | Stars pop in, coins added. Passed: "Stage N opens tomorrow" (a moon on the map). Not passed: *Try again* |
| Same skill, same day | The next stage shows a moon and "Opens tomorrow"; earlier stages can still be replayed |
| Answer wrong once | "Not quite…" or a purple **Mistake detective** tip, plus *Try again* / *Show me the answer* |
| Grade 2 → Two-digit addition, answer 10 too low on a carrying question | Detective: "forgot to carry the 1", then 3 "Mistake practice: Carrying" questions |
| Wrong twice (or *Show me the answer*) | The answer, hint, a **Show me** picture (number line, blocks, ten frame, coins…) and *Next question* |
| Get 5 right in a row | +20 bonus coins |
| Finish all stages of a skill | "Skill complete!", +50 coins, full flower in the garden |
| Reach today's goal | "Daily goal done! +25 coins" |
| Shop | Each avatar item shows your avatar wearing it. Buying puts it on; *Wear it* switches back later. In December a *Christmas specials* section appears (gone on 1 January); bought things move to *My things* |
| My avatar | Change skin, hair, hair colour, shirt; pick from your wardrobe; *Strike a pose!* |
| Lock button (top right) | Create a PIN, then edit name, friends, pet, interests, grade, goal, wilt days |
| Story problems after setting interests | Questions use the child's name, friends, pet and interests |
| Demo → Learn | "3 flowers need water" → *Water them* → 5 review questions → "Garden watered!" |
| Parent corner → Download backup, then Restore from backup | Progress comes back the same |
| Right answer | Confetti from both bottom corners, a praise word, a happy chime |
| Wrong answer | The card wobbles, a droopy sprout says "Oops! Try again", a soft "uh-oh" sound |
| Learn → **Spelling** → Grade 1 → Vowel teams | Picture, sentence with a blank, the word is read aloud, 3 spellings to tap |
| Tap a wrong spelling | It's crossed out, the detective explains (e.g. "Listen for the vowel team oa"), tap again |
| Spelling stages 3–4 / 5 | Letter tiles, then the full alphabet keyboard |
| Learn → **Science** → Animals | Heading "Kindergarten science", no grade picker, an Animals card, a Living things card, a Plants card, a Five senses and my body card and a Weather, seasons and sky card |
| Science stage 1 (Animals, Living things, Plants, Five senses or Weather, seasons and sky) | The question is read aloud, 3 big pictures to tap (no words) |
| Tap a wrong picture | It fades, the detective gives a tip, and *Try again* / *Show me the answer* appear; a second wrong tap shows the answer |
| Learn → Science → **Living things**, stage 1 | "Which one is alive?" with 3 pictures; a wrong tap gives a tip that doesn't name the answer, a right tap shows a fact |
| Learn → Science → **Plants**, stage 1 | "Tap the cactus." style question with 3 plant pictures (no words) |
| Learn → Science → **Five senses and my body**, stage 1 | "Tap the nose." style question with 3 body-part pictures (no words) |
| Learn → Science → **Weather, seasons and sky**, stage 1 | "Tap the rainy one." style question with 3 weather pictures (no words); rainy and cloudy never appear together |
| Weather level 5 (play stage 17) | Storm safety questions in calm words, or a row of 4 weather pictures with "The chart shows 4 days." and number pictures 1️⃣ 2️⃣ 3️⃣ 4️⃣ to tap |
| Five senses level 4 (play stage 13) | Each choice is two body-part pictures (like 👀👂); after two wrong taps the feedback says "It is see and hear.", never "seehear" |
| Plants level 2 (play stage 5) | Four drawings of one plant, each with a different part coloured in (root, stem, leaf, flower); no code text shows |
| Speaker button (top bar) | Sounds off / on |
| Parent corner → Worksheets → pick skills → Make worksheet | Preview of the sheet, then **Print** |
| Enter answers for that sheet | Each answer marked ✓/✗, coins and stars added, celebration if 80% or more |
| Rotate the tablet | Layout switches between side-by-side and stacked |
| Close Silk and reopen | Progress is still there |

## 5. Install it on the tablet for good (offline, home-screen icon)

**Live at https://bharathm256.github.io/sprouts/** (GitHub Pages, from the `main` branch of
[bharathm256/sprouts](https://github.com/bharathm256/sprouts)). The repository is public; it holds no personal data:
your child's name and progress stay on the tablet (and in your own Google Drive, if you turn that on).

1. On the Fire tablet open that address in **Silk** → menu (⋮) → **Add to Home Screen** (or *Install app*).
2. Open it once while online. After that it works offline. Test by turning on Airplane mode and opening it.

**Updating later:** change files, run `./tests/run-tests.sh`, bump `VERSION` in `sw.js`, then
`git commit -am "…" && git push`. GitHub Pages rebuilds in a minute or two, and the tablet picks up the new
version the next time the app is opened online (sometimes it takes a second open).
Progress is tied to this address, so keep using the same one.

**Optional real APK** (full screen, no browser bar): wrap the same files with Capacitor
(`npm i @capacitor/core @capacitor/cli @capacitor/android`, `npx cap init`, `npx cap add android`, build in
Android Studio), then copy the `.apk` to the tablet and allow *Settings → Security → Apps from Unknown Sources*.
Needs Node.js and Android Studio installed.

### Google Drive sync (optional)

Parent corner → **Google Drive sync** → *Connect Google Drive*, then *Sync now* whenever you like. Nothing syncs by itself.
On a new device tap *Restore from Google Drive* on the welcome screen. If both devices have new progress, you choose which to keep.
The copy (name, progress, avatar, settings, PIN) sits in a hidden folder of your own Drive; Sprouts can't see your other files.

## 6. Spelling

Aligned to the US Common Core ELA standards (Foundational Skills and Language) for K–2. Sight words follow the Dolch lists.

| Grade | Skills (standard) |
|---|---|
| K | First sounds (RF.K.3a), Last sounds (RF.K.2d), Middle vowels (RF.K.3b), Spell short words like *cat* (L.K.2d), Sight words (RF.K.3c) |
| 1 | sh, ch, th, wh, ck (RF.1.3a), Blends (RF.1.2b), Magic e (RF.1.3c), Vowel teams ai/ay/ee/ea/oa (RF.1.3c), Adding -s/-es/-ed/-ing (RF.1.3f), Tricky words (RF.1.3g) |
| 2 | More vowel teams igh/oo/ou/ow/oi/oy/ew/ue (RF.2.3b), Bossy r ar/or/er/ir/ur (RF.2.3), Spelling rules for endings: double, drop e, y→i (L.2.2d), Compound words (L.2.4d), Contractions (L.2.2c), Tricky words (RF.2.3f) |

Levels: **1** pick the right spelling · **2** fill in the missing letters · **3** spell with a few letter tiles ·
**4** more tiles · **5** full alphabet. The mistake detective knows spelling slips too: missing magic e, b/d mix-ups,
dropped blend letters, wrong vowel team, er/ir/ur, sound-alike words (their/there), apostrophes, and ending rules.

Words, pictures and sentences are in `data/spelling.js`, one line each, so they're easy to add to. On worksheets,
spelling questions show the picture and sentence, and a **For grown-ups** page lists what to read aloud.

## 7. Science

Kindergarten **Animals** (NGSS K-LS1-1) is the first science topic. Every question is read aloud once and answered by tapping one of
3 or 4 pictures (no words, so non-readers can play). Levels: **1** name the animal · **2** animal sounds and how animals move ·
**3** babies and homes · **4** what animals eat, fur / feathers / scales · **5** birds, fish, bugs and mammals, day and night animals.
A wrong tap gets a short science tip from the mistake detective. On worksheets your kid circles the picture, and the
**For grown-ups** page lists what to read aloud. Animals and their facts are in `data/science.js`, one line each.

**Living things** (also K-LS1-1) works the same way. Levels: **1** which one is alive (or not alive) · **2** the same with tricky pictures (a teddy, the sun, a robot, a seed) ·
**3** what animals need (food, water, air, shelter) · **4** what plants need (water, sunlight, air) · **5** what happens when a need is missing.
Soil is taught in the facts, not as a picture to tap. The living-things lists are in `data/science.js` too.

**Plants** (also K-LS1-1) works the same way. Levels: **1** name plants (tree, cactus, sunflower…) · **2** plant parts: tap the root, stem, leaf or flower (small drawings with the part coloured in) and what each part does ·
**3** seed to plant: what comes first, next or last · **4** food from plants (fruit, vegetable, a seed we eat, a root we eat) · **5** where plants grow (desert, beach, snowy mountains) and plants in each season.

**Five senses and my body** (also K-LS1-1) works the same way. Levels: **1** body parts: tap the nose, ear, foot… · **2** which sense or body part you use to see, hear, smell, taste or touch ·
**3** describing words (loud or quiet, hot or cold, soft or rough, sweet or sour) · **4** which two senses a scene uses (each choice is a pair of body-part pictures, and the answer reads like "see and hear") · **5** staying healthy and safe (washing hands, sleep, healthy snacks, water, hot things).

**Weather, seasons and sky** (K-ESS2-1) works the same way. Levels: **1** name the weather: sunny, rainy, snowy, windy, cloudy · **2** what to wear or bring (umbrella, sun hat, gloves…) ·
**3** the four seasons, with the same pictures and facts as Plants, plus what comes before and after · **4** day and night, what the sun warms or melts, sun and shade · **5** storm safety in calm words and a 4-day weather chart (how many days, which day counting from the left, which weather the most).

If the tablet has no text-to-speech voice, the *Hear it* button is hidden; the picture and sentence still work.
On Fire tablets: Settings → Accessibility → Text-to-Speech should have a voice installed.

## 7. Worksheets

1. Parent corner → **Worksheets** → pick the date and one or more skills, then **Make worksheet** → **Print**.
   Each skill prints **every question of its next journey stage** (same count and difficulty as in the app).
   Tick *Add an answer key page* if you want one for yourself.
2. Your child writes answers in the boxes and colours the flower at the end.
3. Parent corner → Worksheets → **Enter answers** → type what was written (leave a box empty if skipped)
   → **Check answers**. Each skill's section **plays that stage**: half right passes it (2 points per right answer, same stars as
   in the app), and the next stage opens the following day. If the child already moved up a stage that day
   in that skill, the sheet counts as practice only. Right answers earn the usual coins, plus 25 for 80% or more
   and a star for a perfect sheet. They count toward the daily goal and the streak (journeys are earned in the app). Practice is credited to the
   sheet's date when that doesn't break the streak order, otherwise to today. Each sheet can only be marked once.

**Printing:** Fire tablets can only print if a printer service is set up (Settings → Connected devices →
Printing). The easy way is to open Sprouts on your computer (`./serve.sh` address or your GitHub Pages
link), make and print the sheet there, then on the tablet type the **sheet code** printed at the bottom
(Worksheets → "Printed on another device?"). The code always rebuilds the exact same questions and answers.
On a computer you can also choose *Save as PDF* in the print dialog to keep sheets for later.

## 8. Changing the questions

| File | What it controls |
|---|---|
| `data/journey.js` | The stages of every journey. Add new ones at the end to release them |
| `data/shop.js` | Shop items and avatar colours. New avatar items also need a drawing in `js/avatar.js` |
| `data/curriculum.js` | Which skills are in each grade, their order and names |
| `data/spelling.js` | Spelling skills, word lists, pictures, sentences and tricky-word misspellings |
| `data/science.js` | Science skills, the animal facts (sounds, babies, homes, food, groups) and the living-things lists (alive or not, needs, missing needs) and the plants lists (names, parts, growing steps, foods, places, seasons) and the five-senses lists (body parts, senses, describing words, scenarios, healthy and safe) and the weather lists (weather, clothes, seasons, sky, storms, charts) behind the questions |
| `data/word-problems.js` | Story problems and interest packs, plain text with `{name}`, `{a}` etc. Add as many as you like |
| `js/generators.js` | How number questions are made and how levels change them |
| `js/detective.js` | Mistake patterns and their messages |
| `js/visuals.js` | The "Show me" pictures |

After any change, run `./tests/run-tests.sh`. It catches broken templates, impossible answers and so on.

## Files

```
index.html  manifest.webmanifest  sw.js   app shell, install info, offline cache
css/app.css                               styles
js/core.js logic.js store.js app.js       helpers, scoring rules, saving, screens
js/worksheets.js fx.js                    printable worksheets, celebrations, sounds and read-aloud
js/spelling.js science.js subjects.js     spelling and science questions, list of subjects
js/journey.js avatar.js                   journey rules and no-repeat picking, the avatar drawing
data/spelling.js science.js                spelling and science curriculum and content
js/generators.js detective.js visuals.js  questions, mistake detective, pictures
data/curriculum.js word-problems.js       editable content
fonts/ icons/                             bundled so nothing loads from the internet
tests/                                    automated tests
serve.sh                                  serve on Wi-Fi for the tablet
```

Notes: the PIN is a simple child lock, not real security. Clearing Silk's site data erases progress,
so use *Download backup* in the Parent corner now and then.
