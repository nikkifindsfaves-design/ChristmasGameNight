import {
  addCash,
  getJarNightState,
  getJarTargetCount,
  getState,
  resetJarRound,
  setJarCount,
  setJarWinner,
} from "../state.js";
import { setRoute } from "../router.js";
import { requestRender } from "../renderLoop.js";
import { isJarAnimating, setJarAnimating } from "../session.js";
import { nightConfig } from "../config/nights.js";
import { el, escapeHtml } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";
import { bindGameSmithElf, gameSmithElfOverlayHtml } from "../ui/gameSmithElf.js";
import { bindGameSnowmanHost, gameSnowmanHostOverlayHtml } from "../ui/gameSnowmanHost.js";
import { JAR_PRIZES } from "../ui/scoreboard.js";
import { createJarCandyElement, populateJarHeap, runJarRevealAnimation } from "./jar/candy.js";

function getJarCandyKind() {
  return nightConfig()?.jarCandy === "kisses" ? "kisses" : "mms";
}

function jarCandyCountLabel(kind) {
  return kind === "kisses" ? "Hershey&apos;s Kisses in the jar" : "M&amp;Ms in the jar";
}

function applyJarPlacePick(nightId, place, newName) {
  const { winners } = getJarNightState(nightId);
  const prize = JAR_PRIZES[place];
  const prev = winners[place];
  if (prev && prev !== newName) {
    addCash(nightId, prev, -prize);
  }
  if (newName) {
    for (const other of [1, 2, 3]) {
      if (other !== place && winners[other] === newName) {
        setJarWinner(nightId, other, null);
        addCash(nightId, newName, -JAR_PRIZES[other]);
      }
    }
    if (prev !== newName) addCash(nightId, newName, prize);
    setJarWinner(nightId, place, newName);
  } else {
    setJarWinner(nightId, place, null);
  }
}

function bindJarScoring(root) {
  const { night } = getState();
  root.querySelectorAll("[data-jar-place]").forEach((sel) => {
    sel.addEventListener("change", () => {
      const place = Number(sel.dataset.jarPlace);
      const name = sel.value.trim() || null;
      applyJarPlacePick(night, place, name);
      requestRender();
    });
  });
}

export function render() {
  const { night } = getState();
  const jar = getJarNightState(night);
  const candyKind = getJarCandyKind();
  const jarAnimating = isJarAnimating();
  const revealed = jar.revealed && jar.count != null;
  const countDisplay = revealed || jarAnimating ? (jar.count ?? "—") : "???";
  const jarTargetSet = getJarTargetCount(night) != null;

  const root = el(`
    ${shell(
      "Guess the Jar",
      `
      <div class="jar-game">
        <div class="jar-scene jar-scene--${candyKind}${revealed ? " jar-scene--done" : ""}" data-jar-candy="${candyKind}">
          <div class="jar-counter jar-counter--hero${jarAnimating ? " jar-counter--spin" : ""}" data-jar-counter aria-live="polite">${escapeHtml(String(countDisplay))}</div>
          <p class="jar-counter-label">${jarCandyCountLabel(candyKind)}</p>
          <div class="jar-stage">
            <div class="jar-rain" data-jar-rain aria-hidden="true"></div>
            <figure class="jar-vessel">
              <div class="jar-glass">
                <div class="jar-heap" data-jar-heap aria-hidden="true"></div>
                <svg class="jar-silhouette" viewBox="0 0 200 254" aria-hidden="true" focusable="false">
                  <defs>
                    <clipPath id="jar-interior-clip" clipPathUnits="objectBoundingBox">
                      <path
                        transform="scale(0.005 0.003937)"
                        d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                      />
                    </clipPath>
                    <linearGradient id="jar-body-glass" x1="0.2" y1="0" x2="0.85" y2="1">
                      <stop offset="0%" stop-color="rgba(255,255,255,0.22)" />
                      <stop offset="55%" stop-color="rgba(210,235,255,0.1)" />
                      <stop offset="100%" stop-color="rgba(160,205,225,0.06)" />
                    </linearGradient>
                  </defs>
                  <path
                    class="jar-silhouette__glass"
                    d="M 78 20 H 122 Q 128 20 130 27 V 35 Q 128 43 156 48 V 218 Q 156 250 100 254 Q 44 250 44 218 V 48 Q 72 43 70 35 V 27 Q 72 20 78 20 Z"
                    fill="url(#jar-body-glass)"
                  />
                  <path
                    class="jar-silhouette__rim"
                    d="M 78 20 H 122 Q 128 20 130 27 V 32 H 70 V 27 Q 72 20 78 20 Z"
                    fill="rgba(255,255,255,0.1)"
                  />
                  <path class="jar-silhouette__threads" d="M 74 33 H 126" fill="none" />
                </svg>
                <div class="jar-lid" aria-hidden="true">
                  <span class="jar-lid__ridge" aria-hidden="true"></span>
                </div>
              </div>
            </figure>
          </div>
          ${
            revealed
              ? `<button type="button" class="btn btn--ghost jar-again" data-action="jar-reset">Count again</button>`
              : `<button type="button" class="btn btn--primary btn--big jar-how-many" data-action="jar-reveal" ${jarAnimating ? "disabled" : ""}>How many?</button>
                 ${jarTargetSet ? "" : '<p class="lede muted jar-config-hint">Set the jar count on the home screen under <strong>Game settings</strong>.</p>'}`
          }
        </div>
      </div>
      ${gameSmithElfOverlayHtml()}
      ${gameSnowmanHostOverlayHtml()}
      `,
      {
        backLabel: "Game menu",
        layoutClass: "layout--jar",
        scoreboardOptions: revealed ? { jarScoring: true, jarWinners: jar.winners } : {},
      }
    )}
  `);

  if (revealed && !jarAnimating) {
    populateJarHeap(root.querySelector("[data-jar-heap]"), 1, candyKind);
  }

  root.querySelector("[data-action=jar-reveal]")?.addEventListener("click", () => {
    if (isJarAnimating()) return;
    const target = getJarTargetCount(night);
    if (target == null) {
      alert("Set the jar count first: go Home → Game settings, pick this night, and enter how many candies are in the jar.");
      return;
    }
    setJarAnimating(true);
    const counterEl = root.querySelector("[data-jar-counter]");
    if (counterEl) counterEl.textContent = "···";
    runJarRevealAnimation(
      root,
      target,
      candyKind,
      () => {
        setJarCount(night, target);
        requestRender();
      },
      setJarAnimating
    );
  });

  root.querySelector("[data-action=jar-reset]")?.addEventListener("click", () => {
    if (!confirm("Start a new jar count? This clears the reveal and removes place prizes from scores.")) return;
    const { winners } = getJarNightState(night);
    for (const place of [1, 2, 3]) {
      const name = winners[place];
      if (name) addCash(night, name, -JAR_PRIZES[place]);
    }
    resetJarRound(night);
    setJarAnimating(false);
    requestRender();
  });

  if (revealed) bindJarScoring(root);

  bindBack(root, () => setRoute({ name: "menu" }));
  bindGameSmithElf(root, "jar");
  bindGameSnowmanHost(root, "jar");
  return root;
}