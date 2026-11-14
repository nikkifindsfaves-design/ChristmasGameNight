import { night1 } from "../data/night1.js";
import { night2 } from "../data/night2.js";
import { getState } from "../state.js";

export const NIGHTS = { 1: night1, 2: night2 };

export const NIGHT_BUTTON_IMAGES = {
  1: "/The Smith Sleigh-Off@2x.png",
  2: "/The Kustanborter Kringle Klash@2x.png",
};

export const GAME_THUMBNAILS = {
  trivia: "/Christmas Trivia@2x.png",
  jar: "/Guess the Jar@2x.png",
  tune: "/Name That Christmas Tune@2x.png",
  pictionary: "/Christmas Pictionary@2x.png",
  placeholder: "/Christmas Headbands@2x.png",
};

export const HEADBANDS_ROUND_CASH = [
  { rounds: "1–2", amount: 500 },
  { rounds: "3–4", amount: 400 },
  { rounds: "5–6", amount: 300 },
  { rounds: "7–8", amount: 200 },
  { rounds: "9–10", amount: 100 },
];

export function gameCardThumbnail(gameId) {
  return GAME_THUMBNAILS[gameId] ?? null;
}

export function nightConfig() {
  const { night } = getState();
  return night ? NIGHTS[night] : null;
}

export function tuneSongsList() {
  return nightConfig()?.tuneSongs ?? [];
}

export function auctionItemsList() {
  return nightConfig()?.auctionItems ?? [];
}