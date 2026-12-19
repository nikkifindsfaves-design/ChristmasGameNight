import { getTuneOutputNode } from "./tuneAudio.js";
import { schedulePianoNote } from "./tunePiano.js";
import { preloadSamplesForNotes } from "./tuneSamplePiano.js";

function audioBufferToWav(buffer) {
  const numCh = buffer.numberOfChannels;
  const sampleRate = buffer.sampleRate;
  const length = buffer.length;
  const bytesPerSample = 2;
  const blockAlign = numCh * bytesPerSample;
  const dataSize = length * blockAlign;
  const ab = new ArrayBuffer(44 + dataSize);
  const view = new DataView(ab);

  function writeStr(offset, s) {
    for (let i = 0; i < s.length; i++) view.setUint8(offset + i, s.charCodeAt(i));
  }

  writeStr(0, "RIFF");
  view.setUint32(4, 36 + dataSize, true);
  writeStr(8, "WAVE");
  writeStr(12, "fmt ");
  view.setUint32(16, 16, true);
  view.setUint16(20, 1, true);
  view.setUint16(22, numCh, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * blockAlign, true);
  view.setUint16(32, blockAlign, true);
  view.setUint16(34, 16, true);
  writeStr(36, "data");
  view.setUint32(40, dataSize, true);

  const channels = [];
  for (let c = 0; c < numCh; c++) channels.push(buffer.getChannelData(c));

  let offset = 44;
  for (let i = 0; i < length; i++) {
    for (let c = 0; c < numCh; c++) {
      const s = Math.max(-1, Math.min(1, channels[c][i]));
      view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
      offset += 2;
    }
  }
  return ab;
}

export async function renderNotesToDataUrl(notes) {
  const sampleRate = 44100;
  let total = 0.12;
  for (const n of notes) total += n.dur + (n.gap ?? 0.07);
  const length = Math.ceil(sampleRate * total);
  const ctx = new OfflineAudioContext(2, length, sampleRate);
  await preloadSamplesForNotes(ctx, notes);
  const out = getTuneOutputNode(ctx);
  let t = 0.08;
  for (const n of notes) {
    if (n.freq > 0) schedulePianoNote(ctx, n.freq, t, n.dur, out, { label: n.label });
    t += n.dur + (n.gap ?? 0.07);
  }
  const rendered = await ctx.startRendering();
  const wav = audioBufferToWav(rendered);
  const blob = new Blob([wav], { type: "audio/wav" });
  return await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

