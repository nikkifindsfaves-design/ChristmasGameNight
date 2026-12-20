import {
  advanceAuctionItem,
  applyAuctionWin,
  clearNightRoster,
  getAuctionState,
  getNightData,
  getState,
  getTuneRound,
  getTuneTeams,
  setPlayerScores,
} from "../state.js";
import { REWARDS } from "../state.js";
import { auctionItemsList } from "../config/nights.js";
import { setRoute } from "../router.js";
import { requestRender } from "../renderLoop.js";
import {
  isAuctionAwaitingSettlement,
  isCashBoardEditing,
  setAuctionAwaitingSettlement,
  setCashBoardEditing,
} from "../session.js";
import { escapeHtml } from "./dom.js";
import { startNextAuctionBed, stopAuctionBed } from "../pages/auctionBedAudio.js";
import { formatCash } from "./format.js";
import { tuneTeamScoreboardBody } from "./scoreboardTune.js";

export const JAR_PRIZES = {
  1: REWARDS.jarPlace1,
  2: REWARDS.jarPlace2,
  3: REWARDS.jarPlace3,
};

function scoreboardCashEditHeadActions(triviaScoring) {
  if (triviaScoring) {
    return `<button type="button" class="scoreboard__done" data-action="trivia-next" aria-label="Next question" title="Next question"><span aria-hidden="true">✓</span></button>`;
  }
  if (isAuctionAwaitingSettlement()) {
    return `<button type="button" class="scoreboard__done" data-action="auction-settle-confirm" aria-label="Apply bid and next item" title="Apply bid and next item"><span aria-hidden="true">✓</span></button>`;
  }
  if (isCashBoardEditing()) {
    return `<button type="button" class="scoreboard__done" data-action="save-cash" aria-label="Save amounts" title="Save amounts"><span aria-hidden="true">✓</span></button>`;
  }
  return `<button type="button" class="scoreboard__edit" data-action="edit-cash" aria-label="Edit Christmas Cash" title="Edit Christmas Cash"><span aria-hidden="true">✏️</span></button>`;
}

function auctionSettlementFormHtml(players, defaultBid = null) {
  const options = players
    .map(
      (name) => `<option value="${escapeHtml(name)}">${escapeHtml(name)}</option>`
    )
    .join("");
  const valueAttr =
    defaultBid != null && Number.isFinite(Number(defaultBid))
      ? ` value="${Math.round(Number(defaultBid))}"`
      : "";
  return `
    <div class="auction-settle-form">
      <p class="auction-settle-form__title">Record winning bid</p>
      <label class="auction-settle-field">
        <span class="auction-settle-field__label">Winner</span>
        <select class="auction-settle-field__select" data-auction-winner>
          <option value="">— pick —</option>
          ${options}
        </select>
      </label>
      <label class="auction-settle-field">
        <span class="auction-settle-field__label">Winning bid</span>
        <input
          type="number"
          class="input auction-settle-field__input"
          data-auction-bid
          min="1"
          step="1"
          inputmode="numeric"
          required
          ${valueAttr}
        />
      </label>
    </div>`;
}

function scoreboardCashEditRows(scores, players) {
  return [...players]
    .sort((a, b) => (scores[b] ?? 0) - (scores[a] ?? 0))
    .map(
      (name) => `
      <li class="score-row score-row--cash-edit">
        <span class="score-row__name">${escapeHtml(name)}</span>
        <input
          type="number"
          class="input score-row__cash-input"
          min="0"
          step="1"
          data-cash-for="${escapeHtml(name)}"
          value="${scores[name] ?? 0}"
        />
      </li>`
    )
    .join("");
}

export function jarPlacePickersHtml(players, winners) {
  const places = [
    { id: 1, label: "1st place", prize: JAR_PRIZES[1] },
    { id: 2, label: "2nd place", prize: JAR_PRIZES[2] },
    { id: 3, label: "3rd place", prize: JAR_PRIZES[3] },
  ];
  const taken = new Set([1, 2, 3].map((p) => winners[p]).filter(Boolean));
  return `
    <div class="jar-picks">
      <p class="jar-picks__title">Closest guesses</p>
      ${places
        .map(({ id, label, prize }) => {
          const current = winners[id] ?? "";
          const options = players
            .filter((name) => name === current || !taken.has(name))
            .map((name) => {
              const selected = name === current ? "selected" : "";
              return `<option value="${escapeHtml(name)}" ${selected}>${escapeHtml(name)}</option>`;
            })
            .join("");
          return `
        <label class="jar-pick">
          <span class="jar-pick__label">${label} <span class="jar-pick__prize">+${formatCash(prize)}</span></span>
          <select class="jar-pick__select" data-jar-place="${id}">
            <option value="">— pick —</option>
            ${options}
          </select>
        </label>`;
        })
        .join("")}
    </div>`;
}

