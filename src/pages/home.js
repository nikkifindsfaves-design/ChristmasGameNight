import { night1 } from "../data/night1.js";
import { night2 } from "../data/night2.js";
import { setSmithMenuWelcomePending, setSnowmanMenuWelcomePending } from "../session.js";
import { getNightData, resetAllData, setNight } from "../state.js";
import { setRoute } from "../router.js";
import { NIGHT_BUTTON_IMAGES } from "../config/nights.js";
import { el, escapeHtml } from "../ui/dom.js";
import { showConfirmDialog } from "../ui/confirmDialog.js";
import { shell } from "../ui/shell.js";

export function render() {
  const root = el(`
    ${shell(
      "",
      `
      <div class="home-menu">
        <p class="home-pick">Choose tonight's family showdown</p>
        <div class="night-btns">
          <button type="button" class="night-btn" data-night="1">
            <img
              class="night-btn__img"
              src="${encodeURI(NIGHT_BUTTON_IMAGES[1])}"
              alt="${escapeHtml(night1.label)}"
            />
          </button>
          <button type="button" class="night-btn" data-night="2">
            <img
              class="night-btn__img"
              src="${encodeURI(NIGHT_BUTTON_IMAGES[2])}"
              alt="${escapeHtml(night2.label)}"
            />
          </button>
        </div>
        <p class="footer-note footer-note--home">
          <button type="button" class="link-btn" data-action="game-settings">Game settings</button>
          <span class="footer-note__sep" aria-hidden="true"> · </span>
          <button type="button" class="link-btn" data-action="how-to-play">How to Play</button>
          <span class="footer-note__sep" aria-hidden="true"> · </span>
          <button type="button" class="link-btn" data-action="reset-all">Reset all saved data</button>
        </p>
      </div>
      `,
      { showBack: false, variant: "home" }
    )}
  `);
  root.querySelectorAll("[data-night]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const nightId = Number(btn.dataset.night);
      setNight(nightId);
      if (nightId === 1) setSmithMenuWelcomePending(true);
      else if (nightId === 2) setSnowmanMenuWelcomePending(true);
      const data = getNightData();
      if (!data.players.length) setRoute({ name: "players" });
      else setRoute({ name: "menu" });
    });
  });
  root.querySelector("[data-action=how-to-play]")?.addEventListener("click", () => {
    setRoute({ name: "howToPlay" });
  });
  root.querySelector("[data-action=game-settings]")?.addEventListener("click", () => {
    setRoute({ name: "gameSettings" });
  });
  root.querySelector("[data-action=reset-all]")?.addEventListener("click", async () => {
    const ok = await showConfirmDialog(root, {
      title: "Reset all saved data",
      message: "Clear all player names, scores, and progress for both nights?",
      cancelLabel: "Keep my data",
      confirmLabel: "Clear everything",
    });
    if (!ok) return;
    resetAllData();
    setRoute({ name: "home" });
  });
  return root;
}