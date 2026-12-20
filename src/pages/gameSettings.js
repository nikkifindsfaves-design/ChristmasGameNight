import { night1 } from "../data/night1.js";
import { night2 } from "../data/night2.js";
import { NIGHTS } from "../config/nights.js";
import {
  clampAuctionProgress,
  getAuctionState,
  getEffectiveAuctionItems,
  getGameSettings,
  MAX_AUCTION_ITEMS,
  setGameSettings,
} from "../state.js";
import { setRoute } from "../router.js";
import { requestRender } from "../renderLoop.js";
import { el, escapeHtml } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";

let settingsNightId = 1;

function bundledAuctionItems(nightId) {
  return nightId === 1 ? night1.auctionItems : night2.auctionItems;
}

function auctionListsMatch(saved, bundled) {
  if (saved.length !== bundled.length) return false;
  return saved.every((item, i) => {
    const b = bundled[i];
    return (
      (item.lot ?? "") === (b.lot ?? "") &&
      (item.clue ?? "") === (b.clue ?? "") &&
      item.startingBid === b.startingBid &&
      item.minRaise === b.minRaise
    );
  });
}

function jarCandyLabel(nightId) {
  return NIGHTS[nightId]?.jarCandy === "kisses"
    ? "Hershey&apos;s Kisses in the jar"
    : "M&amp;Ms in the jar";
}

function auctionRowHtml(item, index, canRemove) {
  return `
    <div class="game-settings-auction-row" data-auction-row>
      <span class="game-settings-auction-row__num" aria-hidden="true">${index + 1}</span>
      <label class="field game-settings-auction-row__clue">
        <span class="field__label">Clue</span>
        <input class="input" type="text" data-field="clue" value="${escapeHtml(item.clue ?? "")}" maxlength="120" />
      </label>
      <label class="field game-settings-auction-row__bid">
        <span class="field__label">Start</span>
        <input class="input" type="number" data-field="startingBid" min="1" step="1" value="${escapeHtml(String(item.startingBid ?? 100))}" />
      </label>
      <label class="field game-settings-auction-row__raise">
        <span class="field__label">Raise</span>
        <input class="input" type="number" data-field="minRaise" min="1" step="1" value="${escapeHtml(String(item.minRaise ?? 25))}" />
      </label>
      <label class="field game-settings-auction-row__lot">
        <span class="field__label">Prize notes</span>
        <input class="input" type="text" data-field="lot" value="${escapeHtml(item.lot ?? "")}" maxlength="200" placeholder="Not shown during auction" />
      </label>
      <button type="button" class="btn btn--ghost btn--compact game-settings-auction-row__remove" data-action="remove-auction-item" ${canRemove ? "" : "disabled"}>Remove</button>
    </div>
  `;
}

function renumberAuctionRows(listEl) {
  listEl.querySelectorAll("[data-auction-row]").forEach((row, i) => {
    const num = row.querySelector(".game-settings-auction-row__num");
    if (num) num.textContent = String(i + 1);
    const removeBtn = row.querySelector("[data-action=remove-auction-item]");
    if (removeBtn) {
      removeBtn.disabled = listEl.querySelectorAll("[data-auction-row]").length <= 1;
    }
  });
}

function updateAddButton(root) {
  const btn = root.querySelector("[data-action=add-auction-item]");
  const count = root.querySelectorAll("[data-auction-row]").length;
  if (btn) btn.disabled = count >= MAX_AUCTION_ITEMS;
}

function readAuctionItemsFromDom(root) {
  const items = [];
  for (const row of root.querySelectorAll("[data-auction-row]")) {
    items.push({
      lot: row.querySelector("[data-field=lot]")?.value.trim() ?? "",
      clue: row.querySelector("[data-field=clue]")?.value.trim() ?? "",
      startingBid: Number(row.querySelector("[data-field=startingBid]")?.value),
      minRaise: Number(row.querySelector("[data-field=minRaise]")?.value),
    });
  }
  return items;
}

function validateAndSave(nightId, root) {
  const jarRaw = root.querySelector("[data-jar-count]")?.value.trim();
  const jar = Math.round(Number(jarRaw));
  if (!jarRaw || !Number.isFinite(jar) || jar < 1 || jar > 999) {
    return "Enter a jar count from 1 to 999.";
  }

  const items = readAuctionItemsFromDom(root);
  if (!items.length) return "Add at least one auction gift.";

  for (let i = 0; i < items.length; i++) {
    const item = items[i];
    if (!item.clue) return `Gift #${i + 1}: enter a clue.`;
    if (!Number.isFinite(item.startingBid) || item.startingBid <= 0) {
      return `Gift #${i + 1}: starting bid must be a positive number.`;
    }
    if (!Number.isFinite(item.minRaise) || item.minRaise <= 0) {
      return `Gift #${i + 1}: bid increase must be a positive number.`;
    }
    item.startingBid = Math.round(item.startingBid);
    item.minRaise = Math.round(item.minRaise);
  }

  if (items.length > MAX_AUCTION_ITEMS) return `Maximum ${MAX_AUCTION_ITEMS} gifts.`;

  const priorItems = getEffectiveAuctionItems(nightId);
  const auction = getAuctionState(nightId);
  if (auction.started && items.length !== priorItems.length) {
    const msg =
      items.length < priorItems.length
        ? "Auction is in progress. Shortening the list may end the auction early. Continue?"
        : "Auction is in progress. Changing the gift list may affect remaining lots. Continue?";
    if (!confirm(msg)) return null;
  }

  const bundled = bundledAuctionItems(nightId);
  const auctionToStore = auctionListsMatch(items, bundled) ? null : items;

  setGameSettings(nightId, { jarTargetCount: jar, auctionItems: auctionToStore });
  clampAuctionProgress(nightId);
  return null;
}

