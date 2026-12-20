import { gameCardThumbnail, nightConfig } from "../config/nights.js";
import { setRoute } from "../router.js";
import { getState } from "../state.js";
import { el, escapeHtml } from "../ui/dom.js";
import { KUSTANBORTER_GAME_INTRO_IDS, SMITH_GAME_INTRO_IDS } from "../config/gameIntros.js";
import { setSmithGameIntroPending, setSnowmanGameIntroPending } from "../session.js";
import { bindMenuSmithElf } from "../ui/menuSmithElf.js";
import { bindMenuSnowmanHost } from "../ui/menuSnowmanHost.js";
import { shell } from "../ui/shell.js";

export function render() {
  const { night } = getState();
  const cfg = nightConfig();
  const smithMenu = night === 1;
  const snowmanMenu = night === 2;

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
      ${
        smithMenu
          ? `
      <div
        class="menu-smith-elf-overlay"
        data-menu-smith-elf
        aria-label="Smith Sleigh-Off host"
      >
        <div class="menu-smith-elf-overlay__mount" data-menu-smith-elf-mount></div>
        <div class="menu-smith-elf-overlay__controls actions">
          <button type="button" class="btn btn--ghost" data-action="smith-elf-skip">Skip</button>
        </div>
      </div>`
          : ""
      }
      ${
        snowmanMenu
          ? `
      <div
        class="menu-snowman-host-overlay"
        data-menu-snowman-host
        hidden
        aria-label="Kringle Klash snowman host"
      >
        <div class="menu-snowman-host-overlay__mount" data-menu-snowman-host-mount></div>
        <div class="menu-snowman-host-overlay__controls actions">
          <button type="button" class="btn btn--ghost" data-action="menu-host-skip">Skip</button>
        </div>
      </div>`
          : ""
      }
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

  if (smithMenu) bindMenuSmithElf(root);
  if (snowmanMenu) bindMenuSnowmanHost(root);

  root.querySelectorAll("[data-game]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.game;
      if (smithMenu && SMITH_GAME_INTRO_IDS.has(id)) {
        setSmithGameIntroPending(id);
      }
      if (snowmanMenu && KUSTANBORTER_GAME_INTRO_IDS.has(id)) {
        setSnowmanGameIntroPending(id);
      }
      if (id === "trivia") setRoute({ name: "trivia" });
      else if (id === "jar") setRoute({ name: "jar" });
      else if (id === "tune") setRoute({ name: "tune" });
      else if (id === "pictionary") setRoute({ name: "pictionary", step: "split" });
      else setRoute({ name: "stub", game: "placeholder" });
    });
  });
  return root;
}