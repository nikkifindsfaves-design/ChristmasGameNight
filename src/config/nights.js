import { night1 } from "../data/night1.js";
import { night2 } from "../data/night2.js";
import { getEffectiveAuctionItems, getState } from "../state.js";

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

export {
  HEADBANDS_MAX_ROUND,
  HEADBANDS_ROUND_CASH,
  headbandsCashForRound,
} from "../headbandsCash.js";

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
  const { night } = getState();
  if (!night) return [];
  return getEffectiveAuctionItems(night);
}

export function auctionGiftCountForNight(nightId) {
  return getEffectiveAuctionItems(nightId).length;
}