/** Must match renderNotesToDataUrl lead-in in tuneWav.js */
export const CLIP_LEAD_IN = 0.08;

/** Max notes per song in record UI and during play. */
export const TUNE_MAX_NOTES = 15;

export function theoreticalClipDuration(notes) {
  let t = CLIP_LEAD_IN;
  for (const n of notes) {
    t += n.dur + (n.gap ?? 0.07);
  }
  return t;
}

/**
 * Start/end seconds in the baked clip timeline (matches renderNotesToDataUrl / tuneWav.js).
 * No stretching to arbitrary WAV length — use detectNoteCuesInWav when audio ≠ metadata.
 */
export function buildNoteCueTimes(notes) {
  const noteStarts = [];
  const noteEnds = [];
  let t = CLIP_LEAD_IN;
  for (const note of notes) {
    noteStarts.push(t);
    t += note.dur;
    noteEnds.push(t);
    t += note.gap ?? 0.07;
  }
  return { noteStarts, noteEnds };
}

export function normalizeNoteCount(count, maxNotes = TUNE_MAX_NOTES) {
  const n = Math.floor(Number(count));
  if (!Number.isFinite(n)) return 1;
  return Math.min(maxNotes, Math.max(1, n));
}

export function boundsFromCueTimes(cues, count, { onlyLatest = false } = {}) {
  const max = cues.noteEnds.length;
  const n = normalizeNoteCount(count, max);
  if (onlyLatest) {
    const i = n - 1;
    const start = cues.noteStarts[i] ?? 0;
    const end = cues.noteEnds[i] ?? start;
    return { start, duration: Math.max(0.05, end - start), bufferEnd: end };
  }
  if (n < cues.noteStarts.length) {
    const end = Math.max(0.05, (cues.noteStarts[n] ?? cues.noteEnds[n - 1]) - 0.04);
    return { start: 0, duration: end, bufferEnd: end };
  }
  const end = cues.noteEnds[n - 1] ?? 0;
  return { start: 0, duration: Math.max(0.05, end), bufferEnd: end };
}