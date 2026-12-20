import {
  TUNE_MASTER_GAIN,
  getAppAudioContext,
  getAppMasterGain,
  resumeAppAudio,
} from "./appAudio.js";
import { schedulePianoNote } from "./tunePiano.js";
import { preloadSamplesForNotes } from "./tuneSamplePiano.js";
import {
  buildNoteCueTimes,
  boundsFromCueTimes,
  normalizeNoteCount,
  TUNE_MAX_NOTES,
} from "./tuneCueTimes.js";

export { TUNE_MASTER_GAIN };

let activeClipSource = null;
const decodedClipCache = new Map();
let tuneMasterGain = null;

function getCtx() {
  return getAppAudioContext();
}

/** Route all tune playback through one boosted gain node. */
export function getTuneOutputNode(ctx = getCtx()) {
  if (tuneMasterGain && tuneMasterGain.context === ctx) return tuneMasterGain;
  tuneMasterGain = ctx.createGain();
  tuneMasterGain.gain.value = TUNE_MASTER_GAIN;
  const dest =
    typeof OfflineAudioContext !== "undefined" && ctx instanceof OfflineAudioContext
      ? ctx.destination
      : getAppMasterGain();
  tuneMasterGain.connect(dest);
  return tuneMasterGain;
}

export async function resumeTuneAudio() {
  await resumeAppAudio();
}

export function stopClipPlayback() {
  if (activeClipSource) {
    try {
      activeClipSource.stop();
    } catch {
      /* already stopped */
    }
    activeClipSource = null;
  }
}

async function decodeClipBuffer(audioSrc) {
  const cacheKey = audioSrc;
  if (decodedClipCache.has(cacheKey)) return decodedClipCache.get(cacheKey);
  const res = await fetch(audioSrc);
  const ab = await res.arrayBuffer();
  const ctx = getCtx();
  const buffer = await ctx.decodeAudioData(ab);
  decodedClipCache.set(cacheKey, buffer);
  return buffer;
}

function clipCues(clipMeta, notes, bufferDuration) {
  if (
    clipMeta?.noteStarts?.length === notes.length &&
    clipMeta?.noteEnds?.length === notes.length
  ) {
    return { noteStarts: clipMeta.noteStarts, noteEnds: clipMeta.noteEnds };
  }
  return buildNoteCueTimes(notes);
}

async function playClipSegment(audioSrc, notes, count, opts = {}, clipMeta = {}) {
  stopClipPlayback();
  await resumeTuneAudio();
  const buffer = await decodeClipBuffer(audioSrc);
  const cues = clipCues(clipMeta, notes, buffer.duration);
  const { start, duration, bufferEnd } = boundsFromCueTimes(cues, count, opts);
  const playDuration = Math.min(duration, Math.max(0.05, buffer.duration - start));
  const safetyMs = Math.max(playDuration, bufferEnd - start) * 1000 + 250;

  const ctx = getCtx();
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(getTuneOutputNode(ctx));
  activeClipSource = source;

  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      if (activeClipSource === source) activeClipSource = null;
      resolve();
    };
    source.onended = finish;
    try {
      source.start(0, start, playDuration);
    } catch {
      finish();
      return;
    }
    window.setTimeout(finish, safetyMs);
  });
}

function synthPlaybackDuration(notes, count, opts) {
  const total = Math.min(Math.max(1, count), notes.length, TUNE_MAX_NOTES);
  const startIdx = opts.onlyLatest ? total - 1 : 0;
  const segLen = (n) => (n?.dur ?? 0) + (n?.gap ?? 0.07);
  let ms = 80;
  for (let i = startIdx; i < total; i++) ms += segLen(notes[i]) * 1000;
  return ms + 120;
}

/**
 * @param {{ freq: number, dur: number, gap?: number, label?: string }[]} notes
 * @param {number} count
 * @param {{ onlyLatest?: boolean }} [opts]
 */
export async function playTuneNotes(notes, count, opts = {}) {
  const ctx = getCtx();
  await resumeTuneAudio();
  stopClipPlayback();
  await preloadSamplesForNotes(ctx, notes);
  const total = Math.min(Math.max(1, count), notes.length, TUNE_MAX_NOTES);
  const startIdx = opts.onlyLatest ? total - 1 : 0;
  const endIdx = total;

  let t = ctx.currentTime + 0.06;
  for (let i = startIdx; i < endIdx; i++) {
    const { freq, dur, gap = 0.07, label } = notes[i];
    if (!freq || freq <= 0) {
      t += dur + gap;
      continue;
    }
    schedulePianoNote(ctx, freq, t, dur, getTuneOutputNode(ctx), { label });
    t += dur + gap;
  }

  await new Promise((r) => window.setTimeout(r, synthPlaybackDuration(notes, count, opts)));
}

/**
 * Prefer saved/bundled WAV when available; otherwise live piano from the song data.
 */
export async function playTuneRound(clip, fallbackNotes, count, opts = {}) {
  const noteCount = normalizeNoteCount(count);
  const audioSrc = clip?.audioUrl || clip?.audioDataUrl;

  if (audioSrc && clip?.notes?.length) {
    try {
      await playClipSegment(audioSrc, clip.notes, noteCount, opts, clip);
      return;
    } catch {
      /* fall through to live piano */
    }
  }

  const notes = fallbackNotes?.length ? fallbackNotes : clip?.notes ?? [];
  await playTuneNotes(notes, noteCount, opts);
}

const TUNE_CASH_BY_NOTES = {
  1: 150,
  2: 125,
  3: 100,
  4: 75,
  5: 50,
};

export function cashForNotesPlayed(notesPlayed) {
  const n = Math.max(1, Math.min(TUNE_MAX_NOTES, Math.floor(notesPlayed)));
  if (n >= 6) return 25;
  return TUNE_CASH_BY_NOTES[n];
}