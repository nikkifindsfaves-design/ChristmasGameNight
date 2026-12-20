import { connectMediaElementToAppAudio, resumeAppAudio } from "../appAudio.js";

function gavelClipUrl() {
  const base = import.meta.env.BASE_URL ?? "/";
  const root = base.endsWith("/") ? base : `${base}/`;
  const path = "audio/Gavel.wav"
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${root}${path}`;
}

const GAVEL_CLIP_URL = gavelClipUrl();

/** Short clip — boost on the Web Audio path only (master gain stays 1). */
const GAVEL_PLAYBACK_GAIN = 3;

/** @type {HTMLAudioElement | null} */
let gavelAudio = null;

/** Short one-shot when bidding closes. */
export async function playAuctionGavelSound() {
  if (!gavelAudio) {
    gavelAudio = new Audio(GAVEL_CLIP_URL);
    connectMediaElementToAppAudio(gavelAudio, GAVEL_PLAYBACK_GAIN);
  }
  gavelAudio.pause();
  gavelAudio.currentTime = 0;
  await resumeAppAudio();
  try {
    await gavelAudio.play();
  } catch {
    /* blocked or missing file */
  }
}