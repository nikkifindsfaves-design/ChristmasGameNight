/**
 * Shared audio bus so cast / HDMI output levels stay consistent:
 * HTML media and Web Audio both route through one gain node to destination.
 */

/** Piano + tune clips — often quiet on TV cast unless boosted on the Web Audio path. */
export const TUNE_MASTER_GAIN = 8;

/**
 * Host speechSynthesis (cannot be routed through Web Audio); keep below 1 so it
 * is closer to media routed through the bus when tab-casting.
 */
export const HOST_TTS_VOLUME = 0.72;

/** Trivia countdown clip — source masters are hot; keep below host narration on the shared bus. */
export const TRIVIA_CLIP_GAIN = 0.4;

let audioCtx = null;
let masterGain = null;
const connectedMedia = new WeakSet();

export function getAppAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

/** Single output stage for both media elements and tune synthesis. */
export function getAppMasterGain() {
  const ctx = getAppAudioContext();
  if (!masterGain || masterGain.context !== ctx) {
    masterGain = ctx.createGain();
    masterGain.gain.value = 1;
    masterGain.connect(ctx.destination);
  }
  return masterGain;
}

export async function resumeAppAudio() {
  const ctx = getAppAudioContext();
  if (ctx.state === "suspended") await ctx.resume();
}

/**
 * Send an HTML media element through the same Web Audio output as Name That Tune.
 * @param {HTMLMediaElement} mediaEl
 * @param {number} [elementGain=1] Per-clip boost (does not change master or other sources).
 */
export function connectMediaElementToAppAudio(mediaEl, elementGain = 1) {
  if (!(mediaEl instanceof HTMLMediaElement) || connectedMedia.has(mediaEl)) return;

  const ctx = getAppAudioContext();
  try {
    const source = ctx.createMediaElementSource(mediaEl);
    const gain = ctx.createGain();
    gain.gain.value = elementGain;
    source.connect(gain);
    gain.connect(getAppMasterGain());
    connectedMedia.add(mediaEl);
  } catch {
    // Element already has a MediaElementSource; leave native playback as-is.
  }
}