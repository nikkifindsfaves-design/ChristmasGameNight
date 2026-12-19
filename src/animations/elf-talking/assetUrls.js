const MOUTH_SHAPES = ["A", "B", "C", "D", "E", "F", "G", "H", "X"];

function assetRoot() {
  const base = import.meta.env.BASE_URL ?? "/";
  return base.endsWith("/") ? base : `${base}/`;
}

function publicAsset(path) {
  const encoded = path
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${assetRoot()}${encoded}`;
}

/** @type {Record<string, string>} */
const mouthSrcMap = Object.fromEntries(
  MOUTH_SHAPES.map((shape) => [shape, publicAsset(`animations/mouth_${shape}.png`)])
);

const WALK_FRAME_DIR = "animations/smith_sleigh_off_matching_walking_frames";

/** @type {readonly string[]} Single 2s walk-in @ 8 FPS (16 matching frames). */
export const ELF_WALK_ENTRANCE_FRAMES = Array.from({ length: 16 }, (_, i) =>
  publicAsset(`${WALK_FRAME_DIR}/walk_match_${String(i + 1).padStart(2, "0")}.png`)
);

/**
 * Smith talking-elf asset URLs (`vite.config` uses `base: "./"`).
 * Audio and Rhubarb JSON live under `public/audio/`; mouth PNGs under `public/animations/`.
 * Master artwork lives under `public/animations/`.
 */
export const ELF_TALKING_ASSETS = {
  /** Paired with `elf_welcome.json` (Rhubarb was generated from this recording). */
  audioSrc: publicAsset("audio/elf_welcome.wav"),
  masterSrc: publicAsset("animations/stationary_elf_master_clean_final.png"),
  mouthSrcMap,
  timingUrl: publicAsset("audio/elf_welcome.json"),
  walkFrames: ELF_WALK_ENTRANCE_FRAMES,
  walkFps: 8,
};

/** Shared walk/mouth/master with per-game Rhubarb audio under `public/audio/`. */
export function elfTalkingAssetsForGame(audioFile, jsonFile) {
  return {
    ...ELF_TALKING_ASSETS,
    audioSrc: publicAsset(`audio/${audioFile}`),
    timingUrl: publicAsset(`audio/${jsonFile}`),
  };
}