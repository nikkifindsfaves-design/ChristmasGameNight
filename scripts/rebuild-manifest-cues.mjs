/**
 * Recompute noteStarts/noteEnds in manifest from each WAV attack envelope.
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { buildNoteCueTimes } from "../src/tuneCueTimes.js";
import { detectNoteCuesInWav } from "./wavNoteCues.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");

function wavDurationSeconds(filePath) {
  const b = fs.readFileSync(filePath);
  const sampleRate = b.readUInt32LE(24);
  const byteRate = b.readUInt32LE(28);
  const dataSize = b.readUInt32LE(40);
  if (!sampleRate || !dataSize) return 0;
  const channels = b.readUInt16LE(22) || 2;
  return dataSize / (sampleRate * channels);
}

const manifestPath = path.join(root, "public", "tune-recordings", "night-1", "manifest.json");
if (!fs.existsSync(manifestPath)) {
  console.error("No manifest at", manifestPath);
  process.exit(1);
}

const manifest = JSON.parse(fs.readFileSync(manifestPath, "utf8"));
const dir = path.dirname(manifestPath);

for (const [index, clip] of Object.entries(manifest.clips ?? {})) {
  const wavPath = path.join(dir, clip.file);
  if (!fs.existsSync(wavPath) || !clip.notes?.length) continue;
  const dur = wavDurationSeconds(wavPath);
  const n = clip.notes.length;
  const detected = detectNoteCuesInWav(wavPath, n);
  const cues =
    detected.noteStarts.length >= Math.min(n, 5) && detected.noteEnds.length >= Math.min(n, 5)
      ? detected
      : buildNoteCueTimes(clip.notes);
  if (cues !== detected) {
    console.warn(`Song ${index}: onset detect weak (${detected.noteStarts.length}/${n}) — using render timeline`);
  }
  clip.noteStarts = cues.noteStarts.map((t) => Math.round(t * 1000) / 1000);
  clip.noteEnds = cues.noteEnds.map((t) => Math.round(t * 1000) / 1000);
  delete clip.cueEndFractions;
  console.log(`Song ${index}: ${clip.title} — ${n} notes, wav ${dur.toFixed(2)}s, 2-note stop @ ${clip.noteEnds[1]}s`);
}

fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
console.log("Updated", manifestPath);