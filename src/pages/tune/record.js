import { getState } from "../../state.js";
import { setRoute } from "../../router.js";
import { requestRender } from "../../renderLoop.js";
import { tuneSongsList } from "../../config/nights.js";
import { el, escapeHtml } from "../../ui/dom.js";
import { shell } from "../../ui/shell.js";
import { bindBack } from "../../ui/navigation.js";
import {
  clearTuneClip,
  getTuneClip,
  hasTuneClipAudio,
  resolveTuneClip,
  setTuneClip,
} from "../../tuneClips.js";
import { playTuneRound } from "../../tuneAudio.js";
import { buildNoteCueTimes, TUNE_MAX_NOTES } from "../../tuneCueTimes.js";
import { applyRhythmFromHolds, freqToNoteName, notesToText } from "../../tuneNotes.js";
import { renderNotesToDataUrl } from "../../tuneWav.js";
import {
  attachTuneRecordKeyHandler,
  detachTuneRecordKeyHandler,
  parseNotesFromTextarea,
  rhythmCaptured,
  selectTuneRecordSong,
  startTuneRecordListening,
  stopTuneRecordListener,
  tuneRecord,
} from "./recordSession.js";

export function renderTuneRecord() {
  detachTuneRecordKeyHandler();
  const { night } = getState();
  const songs = tuneSongsList();

  if (!songs.length) {
    const emptyBody = `
      <section class="panel tune-record">
        <h2 class="panel__title">Record song clips</h2>
        <p class="lede">Add songs first so each clip has a slot (title + hint). Edit <strong>src/data/tuneSongsKustanborter.js</strong> for Kustanborter night, or <strong>src/data/tuneSongsSmith.js</strong> for Smith night.</p>
        <p class="muted tune-record__example">Example entry:<br /><code>{ title: "My Song", hint: "A short clue", notes: [] }</code></p>
        <div class="tune-record__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-record-done">Back</button>
          <button type="button" class="btn btn--secondary" data-action="tune-menu">Game menu</button>
        </div>
      </section>`;
    const emptyRoot = el(
      `${shell("Record clips", emptyBody, { backLabel: "Game menu", layoutClass: "layout--tune" })}`
    );
    emptyRoot.querySelector("[data-action=tune-record-done]")?.addEventListener("click", () => {
      setRoute({ name: "tune", step: "play" });
    });
    emptyRoot.querySelector("[data-action=tune-menu]")?.addEventListener("click", () => {
      stopTuneRecordListener();
      setRoute({ name: "menu" });
    });
    bindBack(emptyRoot, () => {
      stopTuneRecordListener();
      setRoute({ name: "menu" });
    });
    return emptyRoot;
  }

  const idx = Math.min(Math.max(0, tuneRecord.songIndex), Math.max(0, songs.length - 1));
  const song = songs[idx];
  const saved = getTuneClip(night, idx);

  const defaultNotes = saved?.notes?.length
    ? notesToText(saved.notes)
    : song?.notes?.length
      ? song.notes.map((n) => freqToNoteName(n.freq)).join(" ")
      : "";

  if (tuneRecord.noteTextSong !== idx) {
    tuneRecord.noteText = "";
    tuneRecord.noteTextSong = idx;
  }
  if (!tuneRecord.noteText.trim() && defaultNotes) {
    tuneRecord.noteText = defaultNotes;
  }

  const parsedForUi = parseNotesFromTextarea(tuneRecord.noteText);
  if (!parsedForUi.error && parsedForUi.notes.length) {
    tuneRecord.draftNotes = parsedForUi.notes.slice(0, TUNE_MAX_NOTES);
  }

  const tapTarget = tuneRecord.draftNotes.length;
  const notesFieldError = parsedForUi.error;
  const captured = rhythmCaptured();
  const tapStatus = tuneRecord.listening
    ? `Listening… <strong>${tuneRecord.holds.length}</strong> / ${tapTarget} (hold space each note)`
    : captured
      ? tuneRecord.pendingClip
        ? "Preview ready — tap <strong>Save clip</strong> when it sounds right."
        : "Rhythm captured — <strong>Preview</strong> (optional), then <strong>Save clip</strong>."
      : notesFieldError
        ? `Fix notes: ${escapeHtml(notesFieldError)} (use names like E4, F#4, Bb3)`
        : tapTarget
          ? `Type your notes, then <strong>Start tapping</strong>: hold space for each note (${tapTarget} total), release between notes.`
          : `Enter note names above (e.g. E4 G4 C5), up to ${TUNE_MAX_NOTES} notes.`;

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
        <textarea class="textarea tune-record__notes" rows="4" data-tune-note-text>${escapeHtml(tuneRecord.noteText)}</textarea>
      </label>
      <div class="tune-record__actions">
        <button
          type="button"
          class="btn btn--primary tune-record__tap-start"
          data-action="tune-tap-start"
          ${!tuneRecord.draftNotes.length || tuneRecord.listening || notesFieldError ? "disabled" : ""}
        >
          ${tuneRecord.listening ? "Recording rhythm…" : "Start tapping (spacebar)"}
        </button>
      </div>
      <p class="tune-record__status${tuneRecord.listening ? " tune-record__status--live" : ""}" data-tune-tap-status>${tapStatus}</p>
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
    tuneRecord.noteText = text;
    const { notes, error } = parseNotesFromTextarea(text);
    if (error) return error;
    tuneRecord.draftNotes = notes.slice(0, TUNE_MAX_NOTES);
    return null;
  };

  const refreshRecordStartButton = () => {
    const text = root.querySelector("[data-tune-note-text]")?.value ?? "";
    const { notes, error } = parseNotesFromTextarea(text);
    const btn = root.querySelector("[data-action=tune-tap-start]");
    if (btn) {
      btn.disabled = !notes.length || !!error || tuneRecord.listening;
    }
    const status = root.querySelector("[data-tune-tap-status]");
    if (status && !tuneRecord.listening && !rhythmCaptured()) {
      if (error) {
        status.innerHTML = `Fix notes: ${escapeHtml(error)} (use names like E4, F#4, Bb3)`;
      } else if (notes.length) {
        status.innerHTML = `${notes.length} note(s) ready — <strong>Start tapping</strong>, then hold space for each note.`;
      }
    }
  };

  root.querySelector("[data-tune-note-text]")?.addEventListener("input", () => {
    if (tuneRecord.listening) return;
    const text = root.querySelector("[data-tune-note-text]")?.value ?? "";
    tuneRecord.noteText = text;
    const { notes, error } = parseNotesFromTextarea(text);
    if (!error && notes.length) {
      tuneRecord.draftNotes = notes.slice(0, TUNE_MAX_NOTES);
      tuneRecord.holds = [];
      tuneRecord.pendingClip = null;
    } else if (error) {
      tuneRecord.draftNotes = [];
    }
    refreshRecordStartButton();
  });

  root.querySelector("[data-tune-record-song]")?.addEventListener("change", (e) => {
    selectTuneRecordSong(Number(e.target.value));
    requestRender();
  });

  root.querySelector("[data-action=tune-tap-start]")?.addEventListener("click", () => {
    if (tuneRecord.listening) return;
    const err = syncNotesFromTextarea();
    if (err) {
      alert(err);
      return;
    }
    if (!tuneRecord.draftNotes.length) {
      alert("Enter at least one note.");
      return;
    }
    startTuneRecordListening();
    attachTuneRecordKeyHandler(root);
    requestRender();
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
    const notes = applyRhythmFromHolds(tuneRecord.draftNotes, tuneRecord.holds);
    const btn = root.querySelector("[data-action=tune-preview-draft]");
    if (btn) btn.disabled = true;
    try {
      const audioDataUrl = await renderNotesToDataUrl(notes);
      const cues = buildNoteCueTimes(notes);
      const clip = { notes, audioDataUrl, ...cues };
      tuneRecord.pendingClip = clip;
      await playTuneRound(clip, notes, Math.min(TUNE_MAX_NOTES, notes.length));
      requestRender();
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
    let clip = tuneRecord.pendingClip;
    if (!clip?.audioDataUrl) {
      const notes = applyRhythmFromHolds(tuneRecord.draftNotes, tuneRecord.holds);
      try {
        const audioDataUrl = await renderNotesToDataUrl(notes);
        const cues = buildNoteCueTimes(notes);
        clip = { notes, audioDataUrl, ...cues };
        tuneRecord.pendingClip = clip;
      } catch {
        alert("Could not bake the clip.");
        if (btn) btn.disabled = false;
        return;
      }
    }
    try {
      await setTuneClip(night, idx, clip);
      tuneRecord.pendingClip = null;
      requestRender();
    } catch {
      alert("Could not save the clip. Try again.");
      if (btn) btn.disabled = false;
    }
  });

  root.querySelector("[data-action=tune-preview-saved]")?.addEventListener("click", async () => {
    const clip = await resolveTuneClip(night, idx);
    if (!clip?.audioDataUrl) return;
    await playTuneRound(clip, [], Math.min(TUNE_MAX_NOTES, clip.notes.length));
  });

  root.querySelector("[data-action=tune-clip-clear]")?.addEventListener("click", async () => {
    await clearTuneClip(night, idx);
    requestRender();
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

  if (tuneRecord.listening) {
    attachTuneRecordKeyHandler(root);
  }

  return root;
}