import { freqToNoteName } from "./tuneNotes.js";
import { scheduleSampledPianoNote } from "./tuneSamplePiano.js";

function scheduleSynthPianoNote(ctx, freq, start, dur, destination) {
  const out = destination ?? ctx.destination;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.42, start);

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.Q.setValueAtTime(0.85, start);
  filter.frequency.setValueAtTime(Math.min(5200, freq * 12), start);
  filter.frequency.exponentialRampToValueAtTime(Math.max(400, freq * 1.8), start + dur * 0.92);

  const partials = [
    { mult: 1, type: "sine", gain: 0.45 },
    { mult: 2, type: "sine", gain: 0.22 },
    { mult: 3, type: "triangle", gain: 0.12 },
    { mult: 4.2, type: "sine", gain: 0.06 },
  ];

  const env = ctx.createGain();
  const attack = 0.004;
  const hold = Math.min(dur * 0.55, 0.35);
  env.gain.setValueAtTime(0.0001, start);
  env.gain.exponentialRampToValueAtTime(1, start + attack);
  env.gain.exponentialRampToValueAtTime(0.55, start + attack + hold);
  env.gain.exponentialRampToValueAtTime(0.0001, start + dur);

  for (const p of partials) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = p.type;
    osc.frequency.setValueAtTime(freq * p.mult, start);
    if (p.mult === 1) osc.detune.setValueAtTime(-4, start);
    g.gain.setValueAtTime(p.gain, start);
    osc.connect(g);
    g.connect(filter);
    osc.start(start);
    osc.stop(start + dur + 0.04);
  }

  const noiseDur = Math.min(0.025, dur * 0.15);
  const noiseLen = Math.max(1, Math.floor(ctx.sampleRate * noiseDur));
  const noiseBuf = ctx.createBuffer(1, noiseLen, ctx.sampleRate);
  const ch = noiseBuf.getChannelData(0);
  for (let i = 0; i < noiseLen; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / noiseLen);
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuf;
  const nGain = ctx.createGain();
  nGain.gain.setValueAtTime(0.0001, start);
  nGain.gain.exponentialRampToValueAtTime(0.18, start + 0.002);
  nGain.gain.exponentialRampToValueAtTime(0.0001, start + noiseDur);
  const nFilter = ctx.createBiquadFilter();
  nFilter.type = "highpass";
  nFilter.frequency.setValueAtTime(1800, start);
  noise.connect(nFilter);
  nFilter.connect(nGain);
  nGain.connect(filter);

  noise.start(start);
  noise.stop(start + noiseDur + 0.01);

  filter.connect(env);
  env.connect(master);
  master.connect(out);
}

/**
 * Real piano MP3 when available in /public/piano/, else synth fallback.
 * @param {{ label?: string }} [meta]
 */
export function schedulePianoNote(ctx, freq, start, dur, destination, meta = {}) {
  const label = meta.label || freqToNoteName(freq);
  if (label && scheduleSampledPianoNote(ctx, label, freq, start, dur, destination)) {
    return;
  }
  scheduleSynthPianoNote(ctx, freq, start, dur, destination);
}
