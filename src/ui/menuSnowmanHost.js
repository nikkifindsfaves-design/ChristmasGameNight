import { createElfTalkingAnimation } from "../animations/elf-talking/elf-talking-animation.js";
import { SNOWMAN_MENU_WELCOME_ASSETS } from "../animations/snowman-talking/assetUrls.js";
import "../animations/elf-talking/elf-talking-animation.css";
import {
  consumeSnowmanMenuWelcomePending,
  isSnowmanMenuWelcomePending,
  markSnowmanMenuWelcomeDismissed,
} from "../session.js";

/** @type {ReturnType<typeof createElfTalkingAnimation> | null} */
let menuSnowman = null;

export function teardownMenuSnowmanHost() {
  menuSnowman?.destroy();
  menuSnowman = null;
}

function hideMenuSnowmanOverlay(root) {
  const overlay = root.querySelector("[data-menu-snowman-host]");
  if (overlay) overlay.hidden = true;
}

function dismissMenuWelcome(root) {
  markSnowmanMenuWelcomeDismissed();
  hideMenuSnowmanOverlay(root);
  teardownMenuSnowmanHost();
}

/**
 * Mount the Kringle Klash snowman into the Night 2 game menu.
 * @param {HTMLElement} root Menu page root.
 */
export function bindMenuSnowmanHost(root) {
  const overlay = root.querySelector("[data-menu-snowman-host]");
  const mount = root.querySelector("[data-menu-snowman-host-mount]");
  if (!mount || !overlay) return;

  const shouldAutoplay = isSnowmanMenuWelcomePending();
  if (!shouldAutoplay) {
    hideMenuSnowmanOverlay(root);
    return;
  }

  overlay.hidden = false;

  const onWelcomeComplete = () => {
    dismissMenuWelcome(root);
  };

  if (menuSnowman) {
    teardownMenuSnowmanHost();
  }

  menuSnowman = createElfTalkingAnimation(mount, {
    ...SNOWMAN_MENU_WELCOME_ASSETS,
    className: "menu-snowman-host__anim",
    hideUntilWalk: true,
    onWelcomeComplete,
  });
  mount.replaceChildren(menuSnowman.root);

  consumeSnowmanMenuWelcomePending();
  void menuSnowman.ready.then(() => {
    void menuSnowman.play().catch(() => {
      onWelcomeComplete();
    });
  });

  root.querySelector("[data-action=menu-host-skip]")?.addEventListener("click", () => {
    void menuSnowman?.skipWelcome();
  });
}