import { createElfTalkingAnimation } from "../animations/elf-talking/elf-talking-animation.js";
import { ELF_TALKING_ASSETS } from "../animations/elf-talking/assetUrls.js";
import "../animations/elf-talking/elf-talking-animation.css";
import {
  consumeSmithMenuWelcomePending,
  isSmithMenuWelcomePending,
  markSmithMenuWelcomeDismissed,
} from "../session.js";

/** @type {ReturnType<typeof createElfTalkingAnimation> | null} */
let menuElf = null;

export function teardownMenuSmithElf() {
  menuElf?.destroy();
  menuElf = null;
}

function hideMenuElfOverlay(root) {
  const overlay = root.querySelector("[data-menu-smith-elf]");
  if (overlay) overlay.hidden = true;
}

function dismissMenuWelcome(root) {
  markSmithMenuWelcomeDismissed();
  hideMenuElfOverlay(root);
  teardownMenuSmithElf();
}

/**
 * Mount the Smith talking elf into the Night 1 game menu.
 * @param {HTMLElement} root Menu page root.
 */
export function bindMenuSmithElf(root) {
  const overlay = root.querySelector("[data-menu-smith-elf]");
  const mount = root.querySelector("[data-menu-smith-elf-mount]");
  if (!mount || !overlay) return;

  const shouldAutoplay = isSmithMenuWelcomePending();
  if (!shouldAutoplay) {
    hideMenuElfOverlay(root);
    return;
  }

  overlay.hidden = false;

  const onWelcomeComplete = () => {
    dismissMenuWelcome(root);
  };

  if (menuElf) {
    teardownMenuSmithElf();
  }

  menuElf = createElfTalkingAnimation(mount, {
    ...ELF_TALKING_ASSETS,
    className: "menu-smith-elf__anim",
    hideUntilWalk: true,
    onWelcomeComplete,
  });
  mount.replaceChildren(menuElf.root);

  consumeSmithMenuWelcomePending();
  void menuElf.ready.then(() => {
    void menuElf.play().catch(() => {
      onWelcomeComplete();
    });
  });

  root.querySelector("[data-action=smith-elf-skip]")?.addEventListener("click", () => {
    void menuElf?.skipWelcome();
  });
}