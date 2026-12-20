import {
  clearTuneClipMeta,
  getState,
  getTuneClip,
  hasTuneClipAudio,
  remapTuneClipsAfterSongRemoval,
  replaceTuneClips,
  setTuneClipMeta,
} from "./state.js";
import {
  deleteTuneClipAudio,
  getTuneClipAudio,
  listTuneClipAudioKeys,
  putTuneClipAudio,
} from "./tuneClipStore.js";
import { night1 } from "./data/night1.js";
import { night2 } from "./data/night2.js";
import { loadBundledTuneClip } from "./tuneBundled.js";
import { buildNoteCueTimes } from "./tuneCueTimes.js";

export { getTuneClip, hasTuneClipAudio };

async function migrateLegacyClip(nightId, songIndex, clip) {
  if (!clip?.audioDataUrl) return clip;
  await putTuneClipAudio(nightId, songIndex, clip.audioDataUrl);
  setTuneClipMeta(nightId, songIndex, clip.notes);
  return getTuneClip(nightId, songIndex);
}

/** Repo recordings win over browser IndexedDB (avoids stale/wrong clips). */
export async function resolveTuneClip(nightId, songIndex) {
  const bundled = await loadBundledTuneClip(nightId, songIndex);
  if (bundled?.audioUrl || bundled?.audioDataUrl) return bundled;

  let clip = getTuneClip(nightId, songIndex);
  if (clip?.audioDataUrl) {
    clip = await migrateLegacyClip(nightId, songIndex, clip);
  }
  if (clip && hasTuneClipAudio(clip)) {
    const audioDataUrl = await getTuneClipAudio(nightId, songIndex);
    if (audioDataUrl) return { ...clip, audioDataUrl };
  }

  const orphanAudio = await getTuneClipAudio(nightId, songIndex);
  if (orphanAudio) {
    const song = NIGHT_TUNE_SONGS[nightId]?.[songIndex];
    const notes = clip?.notes?.length ? clip.notes : (song?.notes ?? []);
    if (notes.length) return { notes, audioDataUrl: orphanAudio, hasAudio: true };
  }

  return null;
}

export async function setTuneClip(nightId, songIndex, clip) {
  await putTuneClipAudio(nightId, songIndex, clip.audioDataUrl);
  const cues =
    clip.noteStarts?.length === clip.notes.length && clip.noteEnds?.length === clip.notes.length
      ? { noteStarts: clip.noteStarts, noteEnds: clip.noteEnds }
      : buildNoteCueTimes(clip.notes);
  setTuneClipMeta(nightId, songIndex, clip.notes, cues);
}

export async function clearTuneClip(nightId, songIndex) {
  clearTuneClipMeta(nightId, songIndex);
  await deleteTuneClipAudio(nightId, songIndex).catch(() => {});
}

/** Last Christmas was index 12 (song 13); Frosty clip often saved at 13 — shift down once. */
const REMOVED_LAST_CHRISTMAS_INDEX = 12;
const CLIP_REMAP_FLAG = "christmasgamenight-tune-clip-remap-v1";

export async function migrateTuneClipsAfterLastChristmasRemoval() {
  if (localStorage.getItem(CLIP_REMAP_FLAG)) return;
  const { nights } = getState();
  for (const nightKey of Object.keys(nights ?? {})) {
    const nightId = Number(nightKey);
    remapTuneClipsAfterSongRemoval(nightId, REMOVED_LAST_CHRISTMAS_INDEX);
    const indices = Object.keys(nights[nightKey].tuneClips ?? {})
      .map(Number)
      .filter((k) => Number.isFinite(k));
    const maxK = indices.length ? Math.max(...indices) : REMOVED_LAST_CHRISTMAS_INDEX;
    for (let k = maxK; k > REMOVED_LAST_CHRISTMAS_INDEX; k--) {
      const audio = await getTuneClipAudio(nightId, k);
      if (audio) {
        await putTuneClipAudio(nightId, k - 1, audio);
      }
      await deleteTuneClipAudio(nightId, k).catch(() => {});
    }
    await deleteTuneClipAudio(nightId, REMOVED_LAST_CHRISTMAS_INDEX).catch(() => {});
  }
  localStorage.setItem(CLIP_REMAP_FLAG, "1");
}

/** Clips were one index too low (Frosty played Santa Baby). Clear Frosty; shift 12→13 … 18→19. */
const FROSTY_SONG_INDEX = 12;
const TUNE_SONG_COUNT = 20;
const CLIP_FIX_V2 = "christmasgamenight-tune-clip-fix-v2";

export async function migrateTuneClipsFixOneSlotOffset() {
  if (localStorage.getItem(CLIP_FIX_V2)) return;
  const { nights } = getState();
  const lastIndex = TUNE_SONG_COUNT - 1;

  for (const nightKey of Object.keys(nights ?? {})) {
    const nightId = Number(nightKey);
    const night = nights[nightKey];
    const oldMeta = night.tuneClips ?? {};

    const newMeta = {};
    for (let i = 0; i < FROSTY_SONG_INDEX; i++) {
      const clip = oldMeta[String(i)];
      if (clip) newMeta[String(i)] = clip;
    }
    for (let i = FROSTY_SONG_INDEX + 1; i <= lastIndex; i++) {
      const clip = oldMeta[String(i - 1)];
      if (clip) newMeta[String(i)] = clip;
    }
    replaceTuneClips(nightId, newMeta);

    for (let i = lastIndex; i >= FROSTY_SONG_INDEX + 1; i--) {
      const audio = await getTuneClipAudio(nightId, i - 1);
      await deleteTuneClipAudio(nightId, i).catch(() => {});
      if (audio) await putTuneClipAudio(nightId, i, audio);
    }
    await deleteTuneClipAudio(nightId, FROSTY_SONG_INDEX).catch(() => {});
  }
  localStorage.setItem(CLIP_FIX_V2, "1");
}

/** Move legacy WAV data URLs out of localStorage into IndexedDB. */
const NIGHT_TUNE_SONGS = {
  1: night1.tuneSongs ?? [],
  2: night2.tuneSongs ?? [],
};

/**
 * Re-link IndexedDB audio after "Reset all" cleared localStorage clip metadata.
 * Timing uses the built-in song note list when custom recorder timing was lost.
 */
export async function recoverOrphanTuneClipsFromIdb() {
  let keys = [];
  try {
    keys = await listTuneClipAudioKeys();
  } catch {
    return 0;
  }
  let recovered = 0;
  for (const key of keys) {
    const m = key.match(/^(\d+)-(\d+)$/);
    if (!m) continue;
    const nightId = Number(m[1]);
    const songIndex = Number(m[2]);
    const existing = getTuneClip(nightId, songIndex);
    if (existing?.hasAudio) continue;
    const audio = await getTuneClipAudio(nightId, songIndex);
    if (!audio) continue;
    const song = NIGHT_TUNE_SONGS[nightId]?.[songIndex];
    const notes = song?.notes;
    if (!notes?.length) continue;
    setTuneClipMeta(nightId, songIndex, notes);
    recovered += 1;
  }
  return recovered;
}

export async function migrateLegacyTuneClips() {
  const { nights } = getState();
  for (const [nightKey, night] of Object.entries(nights ?? {})) {
    const nightId = Number(nightKey);
    for (const [songIndex, clip] of Object.entries(night.tuneClips ?? {})) {
      if (clip?.audioDataUrl) {
        await migrateLegacyClip(nightId, Number(songIndex), clip);
      }
    }
  }
}
