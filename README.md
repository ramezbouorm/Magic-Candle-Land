# Magic Candle Land — Expert Game + Curriculum Blueprint

## Assumptions
- Single shared codebase for iOS + Android.
- Ages 8–14, with low-friction reading, gentle humor, and short tasks.
- Offline-first content with optional anonymous analytics (opt-in via parent gate).

---

# A) Game Design Document (GDD)

## Core Fantasy
A friendly alien, **Zyla**, arrives on Earth and discovers a hidden realm where candles store magical “code spells.” Players learn JavaScript by lighting, shaping, and combining candles to solve cozy, story-driven quests.

## Target Audience
- **Primary:** kids/teens (8–14)
- **Secondary:** parents/educators seeking safe, educational play

## Core Loop
1. **Explore** a cozy zone (hub → grove → river → workshop).
2. **Receive** a quest from Zyla or a candle spirit.
3. **Solve** a short coding challenge (60–120 seconds).
4. **Earn** a candle spell, stars, and collectibles.
5. **Unlock** the next step/zone and decorate the Candle Cottage.

## Key Systems
- **Quest System:** 5–7 quests per zone, each with 2–4 coding challenges.
- **Coding Lesson Engine:** editable JS snippets, run/check, hints, animated feedback.
- **Progression:** stars per challenge, XP bar, zone gates, daily streaks.
- **Collectibles:** candle skins, room decor, spellbook pages.
- **Narrative:** light episodic story with Zyla guiding the player.
- **Safety:** no chat, no external links, no UGC, minimal data collection.
- **Accessibility:** large text toggle, dyslexia-friendly font option, high-contrast mode.

## Level Progression (Sample)
- **Zone 1: Glow Grove** — variables, strings, numbers, conditions.
- **Zone 2: Ember River** — loops, arrays, indexing.
- **Zone 3: Spark Workshop** — functions, parameters, return values.
- **Zone 4: Prism Market** — objects, properties, basic events.
- **Zone 5: Aurora Ridge** — combinations (loops + arrays + functions).

## Content Plan (Release 1)
- 5 zones × 6 quests × 3 challenges = **90 challenges**
- 30 challenges in MVP; 60 additional in full release.
- Weekly cadence: 3 new quests (9 challenges) + 1 cosmetic set.

## Motivation & Rewards
- **Short-term:** immediate glow animation + stars.
- **Mid-term:** unlock candles, outfits, room decor.
- **Long-term:** complete Zyla’s spellbook + daily streaks.

## Safety & Compliance
- COPPA-style data minimization.
- Parent gate for analytics opt-in.
- No social features or chat.

---

# B) Technical Architecture (Mobile)

## Recommended Stack
- **App:** React Native + TypeScript (fast iteration, shared codebase).
- **2D Rendering:** React Native Skia + Reanimated (glow effects, candle flicker).
- **State:** Zustand or Redux Toolkit.
- **Lesson Engine:** JSON-driven content with JS execution sandbox (e.g., quickjs wrapper).
- **Storage:** MMKV or SQLite for offline progress.
- **Analytics (opt-in):** PostHog self-hosted or Amplitude with anonymized events.

## Tradeoffs
- **RN vs Unity:** RN better for UI + education flow; Unity heavier but stronger 3D.
- **Skia vs full game engine:** Skia provides efficient glow/flicker without complex engine overhead.
- **Offline-first:** reduces compliance risk, but limits live ops tuning.

---

# C) MVP Plan (2–3 weeks part-time)

## MVP Scope
- 1 hub zone + 2 micro-zones.
- 5 quests, 10 challenges.
- Basic rewards and progression.
- Offline-first with optional analytics stub.

## Milestones
- **Week 1:** Core UI, challenge engine, 10 challenges implemented.
- **Week 2:** Progression loop, rewards, save/load, basic animations.
- **Week 3:** Polish, playtesting, accessibility pass.

## Acceptance Criteria
- 70% of new players complete first 3 challenges in one session.
- Average session length 8–15 minutes.
- Day-2 return rate above 25%.

---

# D) Coding Challenge Library (30)
Each challenge includes story context, prompt, starter code, hints, tests, and expected solution.

## Challenge Content Schema (MVP Implementation Starter)
- **File:** `content/challenges.json` (first 10 challenges ready for the MVP).
- **Fields:** `id`, `title`, `topic`, `story`, `prompt`, `starterCode`, `hints`, `tests`, `solution`.
- **Runner Note:** tests are simple string expressions for a JS sandbox runner to evaluate.

