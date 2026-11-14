import fs from "fs";

function clusterOnsets(candidates, mergeSec) {
  const sorted = [...candidates].sort((a, b) => a.t - b.t);
  const clusters = [];
  for (const c of sorted) {
    let cluster = clusters.find((cl) => c.t - cl.best.t < mergeSec);
    if (!cluster) {
      cluster = { members: [c], best: c };
      clusters.push(cluster);
    } else {
      cluster.members.push(c);
      if (c.v > cluster.best.v) cluster.best = c;
    }
  }

  const onsets = [];
  const splitSpan = 0.88;
  for (const cl of clusters) {
    const span = cl.members.length
      ? Math.max(...cl.members.map((m) => m.t)) - Math.min(...cl.members.map((m) => m.t))
      : 0;
    if (span > splitSpan && cl.members.length > 1) {
      const byTime = [...cl.members].sort((a, b) => a.t - b.t);
      onsets.push(byTime[0]);
      onsets.push(byTime[byTime.length - 1]);
    } else {
      onsets.push(cl.best);
    }
  }
  return onsets.sort((a, b) => a.t - b.t);
}

/**
 * Detect when each piano note attack happens in a baked WAV (seconds in file).
 */
export function detectNoteCuesInWav(filePath, expectedCount = 10) {
  const b = fs.readFileSync(filePath);
  const sampleRate = b.readUInt32LE(24);
  const channels = b.readUInt16LE(22) || 2;
  const off = 44;
  const frames = (b.length - off) / (channels * 2);
  if (!sampleRate || !frames || expectedCount < 1) {
    return { noteStarts: [], noteEnds: [] };
  }

  const hop = Math.floor(sampleRate * 0.008);
  const energy = [];
  for (let i = 0; i < frames; i += hop) {
    let sum = 0;
    let n = 0;
    for (let j = i; j < Math.min(i + hop, frames); j += 3) {
      const base = off + j * channels * 2;
      let v = 0;
      for (let c = 0; c < channels; c++) v += Math.abs(b.readInt16LE(base + c * 2));
      sum += v / channels;
      n += 1;
    }
    energy.push(sum / Math.max(1, n));
  }

  const flux = energy.map((v, i) => (i ? Math.max(0, v - energy[i - 1]) : 0));
  const allFlux = flux
    .map((v, i) => ({ v, t: (i * hop) / sampleRate }))
    .filter((x) => x.v > 0);
  const mean = allFlux.reduce((a, x) => a + x.v, 0) / Math.max(1, allFlux.length);
  const sd = Math.sqrt(allFlux.reduce((a, x) => a + (x.v - mean) ** 2, 0) / Math.max(1, allFlux.length));

  let picks = [];
  for (let k = 1.4; k >= 0.3; k -= 0.07) {
    const thr = mean + sd * k;
    const cands = allFlux.filter((x) => x.v >= thr);
    for (const sec of [0.35, 0.42, 0.48, 0.54]) {
      const clustered = clusterOnsets(cands, sec);
      const trimmed = clustered.filter((p) => p.t >= 0.12);
      if (trimmed.length >= expectedCount) {
        picks = trimmed.slice(0, expectedCount);
        break;
      }
      picks = trimmed;
    }
    if (picks.length >= expectedCount) break;
  }

  if (picks.length < expectedCount) {
    const byStrength = [...allFlux].sort((a, b) => b.v - a.v);
    for (let sep = 0.45; sep >= 0.2; sep -= 0.02) {
      const greedy = [];
      for (const c of byStrength) {
        if (c.t < 0.08) continue;
        if (greedy.some((p) => Math.abs(p.t - c.t) < sep)) continue;
        greedy.push(c);
        if (greedy.length >= expectedCount) break;
      }
      if (greedy.length >= expectedCount) {
        picks = greedy.slice(0, expectedCount).sort((a, b) => a.t - b.t);
        break;
      }
    }
  }

  picks = picks.slice(0, expectedCount).sort((a, b) => a.t - b.t);

  /** Drop a middle attack squeezed between two neighbors (decay/harmonic blip). */
  const pruned = [];
  for (let i = 0; i < picks.length; i++) {
    const a = picks[i];
    const b = picks[i + 1];
    const c = picks[i + 2];
    const tightTriple =
      b &&
      c &&
      b.t - a.t < 0.48 &&
      c.t - b.t < 0.48 &&
      c.t - a.t < 1.1;
    if (tightTriple) {
      pruned.push(a, c);
      i += 2;
      continue;
    }
    pruned.push(a);
  }
  picks = pruned;

  if (picks.length > expectedCount) {
    picks = picks.slice(0, expectedCount);
  } else if (picks.length < expectedCount) {
    for (const c of [...allFlux].sort((a, b) => b.v - a.v)) {
      if (picks.some((p) => Math.abs(p.t - c.t) < 0.5)) continue;
      picks.push(c);
      if (picks.length >= expectedCount) break;
    }
    picks = picks.sort((a, b) => a.t - b.t);
  }

  while (picks.length < expectedCount && picks.length >= 2) {
    const gaps = [];
    for (let i = 1; i < picks.length; i++) gaps.push(picks[i].t - picks[i - 1].t);
    gaps.sort((a, b) => a - b);
    const step = gaps[Math.floor(gaps.length / 2)] || 0.55;
    const last = picks[picks.length - 1];
    picks.push({ t: last.t + step, v: last.v * 0.9 });
  }
  picks = picks.slice(0, expectedCount);

  const preAttack = 0.02;
  const gapPad = 0.04;
  const totalSec = frames / sampleRate;
  const noteStarts = picks.map((p) => Math.max(0, p.t - preAttack));
  const noteEnds = [];
  for (let i = 0; i < noteStarts.length; i++) {
    if (i + 1 < noteStarts.length) {
      noteEnds.push(Math.max(noteStarts[i] + 0.06, noteStarts[i + 1] - gapPad));
    } else {
      noteEnds.push(Math.min(totalSec, noteStarts[i] + 0.65));
    }
  }

  return { noteStarts, noteEnds };
}