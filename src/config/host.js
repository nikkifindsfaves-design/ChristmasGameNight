import { HOST_TTS_VOLUME } from "../appAudio.js";

/** Per-night host character (Phase 1: night 1 → elf only). */
export const HOST_BY_NIGHT = {
  1: "elf",
};

/**
 * TTS + voice hints per character.
 * After first run in Chrome/Edge, set voiceNameIncludes to a substring of your chosen voice name.
 */
export const HOST_CHARACTER = {
  elf: {
    tts: {
      rate: 1.02,
      pitch: 1.12,
      volume: HOST_TTS_VOLUME,
    },
    /** Match installed Windows voice; empty = browser default. */
    voiceNameIncludes: "",
    voiceLang: "en",
  },
};

export function hostTypeForNight(night) {
  return HOST_BY_NIGHT[night] ?? null;
}

export function hostCharacterSettings(night) {
  const type = hostTypeForNight(night);
  return type ? HOST_CHARACTER[type] ?? null : null;
}