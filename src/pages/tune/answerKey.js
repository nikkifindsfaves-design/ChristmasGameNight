import { el, escapeHtml } from "../../ui/dom.js";
import { showConfirmDialog } from "../../ui/confirmDialog.js";

function answerKeyListHtml(songs) {
  return songs
    .map(
      (song, i) => `
    <li class="tune-answer-key-list__item">
      <span class="tune-answer-key-list__num">${i + 1}</span>
      <span class="tune-answer-key-list__title">${escapeHtml(song.title)}</span>
    </li>`
    )
    .join("");
}

export function tuneAnswerKeyButtonHtml() {
  return `<button type="button" class="tune-answer-key-btn" data-action="tune-answer-key" aria-label="Answer key" title="Answer key"><span aria-hidden="true">🔑</span></button>`;
}

function showTuneAnswerKeyModal(host, songs) {
  const modal = el(`
    <div class="game-confirm tune-answer-key-modal" role="dialog" aria-modal="true" aria-labelledby="tune-answer-key-title">
      <button type="button" class="game-confirm__backdrop" data-action="close" aria-label="Close"></button>
      <div class="game-confirm__panel tune-answer-key-modal__panel">
        <h2 id="tune-answer-key-title" class="game-confirm__title">Answer key</h2>
        <ol class="tune-answer-key-list">
          ${answerKeyListHtml(songs)}
        </ol>
        <div class="game-confirm__actions">
          <button type="button" class="btn btn--primary" data-action="close">Close</button>
        </div>
      </div>
    </div>
  `);

  const close = () => {
    document.removeEventListener("keydown", onKeyDown);
    modal.remove();
  };

  const onKeyDown = (e) => {
    if (e.key === "Escape") {
      e.preventDefault();
      close();
    }
  };

  modal.querySelectorAll('[data-action="close"]').forEach((btn) => {
    btn.addEventListener("click", close);
  });

  document.addEventListener("keydown", onKeyDown);
  host.appendChild(modal);
  modal.querySelector(".game-confirm__panel [data-action=close]")?.focus();
}

export function bindTuneAnswerKey(root, songs) {
  root.querySelector("[data-action=tune-answer-key]")?.addEventListener("click", async () => {
    if (!songs?.length) return;
    const ok = await showConfirmDialog(root, {
      title: "Answer key",
      message: "This will show all answers. Do you want to continue?",
      confirmLabel: "Show answers",
      cancelLabel: "Cancel",
    });
    if (!ok) return;
    showTuneAnswerKeyModal(root, songs);
  });
}