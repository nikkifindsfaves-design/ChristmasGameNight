import { auctionItemsList, nightConfig } from "../config/nights.js";
import { requestRender } from "../renderLoop.js";
import { setRoute } from "../router.js";
import {
  getAuctionState,
  getState,
  startAuction,
} from "../state.js";
import {
  isAuctionAwaitingSettlement,
  isSmithGameIntroQueued,
  isSnowmanGameIntroQueued,
  setAuctionAwaitingSettlement,
  setCashBoardEditing,
} from "../session.js";
import { assetsForGameIntro, assetsForSnowmanGameIntro } from "../config/gameIntros.js";
import { el, escapeHtml } from "../ui/dom.js";
import { formatCash } from "../ui/format.js";
import { bindBack } from "../ui/navigation.js";
import { shell } from "../ui/shell.js";
import { bindGameSmithElf, gameSmithElfOverlayHtml } from "../ui/gameSmithElf.js";
import { bindGameSnowmanHost, gameSnowmanHostOverlayHtml } from "../ui/gameSnowmanHost.js";

import {
  armAuctionBedIntroDelay,
  beginAuctionBedFromIntroClick,
  isAuctionBedPlaying,
  startNextAuctionBed,
  stopAuctionBed,
} from "./auctionBedAudio.js";
import { playAuctionGavelSound } from "./auctionGavelAudio.js";

const AUCTION_GAME_ID = "auction";
const AUCTION_PRESENT_WRAPPED = "/wrapped.png";
const AUCTION_PRESENT_UNWRAPPED = "/unwrapped.png";

function auctionBidBoxesHtml(item) {
  const minRaise = item.minRaise ?? 25;
  return `
        <div class="auction-bids">
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Starting bid</span>
            <span class="auction-bid-box__amount">${formatCash(item.startingBid)}</span>
          </div>
          <div class="auction-bid-box">
            <span class="auction-bid-box__label">Raise by</span>
            <span class="auction-bid-box__amount">${formatCash(minRaise)}</span>
          </div>
        </div>`;
}

function auctionPresentsHtml(itemCount, itemIndex, awaitingSettlement, { allOpen = false } = {}) {
  const openedThrough = allOpen ? itemCount - 1 : awaitingSettlement ? itemIndex : itemIndex - 1;
  const remaining = Math.max(0, itemCount - (openedThrough + 1));
  const gifts = Array.from({ length: itemCount }, (_, i) => {
    const open = allOpen || i <= openedThrough;
    const current = !allOpen && i === itemIndex && !awaitingSettlement;
    const state = open ? "open" : "wrapped";
    const extra = current ? " auction-present--current" : "";
    const src = open ? AUCTION_PRESENT_UNWRAPPED : AUCTION_PRESENT_WRAPPED;
    return `<span class="auction-present auction-present--${state}${extra}" title="Item ${i + 1}"><img class="auction-present__img" src="${src}" alt="" width="48" height="48" loading="lazy" decoding="async" /></span>`;
  }).join("");
  const countLabel = allOpen ? "All sold" : `${remaining} left`;
  return `<div class="auction-presents" role="img" aria-label="${countLabel}"><div class="auction-presents__gifts">${gifts}</div><p class="auction-presents__count">${countLabel}</p></div>`;
}

function auctionItemCardHtml(item, itemNumber, { settling = false } = {}) {
  const settleHint = settling
    ? `<p class="auction-settle-hint">On Christmas Cash, pick the winner and enter the winning bid. Tap ✓ to deduct and go to the next item.</p>`
    : "";
  const actionBtn = settling
    ? ""
    : `<button type="button" class="btn btn--primary btn--reveal" data-action="close-bidding">Bidding closed</button>`;
  return `
      <section class="trivia-card trivia-card--focus auction-card${settling ? " auction-card--settle" : ""}">
        <p class="auction-card__item-num">Item ${itemNumber}</p>
        <h2 class="trivia-q auction-clue">${escapeHtml(item.clue)}</h2>
        <div class="auction-card__foot">
          ${auctionBidBoxesHtml(item)}
          ${actionBtn}
        </div>
        ${settleHint}
      </section>`;
}

function auctionStageHtml(cardHtml, presentsHtml) {
  return `<div class="auction-stage">${cardHtml}${presentsHtml}</div>`;
}

function auctionGameIntroWillPlay(night) {
  if (night === 1 && assetsForGameIntro(AUCTION_GAME_ID) && isSmithGameIntroQueued(AUCTION_GAME_ID)) {
    return true;
  }
  if (night === 2 && assetsForSnowmanGameIntro(AUCTION_GAME_ID) && isSnowmanGameIntroQueued(AUCTION_GAME_ID)) {
    return true;
  }
  return false;
}