### 1) Light the Welcome Candle (Variables)
- **Story:** Zyla needs a name tag for the first candle.
- **Prompt:** Create a variable `candleName` with the value "Welcome".
- **Starter Code:**
```js
// TODO: set candleName
```
- **Hints:** Use `const`.
- **Tests:** `candleName === "Welcome"`
- **Expected Solution:**
```js
const candleName = "Welcome";
```

### 2) Brightness Check (Conditions)
- **Story:** The candle glows only if its brightness is high enough.
- **Prompt:** If `brightness` is 5 or more, set `isLit` to `true`, else `false`.
- **Starter Code:**
```js
let isLit = false;
```
- **Hints:** Use `if` / `else`.
- **Tests:** `brightness=7 → isLit=true`, `brightness=3 → isLit=false`
- **Expected Solution:**
```js
if (brightness >= 5) {
  isLit = true;
} else {
  isLit = false;
}
```

### 3) Spark Counter (Loops)
- **Story:** Count sparks that appear around the wick.
- **Prompt:** Add up numbers 1–3 and store in `sparkTotal`.
- **Starter Code:**
```js
let sparkTotal = 0;
```
- **Hints:** `for` loop.
- **Tests:** `sparkTotal === 6`
- **Expected Solution:**
```js
for (let i = 1; i <= 3; i++) {
  sparkTotal += i;
}
```

### 4) Warm Greeting (Functions)
- **Story:** The candle speaks when lit.
- **Prompt:** Write `greet()` that returns "Glow on!".
- **Starter Code:**
```js
// TODO
```
- **Hints:** Use `function`.
- **Tests:** `greet() === "Glow on!"`
- **Expected Solution:**
```js
function greet() {
  return "Glow on!";
}
```

### 5) Color Choices (Arrays)
- **Story:** Pick a color for the flame.
- **Prompt:** Create `colors` array with "blue", "pink", "gold".
- **Starter Code:**
```js
// TODO
```
- **Hints:** Use brackets `[]`.
- **Tests:** `colors.length === 3`
- **Expected Solution:**
```js
const colors = ["blue", "pink", "gold"];
```

### 6) Candle Profile (Objects)
- **Story:** Each candle has a profile.
- **Prompt:** Make object `candle` with `name: "Nova"` and `power: 3`.
- **Starter Code:**
```js
// TODO
```
- **Hints:** Use `{}` with key/value pairs.
- **Tests:** `candle.name === "Nova"`, `candle.power === 3`
- **Expected Solution:**
```js
const candle = { name: "Nova", power: 3 };
```

### 7) Tap to Flicker (Events)
- **Story:** Tapping a candle makes it flicker.
- **Prompt:** On `tap`, increase `flickerCount` by 1.
- **Starter Code:**
```js
let flickerCount = 0;
function onTap() {
  // TODO
}
```
- **Hints:** Use `flickerCount += 1`.
- **Tests:** After `onTap()`, `flickerCount === 1`
- **Expected Solution:**
```js
function onTap() {
  flickerCount += 1;
}
```

### 8) Loop of Flames (Loops + Arrays)
- **Story:** Light each candle in a row.
- **Prompt:** Set every item in `flames` to "lit".
- **Starter Code:**
```js
const flames = ["dim", "dim", "dim"];
```
- **Hints:** Use a loop and index.
- **Tests:** all entries are "lit".
- **Expected Solution:**
```js
for (let i = 0; i < flames.length; i++) {
  flames[i] = "lit";
}
```

### 9) Power Boost (Functions + Parameters)
- **Story:** A spell doubles candle power.
- **Prompt:** Write `boost(power)` that returns `power * 2`.
- **Starter Code:**
```js
// TODO
```
- **Hints:** Use `return`.
- **Tests:** `boost(4) === 8`
- **Expected Solution:**
```js
function boost(power) {
  return power * 2;
}
```

### 10) Safe Path (Conditions + Arrays)
- **Story:** Only safe tiles can be stepped on.
- **Prompt:** If `tiles[0]` is "safe", set `canStep` to `true`.
- **Starter Code:**
```js
let canStep = false;
```
- **Hints:** check `tiles[0]`.
- **Tests:** `tiles=["safe"] → canStep=true`
- **Expected Solution:**
```js
if (tiles[0] === "safe") {
  canStep = true;
}
```

### 11) Glow Stack (Arrays)
- **Story:** Stack three glow stones.
- **Prompt:** Add "soft" to the end of `glows`.
- **Starter Code:**
```js
const glows = ["warm", "bright"];
```
- **Hints:** Use `.push()`.
- **Tests:** `glows[2] === "soft"`
- **Expected Solution:**
```js
glows.push("soft");
```

