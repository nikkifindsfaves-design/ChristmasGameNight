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

const MOUTH_DIR = "animations/Snowman/snowman_mouth_shapes";
const WALK_DIR = "animations/Snowman/snowman_walking_frames";

/** @type {Record<string, string>} */
const mouthSrcMap = Object.fromEntries(
  MOUTH_SHAPES.map((shape) => [shape, publicAsset(`${MOUTH_DIR}/snowman_mouth_${shape}.png`)])
);

function walkFrame(name) {
  return publicAsset(`${WALK_DIR}/${name}.png`);
}

/** Entrance → cycle → stop → standing (16 frames @ 8 FPS). */
export const SNOWMAN_WALK_ENTRANCE_FRAMES = [
  ...["01", "02", "03", "04"].map((n) => walkFrame(`walk_entrance_${n}`)),
  ...["01", "02", "03", "04", "05", "06"].map((n) => walkFrame(`walk_cycle_${n}`)),
  ...["01", "02", "03", "04", "05"].map((n) => walkFrame(`walk_stop_${n}`)),
  walkFrame("walk_stop_final_standing"),
];

/** Snowman master + full-canvas Rhubarb mouth overlays (1122×1402). */
export const SNOWMAN_TALKING_LAYOUT = {
  masterWidth: 1122,
  masterHeight: 1402,
  mouth: { x: 0, y: 0, width: 1122, height: 1402 },
  /** Full-canvas mouth PNGs; scale about the carrot anchor on the master. */
  mouthScale: 0.44,
  mouthTransformOrigin: { x: 0.5, y: 0.34 },
  mouthNudgeX: 0.018,
  mouthNudgeY: 0.02,
  stationaryPlate: {
    footY: 1344,
    footCenterX: 485,
    charHeight: 1300,
    charWidth: 557,
  },
};

export const SNOWMAN_MENU_WELCOME_ASSETS = {
  audioSrc: publicAsset("audio/Snowman/snow-intro.wav"),
  timingUrl: publicAsset("audio/Snowman/snow-intro.json"),
  masterSrc: publicAsset("animations/Snowman/snowman_stationary_master.png"),
  mouthSrcMap,
  walkFrames: SNOWMAN_WALK_ENTRANCE_FRAMES,
  walkFps: 8,
  layout: SNOWMAN_TALKING_LAYOUT,
  stageAriaLabel: "Animated talking snowman host",
  /** Walk PNGs are already 1122×1402; skip elf-style rescaling. */
  plateWalkFrames: false,
};

/** Shared snowman walk/mouth/master with per-game Rhubarb audio under `public/audio/Snowman/`. */
export function snowmanTalkingAssetsForGame(audioFile, jsonFile) {
  return {
    ...SNOWMAN_MENU_WELCOME_ASSETS,
    audioSrc: publicAsset(`audio/Snowman/${audioFile}`),
    timingUrl: publicAsset(`audio/Snowman/${jsonFile}`),
  };
}