# Back up tune recordings into the repo

1. `npm run dev` in **the same browser** you used to record.
2. Home → **Export tune recordings** (downloads a JSON file).
3. Save that file here as **`tune-clips-export.json`**.
4. Run: `node scripts/extract-tune-clips.mjs`

Outputs WAVs + `manifest.json` under `public/tune-recordings/` — commit those folders.