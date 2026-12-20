import { createElfTalkingAnimation } from "../animations/elf-talking/elf-talking-animation.js";
import "../animations/elf-talking/elf-talking-animation.css";
import { assetsForSnowmanGameIntro } from "../config/gameIntros.js";
import { takeSnowmanGameIntroPending } from "../session.js";
import { getState } from "../state.js";

/** @type {ReturnType<typeof createElfTalkingAnimation> | null} */
let gameSnowman = null;

export function teardownGameSnowmanHost() {
  gameSnowman?.destroy();
  gameSnowman = null;
}

export function gameSnowmanHostOverlayHtml() {
  return `
      <div
        class="game-snowman-host-overlay"
        data-game-snowman-host
        hidden
        aria-label="Kringle Klash snowman host"
      >
        <div class="game-snowman-host-overlay__mount" data-game-snowman-host-mount></div>
        <div class="game-snowman-host-overlay__controls actions">
          <button type="button" class="btn btn--ghost" data-action="menu-host-skip">Skip</button>
        </div>
      </div>`;
}

function hideGameSnowmanOverlay(root) {
  const overlay = root.querySelector("[data-game-snowman-host]");
  if (overlay) overlay.hidden = true;
}

function dismissGameIntro(root) {
  hideGameSnowmanOverlay(root);
  teardownGameSnowmanHost();
}

/**
 * Snowman walk/talk intro for Night 2 games (plays when opened from the game menu).
 * @param {HTMLElement} root Game page root.
 * @param {string} gameId Config id (`trivia`, …).
 * @param {{ onIntroDismissed?: () => void }} [options]
 */
export function bindGameSnowmanHost(root, gameId, options = {}) {
  const { onIntroDismissed } = options;
  const overlay = root.querySelector("[data-game-snowman-host]");
  const mount = root.querySelector("[data-game-snowman-host-mount]");
  if (!mount || !overlay) return;

  const { night } = getState();
  if (night !== 2 || !assetsForSnowmanGameIntro(gameId)) {
    hideGameSnowmanOverlay(root);
    return;
  }

  const shouldAutoplay = takeSnowmanGameIntroPending(gameId);
  if (!shouldAutoplay) {
    if (gameSnowman?.root) {
      overlay.hidden = false;
      mount.replaceChildren(gameSnowman.root);
      overlay.querySelector("[data-action=menu-host-skip]")?.addEventListener("click", () => {
        void gameSnowman?.skipWelcome();
      });
      return;
    }
    hideGameSnowmanOverlay(root);
    return;
  }

  const assets = assetsForSnowmanGameIntro(gameId);
  if (!assets) {
    hideGameSnowmanOverlay(root);
    return;
  }

  overlay.hidden = false;

  const onWelcomeComplete = () => {
    dismissGameIntro(root);
    onIntroDismissed?.();
  };

  if (gameSnowman) {
    teardownGameSnowmanHost();
  }

  gameSnowman = createElfTalkingAnimation(mount, {
    ...assets,
    className: "game-snowman-host__anim",
    hideUntilWalk: true,
    onWelcomeComplete,
  });
  mount.replaceChildren(gameSnowman.root);

  void gameSnowman.ready.then(() => {
    void gameSnowman.play().catch(() => {
      onWelcomeComplete();
    });
  });

  overlay.querySelector("[data-action=menu-host-skip]")?.addEventListener("click", () => {
    void gameSnowman?.skipWelcome();
  });
}