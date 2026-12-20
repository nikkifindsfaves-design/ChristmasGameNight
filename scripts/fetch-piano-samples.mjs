/**
 * One-time download: FluidR3 acoustic grand piano (MusyngKite) via gleitz/midi-js-soundfonts.
 * Files land in public/piano/ for offline play after build.
 */
import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const OUT = join(__dirname, "..", "public", "piano");
const BASE =
  "https://gleitz.github.io/midi-js-soundfonts/MusyngKite/acoustic_grand_piano-mp3";

/** Our note label → MP3 filename on the soundfont (uses flats). */
const FILES = {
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
  D4: "D4",
  Ds4: "Eb4",
  Eb4: "Eb4",
  E4: "E4",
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

const unique = [...new Set(Object.values(FILES))];

await mkdir(OUT, { recursive: true });

let ok = 0;
let fail = 0;
for (const name of unique) {
  const url = `${BASE}/${name}.mp3`;
  const res = await fetch(url);
  if (!res.ok) {
    console.warn(`skip ${name} (${res.status})`);
    fail++;
    continue;
  }
  const buf = Buffer.from(await res.arrayBuffer());
  await writeFile(join(OUT, `${name}.mp3`), buf);
  console.log(`saved ${name}.mp3`);
  ok++;
}

console.log(`\nDone: ${ok} saved, ${fail} failed → ${OUT}`);
if (ok === 0) process.exit(1);
