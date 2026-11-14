const manifestCache = new Map();

function assetRoot() {
  const base = import.meta.env.BASE_URL ?? "/";
  return base.endsWith("/") ? base : `${base}/`;
}

async function getBundledManifest(nightId) {
  if (manifestCache.has(nightId)) return manifestCache.get(nightId);
  try {
    const res = await fetch(`${assetRoot()}tune-recordings/night-${nightId}/manifest.json`);
    if (!res.ok) {
      manifestCache.set(nightId, null);
      return null;
    }
    const data = await res.json();
    manifestCache.set(nightId, data);
    return data;
  } catch {
    manifestCache.set(nightId, null);
    return null;
  }
}

async function blobToDataUrl(blob) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error);
    reader.readAsDataURL(blob);
  });
}

/** Clip from repo (public/tune-recordings) when present. */
export async function loadBundledTuneClip(nightId, songIndex) {
  const manifest = await getBundledManifest(nightId);
  const entry = manifest?.clips?.[String(songIndex)];
  if (!entry?.file || !entry?.notes?.length) return null;

  try {
    const res = await fetch(`${assetRoot()}tune-recordings/night-${nightId}/${entry.file}`);
    if (!res.ok) return null;
    const blob = await res.blob();
    const audioDataUrl = await blobToDataUrl(blob);
    return { notes: entry.notes, audioDataUrl, hasAudio: true };
  } catch {
    return null;
  }
}