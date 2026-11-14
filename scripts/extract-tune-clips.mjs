/**
 * Turn a browser export into repo files.
 *
 * 1. Home → Export tune recordings (same Chrome you recorded in)
 * 2. Save the JSON as: data/tune-recordings/tune-clips-export.json
 * 3. node scripts/extract-tune-clips.mjs
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { buildNoteCueTimes } from "../src/tuneCueTimes.js";
import { detectNoteCuesInWav } from "./wavNoteCues.mjs";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const exportDir = path.join(root, "data", "tune-recordings");

function findExportJson() {
  const exact = path.join(exportDir, "tune-clips-export.json");
  if (fs.existsSync(exact)) return exact;
  if (!fs.existsSync(exportDir)) return null;
  const matches = fs
    .readdirSync(exportDir)
    .filter((f) => /^tune-clips-export.*\.json$/i.test(f))
    .map((f) => path.join(exportDir, f))
    .sort((a, b) => fs.statSync(b).mtimeMs - fs.statSync(a).mtimeMs);
  return matches[0] ?? null;
}

const inPath = findExportJson();

function wavDurationSeconds(filePath) {
  const b = fs.readFileSync(filePath);
  const sampleRate = b.readUInt32LE(24);
  const dataSize = b.readUInt32LE(40);
  const channels = b.readUInt16LE(22) || 2;
  return dataSize / (sampleRate * channels);
}

function dataUrlToBuffer(dataUrl) {
  const m = String(dataUrl).match(/^data:([^;]+);base64,(.+)$/s);
  if (!m) throw new Error("Not a base64 data URL");
  return Buffer.from(m[2], "base64");
}

if (!inPath) {
  console.error(`Missing: put tune-clips-export-*.json in data/tune-recordings/`);
  console.error("Export from the app first, then save the download there.");
  process.exit(1);
}

console.log(`Using ${path.relative(root, inPath)}`);

const raw = JSON.parse(fs.readFileSync(inPath, "utf8"));
const nights = raw.nights ?? {};

for (const [nightId, clips] of Object.entries(nights)) {
  const outDir = path.join(root, "public", "tune-recordings", `night-${nightId}`);
  fs.mkdirSync(outDir, { recursive: true });

  const manifest = { version: 1, nightId: Number(nightId), clips: {} };

  for (const clip of clips) {
    const idx = String(clip.songIndex).padStart(2, "0");
    const base = `${idx}-${clip.slug || clip.songIndex}.wav`;
    const wavPath = path.join(outDir, base);
    fs.writeFileSync(wavPath, dataUrlToBuffer(clip.audioDataUrl));
    const wavDur = wavDurationSeconds(wavPath);
    const detected = detectNoteCuesInWav(wavPath, clip.notes.length);
    const { noteStarts, noteEnds } =
      detected.noteStarts.length >= Math.min(clip.notes.length, 5)
        ? detected
        : buildNoteCueTimes(clip.notes);
    manifest.clips[String(clip.songIndex)] = {
      file: base,
      title: clip.title,
      notes: clip.notes,
      noteStarts: noteStarts.map((t) => Math.round(t * 1000) / 1000),
      noteEnds: noteEnds.map((t) => Math.round(t * 1000) / 1000),
    };
    console.log(`Wrote ${path.relative(root, wavPath)}`);
  }

  const manifestPath = path.join(outDir, "manifest.json");
  fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
  console.log(`Wrote ${path.relative(root, manifestPath)} (${clips.length} clips)`);
}

console.log("Done. Commit public/tune-recordings/ to keep recordings in the repo.");