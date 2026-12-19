import { escapeHtml } from "../dom.js";
import { elfHostSvgHtml } from "./elfHost.js";

const HOST_SVG = {
  elf: elfHostSvgHtml,
};

export function hostSvgForType(type) {
  const fn = HOST_SVG[type];
  return fn ? fn() : elfHostSvgHtml();
}

/**
 * @param {{ hostType?: string, title?: string, caption?: string, stageHtml?: string | null }} opts
 */
export function hostPanelHtml({
  hostType = "elf",
  title = "Your host",
  caption = "",
  stageHtml = undefined,
} = {}) {
  const stageContent =
    stageHtml !== undefined ? stageHtml : hostSvgForType(hostType);
  return `
    <section class="host-panel panel" data-host-panel>
      <h2 class="panel__title host-panel__title">${escapeHtml(title)}</h2>
      <div class="host-panel__stage" data-host-stage>
        ${stageContent}
      </div>
      <p class="host-panel__caption" data-host-caption aria-live="polite">${escapeHtml(caption)}</p>
      <div class="host-panel__actions actions">
        <button type="button" class="btn btn--ghost" data-action="host-skip">Skip</button>
        <button type="button" class="btn btn--ghost" data-action="host-replay">Replay</button>
        <button
          type="button"
          class="btn btn--primary btn--big host-panel__continue"
          data-action="host-continue"
          hidden
          disabled
        >
          Continue
        </button>
      </div>
    </section>`;
}

/**
 * @param {ParentNode} root
 */
export function queryHostPanel(root) {
  const panel = root.querySelector("[data-host-panel]");
  return {
    panel,
    caption: root.querySelector("[data-host-caption]"),
    continueBtn: root.querySelector("[data-action=host-continue]"),
    skipBtn: root.querySelector("[data-action=host-skip]"),
    replayBtn: root.querySelector("[data-action=host-replay]"),
    stage: root.querySelector("[data-host-stage]"),
  };
}

/**
 * @param {HTMLButtonElement | null} btn
 * @param {boolean} enabled
 */
export function setHostContinueEnabled(btn, enabled) {
  if (!btn) return;
  if (enabled) {
    btn.hidden = false;
    btn.disabled = false;
  } else {
    btn.hidden = true;
    btn.disabled = true;
  }
}

/**
 * @param {HTMLElement | null} captionEl
 * @param {string} text
 */
export function setHostCaption(captionEl, text) {
  if (captionEl) captionEl.textContent = text;
}