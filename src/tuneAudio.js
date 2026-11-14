import { schedulePianoNote } from "./tunePiano.js";
import { preloadSamplesForNotes } from "./tuneSamplePiano.js";

let audioCtx = null;
let activeClipSource = null;
const decodedClipCache = new Map();

function getCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

export async function resumeTuneAudio() {
  const ctx = getCtx();
  if (ctx.state === "suspended") await ctx.resume();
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

async function decodeClipBuffer(dataUrl) {
  if (decodedClipCache.has(dataUrl)) return decodedClipCache.get(dataUrl);
  const res = await fetch(dataUrl);
  const ab = await res.arrayBuffer();
  const ctx = getCtx();
  const buffer = await ctx.decodeAudioData(ab);
  decodedClipCache.set(dataUrl, buffer);
  return buffer;
}

function clipSegmentBounds(notes, count, { onlyLatest = false } = {}) {
  const total = Math.min(Math.max(1, count), notes.length, 10);
  const slice = notes.slice(0, total);
  const segLen = (n) => n.dur + (n.gap ?? 0.07);

  let start = 0;
  let end = 0;
  if (onlyLatest && total > 0) {
    for (let i = 0; i < total - 1; i++) end += segLen(slice[i]);
    start = end;
    end += segLen(slice[total - 1]);
  } else {
    end = slice.reduce((s, n) => s + segLen(n), 0);
  }
  return { start, duration: Math.max(0.05, end - start), bufferEnd: end };
}

async function playClipSegment(dataUrl, notes, count, opts = {}) {
  stopClipPlayback();
  await resumeTuneAudio();
  const ctx = getCtx();
  const buffer = await decodeClipBuffer(dataUrl);
  const { start, duration, bufferEnd } = clipSegmentBounds(notes, count, opts);
  const playDuration = Math.min(duration, Math.max(0.05, buffer.duration - start));
  const safetyMs = Math.max(playDuration, bufferEnd - start) * 1000 + 250;

  const source = ctx.createBufferSource();
  source.buffer = buffer;
  source.connect(ctx.destination);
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
  const total = Math.min(Math.max(1, count), notes.length, 10);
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
  const total = Math.min(Math.max(1, count), notes.length, 10);
  const startIdx = opts.onlyLatest ? total - 1 : 0;
  const endIdx = total;

  let t = ctx.currentTime + 0.06;
  for (let i = startIdx; i < endIdx; i++) {
    const { freq, dur, gap = 0.07, label } = notes[i];
    if (!freq || freq <= 0) {
      t += dur + gap;
      continue;
    }
    schedulePianoNote(ctx, freq, t, dur, undefined, { label });
    t += dur + gap;
  }

  await new Promise((r) => window.setTimeout(r, synthPlaybackDuration(notes, count, opts)));
}

function notesMelodyMatch(a, b) {
  if (!a?.length || !b?.length || a.length !== b.length) return false;
  return a.every((n, i) => Math.abs((n.freq ?? 0) - (b[i].freq ?? 0)) < 0.5);
}

/**
 * Prefer baked WAV clip when it matches the official melody; else live piano samples.
 */
export async function playTuneRound(clip, fallbackNotes, count, opts = {}) {
  const clipMatchesSong =
    clip?.audioDataUrl &&
    clip?.notes?.length &&
    (!fallbackNotes?.length || notesMelodyMatch(clip.notes, fallbackNotes));

  if (clipMatchesSong) {
    try {
      await playClipSegment(clip.audioDataUrl, clip.notes, count, opts);
      return;
    } catch {
      /* fall through to live piano */
    }
  }

  const notes = fallbackNotes?.length ? fallbackNotes : clip?.notes ?? [];
  await playTuneNotes(notes, count, opts);
}

export function cashForNotesPlayed(notesPlayed) {
  const n = Math.max(1, Math.min(10, notesPlayed));
  return 11 - n;
}