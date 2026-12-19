import { escapeHtml } from "./dom.js";
import { formatCash } from "./format.js";

export function stubPayoutsHtml(title, rows) {
  if (!rows?.length) return "";
  return `
        <div class="stub-payouts">
          <h3 class="stub-payouts__title">${escapeHtml(title)}</h3>
          <ul class="stub-payouts__list">
            ${rows
              .map(
                (row) => `
            <li>
              <span class="stub-payouts__rounds">${escapeHtml(row.label)}</span>
              <span class="stub-payouts__amount">${formatCash(row.amount)}</span>
            </li>`
              )
              .join("")}
          </ul>
        </div>`;
}

export function manualGameRulesPanelHtml(
  rules,
  {
    extraHtml = "",
    scoreHint = "When teams earn Christmas Cash, add it with the ✏️ on the scoreboard.",
    primaryButton = { label: "Back to games", action: "menu" },
    layout = "stack",
  } = {}
) {
  const rulesBlock = `
        <ol class="stub-rules">
          ${rules.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ol>`;

  const mainContent =
    layout === "split" && extraHtml
      ? `<div class="stub-rules-layout">${rulesBlock}${extraHtml}</div>`
      : `${rulesBlock}${extraHtml}`;

  const scoreHintHtml =
    scoreHint && String(scoreHint).trim()
      ? `<p class="lede stub__score-hint">${escapeHtml(scoreHint)}</p>`
      : "";

  const buttonHtml = primaryButton
    ? `<button type="button" class="btn btn--primary btn--big" data-action="${escapeHtml(primaryButton.action)}">${escapeHtml(primaryButton.label)}</button>`
    : "";

  const splitClass = layout === "split" && extraHtml ? " stub--rules-split" : "";

  return `
      <div class="stub stub--rules${splitClass}">
        ${mainContent}
        ${scoreHintHtml}
        ${buttonHtml}
      </div>`;
}