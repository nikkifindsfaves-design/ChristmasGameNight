import { night1 } from "./data/night1.js";
import { night2 } from "./data/night2.js";
import {
  REWARDS,
  addCash,
  clearNightSelection,
  getNightData,
  getJarNightState,
  getState,
  getTriviaIndex,
  resetAllData,
  resetJarRound,
  setJarCount,
  setJarWinner,
  setNight,
  setPlayers,
  clearNightRoster,
  setPlayerScores,
  setTriviaIndex,
  setTuneTeams,
  getTuneTeams,
  getTuneRound,
  setTuneNotesRevealed,
  advanceTuneSong,
  addTuneTeamPoints,
  getTuneTeamPoints,
  resetTunePlaySession,
} from "./state.js";
import {
  clearTuneClip,
  getTuneClip,
  hasTuneClipAudio,
  migrateLegacyTuneClips,
  migrateTuneClipsAfterLastChristmasRemoval,
  migrateTuneClipsFixOneSlotOffset,
  recoverOrphanTuneClipsFromIdb,
  resolveTuneClip,
  setTuneClip,
} from "./tuneClips.js";
import { playTuneRound, cashForNotesPlayed, resumeTuneAudio } from "./tuneAudio.js";
import { parseNoteTokens, notesToText, applyRhythmFromHolds, freqToNoteName } from "./tuneNotes.js";
import { renderNotesToDataUrl } from "./tuneWav.js";

const NIGHTS = { 1: night1, 2: night2 };

const NIGHT_BUTTON_IMAGES = {
  1: "/The Smith Sleigh-Off@2x.png",
  2: "/The Kustanborter Kringle Klash@2x.png",
};

const GAME_THUMBNAILS = {
  trivia: "/Christmas Trivia@2x.png",
  jar: "/Guess the Jar@2x.png",
  tune: "/Name That Christmas Tune@2x.png",
  pictionary: "/Christmas Pictionary@2x.png",
  placeholder: "/Christmas Headbands@2x.png",
};

const HEADBANDS_ROUND_CASH = [
  { rounds: "1–2", amount: 500 },
  { rounds: "3–4", amount: 400 },
  { rounds: "5–6", amount: 300 },
  { rounds: "7–8", amount: 200 },
  { rounds: "9–10", amount: 100 },
];

function gameCardThumbnail(gameId) {
  return GAME_THUMBNAILS[gameId] ?? null;
}

let route = { name: "home" };
let triviaRevealed = false;
let triviaAwarded = new Set();
let jarAnimating = false;
let cashBoardEditing = false;

const SHOW_TUNE_RECORDER = true;

let tuneRecordDraftNotes = [];
/** @type {{ pressMs: number, releaseMs: number }[]} */
let tuneRecordHolds = [];
let tuneRecordSpaceDownAt = null;
let tuneRecordListening = false;
let tuneRecordSongIndex = 0;
let tuneRecordPendingClip = null;
let tuneRecordNoteText = "";
let tuneRecordNoteTextSong = -1;

function detachTuneRecordKeyHandler() {
  if (tuneRecordKeyDownHandler) {
    window.removeEventListener("keydown", tuneRecordKeyDownHandler, true);
    tuneRecordKeyDownHandler = null;
  }
  if (tuneRecordKeyUpHandler) {
    window.removeEventListener("keyup", tuneRecordKeyUpHandler, true);
    tuneRecordKeyUpHandler = null;
  }
  tuneRecordSpaceDownAt = null;
}

function stopTuneRecordListener() {
  tuneRecordListening = false;
  tuneRecordPendingClip = null;
  detachTuneRecordKeyHandler();
}

let tuneRecordKeyDownHandler = null;
let tuneRecordKeyUpHandler = null;

function parseNotesFromTextarea(text) {
  try {
    return { notes: parseNoteTokens(text), error: null };
  } catch (e) {
    return { notes: [], error: e.message };
  }
}

function rhythmCaptured() {
  return (
    tuneRecordDraftNotes.length > 0 && tuneRecordHolds.length >= tuneRecordDraftNotes.length
  );
}

function updateTuneRecordStatus(root) {
  const status = root.querySelector("[data-tune-tap-status]");
  if (!status) return;
  const target = tuneRecordDraftNotes.length;
  const done = tuneRecordHolds.length;
  if (tuneRecordSpaceDownAt != null) {
    status.innerHTML = `Hold space for note <strong>${done + 1}</strong> / ${target} — release when the note should end`;
  } else {
    status.innerHTML = `Listening… <strong>${done}</strong> / ${target} — hold space for each note, release between notes`;
  }
}

function attachTuneRecordKeyHandler(root) {
  detachTuneRecordKeyHandler();
  const sessionStart = performance.now();
  const target = tuneRecordDraftNotes.length;

  tuneRecordKeyDownHandler = (ev) => {
    if (ev.code !== "Space" || !tuneRecordListening) return;
    if (ev.repeat) return;
    ev.preventDefault();
    if (tuneRecordHolds.length >= target) return;
    if (tuneRecordSpaceDownAt != null) return;
    tuneRecordSpaceDownAt = performance.now();
    updateTuneRecordStatus(root);
  };

  tuneRecordKeyUpHandler = (ev) => {
    if (ev.code !== "Space" || !tuneRecordListening) return;
    ev.preventDefault();
    if (tuneRecordSpaceDownAt == null) return;
    const release = performance.now();
    const pressOffset = tuneRecordSpaceDownAt - sessionStart;
    const releaseOffset = release - sessionStart;
    if (releaseOffset - pressOffset < 30) return;
    tuneRecordHolds.push({ pressMs: pressOffset, releaseMs: releaseOffset });
    tuneRecordSpaceDownAt = null;
    updateTuneRecordStatus(root);
    if (tuneRecordHolds.length >= target) {
      tuneRecordListening = false;
      detachTuneRecordKeyHandler();
      tuneRecordPendingClip = null;
      render();
    }
  };

  window.addEventListener("keydown", tuneRecordKeyDownHandler, true);
  window.addEventListener("keyup", tuneRecordKeyUpHandler, true);
  updateTuneRecordStatus(root);
}

const JAR_PRIZES = {
  1: REWARDS.jarPlace1,
  2: REWARDS.jarPlace2,
  3: REWARDS.jarPlace3,
};

function nightConfig() {
  const { night } = getState();
  return night ? NIGHTS[night] : null;
}

function formatCash(n) {
  return `$${n.toLocaleString()}`;
}

function setRoute(next) {
  route = next;
  if (next.name === "tune" && !next.step) {
    route = { ...next, step: "split" };
  }
  if (next.name === "trivia") {
    triviaRevealed = false;
    triviaAwarded = new Set();
  }
  render();
}

function el(html) {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
}

const HOME_SPARKLE_COUNT = 280;

function fillHomeSparkles(shellEl) {
  const layer = shellEl.querySelector("[data-sparkle-layer]");
  if (!layer) return;
  layer.replaceChildren();
  for (let i = 0; i < HOME_SPARKLE_COUNT; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-dot";
    const big = Math.random() < 0.18;
    const size = big ? 10 + Math.random() * 14 : 5 + Math.random() * 9;
    if (big) dot.classList.add("sparkle-dot--big");
    if (Math.random() < 0.45) dot.classList.add("sparkle-dot--gold");
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.animationDelay = `${Math.random() * 1.1}s`;
    dot.style.animationDuration = `${0.35 + Math.random() * 0.45}s`;
    layer.appendChild(dot);
  }
}