function tryStartAuctionBed() {
  if (isAuctionBedPlaying()) return;
  void startNextAuctionBed();
}

function armAuctionBedAfterHost() {
  if (getAuctionState(getState().night).started) return;
  armAuctionBedIntroDelay();
}

export function render() {
  const { night } = getState();
  const items = auctionItemsList();
  const auction = getAuctionState(night);
  const awaiting = isAuctionAwaitingSettlement();
  const index = auction.itemIndex;
  const complete = auction.started && index >= items.length;
  const current = !complete && auction.started ? items[index] : null;

  let body = "";
  if (!auction.started) {
    const giftCount = nightConfig()?.auctionGiftCount ?? items.length;
    body = `
      <section class="trivia-card trivia-card--focus auction-hero--intro">
        <h2 class="trivia-q auction-intro">${giftCount} mystery gifts. Zero refunds. Spend it all, because this cash is worthless after tonight.</h2>
        <button type="button" class="btn btn--primary auction-start-btn" data-action="start-auction">Start auction</button>
      </section>`;
  } else if (complete) {
    const presents = auctionPresentsHtml(items.length, index, false, { allOpen: true });
    body = auctionStageHtml(
      `
      <section class="trivia-card auction-card auction-card--done">
        <h2 class="panel__title">Auction complete</h2>
        <p class="lede muted">Every item has been sold. Head back to the game menu when you are ready.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </section>`,
      presents
    );
  } else if (awaiting) {
    body = auctionStageHtml(
      auctionItemCardHtml(current, index + 1, { settling: true }),
      auctionPresentsHtml(items.length, index, true)
    );
  } else {
    body = auctionStageHtml(
      auctionItemCardHtml(current, index + 1),
      auctionPresentsHtml(items.length, index, false)
    );
  }

  const defaultBid = awaiting && current?.startingBid != null ? current.startingBid : null;

  const root = el(`
    ${shell("Auction", `${body}${gameSmithElfOverlayHtml()}${gameSnowmanHostOverlayHtml()}`, {
      backLabel: "Game menu",
      layoutClass: "layout--trivia",
      scoreboardOptions: defaultBid != null ? { auctionDefaultBid: defaultBid } : {},
    })}
  `);

  root.querySelector("[data-action=start-auction]")?.addEventListener("click", () => {
    beginAuctionBedFromIntroClick();
    tryStartAuctionBed();
    startAuction(night);
    requestRender();
  });

  root.querySelector("[data-action=close-bidding]")?.addEventListener("click", () => {
    stopAuctionBed();
    void playAuctionGavelSound();
    setCashBoardEditing(false);
    setAuctionAwaitingSettlement(true);
    requestRender();
  });

  root.querySelector("[data-action=menu]")?.addEventListener("click", () => {
    setRoute({ name: "menu" });
  });

  bindBack(root, () => setRoute({ name: "menu" }));

  const gameIntroWillPlay = auctionGameIntroWillPlay(night);

  const maybeArmBedAfterHost = () => {
    const smithIntro = root.querySelector("[data-game-smith-elf]");
    const snowIntro = root.querySelector("[data-game-snowman-host]");
    const introOverlayOpen =
      Boolean(smithIntro && !smithIntro.hidden) || Boolean(snowIntro && !snowIntro.hidden);
    if (introOverlayOpen) return;
    armAuctionBedAfterHost();
  };

  if (gameIntroWillPlay) {
    if (night === 1) {
      bindGameSmithElf(root, AUCTION_GAME_ID, { onIntroDismissed: maybeArmBedAfterHost });
      bindGameSnowmanHost(root, AUCTION_GAME_ID);
    } else {
      bindGameSmithElf(root, AUCTION_GAME_ID);
      bindGameSnowmanHost(root, AUCTION_GAME_ID, { onIntroDismissed: maybeArmBedAfterHost });
    }
  } else {
    bindGameSmithElf(root, AUCTION_GAME_ID);
    bindGameSnowmanHost(root, AUCTION_GAME_ID);
    const smithIntro = root.querySelector("[data-game-smith-elf]");
    const snowIntro = root.querySelector("[data-game-snowman-host]");
    const introOpen =
      Boolean(smithIntro && !smithIntro.hidden) || Boolean(snowIntro && !snowIntro.hidden);
    if (!auction.started && !complete && !introOpen) armAuctionBedIntroDelay();
    else if (auction.started && !complete && !awaiting) tryStartAuctionBed();
  }

  if (complete) stopAuctionBed();

  return root;
}