### 12) First Spark (Arrays)
- **Story:** Light the first spark.
- **Prompt:** Set the first item in `sparks` to "lit".
- **Starter Code:**
```js
const sparks = ["dim", "dim"];
```
- **Hints:** Use index 0.
- **Tests:** `sparks[0] === "lit"`
- **Expected Solution:**
```js
sparks[0] = "lit";
```

### 13) Glow Meter (Arithmetic)
- **Story:** Add two glow points.
- **Prompt:** Increase `glow` by 2.
- **Starter Code:**
```js
let glow = 3;
```
- **Hints:** Use `+=`.
- **Tests:** `glow === 5`
- **Expected Solution:**
```js
glow += 2;
```

### 14) Candle Count (Loops)
- **Story:** Count lit candles in a row.
- **Prompt:** Count the number of "lit" in `row`.
- **Starter Code:**
```js
const row = ["lit", "dim", "lit"];
let litCount = 0;
```
- **Hints:** loop and check.
- **Tests:** `litCount === 2`
- **Expected Solution:**
```js
for (let i = 0; i < row.length; i++) {
  if (row[i] === "lit") {
    litCount++;
  }
}
```

### 15) Candle Maker (Functions)
- **Story:** Make a new candle.
- **Prompt:** Write `makeCandle(name)` that returns "Candle: <name>".
- **Starter Code:**
```js
// TODO
```
- **Hints:** Use string template.
- **Tests:** `makeCandle("Nova") === "Candle: Nova"`
- **Expected Solution:**
```js
function makeCandle(name) {
  return `Candle: ${name}`;
}
```

### 16) Glow Log (Arrays + Loops)
- **Story:** Log each glow.
- **Prompt:** Store each item in `glows` in `log`.
- **Starter Code:**
```js
const glows = ["soft", "warm"];
const log = [];
```
- **Hints:** use `push` in a loop.
- **Tests:** `log.length === 2`
- **Expected Solution:**
```js
for (let i = 0; i < glows.length; i++) {
  log.push(glows[i]);
}
```

### 17) Candle Rank (Conditions)
- **Story:** Rank by power.
- **Prompt:** If `power` is 10 or more set `rank` to "master", else "novice".
- **Starter Code:**
```js
let rank = "novice";
```
- **Hints:** compare power.
- **Tests:** `power=12 → rank="master"`
- **Expected Solution:**
```js
if (power >= 10) {
  rank = "master";
} else {
  rank = "novice";
}
```

### 18) Flicker Tracker (Objects)
- **Story:** Track flickers.
- **Prompt:** Add `flickers: 2` to `status`.
- **Starter Code:**
```js
const status = { name: "Zyla" };
```
- **Hints:** dot notation.
- **Tests:** `status.flickers === 2`
- **Expected Solution:**
```js
status.flickers = 2;
```

### 19) Candle Names (Arrays)
- **Story:** Store candle names.
- **Prompt:** Create `names` with "Nova", "Ember".
- **Starter Code:**
```js
// TODO
```
- **Hints:** use brackets.
- **Tests:** `names[1] === "Ember"`
- **Expected Solution:**
```js
const names = ["Nova", "Ember"];
```

### 20) Glow Switch (Switch)
- **Story:** Choose glow mode.
- **Prompt:** Use a switch to set `mode` to "soft" when `level` is 1, else "bright".
- **Starter Code:**
```js
let mode = "bright";
```
- **Hints:** use `switch`.
- **Tests:** `level=1 → mode="soft"`
- **Expected Solution:**
```js
switch (level) {
  case 1:
    mode = "soft";
    break;
  default:
    mode = "bright";
}
```

### 21) Spell Bag (Arrays)
- **Story:** Remove a used spell.
- **Prompt:** Remove the last item from `spells`.
- **Starter Code:**
```js
const spells = ["glow", "spark", "flare"];
```
- **Hints:** use `pop()`.
- **Tests:** `spells.length === 2`
- **Expected Solution:**
```js
spells.pop();
```

### 22) Candle Pair (Objects)
- **Story:** Two candles share energy.
- **Prompt:** Create object `pair` with `left: "Nova"`, `right: "Ember"`.
- **Starter Code:**
```js
// TODO
```
- **Hints:** use object literal.
- **Tests:** `pair.right === "Ember"`
- **Expected Solution:**
```js
const pair = { left: "Nova", right: "Ember" };
```

