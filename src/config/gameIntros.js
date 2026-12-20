import { elfTalkingAssetsForGame } from "../animations/elf-talking/assetUrls.js";
import { snowmanTalkingAssetsForGame } from "../animations/snowman-talking/assetUrls.js";

/** Night 1 Smith game intros (menu → game). Route game id → `public/audio/` files. */
const GAME_INTRO_MEDIA = {
  trivia: { wav: "christmas-trivia1.wav", json: "christmas-trivia1.json" },
  jar: { wav: "mm-jar.wav", json: "mm-jar.json" },
  tune: { wav: "tune.wav", json: "tune.json" },
  placeholder: { wav: "headbands1.wav", json: "headbands1.json" },
  auction: { wav: "elf-auction.wav", json: "elf-auction.json" },
};

/** Night 2 Kringle Klash game intros → `public/audio/Snowman/`. */
const KUSTANBORTER_GAME_INTRO_MEDIA = {
  trivia: { wav: "snow-trivia.wav", json: "snow-trivia.json" },
  jar: { wav: "snow-jar.wav", json: "snow-jar.json" },
  tune: { wav: "snow-tune.wav", json: "snow-tune.json" },
  placeholder: { wav: "snow-bands.wav", json: "snow-bands.json" },
  auction: { wav: "snow-auction.wav", json: "snow-auction.json" },
};

/** @type {Set<string>} */
export const SMITH_GAME_INTRO_IDS = new Set(Object.keys(GAME_INTRO_MEDIA));

/** @type {Set<string>} */
export const KUSTANBORTER_GAME_INTRO_IDS = new Set(Object.keys(KUSTANBORTER_GAME_INTRO_MEDIA));

/**
 * @param {string} gameId
 * @returns {ReturnType<typeof elfTalkingAssetsForGame> | null}
 */
export function assetsForGameIntro(gameId) {
  const media = GAME_INTRO_MEDIA[gameId];
  if (!media) return null;
  return elfTalkingAssetsForGame(media.wav, media.json);
}

/**
 * @param {string} gameId
 * @returns {ReturnType<typeof snowmanTalkingAssetsForGame> | null}
 */
export function assetsForSnowmanGameIntro(gameId) {
  const media = KUSTANBORTER_GAME_INTRO_MEDIA[gameId];
  if (!media) return null;
  return snowmanTalkingAssetsForGame(media.wav, media.json);
}