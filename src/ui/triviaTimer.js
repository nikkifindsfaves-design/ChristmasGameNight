import { TRIVIA_CLIP_GAIN, connectMediaElementToAppAudio, resumeAppAudio } from "../appAudio.js";

export const TRIVIA_TIMER_SECONDS = 20;

/** @type {Record<number, string>} */
const TRIVIA_CLIP_PATH_BY_NIGHT = {
  1: "audio/Trivia Clip Sound 2.mp3",
  2: "audio/Trivia Clip Sound.mp3",
};

function publicAudioUrl(relativePath) {
  const base = import.meta.env.BASE_URL ?? "/";
  const root = base.endsWith("/") ? base : `${base}/`;
  const encoded = relativePath
    .split("/")
    .map((segment) => encodeURIComponent(segment))
    .join("/");
  return `${root}${encoded}`;
}

function triviaClipUrlForNight(night) {
  const path = TRIVIA_CLIP_PATH_BY_NIGHT[night] ?? TRIVIA_CLIP_PATH_BY_NIGHT[2];
  return publicAudioUrl(path);
}

let questionKey = null;
let endsAt = 0;
let clipQuestionKey = null;
let clipLoadedUrl = null;
/** @type {HTMLAudioElement | null} */
let clipAudio = null;
/** @type {ReturnType<typeof setInterval> | null} */
let tickId = null;
/** @type {HTMLElement | null} */
let displayEl = null;
/** @type {HTMLElement | null} */
let valueEl = null;

function stopTriviaClip() {
  clipQuestionKey = null;
  if (!clipAudio) return;
  clipAudio.pause();
  clipAudio.currentTime = 0;
}

/**
 * @param {string} key
 * @param {number} night
 */
async function startTriviaClipForQuestion(key, night) {
  const url = triviaClipUrlForNight(night);
  if (clipQuestionKey === key && clipAudio && !clipAudio.paused && clipLoadedUrl === url) return;

  if (!clipAudio) {
    clipAudio = new Audio(url);
    clipLoadedUrl = url;
    connectMediaElementToAppAudio(clipAudio, TRIVIA_CLIP_GAIN);
  } else {
    clipAudio.pause();
    clipAudio.currentTime = 0;
    if (clipLoadedUrl !== url) {
      clipAudio.src = url;
      clipLoadedUrl = url;
    }
  }

  clipQuestionKey = key;
  await resumeAppAudio();
  try {
    await clipAudio.play();
  } catch {
    /* autoplay blocked until a later gesture */
  }
}

function clearTick() {
  if (tickId !== null) {
    clearInterval(tickId);
    tickId = null;
  }
}

function secondsLeft() {
  if (!endsAt) return 0;
  return Math.max(0, Math.ceil((endsAt - Date.now()) / 1000));
}

function paint() {
  if (!valueEl || !displayEl) return;
  const s = secondsLeft();
  valueEl.textContent = String(s);
  displayEl.classList.toggle("trivia-timer--urgent", s > 0 && s <= 5);
  displayEl.classList.toggle("trivia-timer--done", s === 0);
}

function ensureTick() {
  if (tickId !== null) return;
  tickId = setInterval(() => {
    paint();
    if (secondsLeft() === 0) clearTick();
  }, 200);
}

/** Stops the on-screen countdown only; the clip keeps playing until it ends or a new question starts. */
export function stopTriviaCountdown() {
  questionKey = null;
  endsAt = 0;
  clearTick();
  displayEl = null;
  valueEl = null;
}

export function stopTriviaTimer() {
  stopTriviaCountdown();
  stopTriviaClip();
}

export function teardownTriviaTimer() {
  stopTriviaTimer();
}

/**
 * Show and run the per-question countdown. Re-renders for the same question keep the remaining time.
 * @param {HTMLElement} root
 * @param {number} night
 * @param {number} index
 * @param {{ revealed: boolean }} options
 */
export function bindTriviaTimer(root, night, index, { revealed }) {
  const timerEl = root.querySelector("[data-trivia-timer]");
  const timerValue = root.querySelector("[data-trivia-timer-value]");

  if (revealed || !timerEl || !timerValue) {
    timerEl?.setAttribute("hidden", "");
    if (revealed) stopTriviaTimer();
    return;
  }

  displayEl = timerEl;
  valueEl = timerValue;
  timerEl.removeAttribute("hidden");

  const key = `${night}:${index}`;
  if (questionKey !== key) {
    questionKey = key;
    endsAt = Date.now() + TRIVIA_TIMER_SECONDS * 1000;
    void startTriviaClipForQuestion(key, night);
  }

  paint();
  ensureTick();
}