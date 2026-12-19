import { lines as night1TriviaLines } from "./night1/trivia.js";

/** Phase 1: Smith night trivia only; other combos → null. */
export function getHostScript(nightId, gameId) {
  if (nightId === 1 && gameId === "trivia") return night1TriviaLines;
  return null;
}