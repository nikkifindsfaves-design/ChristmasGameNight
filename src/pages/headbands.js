import { HEADBANDS_MAX_ROUND, HEADBANDS_ROUND_CASH, headbandsCashForRound } from "../headbandsCash.js";
import { nightConfig } from "../config/nights.js";
import { requestRender } from "../renderLoop.js";
import { setRoute } from "../router.js";
import {
  advanceHeadbandsRound,
  getHeadbandsState,
  getNightData,
  getState,
  setHeadbandsPlayerChecked,
  startHeadbandsGame,
} from "../state.js";
import { el, escapeHtml } from "../ui/dom.js";
import { formatCash } from "../ui/format.js";
import { bindBack } from "../ui/navigation.js";
import { manualGameRulesPanelHtml, stubPayoutsHtml } from "../ui/rules.js";
import { shell } from "../ui/shell.js";
import { bindGameSmithElf, gameSmithElfOverlayHtml } from "../ui/gameSmithElf.js";
import { bindGameSnowmanHost, gameSnowmanHostOverlayHtml } from "../ui/gameSnowmanHost.js";

const ROUND_TITLES = [
  "",
  "One",
  "Two",
  "Three",
  "Four",
  "Five",
  "Six",
  "Seven",
  "Eight",
  "Nine",
  "Ten",
];

function roundHeading(round) {
  const title = ROUND_TITLES[round] ?? String(round);
  return `Round ${title}`;
}

function headbandsTitle() {
  const headbandz = nightConfig()?.games?.find((g) => g.id === "placeholder");
  return headbandz?.name ?? "Headbandz";
}

function rulesPanelHtml(mysteryRules) {
  return manualGameRulesPanelHtml(mysteryRules, {
    extraHtml: stubPayoutsHtml(
      "Christmas Cash if you guess right",
      HEADBANDS_ROUND_CASH.map((row) => ({ label: `Rounds ${row.rounds}`, amount: row.amount }))
    ),
    scoreHint: "",
    primaryButton: null,
    layout: "split",
  });
}

function setupBody(mysteryRules, players) {
  const canStart = players.length > 0;
  return `
    <div class="headbands-setup">
      ${rulesPanelHtml(mysteryRules)}
      ${
        canStart
          ? `<button type="button" class="btn btn--primary btn--big headbands-setup__start" data-action="headbands-start">Start game</button>`
          : `<p class="muted headbands-setup__hint">Add players on the game menu to start.</p>`
      }
    </div>`;
}

function playBody({ round, players, finished, roundChecked }) {
  const active = players.filter((name) => !finished.includes(name));
  const prize = headbandsCashForRound(round);
  const isLastRound = round >= HEADBANDS_MAX_ROUND;
  const nextLabel = isLastRound ? "Finish game" : "Next round";

  const rows =
    active.length === 0
      ? `<p class="muted">No players still guessing.</p>`
      : `<ul class="headbands-round__list">
          ${active
            .map(
              (name) => `
            <li class="headbands-round__row">
              <label class="headbands-round__pick">
                <input
                  type="checkbox"
                  class="headbands-round__check"
                  data-player="${escapeHtml(name)}"
                  ${roundChecked.includes(name) ? "checked" : ""}
                />
                <span class="headbands-round__name">${escapeHtml(name)}</span>
              </label>
            </li>`
            )
            .join("")}
        </ul>`;

  return `
    <section class="panel headbands-round">
      <h2 class="headbands-round__title">${escapeHtml(roundHeading(round))}</h2>
      <p class="headbands-round__prize pill pill--cash">+${formatCash(prize)} each correct guess</p>
      ${rows}
      <div class="headbands-round__actions">
        <button type="button" class="btn btn--primary btn--big" data-action="headbands-next">${escapeHtml(nextLabel)}</button>
      </div>
    </section>`;
}

function doneBody() {
  return `
    <section class="panel headbands-done">
      <h2 class="panel__title">Game complete!</h2>
      <p class="lede">Everyone guessed or you finished round ${HEADBANDS_MAX_ROUND}.</p>
      <div class="headbands-done__actions actions">
        <button type="button" class="btn btn--secondary" data-action="headbands-start">Play again</button>
        <button type="button" class="btn btn--primary" data-action="menu">Game menu</button>
      </div>
    </section>`;
}

export function renderHeadbands() {
  const { night } = getState();
  const data = getNightData();
  const players = data?.players ?? [];
  const mysteryRules = nightConfig()?.mysteryGameRules ?? [];
  const hb = getHeadbandsState(night);
  const title = headbandsTitle();

  let body;
  if (hb.phase === "playing") {
    body = playBody({
      round: hb.round,
      players,
      finished: hb.finished,
      roundChecked: hb.roundChecked,
    });
  } else if (hb.phase === "done") {
    body = doneBody();
  } else {
    body = setupBody(mysteryRules, players);
  }

  const root = el(`${shell(title, `${body}${gameSmithElfOverlayHtml()}${gameSnowmanHostOverlayHtml()}`, { backLabel: "Game menu" })}`);

  root.querySelectorAll("[data-action=headbands-start]").forEach((btn) => {
    btn.addEventListener("click", () => {
      startHeadbandsGame(night);
      requestRender();
    });
  });

  root.querySelectorAll(".headbands-round__check").forEach((input) => {
    input.addEventListener("change", () => {
      setHeadbandsPlayerChecked(night, input.dataset.player, input.checked);
    });
  });

  root.querySelector("[data-action=headbands-next]")?.addEventListener("click", () => {
    advanceHeadbandsRound(night);
    requestRender();
  });

  root.querySelector("[data-action=menu]")?.addEventListener("click", () => {
    setRoute({ name: "menu" });
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  bindGameSmithElf(root, "placeholder");
  bindGameSnowmanHost(root, "placeholder");
  return root;
}