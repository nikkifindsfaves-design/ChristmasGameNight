import { createElfTalkingAnimation } from "../animations/elf-talking/elf-talking-animation.js";
import "../animations/elf-talking/elf-talking-animation.css";
import { assetsForGameIntro } from "../config/gameIntros.js";
import { takeSmithGameIntroPending } from "../session.js";
import { getState } from "../state.js";

/** @type {ReturnType<typeof createElfTalkingAnimation> | null} */
let gameElf = null;

export function teardownGameSmithElf() {
  gameElf?.destroy();
  gameElf = null;
}

export function gameSmithElfOverlayHtml() {
  return `
      <div
        class="game-smith-elf-overlay"
        data-game-smith-elf
        hidden
        aria-label="Smith Sleigh-Off host"
      >
        <div class="game-smith-elf-overlay__mount" data-game-smith-elf-mount></div>
        <div class="game-smith-elf-overlay__controls actions">
          <button type="button" class="btn btn--ghost" data-action="smith-elf-skip">Skip</button>
        </div>
      </div>`;
}

function hideGameElfOverlay(root) {
  const overlay = root.querySelector("[data-game-smith-elf]");
  if (overlay) overlay.hidden = true;
}

function dismissGameIntro(root) {
  hideGameElfOverlay(root);
  teardownGameSmithElf();
}

/**
 * Smith walk/talk intro for Night 1 games (plays when opened from the game menu).
 * @param {HTMLElement} root Game page root.
 * @param {string} gameId Config id (`trivia`, `jar`, `tune`, `placeholder`, …).
 * @param {{ onIntroDismissed?: () => void }} [options]
 */
export function bindGameSmithElf(root, gameId, options = {}) {
  const { onIntroDismissed } = options;
  const overlay = root.querySelector("[data-game-smith-elf]");
  const mount = root.querySelector("[data-game-smith-elf-mount]");
  if (!mount || !overlay) return;

  const { night } = getState();
  if (night !== 1 || !assetsForGameIntro(gameId)) {
    hideGameElfOverlay(root);
    return;
  }

  const shouldAutoplay = takeSmithGameIntroPending(gameId);
  if (!shouldAutoplay) {
    if (gameElf?.root) {
      overlay.hidden = false;
      mount.replaceChildren(gameElf.root);
      root.querySelector("[data-action=smith-elf-skip]")?.addEventListener("click", () => {
        void gameElf?.skipWelcome();
      });
      return;
    }
    hideGameElfOverlay(root);
    return;
  }

  const assets = assetsForGameIntro(gameId);
  if (!assets) {
    hideGameElfOverlay(root);
    return;
  }

  overlay.hidden = false;

  const onWelcomeComplete = () => {
    dismissGameIntro(root);
    onIntroDismissed?.();
  };

  if (gameElf) {
    teardownGameSmithElf();
  }

  gameElf = createElfTalkingAnimation(mount, {
    ...assets,
    className: "game-smith-elf__anim",
    hideUntilWalk: true,
    onWelcomeComplete,
  });
  mount.replaceChildren(gameElf.root);

  void gameElf.ready.then(() => {
    void gameElf.play().catch(() => {
      onWelcomeComplete();
    });
  });

  root.querySelector("[data-action=smith-elf-skip]")?.addEventListener("click", () => {
    void gameElf?.skipWelcome();
  });
}