### 23) Glow Map (Arrays + Objects)
- **Story:** Record glow levels.
- **Prompt:** Set `map[0].glow` to 5.
- **Starter Code:**
```js
const map = [{ glow: 1 }, { glow: 2 }];
```
- **Hints:** access object inside array.
- **Tests:** `map[0].glow === 5`
- **Expected Solution:**
```js
map[0].glow = 5;
```

### 24) Candle Pulse (Loops)
- **Story:** Pulse three times.
- **Prompt:** Add three "pulse" entries to `log`.
- **Starter Code:**
```js
const log = [];
```
- **Hints:** loop 3 times.
- **Tests:** `log.length === 3`
- **Expected Solution:**
```js
for (let i = 0; i < 3; i++) {
  log.push("pulse");
}
```

### 25) Glow Guard (Conditions)
- **Story:** Glow only if energy is enough.
- **Prompt:** Set `canGlow` to `energy >= 4`.
- **Starter Code:**
```js
let canGlow = false;
```
- **Hints:** boolean expression.
- **Tests:** `energy=5 → canGlow=true`
- **Expected Solution:**
```js
canGlow = energy >= 4;
```

### 26) Candle Label (Strings)
- **Story:** Add a label.
- **Prompt:** Combine `name` and `type` as "<name>-<type>" in `label`.
- **Starter Code:**
```js
let label = "";
```
- **Hints:** use template literal.
- **Tests:** `name="Nova", type="fire" → label="Nova-fire"`
- **Expected Solution:**
```js
label = `${name}-${type}`;
```

### 27) Spark Timer (Loops + Conditions)
- **Story:** Count sparks until 3.
- **Prompt:** Increase `sparks` while `sparks < 3`.
- **Starter Code:**
```js
let sparks = 0;
```
- **Hints:** use `while` loop.
- **Tests:** `sparks === 3`
- **Expected Solution:**
```js
while (sparks < 3) {
  sparks++;
}
```

### 28) Candle Crew (Arrays + Functions)
- **Story:** Add a candle to the crew.
- **Prompt:** Write `addCandle(crew, name)` that adds to array.
- **Starter Code:**
```js
// TODO
```
- **Hints:** use `push`.
- **Tests:** `addCandle(["Nova"], "Ember") → ["Nova", "Ember"]`
- **Expected Solution:**
```js
function addCandle(crew, name) {
  crew.push(name);
  return crew;
}
```

### 29) Glow Event (Events)
- **Story:** A glow event triggers when tapped.
- **Prompt:** In `onTap`, set `lastEvent` to "glow".
- **Starter Code:**
```js
let lastEvent = "";
function onTap() {
  // TODO
}
```
- **Hints:** set the variable.
- **Tests:** after `onTap()`, `lastEvent === "glow"`
- **Expected Solution:**
```js
function onTap() {
  lastEvent = "glow";
}
```

### 30) Spell Mixer (Functions + Arrays)
- **Story:** Mix two spells.
- **Prompt:** Return a new array with `spellA` and `spellB`.
- **Starter Code:**
```js
// TODO
```
- **Hints:** return `[]` with two items.
- **Tests:** `mix("glow", "spark")[1] === "spark"`
- **Expected Solution:**
```js
function mix(spellA, spellB) {
  return [spellA, spellB];
}
```

---

# E) UI Screens + Wireframe Descriptions
- **Splash / Loading:** logo, soft glow animation, progress bar.
- **Home Hub:** map view, quest markers, Zyla tooltip bubble.
- **Quest Board:** list of quests, stars, rewards preview.
- **Challenge Screen:** story text, code editor, run/check button, hint button.
- **Success Screen:** star rating, XP gained, next quest CTA.
- **Candle Cottage:** decorate room, preview collectibles.
- **Settings:** accessibility toggles, parent gate, privacy info.

---

# F) Monetization (Kid-Appropriate)
- **Premium Unlock:** one-time purchase for extra zones + cosmetics.
- **No ads, no loot boxes, no manipulative timers.**
- **Compliance:** clear parent gate, no personal data required to play.

---

## Acceptance Criteria
- Includes GDD, architecture, MVP plan, 30 challenges, UI screens, monetization notes.
- All content is kid-safe and aligned to JS learning goals.

## Next Steps
- Confirm analytics/consent preference.
- Build the lesson engine and challenge JSON schema (see `docs/lesson-engine.md`).
- Start art direction and prototype UI flows.

## Clarifying Questions (max 2)
1) Do you want the MVP fully offline-first (no analytics), or is anonymous analytics acceptable behind a parent gate?
2) Should Zyla’s narrative be voiced (light VO) or text-only for the MVP?
