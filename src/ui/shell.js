import { KUSTANBORTER_GAME_INTRO_IDS, SMITH_GAME_INTRO_IDS } from "../config/gameIntros.js";
import {
  setSmithGameIntroPending,
  setSmithMenuWelcomePending,
  setSnowmanGameIntroPending,
  setSnowmanMenuWelcomePending,
} from "../session.js";
import { clearNightSelection, getState } from "../state.js";
import { nightConfig } from "../config/nights.js";
import { escapeHtml } from "./dom.js";
import { scoreboardHtml } from "./scoreboard.js";
import { setRoute } from "../router.js";

const HOME_SPARKLE_COUNT = 280;

function festiveFxHtml() {
  return `
      <div class="home-fx" aria-hidden="true">
        <div class="home-snow"></div>
        <div class="home-sparkle-layer" data-sparkle-layer></div>
      </div>`;
}

export function fillHomeSparkles(shellEl) {
  const layer = shellEl.querySelector("[data-sparkle-layer]");
  if (!layer) return;
  layer.replaceChildren();
  for (let i = 0; i < HOME_SPARKLE_COUNT; i++) {
    const dot = document.createElement("span");
    dot.className = "sparkle-dot";
    const big = Math.random() < 0.18;
    const size = big ? 10 + Math.random() * 14 : 5 + Math.random() * 9;
    if (big) dot.classList.add("sparkle-dot--big");
    if (Math.random() < 0.45) dot.classList.add("sparkle-dot--gold");
    dot.style.left = `${Math.random() * 100}%`;
    dot.style.top = `${Math.random() * 100}%`;
    dot.style.width = `${size}px`;
    dot.style.height = `${size}px`;
    dot.style.animationDelay = `${Math.random() * 1.1}s`;
    dot.style.animationDuration = `${0.35 + Math.random() * 0.45}s`;
    layer.appendChild(dot);
  }
}

export function shell(
  title,
  bodyHtml,
  {
    showBack = true,
    backLabel = "Back",
    variant = "festive",
    layoutClass = "",
    hideTopbar = false,
    showHomeButton = false,
    showAuctionButton = false,
    scoreboardOptions = {},
  } = {}
) {
  const cfg = nightConfig();
  const subtitle = cfg ? cfg.label : "";
  if (variant === "home") {
    return `
    <div class="shell shell--home">
      ${festiveFxHtml()}
      <div class="home-stage">
        <header class="home-hero">
          <div class="home-hero__title-wrap">
            <h1 class="home-hero__title">The Jingle Jackpot</h1>
          </div>
        </header>
        <main class="main--home">${bodyHtml}</main>
      </div>
    </div>
  `;
  }
  const festive = variant !== "home";
  return `
    <div class="shell${festive ? " shell--home shell--festive-page" : ""}">
      ${festive ? festiveFxHtml() : ""}
      <div class="${festive ? "festive-page-inner" : ""}">
      ${festive && showHomeButton ? `<button type="button" class="festive-home btn btn--ghost" data-action="go-home">Home</button>` : ""}
      ${
        hideTopbar
          ? ""
          : `
      <header class="topbar">
        <div class="topbar__titles">
          <h1 class="brand">${escapeHtml(title)}</h1>
          ${subtitle ? `<p class="topbar__night">${escapeHtml(subtitle)}</p>` : ""}
        </div>
        ${showBack ? `<button type="button" class="btn btn--ghost" data-action="back">${escapeHtml(backLabel)}</button>` : ""}
      </header>`
      }
      <div class="layout${layoutClass ? ` ${layoutClass}` : ""}">
        <main class="main">
        ${
          festive && showAuctionButton && layoutClass.includes("layout--games")
            ? `<button type="button" class="festive-auction btn btn--ghost" data-action="go-auction">Auction</button>`
            : ""
        }
        ${bodyHtml}</main>
        ${
          getState().night
            ? scoreboardHtml({
                ...scoreboardOptions,
              })
            : ""
        }
      </div>
      </div>
    </div>
  `;
}

export function decorateFestiveShell(root) {
  fillHomeSparkles(root);
  bindGoHome(root);
  bindGoAuction(root);
}

function bindGoHome(root) {
  root.querySelector("[data-action=go-home]")?.addEventListener("click", () => {
    setSmithMenuWelcomePending(false);
    setSnowmanMenuWelcomePending(false);
    clearNightSelection();
    setRoute({ name: "home" });
  });
}

function bindGoAuction(root) {
  root.querySelector("[data-action=go-auction]")?.addEventListener("click", () => {
    const { night } = getState();
    if (night === 1 && SMITH_GAME_INTRO_IDS.has("auction")) {
      setSmithGameIntroPending("auction");
    } else if (night === 2 && KUSTANBORTER_GAME_INTRO_IDS.has("auction")) {
      setSnowmanGameIntroPending("auction");
    }
    setRoute({ name: "auction" });
  });
}