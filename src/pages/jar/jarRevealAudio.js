import { connectMediaElementToAppAudio, resumeAppAudio } from "../../appAudio.js";

/** Nominal clip length — animation pacing matches this; end is driven by `ended`. */
export const JAR_REVEAL_DURATION_MS = 10000;

const JAR_REVEAL_NOMINAL_SEC = JAR_REVEAL_DURATION_MS / 1000;

function jarRevealClipUrl() {
  const base = import.meta.env.BASE_URL ?? "/";
  const root = base.endsWith("/") ? base : `${base}/`;
  const path = "audio/Candy Jar.mp3"
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${root}${path}`;
}

const JAR_REVEAL_CLIP_URL = jarRevealClipUrl();

/** @type {HTMLAudioElement | null} */
let clipAudio = null;
/** @type {(() => void) | null} */
let boundOnEnded = null;

function waitForClipMetadata(audio) {
  return new Promise((resolve) => {
    if (audio.readyState >= 1) {
      resolve();
      return;
    }
    audio.addEventListener("loadedmetadata", () => resolve(), { once: true });
    audio.addEventListener("error", () => resolve(), { once: true });
  });
}

function detachEndedListener() {
  if (!clipAudio || !boundOnEnded) return;
  clipAudio.removeEventListener("ended", boundOnEnded);
  boundOnEnded = null;
}

export function stopJarRevealClip() {
  detachEndedListener();
  if (!clipAudio) return;
  clipAudio.pause();
  clipAudio.currentTime = 0;
}

export function teardownJarRevealAudio() {
  stopJarRevealClip();
}

/** 0–1 progress from playback time (nominal length), or null if not playing. */
export function jarRevealAnimationProgress() {
  if (!clipAudio) return null;
  if (clipAudio.ended) return 1;
  if (clipAudio.paused && clipAudio.currentTime <= 0) return null;
  return Math.min(1, clipAudio.currentTime / JAR_REVEAL_NOMINAL_SEC);
}

/** Elapsed ms from the clip timeline, for candy spawn pacing. */
export function jarRevealElapsedMs() {
  if (!clipAudio) return null;
  return clipAudio.currentTime * 1000;
}

/**
 * @param {() => void} onEnded Fires when playback finishes — show final count here.
 * @returns {Promise<boolean>} True if audio is driving the reveal.
 */
export async function playJarRevealClip(onEnded) {
  stopJarRevealClip();
  if (!clipAudio) {
    clipAudio = new Audio(JAR_REVEAL_CLIP_URL);
    connectMediaElementToAppAudio(clipAudio);
  }
  clipAudio.src = JAR_REVEAL_CLIP_URL;
  clipAudio.currentTime = 0;
  await waitForClipMetadata(clipAudio);
  await resumeAppAudio();

  boundOnEnded = () => {
    boundOnEnded = null;
    onEnded();
  };
  clipAudio.addEventListener("ended", boundOnEnded);

  try {
    await clipAudio.play();
    return true;
  } catch {
    detachEndedListener();
    return false;
  }
}