import { elfTalkingAssetsForGame } from "../animations/elf-talking/assetUrls.js";

/** Night 1 Smith game intros (menu → game). Route game id → `public/audio/` files. */
const GAME_INTRO_MEDIA = {
  trivia: { wav: "christmas-trivia1.wav", json: "christmas-trivia1.json" },
  jar: { wav: "mm-jar.wav", json: "mm-jar.json" },
  tune: { wav: "tune.wav", json: "tune.json" },
  placeholder: { wav: "headbands1.wav", json: "headbands1.json" },
};

/** @type {Set<string>} */
export const SMITH_GAME_INTRO_IDS = new Set(Object.keys(GAME_INTRO_MEDIA));

/**
 * @param {string} gameId
 * @returns {ReturnType<typeof elfTalkingAssetsForGame> | null}
 */
export function assetsForGameIntro(gameId) {
  const media = GAME_INTRO_MEDIA[gameId];
  if (!media) return null;
  return elfTalkingAssetsForGame(media.wav, media.json);
}