# Christmas Game Night — Technical Specification

**Product name (UI):** The Jingle Jackpot  
**Repo:** `christmasgamenight`  
**Purpose:** Single-machine **host display** for family game nights: Christmas Cash scoring, trivia, jar guessing, name-that-tune, auction, headbands, and themed host intros. Designed to run **offline** on a laptop mirrored to a TV.

There is no server, database, or auth. All persistence is **browser local storage** plus **IndexedDB** for tune audio blobs.

---

## 1. Technology stack

| Layer | Choice |
|--------|--------|
| Build | [Vite](https://vitejs.dev/) 6 (`base: "./"` for relative asset paths) |
| App code | Vanilla ES modules (no React/Vue) |
| Styling | Global CSS (`src/style.css`) + page-specific CSS where needed |
| Fonts | `@fontsource/luckiest-guy`, `@fontsource/poppins` |
| Data | Static JS modules under `src/data/` |
| Persistence | `localStorage` (`christmasgamenight-v1`), IndexedDB (`christmasgamenight-tune-clips-v1`) |
| Audio / animation assets | `public/` (served as static files) |

**Explicit non-goals:** accounts, multi-device sync, cloud backend, real-time multiplayer networking.

---

## 2. High-level architecture

```mermaid
flowchart LR
  main[main.js] --> bootstrap[bootstrap.js]
  bootstrap --> router[router.js]
  bootstrap --> render[render.js]
  render --> pages[pages/*]
  pages --> state[state.js]
  pages --> session[session.js]
  state --> LS[(localStorage)]
  tune[tune pages] --> IDB[(IndexedDB)]
  render --> public[public/ assets]
```

### Entry and boot

1. `index.html` mounts `#app` and loads `src/main.js`.
2. `main.js` imports fonts and calls `init()` from `bootstrap.js`.
3. `bootstrap.js`:
   - Restores route: if a night is selected and players exist → `menu`, else → `players`.
   - Wires `initRouter` to trigger re-renders.
   - Runs tune-clip **migrations** (async, non-blocking).
   - Calls `renderApp()` once.

### Routing

- In-memory route object in `router.js` (not URL hash/history API).
- `setRoute(next)` updates route and notifies the render loop.
- `historyBack()` implements a **stack-less** back navigation policy per screen (e.g. games → menu, tune record → play).
- Default for `tune`: missing `step` becomes `split`.

### Rendering

- `renderApp()` in `render.js` is async and **serial** (`renderSerial`) to avoid race conditions when lazy-loading chunks.
- **Eager routes:** `home`, `players`, `menu`, `gameSettings`.
- **Lazy routes:** `hostIntro`, `gameRules`, `trivia`, `jar`, `tune`, `pictionary`, `stub`, `auction`.
- On route change, teardown hooks run for host intro, menu/game host overlays, trivia timer, jar reveal audio, auction bed audio.
- Most game screens use `ui/shell.js` (festive layout + **scoreboard** sidebar) via `bindScoreboardActions`.

### UI composition

- Pages build HTML strings and parse with `ui/dom.js` (`el`, `escapeHtml`).
- Navigation: `ui/navigation.js` (`bindBack` → `historyBack`).
- Scoreboard: `ui/scoreboard.js` — player cash, editing mode, links to players/auction.

---

## 3. Application state

### 3.1 Persisted state (`state.js`)

**Storage key:** `christmasgamenight-v1`

Top-level shape:

```ts
{
  night: 1 | 2 | null,
  nights: {
    "1": NightState,
    "2": NightState,
  },
  gameSettings: {
    "1": { jarTargetCount: number | null, auctionItems: AuctionItem[] | null },
    "2": { ... },
  },
}
```

**Economy constants:**

- `STARTING_CASH = 500`
- `REWARDS.triviaCorrect = 50`
- `REWARDS.jarPlace1/2/3 = 500 / 300 / 150`

**Per-night `NightState`** (high level): `players`, `scores`, trivia index, jar fields, tune teams/clips/points/song index, auction progress, headbands phase/round/finished.

Night **content** (trivia questions, auction catalog, tune song list) is **not** stored in localStorage; it is loaded from bundled modules `src/data/night1.js` and `src/data/night2.js`. Settings can **override** jar target count and auction item lists per night.

`resetAllData()` clears persisted state (used from UI when resetting a night).

### 3.2 Session state (`session.js`)

Ephemeral (lost on full page reload): trivia reveal/award tracking, jar animation flag, auction settlement UI, Smith/Kustanborter menu and **game intro** pending flags, cash board edit mode.

Game intros: choosing a game on the menu sets `smithGameIntroPending` or `snowmanGameIntroPending` so the elf/snowman overlay plays once when the game page mounts.

---

## 4. Routes reference

| Route `name` | Extra fields | Description |
|--------------|--------------|-------------|
| `home` | — | Pick night (Smith Sleigh-Off vs Kringle Klash) |
| `gameSettings` | — | Pre-night settings (jar count, auction items) |
| `players` | — | Roster entry for selected night |
| `menu` | — | Game grid for current night |
| `hostIntro` | `gameId` | Scripted host lines + TTS-style speech UI |
| `gameRules` | `gameId` | Manual rules panel (currently wired for trivia → continue) |
| `trivia` | — | Question flow, awards, timer |
| `jar` | — | Guess count, reveal, place winners |
| `tune` | `step`: `split` \| `play` \| `record` | Team split, gameplay, optional clip recording |
| `pictionary` | `step`: `split` \| `rules` | Team split + rules (Night 2 data present; not on menu cards yet) |
| `auction` | — | Lot flow, bids, settlement against cash |
| `stub` | `game` | Placeholder or routes `placeholder` → **headbands** UI |

Access **auction** from shell shortcut (`showAuctionButton` on menu) without listing it on the game grid.

---

## 5. Nights and content files

| Night | ID | Label | Host theme | Primary data module |
|-------|-----|--------|------------|---------------------|
| Smith Sleigh-Off | 1 | `night1.js` | Elf (Smith) | `auctionItemsSmith.js`, `tuneSongsSmith.js` |
| Kustanborter Kringle Klash | 2 | `night2.js` | Snowman | `auctionItemsKustanborter.js`, `tuneSongsKustanborter.js` |

Each `nightN.js` exports:

- `games[]` — menu cards (`id`, `name`, `icon`)
- `trivia[]` — `{ question, answer }`
- `tuneSongs` — song metadata for name-that-tune
- `auctionItems` / `auctionGiftCount`
- Optional: `triviaGameRules`, `mysteryGameRules`, `jarCandy`, `pictionaryGameRules`, `pictionaryTeamCash`

**Host scripts:** `src/data/hostScripts/` (indexed by night + game).

**Thumbnails / branding:** `src/config/nights.js` maps game ids and night buttons to PNGs in `public/`.

---

## 6. Games (behavior summary)

### Christmas Cash (global)

- Every player starts at `STARTING_CASH` when added to a night roster.
- `addCash`, `setPlayerScores`, auction wins, trivia awards, jar places, tune team points, and headbands round cash mutate `nights[night].scores`.
- Scoreboard supports manual edit mode (`session` + UI).

### Trivia

- Progress: `triviaIndex` per night.
- Session tracks which players were awarded for the current question (avoid double pay).
- Rules copy from `triviaGameRules` where defined.

### Guess the Jar

- Host sets actual count; optional `jarTargetCount` from game settings.
- Three placement winners with fixed rewards from `REWARDS`.
- Reveal animation + audio (`jarRevealAudio`).

### Name That Christmas Tune

- Flow: **split** teams → **play** (reveal notes/title, score teams) → optional **record** (capture custom piano clips).
- Song list from night data; clip metadata in night state; **audio blobs** in IndexedDB (`tuneClipStore.js`, keys `nightId-songIndex`).
- Piano playback: bundled samples (`public/piano/`), `tuneSamplePiano.js`, `tunePiano.js`, cue times in `tuneCueTimes.js`.
- Maintenance scripts: `npm run fetch-piano-samples`, `extract-tune-clips`, `rebuild-manifest-cues`.

### Auction

- Items from effective list (defaults from night data or overrides in `gameSettings`).
- `startAuction`, `advanceAuctionItem`, `applyAuctionWin`; session flag for settlement UX.
- Bed audio + gavel (`auctionBedAudio.js`, `auctionGavelAudio.js`).

### Headbands (`placeholder` game id)

- Full UI in `pages/headbands.js` via `stub` when `game === "placeholder"`.
- Round-based cash: `headbandsCash.js` (`HEADBANDS_MAX_ROUND`, per-round amounts).

### Pictionary

- Implemented in `pages/pictionary.js` (random team split, rules, payout table from night 2 config).
- **Not** currently listed in either night's `games[]` array; menu only opens it if a card with `id: "pictionary"` is added.

### Host intros (Smith / Snowman)

- Menu welcome: `menuSmithElf.js` / `menuSnowmanHost.js` on first entry to night menu.
- Per-game intro: `gameSmithElf.js` / `gameSnowmanHost.js` using lip-sync JSON + WAV from `public/audio/` (see `config/gameIntros.js`).
- Optional scripted path: `hostIntro` + `gameRules` → game (trivia path fully linked).

---

## 7. Audio and animations

- **App-level:** `appAudio.js` for shared sounds.
- **Elf:** `animations/elf-talking/` — frame sequences under `public/animations/`, audio + timing JSON in `public/audio/`.
- **Snowman:** `animations/snowman-talking/` + `public/animations/Snowman/`, `public/audio/Snowman/`.
- **Host panel (speech):** `ui/host/hostSpeech.js`, `hostMouth.js`, `elfHost.js` — caption + continue flow on `hostIntro`.

---

## 8. Project layout (source)

```
src/
  main.js, bootstrap.js, app.js
  router.js, render.js, renderLoop.js
  state.js, session.js
  config/          # nights, host, game intros
  data/            # night1/2, auction lists, tune songs, host scripts
  pages/           # one module per route (+ tune/*, jar/*)
  ui/              # shell, scoreboard, teams, host widgets, timers
  animations/      # elf + snowman talking widgets
  tune*.js         # audio engine, clips, export, migrations
public/            # images, audio, animation frames, piano samples
scripts/           # Node maintenance for piano/tune assets
data/tune-recordings/  # source material for clip extraction (see README there)
```

---

## 9. Build and run

| Command | Use |
|---------|-----|
| `npm install` | First-time deps |
| `npm run dev` | Local dev server (default port 5173) |
| `npm run build` | Output to `dist/` |
| `npm run preview` | Serve production build |

After `build`, `dist/index.html` works with relative paths for offline file open or static hosting.

---

## 10. Editing content (quick reference)

| What | Where |
|------|--------|
| Trivia Q&A | `src/data/night1.js`, `src/data/night2.js` → `trivia[]` |
| Trivia reward amount | `src/state.js` → `REWARDS.triviaCorrect` |
| Auction lots | `src/data/auctionItemsSmith.js` / `auctionItemsKustanborter.js` (or overrides via Game Settings UI) |
| Tune songs | `src/data/tuneSongsSmith.js` / `tuneSongsKustanborter.js` |
| Menu games list | Each night’s `games[]` in `night1.js` / `night2.js` |
| Host intro audio map | `src/config/gameIntros.js` |

---

## 11. Versioning and migrations

- Persisted JSON has no formal schema version field; new fields are merged via `ensureGameSettingsState()` and defaults in `loadAll()`.
- Tune clips: `bootstrap.js` runs a chain of IDB/localStorage migrations in `tuneClips.js` on startup.

---

## 12. Related docs

- **Operator README:** `README.md` (setup and run commands)
- **Piano samples:** `public/piano/README.md`
- **Tune recordings:** `data/tune-recordings/README.md`

---

*This document describes the codebase as of the last update to `TECH_SPEC.md`. If behavior and this file disagree, the code is authoritative until the spec is revised.*