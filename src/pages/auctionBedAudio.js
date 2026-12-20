import { connectMediaElementToAppAudio, resumeAppAudio } from "../appAudio.js";

const AUCTION_BED_TRACKS = [
  "audio/Auction 1.wav",
  "audio/Auction 2.wav",
  "audio/Auction 3.wav",
  "audio/Auction 4.wav",
];

/** If Start auction isn’t clicked by then, bed music begins (loops until bidding closes). */
export const AUCTION_BED_INTRO_DELAY_MS = 30000;

/** Background level only — does not change app master gain. */
const AUCTION_BED_GAIN = 0.22;

function publicAudioUrl(relativePath) {
  const base = import.meta.env.BASE_URL ?? "/";
  const root = base.endsWith("/") ? base : `${base}/`;
  const encoded = relativePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${root}${encoded}`;
}

let lastTrackIndex = -1;
let bedActive = false;
/** @type {HTMLAudioElement | null} */
let bedAudio = null;
/** @type {ReturnType<typeof setTimeout> | null} */
let introDelayTimer = null;
let introDelayConsumed = false;

function pickNextTrackIndex() {
  const n = AUCTION_BED_TRACKS.length;
  if (n <= 1) return 0;
  let idx = lastTrackIndex;
  while (idx === lastTrackIndex) {
    idx = Math.floor(Math.random() * n);
  }
  return idx;
}

function onBedEnded() {
  if (!bedActive || !bedAudio) return;
  bedAudio.currentTime = 0;
  void bedAudio.play().catch(() => {});
}

function ensureBedElement() {
  if (bedAudio) return;
  bedAudio = new Audio();
  connectMediaElementToAppAudio(bedAudio, AUCTION_BED_GAIN);
  bedAudio.addEventListener("ended", onBedEnded);
}

export function isAuctionBedPlaying() {
  return Boolean(bedAudio && !bedAudio.paused && !bedAudio.ended);
}

export function cancelAuctionBedIntroDelay() {
  if (introDelayTimer !== null) {
    clearTimeout(introDelayTimer);
    introDelayTimer = null;
  }
}

/** After host intro: start bed in 30s unless Start auction is clicked first. */
export function armAuctionBedIntroDelay() {
  if (introDelayConsumed || introDelayTimer !== null || isAuctionBedPlaying()) return;
  introDelayTimer = setTimeout(() => {
    introDelayTimer = null;
    introDelayConsumed = true;
    void startNextAuctionBed();
  }, AUCTION_BED_INTRO_DELAY_MS);
}

export function beginAuctionBedFromIntroClick() {
  introDelayConsumed = true;
  cancelAuctionBedIntroDelay();
}

export function stopAuctionBed() {
  bedActive = false;
  if (!bedAudio) return;
  bedAudio.pause();
  bedAudio.currentTime = 0;
  bedAudio.loop = true;
}

export function teardownAuctionBed() {
  cancelAuctionBedIntroDelay();
  introDelayConsumed = false;
  stopAuctionBed();
}

/** Pick a new track (not the same as last) and loop until {@link stopAuctionBed}. */
export async function startNextAuctionBed() {
  cancelAuctionBedIntroDelay();
  introDelayConsumed = true;

  bedActive = false;
  if (bedAudio) {
    bedAudio.pause();
    bedAudio.currentTime = 0;
  }

  const trackIndex = pickNextTrackIndex();
  lastTrackIndex = trackIndex;
  const url = publicAudioUrl(AUCTION_BED_TRACKS[trackIndex]);

  ensureBedElement();
  bedAudio.loop = true;
  bedAudio.src = url;
  bedAudio.currentTime = 0;
  bedActive = true;

  await resumeAppAudio();
  try {
    await bedAudio.play();
  } catch {
    bedActive = false;
  }
}