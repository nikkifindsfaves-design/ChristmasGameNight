import {
  addCash,
  advanceTuneSong,
  addTuneTeamPoints,
  getState,
  getTuneRound,
  getTuneTeamPoints,
  getTuneTeams,
  setTuneNotesRevealed,
  setTuneTitleRevealed,
} from "../../state.js";
import { setRoute } from "../../router.js";
import { requestRender } from "../../renderLoop.js";
import { tuneSongsList } from "../../config/nights.js";
import { el, escapeHtml } from "../../ui/dom.js";
import { formatCash } from "../../ui/format.js";
import { shell } from "../../ui/shell.js";
import { bindBack } from "../../ui/navigation.js";
import { teardownGameSmithElf } from "../../ui/gameSmithElf.js";
import { teardownGameSnowmanHost } from "../../ui/gameSnowmanHost.js";
import { resolveTuneClip } from "../../tuneClips.js";
import { cashForNotesPlayed, playTuneRound, resumeTuneAudio } from "../../tuneAudio.js";
import { TUNE_MAX_NOTES } from "../../tuneCueTimes.js";
import { bindTuneAnswerKey, tuneAnswerKeyButtonHtml } from "./answerKey.js";
import { SHOW_TUNE_RECORDER, prepareTuneRecordForSong } from "./recordSession.js";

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

export function renderTunePlay() {
  teardownGameSmithElf();
  teardownGameSnowmanHost();
  const { night } = getState();
  const teams = getTuneTeams(night);
  const songs = tuneSongsList();
  const round = getTuneRound(night);
  const noSongsConfigured = songs.length === 0;
  const allDone = noSongsConfigured || round.songIndex >= songs.length;
  const gameFinished = !noSongsConfigured && round.songIndex >= songs.length;
  const songIndex = allDone ? 0 : round.songIndex;
  const song = noSongsConfigured || allDone ? null : songs[songIndex];
  const notesRevealed = round.notesRevealed;
  const titleRevealed = round.titleRevealed;
  const prize = notesRevealed > 0 ? cashForNotesPlayed(notesRevealed) : "—";
  const tunePrize = notesRevealed > 0 ? cashForNotesPlayed(notesRevealed) : 0;

  const winner = gameFinished ? tuneWinnerSummary(night) : null;

  const body = noSongsConfigured
    ? `
      <section class="panel tune-play tune-play--setup">
        <h2 class="panel__title">Name That Tune — setup</h2>
        <p class="lede">No songs in the list yet. Add each song to the tune songs data file for this night with a title, hint, and note pitches.</p>
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`
    : gameFinished
      ? `
      <section class="panel tune-play tune-play--done">
        <h2 class="panel__title">Name That Tune — complete!</h2>
        <p class="tune-winner__headline">${escapeHtml(winner.headline)}</p>
        <p class="lede tune-winner__detail">${escapeHtml(winner.detail)}</p>
        <button type="button" class="btn btn--primary btn--big" data-action="tune-menu">Game menu</button>
      </section>`
    : `
      <section class="panel tune-play tune-play--active">
        <div class="tune-play__top">
          <div class="tune-play__meta">
            <span class="pill">Song ${songIndex + 1} of ${songs.length}</span>
            <span class="pill pill--cash">Notes played: ${notesRevealed}</span>
            <span class="pill pill--cash">Prize: ${notesRevealed ? formatCash(prize) : "—"} each</span>
          </div>
          ${tuneAnswerKeyButtonHtml()}
        </div>
        <div class="tune-hint">
          <span class="tune-hint__label">Hint</span>
          <p class="tune-hint__text">${escapeHtml(song.hint)}</p>
        </div>
        ${
          titleRevealed
            ? `
        <div class="tune-title tune-title--revealed">
          <span class="tune-title__label">Song</span>
          <p class="tune-title__text">${escapeHtml(song.title)}</p>
        </div>`
            : ""
        }
        <div class="tune-play__controls panel tune-play__panel">
          <label class="field tune-field">
            <span class="field__label">Notes to play (1–${TUNE_MAX_NOTES})</span>
            <div class="tune-play__row">
              <input
                type="number"
                class="input tune-input"
                min="1"
                max="${TUNE_MAX_NOTES}"
                value="${notesRevealed || 1}"
                data-tune-count
              />
              <button type="button" class="btn btn--primary" data-action="tune-play">Play</button>
            </div>
          </label>
          <div class="tune-play__row tune-play__extras">
            <button type="button" class="btn btn--ghost" data-action="tune-replay" ${notesRevealed < 1 ? "disabled" : ""}>
              Replay notes
            </button>
          </div>
          <p class="muted tune-play__help">After a wrong guess, bump the note count with the arrows, tap <strong>Play</strong> (or <strong>Replay notes</strong>), then award the winner on the <strong>Christmas Cash</strong> panel.</p>
        </div>
        <div class="tune-skip tune-play__row">
          ${
            titleRevealed
              ? ""
              : `<button type="button" class="btn btn--ghost tune-skip__btn" data-action="tune-reveal-title">Reveal song</button>`
          }
          <button type="button" class="btn btn--ghost tune-skip__btn" data-action="tune-skip">Skip song (no points)</button>
        </div>
        ${
          SHOW_TUNE_RECORDER
            ? `<p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-go">Record piano clips</button>
        </p>`
            : ""
        }
        <div class="tune-play__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-teams">Teams</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`;

  const root = el(`
    ${shell("Name That Tune", body, {
      backLabel: "Game menu",
      layoutClass: "layout--tune",
      scoreboardOptions: {
        tuneTeamBoard: true,
        tuneScoring: !noSongsConfigured && !gameFinished,
        tuneNotesRevealed: notesRevealed,
        tunePrize,
      },
    })}
  `);

  const currentSong = song;
  const playCount = () => {
    const input = root.querySelector("[data-tune-count]");
    const raw = Number(input?.value);
    if (!Number.isFinite(raw)) return 0;
    return Math.max(1, Math.min(TUNE_MAX_NOTES, Math.floor(raw)));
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
      requestRender();
    }
  });

  root.querySelector("[data-action=tune-reveal-title]")?.addEventListener("click", () => {
    setTuneTitleRevealed(night, true);
    requestRender();
  });

  root.querySelector("[data-action=tune-replay]")?.addEventListener("click", async () => {
    if (!currentSong || notesRevealed < 1) return;
    await playTuneNotesOnce(notesRevealed);
  });

  if (SHOW_TUNE_RECORDER) {
    root.querySelector("[data-action=tune-record-go]")?.addEventListener("click", () => {
      prepareTuneRecordForSong(songIndex);
      setRoute({ name: "tune", step: "record" });
    });
  }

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
    requestRender();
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
    requestRender();
  });

  root.querySelector("[data-action=tune-menu]")?.addEventListener("click", () => {
    setRoute({ name: "menu" });
  });

  root.querySelector("[data-action=tune-teams]")?.addEventListener("click", () => {
    setRoute({ name: "tune", step: "split" });
  });

  bindTuneAnswerKey(root, songs);

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}