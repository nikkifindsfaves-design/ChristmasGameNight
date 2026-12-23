import { parseNoteTokens } from "../../tuneNotes.js";
import { requestRender } from "../../renderLoop.js";

export const SHOW_TUNE_RECORDER = false;

export const tuneRecord = {
  draftNotes: [],
  pendingClip: null,
  /** @type {{ pressMs: number, releaseMs: number }[]} */
  holds: [],
  spaceDownAt: null,
  listening: false,
  songIndex: 0,
  noteText: "",
  noteTextSong: -1,
};

let tuneRecordKeyDownHandler = null;
let tuneRecordKeyUpHandler = null;

export function parseNotesFromTextarea(text) {
  try {
    return { notes: parseNoteTokens(text), error: null };
  } catch (e) {
    return { notes: [], error: e.message };
  }
}

export function rhythmCaptured() {
  return tuneRecord.draftNotes.length > 0 && tuneRecord.holds.length >= tuneRecord.draftNotes.length;
}

/** Drop spacebar listeners only (keeps `listening` / holds for re-renders). */
export function detachTuneRecordKeyHandler() {
  if (tuneRecordKeyDownHandler) {
    window.removeEventListener("keydown", tuneRecordKeyDownHandler, true);
    tuneRecordKeyDownHandler = null;
  }
  if (tuneRecordKeyUpHandler) {
    window.removeEventListener("keyup", tuneRecordKeyUpHandler, true);
    tuneRecordKeyUpHandler = null;
  }
  tuneRecord.spaceDownAt = null;
}

export function stopTuneRecordListener() {
  tuneRecord.listening = false;
  tuneRecord.pendingClip = null;
  detachTuneRecordKeyHandler();
}

function updateTuneRecordStatus(root) {
  const status = root.querySelector("[data-tune-tap-status]");
  if (!status) return;
  const target = tuneRecord.draftNotes.length;
  const done = tuneRecord.holds.length;
  if (tuneRecord.spaceDownAt != null) {
    status.innerHTML = `Hold space for note <strong>${done + 1}</strong> / ${target} — release when the note should end`;
  } else {
    status.innerHTML = `Listening… <strong>${done}</strong> / ${target} — hold space for each note, release between notes`;
  }
}

export function attachTuneRecordKeyHandler(root) {
  detachTuneRecordKeyHandler();
  const sessionStart = performance.now();
  const target = tuneRecord.draftNotes.length;

  tuneRecordKeyDownHandler = (ev) => {
    if (ev.code !== "Space" || !tuneRecord.listening) return;
    if (ev.repeat) return;
    ev.preventDefault();
    if (tuneRecord.holds.length >= target) return;
    if (tuneRecord.spaceDownAt != null) return;
    tuneRecord.spaceDownAt = performance.now();
    updateTuneRecordStatus(root);
  };

  tuneRecordKeyUpHandler = (ev) => {
    if (ev.code !== "Space" || !tuneRecord.listening) return;
    ev.preventDefault();
    if (tuneRecord.spaceDownAt == null) return;
    const release = performance.now();
    const pressOffset = tuneRecord.spaceDownAt - sessionStart;
    const releaseOffset = release - sessionStart;
    if (releaseOffset - pressOffset < 30) return;
    tuneRecord.holds.push({ pressMs: pressOffset, releaseMs: releaseOffset });
    tuneRecord.spaceDownAt = null;
    updateTuneRecordStatus(root);
    if (tuneRecord.holds.length >= target) {
      tuneRecord.listening = false;
      detachTuneRecordKeyHandler();
      tuneRecord.pendingClip = null;
      requestRender();
    }
  };

  window.addEventListener("keydown", tuneRecordKeyDownHandler, true);
  window.addEventListener("keyup", tuneRecordKeyUpHandler, true);
  updateTuneRecordStatus(root);
}

export function resetTuneRecordDraft() {
  tuneRecord.draftNotes = [];
  tuneRecord.holds = [];
  tuneRecord.pendingClip = null;
  tuneRecord.listening = false;
  tuneRecord.noteText = "";
  tuneRecord.noteTextSong = -1;
}

export function prepareTuneRecordForSong(songIndex) {
  tuneRecord.songIndex = songIndex;
  resetTuneRecordDraft();
}

export function startTuneRecordListening() {
  tuneRecord.holds = [];
  tuneRecord.pendingClip = null;
  tuneRecord.listening = true;
}

export function selectTuneRecordSong(index) {
  tuneRecord.songIndex = index;
  resetTuneRecordDraft();
}