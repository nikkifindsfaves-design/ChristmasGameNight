import { el, escapeHtml } from "./dom.js";

/**
 * @param {HTMLElement} host
 * @param {{ title?: string, message: string, confirmLabel?: string, cancelLabel?: string }} options
 * @returns {Promise<boolean>}
 */
export function showConfirmDialog(
  host,
  { title = "Are you sure?", message, confirmLabel = "Yes", cancelLabel = "Cancel" } = {}
) {
  if (!message) return Promise.resolve(false);

  return new Promise((resolve) => {
    const dialog = el(`
      <div class="game-confirm" role="dialog" aria-modal="true" aria-labelledby="game-confirm-title" aria-describedby="game-confirm-message">
        <button type="button" class="game-confirm__backdrop" data-action="cancel" aria-label="${escapeHtml(cancelLabel)}"></button>
        <div class="game-confirm__panel">
          <h2 id="game-confirm-title" class="game-confirm__title">${escapeHtml(title)}</h2>
          <p id="game-confirm-message" class="game-confirm__message">${escapeHtml(message)}</p>
          <div class="game-confirm__actions">
            <button type="button" class="btn btn--ghost" data-action="cancel">${escapeHtml(cancelLabel)}</button>
            <button type="button" class="btn btn--primary" data-action="confirm">${escapeHtml(confirmLabel)}</button>
          </div>
        </div>
      </div>
    `);

    const finish = (result) => {
      document.removeEventListener("keydown", onKeyDown);
      dialog.remove();
      resolve(result);
    };

    const onKeyDown = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        finish(false);
      }
    };

    dialog.querySelectorAll('[data-action="cancel"]').forEach((btn) => {
      btn.addEventListener("click", () => finish(false));
    });
    dialog.querySelector('[data-action="confirm"]')?.addEventListener("click", () => finish(true));

    document.addEventListener("keydown", onKeyDown);
    host.appendChild(dialog);
    dialog.querySelector('[data-action="cancel"]')?.focus();
  });
}