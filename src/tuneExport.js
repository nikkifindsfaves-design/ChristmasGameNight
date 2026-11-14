import { getTuneClip } from "./state.js";
import { getTuneClipAudio, listTuneClipAudioKeys } from "./tuneClipStore.js";
import { night1 } from "./data/night1.js";

const NIGHT_SONGS = { 1: night1.tuneSongs ?? [] };

function slugTitle(title) {
  return (title || "song")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

function downloadJson(filename, obj) {
  const blob = new Blob([JSON.stringify(obj, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}

/**
 * Download every clip in this browser (IndexedDB + metadata) as one JSON file.
 */
export async function exportAllTuneClipsFromBrowser() {
  let keys = [];
  try {
    keys = await listTuneClipAudioKeys();
  } catch {
    keys = [];
  }

  const byNight = {};
  const seen = new Set();

  for (const key of keys) {
    const m = key.match(/^(\d+)-(\d+)$/);
    if (!m) continue;
    const nightId = Number(m[1]);
    const songIndex = Number(m[2]);
    seen.add(key);
    const audioDataUrl = await getTuneClipAudio(nightId, songIndex);
    if (!audioDataUrl) continue;

    const meta = getTuneClip(nightId, songIndex);
    const song = NIGHT_SONGS[nightId]?.[songIndex];
    const notes = meta?.notes?.length ? meta.notes : (song?.notes ?? []);
    const title = song?.title ?? `Song ${songIndex + 1}`;

    if (!byNight[nightId]) byNight[nightId] = [];
    byNight[nightId].push({
      songIndex,
      title,
      slug: slugTitle(title),
      notes,
      audioDataUrl,
    });
  }

  for (const [nightIdStr, songs] of Object.entries(NIGHT_SONGS)) {
    const nightId = Number(nightIdStr);
    for (let songIndex = 0; songIndex < songs.length; songIndex++) {
      const key = `${nightId}-${songIndex}`;
      if (seen.has(key)) continue;
      const meta = getTuneClip(nightId, songIndex);
      if (!meta?.hasAudio) continue;
      const audioDataUrl = await getTuneClipAudio(nightId, songIndex);
      if (!audioDataUrl) continue;
      const song = songs[songIndex];
      if (!byNight[nightId]) byNight[nightId] = [];
      byNight[nightId].push({
        songIndex,
        title: song.title,
        slug: slugTitle(song.title),
        notes: meta.notes?.length ? meta.notes : (song.notes ?? []),
        audioDataUrl,
      });
    }
  }

  for (const nightId of Object.keys(byNight)) {
    byNight[nightId].sort((a, b) => a.songIndex - b.songIndex);
  }

  const total = Object.values(byNight).reduce((n, arr) => n + arr.length, 0);
  if (total === 0) {
    return { ok: false, message: "No recordings found in this browser." };
  }

  const stamp = new Date().toISOString().slice(0, 10);
  downloadJson(`tune-clips-export-${stamp}.json`, {
    version: 1,
    exportedAt: new Date().toISOString(),
    nights: byNight,
  });

  return { ok: true, count: total };
}