export function render() {
  const nightId = settingsNightId;
  const items = getEffectiveAuctionItems(nightId);
  const jarStored = getGameSettings(nightId).jarTargetCount;
  const jarInputValue = jarStored != null ? String(jarStored) : "";

  const root = el(`
    ${shell(
      "Game settings",
      `
      <p class="lede">Set up each night before you play. Saved until you use <strong>Reset all saved data</strong> on the home screen.</p>
      <div class="game-settings-night-tabs" role="tablist" aria-label="Night">
        <button type="button" class="btn btn--ghost game-settings-night-tabs__btn${nightId === 1 ? " game-settings-night-tabs__btn--active" : ""}" data-settings-night="1" role="tab" aria-selected="${nightId === 1}">${escapeHtml(night1.label)}</button>
        <button type="button" class="btn btn--ghost game-settings-night-tabs__btn${nightId === 2 ? " game-settings-night-tabs__btn--active" : ""}" data-settings-night="2" role="tab" aria-selected="${nightId === 2}">${escapeHtml(night2.label)}</button>
      </div>

      <section class="panel game-settings-section">
        <h2 class="panel__title">Guess the Jar</h2>
        <label class="field">
          <span class="field__label">${jarCandyLabel(nightId)}</span>
          <input class="input" type="number" data-jar-count min="1" max="999" step="1" placeholder="Required before reveal" value="${escapeHtml(jarInputValue)}" />
        </label>
      </section>

      <section class="panel game-settings-section">
        <div class="game-settings-section__head">
          <h2 class="panel__title">Auction gifts</h2>
          <p class="lede muted">Up to ${MAX_AUCTION_ITEMS} gifts in sale order. Clue and bids show during the auction; prize notes are for your planning only.</p>
        </div>
        <div class="game-settings-auction-list" data-auction-list>
          ${items.map((item, i) => auctionRowHtml(item, i, items.length > 1)).join("")}
        </div>
        <div class="game-settings-auction-actions">
          <button type="button" class="btn btn--ghost" data-action="add-auction-item" ${items.length >= MAX_AUCTION_ITEMS ? "disabled" : ""}>Add gift</button>
          <button type="button" class="btn btn--ghost" data-action="restore-auction-defaults">Restore bundled defaults</button>
        </div>
      </section>

      <div class="actions">
        <button type="button" class="btn btn--primary" data-action="save-settings">Save</button>
      </div>
      `,
      { showBack: true, backLabel: "Home" }
    )}
  `);

  root.querySelectorAll("[data-settings-night]").forEach((btn) => {
    btn.addEventListener("click", () => {
      settingsNightId = Number(btn.dataset.settingsNight);
      requestRender();
    });
  });

  root.querySelector("[data-action=add-auction-item]")?.addEventListener("click", () => {
    const list = root.querySelector("[data-auction-list]");
    const rows = list.querySelectorAll("[data-auction-row]");
    if (rows.length >= MAX_AUCTION_ITEMS) return;
    list.insertAdjacentHTML(
      "beforeend",
      auctionRowHtml({ lot: "", clue: "", startingBid: 100, minRaise: 25 }, rows.length, true)
    );
    renumberAuctionRows(list);
    updateAddButton(root);
  });

  root.querySelector("[data-auction-list]")?.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-action=remove-auction-item]");
    if (!btn || btn.disabled) return;
    const list = root.querySelector("[data-auction-list]");
    if (list.querySelectorAll("[data-auction-row]").length <= 1) return;
    btn.closest("[data-auction-row]")?.remove();
    renumberAuctionRows(list);
    updateAddButton(root);
  });

  root.querySelector("[data-action=save-settings]")?.addEventListener("click", () => {
    const err = validateAndSave(nightId, root);
    if (err) alert(err);
  });

  root.querySelector("[data-action=restore-auction-defaults]")?.addEventListener("click", () => {
    if (
      !confirm(
        "Restore bundled auction gifts for this night? Your custom list will be cleared (jar count stays)."
      )
    ) {
      return;
    }
    setGameSettings(nightId, { auctionItems: null });
    clampAuctionProgress(nightId);
    requestRender();
  });

  bindBack(root, () => setRoute({ name: "home" }));

  return root;
}