function jarPlacePickersHtml(players, winners) {
  const places = [
    { id: 1, label: "1st place", prize: JAR_PRIZES[1] },
    { id: 2, label: "2nd place", prize: JAR_PRIZES[2] },
    { id: 3, label: "3rd place", prize: JAR_PRIZES[3] },
  ];
  const taken = new Set([1, 2, 3].map((p) => winners[p]).filter(Boolean));
  return `
    <div class="jar-picks">
      <p class="jar-picks__title">Closest guesses</p>
      ${places
        .map(({ id, label, prize }) => {
          const current = winners[id] ?? "";
          const options = players
            .filter((name) => name === current || !taken.has(name))
            .map((name) => {
              const selected = name === current ? "selected" : "";
              return `<option value="${escapeHtml(name)}" ${selected}>${escapeHtml(name)}</option>`;
            })
            .join("");
          return `
        <label class="jar-pick">
          <span class="jar-pick__label">${label} <span class="jar-pick__prize">+${formatCash(prize)}</span></span>
          <select class="jar-pick__select" data-jar-place="${id}">
            <option value="">— pick —</option>
            ${options}
          </select>
        </label>`;
        })
        .join("")}
    </div>`;
}

function tuneTeamScoreboardBody(teams, scores, { scoring = false, notesRevealed = 0, prize = 0 } = {}) {
  const section = (title, names, mod, teamNum) => {
    const rows =
      names.length > 0
        ? names
            .map(
              (name) => `
      <li class="score-row">
        <span class="score-row__name">${escapeHtml(name)}</span>
        <span class="score-row__cash">${formatCash(scores[name] ?? 0)}</span>
      </li>`
            )
            .join("")
        : `<li class="score-row score-row--empty"><span class="muted">No players</span></li>`;
    const award =
      scoring && names.length
        ? `<button type="button" class="btn btn--primary tune-sb-win" data-action="tune-win" data-team="${teamNum}" ${
            notesRevealed < 1 ? "disabled" : ""
          }>
            Got it${notesRevealed ? ` (+${formatCash(prize)} each)` : ""}
          </button>`
        : "";
    return `
      <div class="tune-sb-team tune-sb-team--${mod}">
        <p class="tune-sb-team__title">${title}</p>
        <ol class="score-list score-list--tune">${rows}</ol>
        ${award}
      </div>`;
  };
  const hint = scoring
    ? `<p class="tune-sb-hint muted">${
        notesRevealed > 0 ? "Tap the team that named the tune." : "Play notes first, then award the winner."
      }</p>`
    : "";
  return `${hint}${section("Team 1", teams.team1, "one", 1)}${section("Team 2", teams.team2, "two", 2)}`;
}

function scoreboardCashEditHeadActions(triviaScoring) {
  if (triviaScoring) {
    return `<button type="button" class="scoreboard__done" data-action="trivia-next" aria-label="Next question" title="Next question"><span aria-hidden="true">✓</span></button>`;
  }
  if (cashBoardEditing) {
    return `<button type="button" class="scoreboard__done" data-action="save-cash" aria-label="Save amounts" title="Save amounts"><span aria-hidden="true">✓</span></button>`;
  }
  return `<button type="button" class="scoreboard__edit" data-action="edit-cash" aria-label="Edit Christmas Cash" title="Edit Christmas Cash"><span aria-hidden="true">✏️</span></button>`;
}

function scoreboardCashEditRows(scores, players) {
  return [...players]
    .sort((a, b) => (scores[b] ?? 0) - (scores[a] ?? 0))
    .map(
      (name) => `
      <li class="score-row score-row--cash-edit">
        <span class="score-row__name">${escapeHtml(name)}</span>
        <input
          type="number"
          class="input score-row__cash-input"
          min="0"
          step="1"
          data-cash-for="${escapeHtml(name)}"
          value="${scores[name] ?? 0}"
        />
      </li>`
    )
    .join("");
}

function scoreboardHtml({
  triviaScoring = false,
  triviaAwardedNames = null,
  jarScoring = false,
  jarWinners = null,
  tuneTeamBoard = false,
  tuneScoring = false,
} = {}) {
  const data = getNightData();
  const awarded = triviaAwardedNames ?? new Set();
  const headAction = scoreboardCashEditHeadActions(triviaScoring);
  const headAside = headAction
    ? `<div class="scoreboard__actions">${headAction}</div>`
    : "";

  if (!data?.players?.length && !cashBoardEditing) {
    return `<aside class="scoreboard scoreboard--empty"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div><p class="muted">No players yet.</p></aside>`;
  }

  if (cashBoardEditing && data?.players?.length) {
    const footer = `
      <div class="scoreboard__edit-footer">
        <button type="button" class="btn btn--ghost btn--compact" data-action="edit-player-names">Edit names</button>
        <button type="button" class="btn btn--ghost btn--compact scoreboard__clear-all" data-action="clear-all">Clear all</button>
      </div>`;
    const rows = scoreboardCashEditRows(data.scores, data.players);
    const asideClass = tuneTeamBoard ? "scoreboard scoreboard--tune-teams scoreboard--editing" : "scoreboard scoreboard--editing";
    return `<aside class="${asideClass}"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div><ol class="score-list">${rows}</ol>${footer}</aside>`;
  }

  if (tuneTeamBoard) {
    const { night } = getState();
    const teams = getTuneTeams(night);
    const round = getTuneRound(night);
    const notesRevealed = round.notesRevealed;
    const prize = notesRevealed > 0 ? cashForNotesPlayed(notesRevealed) : 0;
    return `<aside class="scoreboard scoreboard--tune-teams">
      <div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div>
      ${tuneTeamScoreboardBody(teams, data.scores, {
        scoring: tuneScoring,
        notesRevealed,
        prize,
      })}
    </aside>`;
  }

  const jarPickers =
    jarScoring && jarWinners && !cashBoardEditing
      ? jarPlacePickersHtml(data.players, jarWinners)
      : "";
  const rows = [...data.players]
    .sort((a, b) => (data.scores[b] ?? 0) - (data.scores[a] ?? 0))
    .map((name) => {
      if (triviaScoring) {
        const checked = awarded.has(name);
        return `
      <li class="score-row score-row--pick">
        <label class="score-row__pick">
          <input type="checkbox" class="score-row__check" data-player="${escapeHtml(name)}" ${checked ? "checked" : ""} />
          <span class="score-row__name">${escapeHtml(name)}</span>
        </label>
        <span class="score-row__cash">${formatCash(data.scores[name] ?? 0)}</span>
      </li>`;
      }
      return `
      <li class="score-row">
        <span class="score-row__name">${escapeHtml(name)}</span>
        <span class="score-row__cash">${formatCash(data.scores[name] ?? 0)}</span>
      </li>`;
    })
    .join("");
  return `<aside class="scoreboard"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div>${jarPickers}<ol class="score-list">${rows}</ol></aside>`;
}

function bindScoreboardActions(root) {
  const { night } = getState();
  if (!night) return;

  root.querySelector("[data-action=edit-cash]")?.addEventListener("click", () => {
    const data = getNightData();
    if (!data?.players?.length) {
      setRoute({ name: "players" });
      return;
    }
    cashBoardEditing = true;
    render();
  });

  root.querySelector("[data-action=save-cash]")?.addEventListener("click", () => {
    const amounts = {};
    root.querySelectorAll("[data-cash-for]").forEach((input) => {
      amounts[input.dataset.cashFor] = input.value;
    });
    setPlayerScores(night, amounts);
    cashBoardEditing = false;
    render();
  });

  root.querySelector("[data-action=clear-all]")?.addEventListener("click", () => {
    if (!confirm("Clear all players and amounts for this night?")) return;
    clearNightRoster(night);
    cashBoardEditing = false;
    render();
  });

  root.querySelector("[data-action=edit-player-names]")?.addEventListener("click", () => {
    cashBoardEditing = false;
    setRoute({ name: "players" });
  });
}

