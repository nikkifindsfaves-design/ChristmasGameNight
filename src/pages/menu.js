import { gameCardThumbnail, nightConfig } from "../config/nights.js";
import { setRoute } from "../router.js";
import { el, escapeHtml } from "../ui/dom.js";
import { shell } from "../ui/shell.js";

export function render() {
  const cfg = nightConfig();
  const root = el(`
    ${shell(
      "",
      `
      <div class="card-grid card-grid--menu">
        ${cfg.games
          .map((g) => {
            const thumb = gameCardThumbnail(g.id);
            if (thumb) {
              return `
          <button type="button" class="card card--game card--game-has-thumb" data-game="${g.id}">
            <img
              class="card__thumb"
              src="${escapeHtml(encodeURI(thumb))}"
              alt="${escapeHtml(g.name)}"
              loading="lazy"
              decoding="async"
            />
          </button>`;
            }
            return `
          <button type="button" class="card card--game" data-game="${g.id}">
            <span class="card__icon">${g.icon}</span>
            <span class="card__title">${escapeHtml(g.name)}</span>
          </button>`;
          })
          .join("")}
      </div>
      `,
      {
        showBack: false,
        layoutClass: "layout--games",
        hideTopbar: true,
        showHomeButton: true,
        showAuctionButton: true,
      }
    )}
  `);
  root.querySelectorAll("[data-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.game;
      if (id === "trivia") setRoute({ name: "trivia" });
      else if (id === "jar") setRoute({ name: "jar" });
      else if (id === "tune") setRoute({ name: "tune" });
      else if (id === "pictionary") setRoute({ name: "pictionary", step: "split" });
      else setRoute({ name: "stub", game: "placeholder" });
    });
  });
  return root;
}