import {
  clearTuneClipMeta,
  getState,
  getTuneClip,
  hasTuneClipAudio,
  remapTuneClipsAfterSongRemoval,
  replaceTuneClips,
  setTuneClipMeta,
} from "./state.js";
import { deleteTuneClipAudio, getTuneClipAudio, putTuneClipAudio } from "./tuneClipStore.js";

export { getTuneClip, hasTuneClipAudio };

async function migrateLegacyClip(nightId, songIndex, clip) {
  if (!clip?.audioDataUrl) return clip;
  await putTuneClipAudio(nightId, songIndex, clip.audioDataUrl);
  setTuneClipMeta(nightId, songIndex, clip.notes);
  return getTuneClip(nightId, songIndex);
}

/** Full clip with audio for playback (audio lives in IndexedDB, not localStorage). */
export async function resolveTuneClip(nightId, songIndex) {
  let clip = getTuneClip(nightId, songIndex);
  if (!clip) return null;
  if (clip.audioDataUrl) {
    clip = await migrateLegacyClip(nightId, songIndex, clip);
  }
  if (!hasTuneClipAudio(clip)) return clip;
  const audioDataUrl = await getTuneClipAudio(nightId, songIndex);
  if (!audioDataUrl) return { ...clip, audioDataUrl: null };
  return { ...clip, audioDataUrl };
}

export async function setTuneClip(nightId, songIndex, clip) {
  await putTuneClipAudio(nightId, songIndex, clip.audioDataUrl);
  setTuneClipMeta(nightId, songIndex, clip.notes);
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