function escapeHtml(text) {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function festiveFxHtml() {
  return `
      <div class="home-fx" aria-hidden="true">
        <div class="home-snow"></div>
        <div class="home-sparkle-layer" data-sparkle-layer></div>
      </div>`;
}

function shell(
  title,
  bodyHtml,
  {
    showBack = true,
    backLabel = "Back",
    variant = "festive",
    layoutClass = "",
    hideTopbar = false,
    showHomeButton = false,
    scoreboardOptions = {},
  } = {}
) {
  const cfg = nightConfig();
  const subtitle = cfg ? cfg.label : "";
  if (variant === "home") {
    return `
    <div class="shell shell--home">
      ${festiveFxHtml()}
      <div class="home-stage">
        <header class="home-hero">
          <div class="home-hero__title-wrap">
            <h1 class="home-hero__title">The Jingle Jackpot</h1>
          </div>
        </header>
        <main class="main--home">${bodyHtml}</main>
      </div>
    </div>
  `;
  }
  // Every screen except home uses the snow + sparkle festive shell (default).
  const festive = variant !== "home";
  return `
    <div class="shell${festive ? " shell--home shell--festive-page" : ""}">
      ${festive ? festiveFxHtml() : ""}
      <div class="${festive ? "festive-page-inner" : ""}">
      ${festive && showHomeButton ? `<button type="button" class="festive-home btn btn--ghost" data-action="go-home">Home</button>` : ""}
      ${
        hideTopbar
          ? ""
          : `
      <header class="topbar">
        <div class="topbar__titles">
          <h1 class="brand">${escapeHtml(title)}</h1>
          ${subtitle ? `<p class="topbar__night">${escapeHtml(subtitle)}</p>` : ""}
        </div>
        ${showBack ? `<button type="button" class="btn btn--ghost" data-action="back">${escapeHtml(backLabel)}</button>` : ""}
      </header>`
      }
      <div class="layout${layoutClass ? ` ${layoutClass}` : ""}">
        <main class="main">${bodyHtml}</main>
        ${
          getState().night
            ? scoreboardHtml({
                ...scoreboardOptions,
              })
            : ""
        }
      </div>
      </div>
    </div>
  `;
}

function decorateFestiveShell(root) {
  fillHomeSparkles(root);
  bindGoHome(root);
}

function bindGoHome(root) {
  root.querySelector("[data-action=go-home]")?.addEventListener("click", () => {
    clearNightSelection();
    setRoute({ name: "home" });
  });
}

function renderHome() {
  const root = el(`
    ${shell(
      "",
      `
      <div class="home-menu">
        <p class="home-pick">Choose tonight's family showdown</p>
        <div class="night-btns">
          <button type="button" class="night-btn" data-night="1">
            <img
              class="night-btn__img"
              src="${encodeURI(NIGHT_BUTTON_IMAGES[1])}"
              alt="${escapeHtml(night1.label)}"
            />
          </button>
          <button type="button" class="night-btn" data-night="2">
            <img
              class="night-btn__img"
              src="${encodeURI(NIGHT_BUTTON_IMAGES[2])}"
              alt="${escapeHtml(night2.label)}"
            />
          </button>
        </div>
        <p class="footer-note footer-note--home"><button type="button" class="link-btn" data-action="reset-all">Reset all saved data</button></p>
      </div>
      `,
      { showBack: false, variant: "home" }
    )}
  `);
  root.querySelectorAll("[data-night]").forEach((btn) => {
    btn.addEventListener("click", () => {
      setNight(Number(btn.dataset.night));
      const data = getNightData();
      if (!data.players.length) setRoute({ name: "players" });
      else setRoute({ name: "menu" });
    });
  });
  root.querySelector("[data-action=reset-all]")?.addEventListener("click", () => {
    if (confirm("Clear all player names, scores, and progress for both nights? Your recorded tunes are kept.")) {
      resetAllData();
      setRoute({ name: "home" });
    }
  });
  return root;
}

function parsePlayerNamesFromText(text) {
  const unique = [];
  const seen = new Set();
  for (const raw of text.split(/\r?\n/)) {
    const n = raw.trim();
    if (!n) continue;
    const key = n.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(n);
  }
  return unique;
}

function renderPlayers() {
  const data = getNightData();
  const { night } = getState();
  const fromMenu = Boolean(night);
  const lines = data.players.length ? data.players.join("\n") : "";
  const root = el(`
    ${shell(
      "Player names",
      `
      <p class="lede">One name per line. Use the ✏️ on <strong>Christmas Cash</strong> to edit amounts.</p>
      <label class="field">
        <span class="field__label">Players</span>
        <textarea class="textarea" rows="12" data-players-input placeholder="Alex&#10;Jamie&#10;...">${escapeHtml(lines)}</textarea>
      </label>
      <div class="actions">
        <button type="button" class="btn btn--primary" data-action="save-players">${fromMenu ? "Save" : "Save & continue"}</button>
      </div>
      `,
      {
        showBack: fromMenu,
        backLabel: "Game menu",
      }
    )}
  `);

  root.querySelector("[data-action=save-players]").addEventListener("click", () => {
    const text = root.querySelector("[data-players-input]").value;
    const unique = parsePlayerNamesFromText(text);
    if (!unique.length) {
      alert("Add at least one player name.");
      return;
    }
    setPlayers(night, unique);
    setRoute({ name: "menu" });
  });

  bindBack(root, () => {
    if (fromMenu) setRoute({ name: "menu" });
    else historyBack();
  });
  return root;
}

function renderMenu() {
  const cfg = nightConfig();
  const root = el(`
    ${shell(
      "",
      `
      <div class="card-grid card-grid--menu">
        ${cfg.games
          .map((g) => {
            const thumb = gameCardThumbnail(g.id);
            if (thumb) {
              return `
          <button type="button" class="card card--game card--game-has-thumb" data-game="${g.id}">
            <img
              class="card__thumb"
              src="${escapeHtml(encodeURI(thumb))}"
              alt="${escapeHtml(g.name)}"
              loading="lazy"
              decoding="async"
            />
          </button>`;
            }
            return `
          <button type="button" class="card card--game" data-game="${g.id}">
            <span class="card__icon">${g.icon}</span>
            <span class="card__title">${escapeHtml(g.name)}</span>
          </button>`;
          })
          .join("")}
      </div>
      `,
      {
        showBack: false,
        layoutClass: "layout--games",
        hideTopbar: true,
        showHomeButton: true,
      }
    )}
  `);
  root.querySelectorAll("[data-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.game;
      if (id === "trivia") setRoute({ name: "trivia" });
      else if (id === "jar") setRoute({ name: "jar" });
      else if (id === "tune") setRoute({ name: "tune" });
      else if (id === "pictionary") setRoute({ name: "pictionary", step: "split" });
      else setRoute({ name: "stub", game: "placeholder" });
    });
  });
  return root;
}