export function scoreboardHtml({
  triviaScoring = false,
  triviaAwardedNames = null,
  jarScoring = false,
  jarWinners = null,
  tuneTeamBoard = false,
  tuneScoring = false,
  tuneNotesRevealed = 0,
  tunePrize = 0,
  auctionDefaultBid = null,
} = {}) {
  const data = getNightData();
  const awarded = triviaAwardedNames ?? new Set();
  const headAction = scoreboardCashEditHeadActions(triviaScoring);
  const headAside = headAction ? `<div class="scoreboard__actions">${headAction}</div>` : "";
  const cashBoardEditing = isCashBoardEditing();

  if (!data?.players?.length && !cashBoardEditing) {
    return `<aside class="scoreboard scoreboard--empty"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div><p class="muted">No players yet.</p></aside>`;
  }

  if (cashBoardEditing && data?.players?.length) {
    const footer = `
      <div class="scoreboard__edit-footer">
        <button type="button" class="btn btn--ghost btn--compact" data-action="edit-player-names">Edit names</button>
        <button type="button" class="btn btn--ghost btn--compact scoreboard__clear-all" data-action="clear-all">Clear all</button>
      </div>`;
    const rows = scoreboardCashEditRows(data.scores, data.players);
    const asideClass = tuneTeamBoard
      ? "scoreboard scoreboard--tune-teams scoreboard--editing"
      : "scoreboard scoreboard--editing";
    return `<aside class="${asideClass}"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div><ol class="score-list">${rows}</ol>${footer}</aside>`;
  }

  if (tuneTeamBoard) {
    const { night } = getState();
    const teams = getTuneTeams(night);
    const notesRevealed = tuneNotesRevealed || getTuneRound(night).notesRevealed;
    const prize = tunePrize;
    return `<aside class="scoreboard scoreboard--tune-teams">
      <div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div>
      ${tuneTeamScoreboardBody(teams, data.scores, {
        scoring: tuneScoring,
        notesRevealed,
        prize,
      })}
    </aside>`;
  }

  const auctionSettle =
    isAuctionAwaitingSettlement() && data?.players?.length && !cashBoardEditing;
  const auctionForm = auctionSettle
    ? auctionSettlementFormHtml(data.players, auctionDefaultBid)
    : "";
  const jarPickers = jarScoring && jarWinners && !cashBoardEditing ? jarPlacePickersHtml(data.players, jarWinners) : "";
  const rows = [...data.players]
    .sort((a, b) => (data.scores[b] ?? 0) - (data.scores[a] ?? 0))
    .map((name) => {
      if (triviaScoring) {
        const checked = awarded.has(name);
        return `
      <li class="score-row score-row--pick">
        <label class="score-row__pick">
          <input type="checkbox" class="score-row__check" data-player="${escapeHtml(name)}" ${checked ? "checked" : ""} />
          <span class="score-row__name">${escapeHtml(name)}</span>
        </label>
        <span class="score-row__cash">${formatCash(data.scores[name] ?? 0)}</span>
      </li>`;
      }
      return `
      <li class="score-row">
        <span class="score-row__name">${escapeHtml(name)}</span>
        <span class="score-row__cash">${formatCash(data.scores[name] ?? 0)}</span>
      </li>`;
    })
    .join("");
  const asideClass = auctionSettle ? "scoreboard scoreboard--auction-settle" : "scoreboard";
  return `<aside class="${asideClass}"><div class="scoreboard__head"><p class="scoreboard__title">Christmas Cash</p>${headAside}</div>${auctionForm}${jarPickers}<ol class="score-list">${rows}</ol></aside>`;
}

export function bindScoreboardActions(root) {
  const { night } = getState();
  if (!night) return;

  root.querySelector("[data-action=edit-cash]")?.addEventListener("click", () => {
    if (isAuctionAwaitingSettlement()) return;
    const data = getNightData();
    if (!data?.players?.length) {
      setRoute({ name: "players" });
      return;
    }
    setCashBoardEditing(true);
    requestRender();
  });

  root.querySelector("[data-action=save-cash]")?.addEventListener("click", () => {
    const amounts = {};
    root.querySelectorAll("[data-cash-for]").forEach((input) => {
      amounts[input.dataset.cashFor] = input.value;
    });
    setPlayerScores(night, amounts);
    setCashBoardEditing(false);
    requestRender();
  });

  root.querySelector("[data-action=auction-settle-confirm]")?.addEventListener("click", () => {
    const winner = root.querySelector("[data-auction-winner]")?.value?.trim() ?? "";
    const bidRaw = root.querySelector("[data-auction-bid]")?.value?.trim() ?? "";
    const bid = Number(bidRaw);
    if (!winner) {
      window.alert("Pick who won this item.");
      return;
    }
    if (!bidRaw || !Number.isFinite(bid) || bid <= 0) {
      window.alert("Enter the winning bid amount.");
      return;
    }
    const applied = applyAuctionWin(night, winner, bid);
    if (!applied) {
      window.alert("Could not apply that bid. Check the winner is on the scoreboard.");
      return;
    }
    setAuctionAwaitingSettlement(false);
    const itemCount = auctionItemsList().length;
    advanceAuctionItem(night, itemCount);
    if (getAuctionState(night).itemIndex >= itemCount) {
      stopAuctionBed();
    } else {
      void startNextAuctionBed();
    }
    requestRender();
  });

  root.querySelector("[data-action=clear-all]")?.addEventListener("click", () => {
    if (!confirm("Clear all players and amounts for this night?")) return;
    clearNightRoster(night);
    setCashBoardEditing(false);
    requestRender();
  });

  root.querySelector("[data-action=edit-player-names]")?.addEventListener("click", () => {
    setCashBoardEditing(false);
    setRoute({ name: "players" });
  });
}