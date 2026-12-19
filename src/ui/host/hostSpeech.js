import { hostCharacterSettings } from "../../config/host.js";
import { getState } from "../../state.js";

let activeController = null;

function pickVoice(settings) {
  const synth = window.speechSynthesis;
  if (!synth) return null;
  const voices = synth.getVoices();
  if (!voices.length) return null;

  const needle = settings?.voiceNameIncludes?.trim();
  const lang = settings?.voiceLang || "en";

  if (needle) {
    const match = voices.find((v) => v.name.includes(needle));
    if (match) return match;
  }

  const en = voices.find((v) => v.lang.startsWith(lang) && v.localService);
  if (en) return en;

  return voices.find((v) => v.lang.startsWith(lang)) ?? voices[0];
}

function createUtterance(text, settings) {
  const u = new SpeechSynthesisUtterance(text);
  const tts = settings?.tts ?? {};
  u.rate = tts.rate ?? 1;
  u.pitch = tts.pitch ?? 1;
  u.volume = tts.volume ?? 1;
  const voice = pickVoice(settings);
  if (voice) u.voice = voice;
  return u;
}

/**
 * @param {string[]} lines
 * @param {{
 *   settings?: import('../../config/host.js').HOST_CHARACTER['elf'] | null,
 *   onLineStart?: (line: string, index: number) => void,
 *   onLineEnd?: (line: string, index: number) => void,
 *   onComplete?: () => void,
 *   onSpeakingChange?: (speaking: boolean) => void,
 * }} callbacks
 */
export function createHostSpeech(lines, callbacks = {}) {
  const synth = window.speechSynthesis;
  const { night } = getState();
  const settings = callbacks.settings ?? hostCharacterSettings(night);

  let index = 0;
  let finished = false;
  let skipped = false;
  let destroyed = false;
  let currentUtterance = null;

  const notifySpeaking = (speaking) => callbacks.onSpeakingChange?.(speaking);

  const speakCurrent = () => {
    if (destroyed || finished || skipped) return;
    if (!synth || !lines.length) {
      finished = true;
      notifySpeaking(false);
      callbacks.onComplete?.();
      return;
    }

    if (index >= lines.length) {
      finished = true;
      notifySpeaking(false);
      callbacks.onComplete?.();
      return;
    }

    const line = lines[index];
    callbacks.onLineStart?.(line, index);

    currentUtterance = createUtterance(line, settings);
    currentUtterance.onstart = () => notifySpeaking(true);
    currentUtterance.onend = () => {
      notifySpeaking(false);
      callbacks.onLineEnd?.(line, index);
      index += 1;
      currentUtterance = null;
      speakCurrent();
    };
    currentUtterance.onerror = () => {
      notifySpeaking(false);
      callbacks.onLineEnd?.(line, index);
      index += 1;
      currentUtterance = null;
      speakCurrent();
    };

    synth.speak(currentUtterance);
  };

  const ensureVoices = () => {
    if (synth?.getVoices().length) {
      speakCurrent();
      return;
    }
    const onVoices = () => {
      synth.removeEventListener("voiceschanged", onVoices);
      if (!destroyed && !finished && !skipped && index === 0 && !currentUtterance) {
        speakCurrent();
      }
    };
    synth.addEventListener("voiceschanged", onVoices);
  };

  const controller = {
    start() {
      if (!lines?.length) {
        finished = true;
        callbacks.onComplete?.();
        return;
      }
      index = 0;
      finished = false;
      skipped = false;
      synth?.cancel();
      ensureVoices();
    },

    replay() {
      if (!lines?.length) return;
      finished = false;
      skipped = false;
      index = 0;
      synth?.cancel();
      currentUtterance = null;
      ensureVoices();
    },

    skip() {
      skipped = true;
      finished = true;
      synth?.cancel();
      currentUtterance = null;
      notifySpeaking(false);
      callbacks.onComplete?.();
    },

    stop() {
      destroyed = true;
      skipped = true;
      finished = true;
      synth?.cancel();
      currentUtterance = null;
      notifySpeaking(false);
    },

    isFinished: () => finished || skipped,
  };

  activeController = controller;
  return controller;
}

/** Cancel any in-flight host speech (e.g. route back). */
export function stopHostSpeech() {
  activeController?.stop();
  activeController = null;
  window.speechSynthesis?.cancel();
}