function renderTrivia() {
  const cfg = nightConfig();
  const { night } = getState();
  const data = getNightData();
  const index = getTriviaIndex(night);
  const questions = cfg.trivia;
  const q = questions[index];
  const isLast = index >= questions.length - 1;

  const root = el(`
    ${shell(
      "Christmas Trivia",
      `
      <div class="trivia-meta">
        <span class="pill">Question ${index + 1} of ${questions.length}</span>
        <span class="pill pill--cash">+${formatCash(REWARDS.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus">
        <h2 class="trivia-q">${escapeHtml(q.question)}</h2>
        ${
          triviaRevealed
            ? `<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${escapeHtml(q.answer)}</p></div>`
            : `<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>`
        }
      </section>
      `,
      {
        backLabel: "Game menu",
        layoutClass: "layout--trivia",
        scoreboardOptions: triviaRevealed
          ? { triviaScoring: true, triviaAwardedNames: triviaAwarded }
          : {},
      }
    )}
  `);

  root.querySelector("[data-action=reveal]")?.addEventListener("click", () => {
    triviaRevealed = true;
    render();
  });

  root.querySelectorAll(".score-row__check").forEach((input) => {
    input.addEventListener("change", () => {
      const name = input.dataset.player;
      if (input.checked) {
        if (!triviaAwarded.has(name)) {
          addCash(night, name, REWARDS.triviaCorrect);
          triviaAwarded.add(name);
        }
      } else if (triviaAwarded.has(name)) {
        addCash(night, name, -REWARDS.triviaCorrect);
        triviaAwarded.delete(name);
      }
      render();
    });
  });

  root.querySelector("[data-action=trivia-next]")?.addEventListener("click", () => {
    if (isLast) {
      setRoute({ name: "menu" });
      return;
    }
    setTriviaIndex(night, index + 1);
    triviaRevealed = false;
    triviaAwarded = new Set();
    render();
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}

function rollJarCount() {
  return 95 + Math.floor(Math.random() * 306);
}

function getJarCandyKind() {
  return nightConfig()?.jarCandy === "kisses" ? "kisses" : "mms";
}

function jarCandyCountLabel(kind) {
  return kind === "kisses"
    ? "Hershey&apos;s Kisses in the jar"
    : "M&amp;Ms in the jar";
}

function randomMmVariant() {
  return Math.random() < 0.5 ? "jar-mm--red" : "jar-mm--green";
}

function createMmElement(sizePx) {
  const piece = document.createElement("span");
  const size = sizePx ?? 12 + Math.floor(Math.random() * 5);
  piece.className = `jar-mm ${randomMmVariant()}`;
  piece.style.width = `${size}px`;
  piece.style.height = `${size}px`;
  piece.style.setProperty("--mm-size", `${size}px`);
  return piece;
}

function randomKissVariant() {
  return Math.random() < 0.5 ? "jar-kiss--red" : "jar-kiss--green";
}

function createKissElement(widthPx) {
  const piece = document.createElement("span");
  const w = widthPx ?? 11 + Math.floor(Math.random() * 4);
  const h = Math.round(w * 1.32);
  piece.className = `jar-kiss ${randomKissVariant()}`;
  piece.style.width = `${w}px`;
  piece.style.height = `${h}px`;
  piece.style.setProperty("--kiss-w", `${w}px`);
  const foil = document.createElement("span");
  foil.className = "jar-kiss__foil";
  foil.setAttribute("aria-hidden", "true");
  piece.appendChild(foil);
  return piece;
}

function createJarCandyElement(kind, sizePx) {
  return kind === "kisses" ? createKissElement(sizePx) : createMmElement(sizePx);
}

function candyHeapRotation(kind) {
  return kind === "kisses"
    ? `${Math.random() * 56 - 28}deg`
    : `${Math.random() * 360}deg`;
}

function placeCandyInHeap(heapEl, kind, leftPct, bottomPct, sizePx) {
  const piece = createJarCandyElement(kind, sizePx);
  piece.style.left = `${leftPct}%`;
  piece.style.bottom = `${bottomPct}%`;
  piece.style.transform = `rotate(${candyHeapRotation(kind)})`;
  heapEl.appendChild(piece);
  return piece;
}

function populateJarHeap(heapEl, fullness = 1, kind = "mms") {
  if (!heapEl) return;
  heapEl.replaceChildren();
  if (fullness <= 0.02) return;

  const cols = kind === "kisses" ? 11 : 13;
  const totalRows = 26;
  const activeRows = Math.max(1, Math.ceil(totalRows * Math.min(1, fullness)));
  const baseSize = kind === "kisses" ? 10 : 11;

  for (let row = 0; row < activeRows; row++) {
    const stagger = row % 2 === 0 ? 0 : kind === "kisses" ? 4.2 : 3.4;
    for (let col = 0; col < cols; col++) {
      const left = 6 + stagger + (col / (cols - 1)) * 78 + (Math.random() - 0.5) * 2.2;
      if (left < 5 || left > 93) continue;
      const bottom = 3 + (row / (totalRows - 1)) * 84;
      placeCandyInHeap(heapEl, kind, left, bottom, baseSize + (row % 3));
    }
  }

  if (fullness >= 0.55) {
    const topCount = Math.floor(85 * fullness);
    for (let i = 0; i < topCount; i++) {
      const taper = 18 + Math.random() * 62;
      placeCandyInHeap(
        heapEl,
        kind,
        taper,
        66 + Math.random() * 22,
        baseSize + Math.floor(Math.random() * 4)
      );
    }
  }

  if (fullness >= 0.98) {
    for (let i = 0; i < 38; i++) {
      placeCandyInHeap(
        heapEl,
        kind,
        22 + Math.random() * 54,
        84 + Math.random() * 10,
        baseSize + Math.floor(Math.random() * 3)
      );
    }
  }
}

function applyJarPlacePick(nightId, place, newName) {
  const { winners } = getJarNightState(nightId);
  const prize = JAR_PRIZES[place];
  const prev = winners[place];
  if (prev && prev !== newName) {
    addCash(nightId, prev, -prize);
  }
  if (newName) {
    for (const other of [1, 2, 3]) {
      if (other !== place && winners[other] === newName) {
        setJarWinner(nightId, other, null);
        addCash(nightId, newName, -JAR_PRIZES[other]);
      }
    }
    if (prev !== newName) addCash(nightId, newName, prize);
    setJarWinner(nightId, place, newName);
  } else {
    setJarWinner(nightId, place, null);
  }
}

function runJarRevealAnimation(root, targetCount, candyKind, onComplete) {
  const counterEl = root.querySelector("[data-jar-counter]");
  const heapEl = root.querySelector("[data-jar-heap]");
  const rainEl = root.querySelector("[data-jar-rain]");
  const scene = root.querySelector(".jar-scene");
  const btn = root.querySelector("[data-action=jar-reveal]");
  if (!counterEl || !heapEl || !rainEl) return;

  jarAnimating = true;
  scene?.classList.add("jar-scene--filling");
  btn?.setAttribute("disabled", "disabled");
  heapEl.replaceChildren();

  const duration = 4000;
  const start = performance.now();
  let spawnTimer = 0;
  const spawnInterval = candyKind === "kisses" ? 52 : 46;
  let fillLevel = 0;
  let lastPackedLevel = 0;

  function spawnCandy() {
    const dot = createJarCandyElement(candyKind, candyKind === "kisses" ? 12 : 14);
    dot.classList.add("jar-candy");
    if (candyKind === "kisses") dot.classList.add("jar-candy--kiss");
    dot.style.left = `${12 + Math.random() * 76}%`;
    dot.style.animationDuration = `${0.5 + Math.random() * 0.4}s`;
    dot.style.animationDelay = `${Math.random() * 0.06}s`;
    rainEl.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }

  function frame(now) {
    const elapsed = now - start;
    const t = Math.min(1, elapsed / duration);

    fillLevel = t < 0.94 ? (t / 0.94) ** 0.92 : 1;

    if (elapsed - spawnTimer >= spawnInterval) {
      spawnTimer = elapsed;
      if (t < 0.9) spawnCandy();
    }

    if (heapEl && fillLevel - lastPackedLevel >= 0.08) {
      lastPackedLevel = fillLevel;
      populateJarHeap(heapEl, fillLevel, candyKind);
    }

    if (t < 0.82) {
      counterEl.textContent = String(40 + Math.floor(Math.random() * 320));
      counterEl.classList.add("jar-counter--spin");
    } else {
      const settle = (t - 0.82) / 0.18;
      if (settle < 1) {
        counterEl.textContent = String(
          Math.floor(targetCount * settle + (1 - settle) * (targetCount * 0.4 + Math.random() * 80))
        );
      } else {
        counterEl.textContent = String(targetCount);
        counterEl.classList.remove("jar-counter--spin");
      }
    }

    if (t < 1) {
      requestAnimationFrame(frame);
    } else {
      counterEl.textContent = String(targetCount);
      counterEl.classList.remove("jar-counter--spin");
      populateJarHeap(heapEl, 1, candyKind);
      scene?.classList.remove("jar-scene--filling");
      scene?.classList.add("jar-scene--done");
      jarAnimating = false;
      onComplete();
    }
  }

  requestAnimationFrame(frame);
}

function bindJarScoring(root) {
  const { night } = getState();
  root.querySelectorAll("[data-jar-place]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const place = Number(sel.dataset.jarPlace);
      const name = sel.value.trim() || null;
      applyJarPlacePick(night, place, name);
      render();
    });
  });
}

function renderJar() {
  const { night } = getState();
  const jar = getJarNightState(night);
  const candyKind = getJarCandyKind();
  const revealed = jar.revealed && jar.count != null;
  const countDisplay = revealed || jarAnimating ? (jar.count ?? "—") : "???";

  const root = el(`
    ${shell(
      "Guess the Jar",
      `
      <div class="jar-game">
        <div class="jar-scene jar-scene--${candyKind}${revealed ? " jar-scene--done" : ""}" data-jar-candy="${candyKind}">
          <div class="jar-counter jar-counter--hero${jarAnimating ? " jar-counter--spin" : ""}" data-jar-counter aria-live="polite">${escapeHtml(String(countDisplay))}</div>
          <p class="jar-counter-label">${jarCandyCountLabel(candyKind)}</p>
          <div class="jar-stage">
            <div class="jar-rain" data-jar-rain aria-hidden="true"></div>
            <figure class="jar-vessel">
              <div class="jar-glass">
                <div class="jar-heap" data-jar-heap aria-hidden="true"></div>
                <svg class="jar-silhouette" viewBox="0 0 200 254" aria-hidden="true" focusable="false">
                  <defs>
                    <clipPath id="jar-interior-clip" clipPathUnits="objectBoundingBox">
                      <path
                        transform="scale(0.005 0.003937)"
                        d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                      />
                    </clipPath>
                    <linearGradient id="jar-body-glass" x1="0.2" y1="0" x2="0.85" y2="1">
                      <stop offset="0%" stop-color="rgba(255,255,255,0.22)" />
                      <stop offset="55%" stop-color="rgba(210,235,255,0.1)" />
                      <stop offset="100%" stop-color="rgba(160,205,225,0.06)" />
                    </linearGradient>
                  </defs>
                  <path
                    class="jar-silhouette__glass"
                    d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                    fill="url(#jar-body-glass)"
                  />
                  <path
                    class="jar-silhouette__rim"
                    d="M 78 20 H 122 Q 128 20 130 27 V 32 H 70 V 27 Q 72 20 78 20 Z"
                    fill="rgba(255,255,255,0.1)"
                  />
                  <path
                    class="jar-silhouette__threads"
                    d="M 74 33 H 126"
                    fill="none"
                  />
                </svg>
                <div class="jar-lid" aria-hidden="true">
                  <span class="jar-lid__ridge" aria-hidden="true"></span>
                </div>
              </div>
            </figure>
          </div>
          ${
            revealed
              ? `<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>`
              : `<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${jarAnimating ? "disabled" : ""}>How many?</button>`
          }
        </div>
      </div>
      `,
      {
        backLabel: "Game menu",
        layoutClass: "layout--jar",
        scoreboardOptions: revealed
          ? { jarScoring: true, jarWinners: jar.winners }
          : {},
      }
    )}
  `);

  if (revealed && !jarAnimating) {
    populateJarHeap(root.querySelector("[data-jar-heap]"), 1, candyKind);
  }

  root.querySelector("[data-action=jar-reveal]")?.addEventListener("click", () => {
    if (jarAnimating) return;
    const target = rollJarCount();
    jarAnimating = true;
    const counterEl = root.querySelector("[data-jar-counter]");
    if (counterEl) counterEl.textContent = "···";
    runJarRevealAnimation(root, target, candyKind, () => {
      setJarCount(night, target);
      render();
    });
  });

  root.querySelector("[data-action=jar-reset]")?.addEventListener("click", () => {
    if (!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores.")) return;
    const { winners } = getJarNightState(night);
    for (const place of [1, 2, 3]) {
      const name = winners[place];
      if (name) addCash(night, name, -JAR_PRIZES[place]);
    }
    resetJarRound(night);
    jarAnimating = false;
    render();
  });

  if (revealed) bindJarScoring(root);

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}

function shufflePlayers(names) {
  const list = [...names];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

function splitPlayersIntoTwoTeams(players) {
  const shuffled = shufflePlayers(players);
  const cut = Math.ceil(shuffled.length / 2);
  return {
    team1: shuffled.slice(0, cut),
    team2: shuffled.slice(cut),
  };
}

function tuneTeamsHtml(teams) {
  const block = (title, names, mod) => `
    <article class="tune-team tune-team--${mod}">
      <h3 class="tune-team__title">${title}</h3>
      <p class="tune-team__count">${names.length} player${names.length === 1 ? "" : "s"}</p>
      <ul class="tune-team__list">
        ${names.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
      </ul>
    </article>`;
  return `
    <div class="tune-teams">
      ${block("Team 1", teams.team1, "one")}
      ${block("Team 2", teams.team2, "two")}
    </div>`;
}

function tuneSongsList() {
  return nightConfig()?.tuneSongs ?? [];
}

function tuneWinnerSummary(night) {
  const pts = getTuneTeamPoints(night);
  const t1 = pts.team1;
  const t2 = pts.team2;
  if (t1 > t2) {
    return {
      headline: "Team 1 wins!",
      detail: `Team 1 ${formatCash(t1)} · Team 2 ${formatCash(t2)} from this game`,
    };
  }
  if (t2 > t1) {
    return {
      headline: "Team 2 wins!",
      detail: `Team 1 ${formatCash(t1)} · Team 2 ${formatCash(t2)} from this game`,
    };
  }
  return {
    headline: "It's a tie!",
    detail: `Each team earned ${formatCash(t1)} from this game`,
  };
}

function renderTunePlay() {
  const { night } = getState();
  const teams = getTuneTeams(night);
  const songs = tuneSongsList();
  const round = getTuneRound(night);
  const allDone = songs.length === 0 || round.songIndex >= songs.length;
  const songIndex = allDone ? 0 : round.songIndex;
  const song = allDone ? null : songs[songIndex];
  const notesRevealed = round.notesRevealed;
  const prize = notesRevealed > 0 ? cashForNotesPlayed(notesRevealed) : "—";

  const winner = allDone ? tuneWinnerSummary(night) : null;

  const body = allDone
    ? `
      <section class="panel tune-play tune-play--done">
        <h2 class="panel__title">Name That Tune — complete!</h2>
        <p class="tune-winner__headline">${escapeHtml(winner.headline)}</p>
        <p class="lede tune-winner__detail">${escapeHtml(winner.detail)}</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-menu">Game menu</button>
      </section>`
    : `
      <section class="panel tune-play tune-play--active">
        <div class="tune-play__meta">
          <span class="pill">Song ${songIndex + 1} of ${songs.length}</span>
          <span class="pill pill--cash">Notes played: ${notesRevealed}</span>
          <span class="pill pill--cash">Prize: ${notesRevealed ? formatCash(prize) : "—"} each</span>
        </div>
        <div class="tune-hint">
          <span class="tune-hint__label">Hint</span>
          <p class="tune-hint__text">${escapeHtml(song.hint)}</p>
        </div>
        <div class="tune-play__controls panel tune-play__panel">
          <label class="field tune-field">
            <span class="field__label">Notes to play (1–10)</span>
            <div class="tune-play__row">
              <input
                type="number"
                class="input tune-input"
                min="1"
                max="10"
                value="${notesRevealed || 1}"
                data-tune-count
              />
              <button type="button" class="btn btn--primary" data-action="tune-play">Play</button>
            </div>
          </label>
          <div class="tune-play__row tune-play__extras">
            <button type="button" class="btn btn--secondary" data-action="tune-plus" ${notesRevealed >= 10 ? "disabled" : ""}>
              +1 note
            </button>
            <button type="button" class="btn btn--ghost" data-action="tune-replay" ${notesRevealed < 1 ? "disabled" : ""}>
              Replay notes
            </button>
          </div>
          <p class="muted tune-play__help">After a wrong guess, tap <strong>+1 note</strong> for the other team, then replay if needed. Award the winner on the <strong>Christmas Cash</strong> panel.</p>
        </div>
        <div class="tune-skip">
          <button type="button" class="btn btn--ghost" data-action="tune-skip">Skip song (no points)</button>
        </div>
        <p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-go">Record piano clips</button>
        </p>
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`;

  const root = el(`
    ${shell("Name That Tune", body, {
      backLabel: "Game menu",
      layoutClass: "layout--tune",
      scoreboardOptions: { tuneTeamBoard: true, tuneScoring: !allDone },
    })}
  `);

  const currentSong = song;
  const playCount = () => {
    const input = root.querySelector("[data-tune-count]");
    const raw = Number(input?.value);
    if (!Number.isFinite(raw)) return 0;
    return Math.max(1, Math.min(10, Math.floor(raw)));
  };

  const playTuneNotesOnce = async (count, opts) => {
    void resumeTuneAudio();
    const clip = await resolveTuneClip(night, songIndex);
    await playTuneRound(clip, currentSong.notes, count, opts);
  };

  root.querySelector("[data-action=tune-play]")?.addEventListener("click", async () => {
    if (!currentSong) return;
    const btn = root.querySelector("[data-action=tune-play]");
    if (btn?.disabled) return;
    const n = playCount();
    setTuneNotesRevealed(night, n);
    if (btn) btn.disabled = true;
    try {
      await playTuneNotesOnce(n);
    } finally {
      if (btn) btn.disabled = false;
      render();
    }
  });

  root.querySelector("[data-action=tune-plus]")?.addEventListener("click", async () => {
    if (!currentSong) return;
    const next = Math.min(10, notesRevealed + 1 || 1);
    setTuneNotesRevealed(night, next);
    const input = root.querySelector("[data-tune-count]");
    if (input) input.value = String(next);
    await playTuneNotesOnce(next, { onlyLatest: true });
    render();
  });

  root.querySelector("[data-action=tune-replay]")?.addEventListener("click", async () => {
    if (!currentSong || notesRevealed < 1) return;
    await playTuneNotesOnce(notesRevealed);
  });

  root.querySelector("[data-action=tune-record-go]")?.addEventListener("click", () => {
    tuneRecordSongIndex = songIndex;
    tuneRecordDraftNotes = [];
    tuneRecordHolds = [];
    tuneRecordPendingClip = null;
    tuneRecordListening = false;
    tuneRecordNoteText = "";
    tuneRecordNoteTextSong = -1;
    setRoute({ name: "tune", step: "record" });
  });

  const awardTuneWin = (team) => {
    if (!currentSong) return;
    const notesPlayed = getTuneRound(night).notesRevealed;
    if (notesPlayed < 1) return;
    const amount = cashForNotesPlayed(notesPlayed);
    if (amount < 1) return;
    const roster = team === 1 ? teams.team1 : teams.team2;
    if (!roster.length) return;
    for (const name of roster) addCash(night, name, amount);
    addTuneTeamPoints(night, team, amount, roster.length);
    advanceTuneSong(night);
    render();
  };

  root.querySelectorAll("[data-action=tune-win]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      if (btn.disabled) return;
      awardTuneWin(Number(btn.dataset.team));
    });
  });

  root.querySelector("[data-action=tune-skip]")?.addEventListener("click", () => {
    advanceTuneSong(night);
    render();
  });

  root.querySelector("[data-action=tune-menu]")?.addEventListener("click", () => {
    setRoute({ name: "menu" });
  });

  root.querySelector("[data-action=tune-teams]")?.addEventListener("click", () => {
    setRoute({ name: "tune", step: "split" });
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}

function renderTuneRecord() {
  detachTuneRecordKeyHandler();
  const { night } = getState();
  const songs = tuneSongsList();
  const idx = Math.min(Math.max(0, tuneRecordSongIndex), Math.max(0, songs.length - 1));
  const song = songs[idx];
  const saved = getTuneClip(night, idx);

  const defaultNotes = saved?.notes?.length
    ? notesToText(saved.notes)
    : song?.notes?.length
      ? song.notes.map((n) => freqToNoteName(n.freq)).join(" ")
      : "";

  if (tuneRecordNoteTextSong !== idx) {
    tuneRecordNoteText = "";
    tuneRecordNoteTextSong = idx;
  }
  if (!tuneRecordNoteText.trim() && defaultNotes) {
    tuneRecordNoteText = defaultNotes;
  }

  const parsedForUi = parseNotesFromTextarea(tuneRecordNoteText);
  if (!parsedForUi.error && parsedForUi.notes.length) {
    tuneRecordDraftNotes = parsedForUi.notes.slice(0, 10);
  }

  const tapTarget = tuneRecordDraftNotes.length;
  const notesFieldError = parsedForUi.error;
  const captured = rhythmCaptured();
  const tapStatus = tuneRecordListening
    ? `Listening… <strong>${tuneRecordHolds.length}</strong> / ${tapTarget} (hold space each note)`
    : captured
      ? tuneRecordPendingClip
        ? "Preview ready — tap <strong>Save clip</strong> when it sounds right."
        : "Rhythm captured — <strong>Preview</strong> (optional), then <strong>Save clip</strong>."
      : notesFieldError
        ? `Fix notes: ${escapeHtml(notesFieldError)} (use names like E4, F#4, Bb3)`
      : tapTarget
        ? `Type your notes, then <strong>Start tapping</strong>: hold space for each note (${tapTarget} total), release between notes.`
        : "Enter note names above (e.g. E4 G4 C5), up to 10 notes.";

  const body = `
    <section class="panel tune-record">
      <h2 class="panel__title">Record song clips (temp)</h2>
      <p class="lede">Type the notes, hold space for how long each note lasts, release between notes, preview, then save.</p>
      <label class="field tune-field">
        <span class="field__label">Song</span>
        <select class="tune-pick__select" data-tune-record-song>
          ${songs
            .map(
              (s, i) =>
                `<option value="${i}" ${i === idx ? "selected" : ""}>${i + 1}. ${escapeHtml(s.title)}</option>`
            )
            .join("")}
        </select>
      </label>
      <label class="field tune-field">
        <span class="field__label">Notes (e.g. E4 E4 G4 C4)</span>
        <textarea class="textarea tune-record__notes" rows="4" data-tune-note-text>${escapeHtml(
          tuneRecordNoteText
        )}</textarea>
      </label>
      <div class="tune-record__actions">
        <button
          type="button"
          class="btn btn--primary tune-record__tap-start"
          data-action="tune-tap-start"
          ${!tuneRecordDraftNotes.length || tuneRecordListening || notesFieldError ? "disabled" : ""}
        >
          ${tuneRecordListening ? "Recording rhythm…" : "Start tapping (spacebar)"}
        </button>
      </div>
      <p class="tune-record__status${tuneRecordListening ? " tune-record__status--live" : ""}" data-tune-tap-status>${tapStatus}</p>
      <div class="tune-record__actions">
        <button type="button" class="btn btn--secondary" data-action="tune-preview-draft" ${captured ? "" : "disabled"}>
          Preview
        </button>
        <button type="button" class="btn btn--primary" data-action="tune-save-clip" ${captured ? "" : "disabled"}>
          Save clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-preview-saved" ${hasTuneClipAudio(saved) ? "" : "disabled"}>
          Preview saved clip
        </button>
        <button type="button" class="btn btn--ghost" data-action="tune-clip-clear" ${hasTuneClipAudio(saved) ? "" : "disabled"}>
          Clear saved clip
        </button>
      </div>
      ${hasTuneClipAudio(saved) ? `<p class="pill pill--cash">Saved clip for this song ✓</p>` : `<p class="muted">No clip saved yet for this song.</p>`}
      <div class="tune-record__footer">
        <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back to game</button>
        <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
      </div>
    </section>`;

  const root = el(`
    ${shell("Record clips", body, { backLabel: "Game menu", layoutClass: "layout--tune" })}
  `);

  const syncNotesFromTextarea = () => {
    const text = root.querySelector("[data-tune-note-text]")?.value ?? "";
    tuneRecordNoteText = text;
    const { notes, error } = parseNotesFromTextarea(text);
    if (error) return error;
    tuneRecordDraftNotes = notes.slice(0, 10);
    return null;
  };

  const refreshRecordStartButton = () => {
    const text = root.querySelector("[data-tune-note-text]")?.value ?? "";
    const { notes, error } = parseNotesFromTextarea(text);
    const btn = root.querySelector("[data-action=tune-tap-start]");
    if (btn) {
      btn.disabled = !notes.length || !!error || tuneRecordListening;
    }
    const status = root.querySelector("[data-tune-tap-status]");
    if (status && !tuneRecordListening && !rhythmCaptured()) {
      if (error) {
        status.innerHTML = `Fix notes: ${escapeHtml(error)} (use names like E4, F#4, Bb3)`;
      } else if (notes.length) {
        status.innerHTML = `${notes.length} note(s) ready — <strong>Start tapping</strong>, then hold space for each note.`;
      }
    }
  };

  root.querySelector("[data-tune-note-text]")?.addEventListener("input", () => {
    if (tuneRecordListening) return;
    const text = root.querySelector("[data-tune-note-text]")?.value ?? "";
    tuneRecordNoteText = text;
    const { notes, error } = parseNotesFromTextarea(text);
    if (!error && notes.length) {
      tuneRecordDraftNotes = notes.slice(0, 10);
      tuneRecordHolds = [];
      tuneRecordPendingClip = null;
    } else if (error) {
      tuneRecordDraftNotes = [];
    }
    refreshRecordStartButton();
  });

  root.querySelector("[data-tune-record-song]")?.addEventListener("change", (e) => {
    tuneRecordSongIndex = Number(e.target.value);
    tuneRecordDraftNotes = [];
    tuneRecordHolds = [];
    tuneRecordPendingClip = null;
    tuneRecordListening = false;
    tuneRecordNoteText = "";
    tuneRecordNoteTextSong = -1;
    render();
  });

  root.querySelector("[data-action=tune-tap-start]")?.addEventListener("click", () => {
    if (tuneRecordListening) return;
    const err = syncNotesFromTextarea();
    if (err) {
      alert(err);
      return;
    }
    if (!tuneRecordDraftNotes.length) {
      alert("Enter at least one note.");
      return;
    }
    tuneRecordHolds = [];
    tuneRecordPendingClip = null;
    tuneRecordListening = true;
    render();
  });

  root.querySelector("[data-action=tune-preview-draft]")?.addEventListener("click", async () => {
    const err = syncNotesFromTextarea();
    if (err) {
      alert(err);
      return;
    }
    if (!rhythmCaptured()) {
      alert("Finish tapping the rhythm first.");
      return;
    }
    const notes = applyRhythmFromHolds(tuneRecordDraftNotes, tuneRecordHolds);
    const btn = root.querySelector("[data-action=tune-preview-draft]");
    if (btn) btn.disabled = true;
    try {
      const audioDataUrl = await renderNotesToDataUrl(notes);
      tuneRecordPendingClip = { notes, audioDataUrl };
      await playTuneRound(tuneRecordPendingClip, notes, Math.min(10, notes.length));
      render();
    } catch {
      alert("Could not preview clip.");
      if (btn) btn.disabled = false;
    }
  });

  root.querySelector("[data-action=tune-save-clip]")?.addEventListener("click", async () => {
    const err = syncNotesFromTextarea();
    if (err) {
      alert(err);
      return;
    }
    if (!rhythmCaptured()) {
      alert("Finish the rhythm first (hold space for each note).");
      return;
    }
    const btn = root.querySelector("[data-action=tune-save-clip]");
    if (btn) btn.disabled = true;
    let clip = tuneRecordPendingClip;
    if (!clip?.audioDataUrl) {
      const notes = applyRhythmFromHolds(tuneRecordDraftNotes, tuneRecordHolds);
      try {
        const audioDataUrl = await renderNotesToDataUrl(notes);
        clip = { notes, audioDataUrl };
        tuneRecordPendingClip = clip;
      } catch {
        alert("Could not bake the clip.");
        if (btn) btn.disabled = false;
        return;
      }
    }
    try {
      await setTuneClip(night, idx, clip);
      tuneRecordPendingClip = null;
      render();
    } catch {
      alert("Could not save the clip. Try again.");
      if (btn) btn.disabled = false;
    }
  });

  root.querySelector("[data-action=tune-preview-saved]")?.addEventListener("click", async () => {
    const clip = await resolveTuneClip(night, idx);
    if (!clip?.audioDataUrl) return;
    await playTuneRound(clip, [], Math.min(10, clip.notes.length));
  });

  root.querySelector("[data-action=tune-clip-clear]")?.addEventListener("click", async () => {
    await clearTuneClip(night, idx);
    render();
  });

  root.querySelector("[data-action=tune-record-done]")?.addEventListener("click", () => {
    stopTuneRecordListener();
    setRoute({ name: "tune", step: "play" });
  });

  root.querySelector("[data-action=tune-menu]")?.addEventListener("click", () => {
    stopTuneRecordListener();
    setRoute({ name: "menu" });
  });

  bindBack(root, () => {
    stopTuneRecordListener();
    setRoute({ name: "menu" });
  });

  if (tuneRecordListening) {
    attachTuneRecordKeyHandler(root);
  }

  return root;
}

function renderTune() {
  const step = route.step ?? "split";
  if (step === "record") {
    if (SHOW_TUNE_RECORDER) return renderTuneRecord();
    route.step = "play";
    return renderTunePlay();
  }
  if (step === "play") {
    return renderTunePlay();
  }

  const { night } = getState();
  const data = getNightData();
  const players = data?.players ?? [];
  const teams = getTuneTeams(night);
  const hasSplit = teams.team1.length + teams.team2.length > 0;

  const body =
    players.length < 2
      ? `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`
      : `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${
          hasSplit
            ? ""
            : `<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="tune-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`
        }
        ${hasSplit ? tuneTeamsHtml(teams) : ""}
        ${
          hasSplit
            ? `<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="tune-start">Start the game</button>
        </div>`
            : ""
        }
      </section>`;

  const root = el(`
    ${shell("Name That Tune", body, {
      backLabel: "Game menu",
      layoutClass: "layout--tune",
      scoreboardOptions: hasSplit ? { tuneTeamBoard: true } : {},
    })}
  `);

  root.querySelector("[data-action=tune-split]")?.addEventListener("click", () => {
    const next = splitPlayersIntoTwoTeams(players);
    setTuneTeams(night, next.team1, next.team2);
    render();
  });

  root.querySelector("[data-action=tune-start]")?.addEventListener("click", () => {
    resetTunePlaySession(night);
    setRoute({ name: "tune", step: "play" });
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}

function stubPayoutsHtml(title, rows) {
  if (!rows?.length) return "";
  return `
        <div class="stub-payouts">
          <h3 class="stub-payouts__title">${escapeHtml(title)}</h3>
          <ul class="stub-payouts__list">
            ${rows
              .map(
                (row) => `
            <li>
              <span class="stub-payouts__rounds">${escapeHtml(row.label)}</span>
              <span class="stub-payouts__amount">${formatCash(row.amount)}</span>
            </li>`
              )
              .join("")}
          </ul>
        </div>`;
}

function manualGameRulesPanelHtml(
  rules,
  {
    extraHtml = "",
    scoreHint = "When teams earn Christmas Cash, add it with the ✏️ on the scoreboard.",
  } = {}
) {
  return `
      <div class="stub stub--rules">
        <ol class="stub-rules">
          ${rules.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ol>
        ${extraHtml}
        <p class="lede stub__score-hint">${escapeHtml(scoreHint)}</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>`;
}

function pictionaryShellOptions(hasSplit) {
  return {
    backLabel: "Game menu",
    layoutClass: hasSplit ? "layout--tune" : undefined,
    scoreboardOptions: hasSplit ? { tuneTeamBoard: true } : {},
  };
}

function renderPictionary() {
  const step = route.step ?? "split";
  const { night } = getState();
  const data = getNightData();
  const players = data?.players ?? [];
  const teams = getTuneTeams(night);
  const hasSplit = teams.team1.length + teams.team2.length > 0;
  const rules = nightConfig()?.pictionaryGameRules ?? [];
  const game = nightConfig()?.games?.find((g) => g.id === "pictionary");
  const title = game?.name ?? "Christmas Pictionary";

  if (step === "rules") {
    const payoutRows = nightConfig()?.pictionaryTeamCash ?? [];
    const body = manualGameRulesPanelHtml(rules, {
      extraHtml: stubPayoutsHtml("Christmas Cash (for everyone on the team)", payoutRows),
    });
    const root = el(`
      ${shell(title, body, pictionaryShellOptions(hasSplit))}
    `);
    root.querySelector("[data-action=menu]")?.addEventListener("click", () => setRoute({ name: "menu" }));
    bindBack(root, () => setRoute({ name: "pictionary", step: "split" }));
    return root;
  }

  const body =
    players.length < 2
      ? `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`
      : `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${
          hasSplit
            ? ""
            : `<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="pictionary-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`
        }
        ${hasSplit ? tuneTeamsHtml(teams) : ""}
        ${
          hasSplit
            ? `<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="pictionary-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="pictionary-rules">Continue</button>
        </div>`
            : ""
        }
      </section>`;

  const root = el(`
    ${shell(title, body, pictionaryShellOptions(hasSplit))}
  `);

  root.querySelector("[data-action=pictionary-split]")?.addEventListener("click", () => {
    const next = splitPlayersIntoTwoTeams(players);
    setTuneTeams(night, next.team1, next.team2);
    render();
  });

  root.querySelector("[data-action=pictionary-rules]")?.addEventListener("click", () => {
    setRoute({ name: "pictionary", step: "rules" });
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}

function renderStub() {
  const titles = {
    jar: "Guess the Jar",
    tune: "Name That Tune",
  };
  let title = titles[route.game] ?? "Coming soon";
  if (route.game === "placeholder") {
    const headbandz = nightConfig()?.games?.find((g) => g.id === "placeholder");
    title = headbandz?.name ?? "Headbandz";
  }
  const mysteryRules = nightConfig()?.mysteryGameRules ?? [];
  const body =
    route.game === "placeholder"
      ? manualGameRulesPanelHtml(mysteryRules, {
          extraHtml: stubPayoutsHtml(
            "Christmas Cash if you guess right",
            HEADBANDS_ROUND_CASH.map((row) => ({ label: `Rounds ${row.rounds}`, amount: row.amount }))
          ),
          scoreHint: "When someone guesses right, add their Christmas Cash with the ✏️ on the scoreboard.",
        })
      : `
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `;
  const root = el(`
    ${shell(
      title,
      body,
      { backLabel: "Game menu" }
    )}
  `);
  root.querySelector("[data-action=menu]")?.addEventListener("click", () => setRoute({ name: "menu" }));
  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}

function bindBack(root, handler) {
  root.querySelector("[data-action=back]")?.addEventListener("click", () => {
    if (handler) handler();
    else historyBack();
  });
}

function historyBack() {
  if (route.name === "players") {
    if (getState().night) setRoute({ name: "menu" });
    else {
      clearNightSelection();
      setRoute({ name: "home" });
    }
  } else if (route.name === "menu") {
    clearNightSelection();
    setRoute({ name: "home" });
  } else if (route.name === "tune" && route.step === "record") {
    stopTuneRecordListener();
    setRoute({ name: "tune", step: "play" });
  } else if (route.name === "pictionary" && route.step === "rules") {
    setRoute({ name: "pictionary", step: "split" });
  } else if (
    route.name === "trivia" ||
    route.name === "stub" ||
    route.name === "jar" ||
    route.name === "tune" ||
    route.name === "pictionary"
  ) {
    setRoute({ name: "menu" });
  }
}

function render() {
  const app = document.getElementById("app");
  app.innerHTML = "";
  let view;
  switch (route.name) {
    case "home":
      view = renderHome();
      break;
    case "players":
      view = renderPlayers();
      break;
    case "menu":
      view = renderMenu();
      break;
    case "trivia":
      view = renderTrivia();
      break;
    case "jar":
      view = renderJar();
      break;
    case "tune":
      view = renderTune();
      break;
    case "stub":
      view = renderStub();
      break;
    case "pictionary":
      view = renderPictionary();
      break;
    default:
      view = renderHome();
  }
  app.append(view);
  if (route.name === "home") {
    fillHomeSparkles(view);
  } else {
    decorateFestiveShell(view);
    bindScoreboardActions(view);
  }
}

export function init() {
  const { night } = getState();
  if (night) {
    const data = getNightData();
    route = data.players.length ? { name: "menu" } : { name: "players" };
  }
  migrateTuneClipsAfterLastChristmasRemoval()
    .then(() => migrateTuneClipsFixOneSlotOffset())
    .then(() => migrateLegacyTuneClips())
    .then(() => recoverOrphanTuneClipsFromIdb())
    .catch(() => {});
  render();
}
