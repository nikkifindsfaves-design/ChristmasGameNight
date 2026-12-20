import { PITCH } from "./tuneNotes.js";

/** Logical label → bundled MP3 basename (soundfont uses flats). */
export const SAMPLE_FILE = {
  E3: "E3",
  F3: "F3",
  Fs3: "Gb3",
  G3: "G3",
  Gs3: "Ab3",
  A3: "A3",
  As3: "Bb3",
  Bb3: "Bb3",
  B3: "B3",
  C4: "C4",
  Cs4: "Db4",
  Db4: "Db4",
  D4: "D4",
  Ds4: "Eb4",
  Eb4: "Eb4",
  E4: "E4",
  Es4: "F4",
  F4: "F4",
  Fs4: "Gb4",
  G4: "G4",
  Gs4: "Ab4",
  A4: "A4",
  Bb4: "Bb4",
  B4: "B4",
  C5: "C5",
  Cs5: "Db5",
  Db5: "Db5",
  D5: "D5",
  Ds5: "Eb5",
  E5: "E5",
  F5: "F5",
  Fs5: "Gb5",
  G5: "G5",
};

const bufferByFile = new Map();
const loadPromises = new Map();
let samplesKnown = null;

function sampleUrl(basename) {
  const base = import.meta.env.BASE_URL ?? "/";
  const root = base.endsWith("/") ? base : `${base}/`;
  return `${root}piano/${basename}.mp3`;
}

export function sampleFileForLabel(label) {
  if (!label) return null;
  return SAMPLE_FILE[label] ?? null;
}

async function loadSampleFile(ctx, basename) {
  if (bufferByFile.has(basename)) return bufferByFile.get(basename);
  if (loadPromises.has(basename)) return loadPromises.get(basename);

  const p = fetch(sampleUrl(basename))
    .then((res) => {
      if (!res.ok) throw new Error("missing");
      return res.arrayBuffer();
    })
    .then((ab) => ctx.decodeAudioData(ab))
    .then((buf) => {
      bufferByFile.set(basename, buf);
      return buf;
    })
    .finally(() => loadPromises.delete(basename));

  loadPromises.set(basename, p);
  try {
    return await p;
  } catch {
    loadPromises.delete(basename);
    return null;
  }
}

export async function preloadSamplesForNotes(ctx, notes) {
  const files = new Set();
  for (const n of notes) {
    const f = sampleFileForLabel(n.label);
    if (f) files.add(f);
  }
  await Promise.all([...files].map((f) => loadSampleFile(ctx, f)));
  return files.size > 0 && [...files].some((f) => bufferByFile.has(f));
}

export function hasPianoSamplesLoaded() {
  return bufferByFile.size > 0;
}

/** Quick probe: is at least C4 sample present? (call once after preload attempt) */
export async function probePianoSamples() {
  if (samplesKnown !== null) return samplesKnown;
  try {
    const res = await fetch(sampleUrl("C4"));
    samplesKnown = res.ok;
  } catch {
    samplesKnown = false;
  }
  return samplesKnown;
}

/**
 * @param {BaseAudioContext} ctx
 * @param {string} label
 * @param {number} freq
 * @param {number} start
 * @param {number} dur
 * @param {AudioNode} [destination]
 */
export function scheduleSampledPianoNote(ctx, label, freq, start, dur, destination) {
  const file = sampleFileForLabel(label);
  if (!file) return false;
  const buffer = bufferByFile.get(file);
  if (!buffer) return false;

  const out = destination ?? ctx.destination;
  const refFreq = PITCH[label] || freq;
  const rate = freq / refFreq;

  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.playbackRate.setValueAtTime(rate, start);

  const gain = ctx.createGain();
  const playLen = Math.min(dur, buffer.duration / rate);
  gain.gain.setValueAtTime(0.0001, start);
  gain.gain.exponentialRampToValueAtTime(1, start + 0.008);
  gain.gain.exponentialRampToValueAtTime(0.35, start + playLen * 0.65);
  gain.gain.exponentialRampToValueAtTime(0.0001, start + playLen);

  src.connect(gain);
  gain.connect(out);
  src.start(start);
  src.stop(start + playLen + 0.02);
  return true;
}
