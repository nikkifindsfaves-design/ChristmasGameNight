/** Shared pitch map for typing notes (e.g. C4, F#4, Bb3). */
export const PITCH = {
  E3: 164.81,
  F3: 174.61,
  Fs3: 185.0,
  Gb3: 185.0,
  G3: 196.0,
  Gs3: 207.65,
  A3: 220.0,
  As3: 233.08,
  Bb3: 233.08,
  B3: 246.94,
  C4: 261.63,
  Cs4: 277.18,
  Db4: 277.18,
  D4: 293.66,
  Ds4: 311.13,
  Eb4: 311.13,
  E4: 329.63,
  Es4: 349.23,
  F4: 349.23,
  Fs4: 369.99,
  Gb4: 369.99,
  G4: 392.0,
  Gs4: 415.3,
  A4: 440.0,
  Bb4: 466.16,
  B4: 493.88,
  C5: 523.25,
  Cs5: 554.37,
  Db5: 554.37,
  D5: 587.33,
  Ds5: 622.25,
  E5: 659.25,
  F5: 698.46,
  Fs5: 739.99,
  Gb5: 739.99,
  G5: 783.99,
};

const FLAT_DEGREE = ["C", "Db", "D", "Eb", "E", "F", "Gb", "G", "Ab", "A", "Bb", "B"];

function rootSemitone(letter, acc) {
  const base = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }[letter.toUpperCase()];
  if (base === undefined) return null;
  if (acc === "b") return (base + 11) % 12;
  if (acc === "s" || acc === "#") return (base + 1) % 12;
  return base;
}

/** e.g. E♭dim7 → Eb4 Gb4 A4 C5 (four separate notes for the recorder). */
function tryParseDim7Chord(raw) {
  const t = raw.replace(/♯/g, "#").replace(/♭/g, "b").trim();
  const m = t.match(/^([A-Ga-g])([sb#]?)(\d*)dim7$/i);
  if (!m) return null;
  const letter = m[1].toUpperCase();
  let acc = (m[2] || "").toLowerCase();
  if (acc === "#") acc = "s";
  const octave = m[3] ? Number(m[3]) : 4;
  const root = rootSemitone(letter, acc);
  if (root === null || !Number.isFinite(octave)) return null;
  const labels = [];
  for (const off of [0, 3, 6, 9]) {
    let semi = root + off;
    let o = octave;
    while (semi >= 12) {
      semi -= 12;
      o += 1;
    }
    labels.push(`${FLAT_DEGREE[semi]}${o}`);
  }
  return labels;
}

function pushNoteLabel(out, name) {
  let freq = PITCH[name];
  if (!freq) throw new Error(`Unknown note: ${name}`);
  out.push({ freq, dur: 0.42, gap: 0.07, label: name });
}

export function parseNoteTokens(text) {
  const tokens = text
    .trim()
    .split(/[\s,]+/)
    .map((t) => t.trim())
    .filter(Boolean);
  const out = [];
  for (const raw of tokens) {
    const dim7 = tryParseDim7Chord(raw);
    if (dim7) {
      for (const label of dim7) pushNoteLabel(out, label);
      continue;
    }
    let name = raw.replace(/♯/g, "#").replace(/♭/g, "b");
    if (/^[a-g]/i.test(name)) {
      name = name[0].toUpperCase() + name.slice(1);
    } else {
      name = name.toUpperCase();
    }
    if (name.includes("#")) name = name.replace(/#/g, "s");
    let freq = PITCH[name];
    if (!freq && /^[A-G](?:s|b)?$/i.test(name)) {
      const withOct = `${name[0].toUpperCase()}${name.slice(1)}4`;
      freq = PITCH[withOct];
      if (freq) name = withOct;
    }
    if (!freq) throw new Error(`Unknown note: ${raw}`);
    pushNoteLabel(out, name);
  }
  return out;
}

export function notesToText(notes) {
  return notes
    .map((n) => n.label ?? freqToNoteName(n.freq))
    .filter(Boolean)
    .join(" ");
}

export function freqToNoteName(freq) {
  if (!freq) return "";
  let best = "";
  let diff = Infinity;
  for (const [name, f] of Object.entries(PITCH)) {
    const d = Math.abs(f - freq);
    if (d < diff) {
      diff = d;
      best = name;
    }
  }
  return best;
}

/**
 * @param {{ pressMs: number, releaseMs: number }[]} holds
 * Press = note start, release = note end (ms from session start).
 */
export function applyRhythmFromHolds(notes, holds) {
  if (!notes.length || !holds.length) return notes;
  const withRhythm = notes.map((n, i) => ({ ...n }));
  for (let i = 0; i < withRhythm.length; i++) {
    const h = holds[i];
    if (!h) break;
    const holdSec = Math.max(0.06, Math.min(2.8, (h.releaseMs - h.pressMs) / 1000));
    withRhythm[i].dur = holdSec;
    if (i < withRhythm.length - 1 && holds[i + 1]) {
      const restMs = holds[i + 1].pressMs - h.releaseMs;
      withRhythm[i].gap = Math.max(0.02, Math.min(2.5, restMs / 1000));
    } else {
      withRhythm[i].gap = 0.06;
    }
  }
  return withRhythm;
}

/** @param {number[]} tapMs Offsets from first tap (ms). One tap per note onset. */
export function applyRhythmFromTaps(notes, tapMs) {
  if (!notes.length || !tapMs.length) return notes;
  const taps = tapMs.slice(0, notes.length).map((t) => t / 1000);
  const withRhythm = notes.map((n, i) => ({ ...n }));
  for (let i = 0; i < withRhythm.length; i++) {
    if (i < taps.length - 1) {
      const span = taps[i + 1] - taps[i];
      withRhythm[i].dur = Math.max(0.12, Math.min(1.8, span * 0.88));
      withRhythm[i].gap = Math.max(0.02, span - withRhythm[i].dur);
    } else if (i > 0) {
      const prevSpan = taps[i] - taps[i - 1];
      withRhythm[i].dur = Math.max(0.12, Math.min(1.2, prevSpan * 0.88));
      withRhythm[i].gap = 0.06;
    } else {
      withRhythm[i].dur = 0.42;
      withRhythm[i].gap = 0.07;
    }
  }
  return withRhythm;
}
