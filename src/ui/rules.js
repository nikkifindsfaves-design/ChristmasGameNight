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
  } = {}
) {
  return `
      <div class="stub stub--rules">
        <ol class="stub-rules">
          ${rules.map((line) => `<li>${escapeHtml(line)}</li>`).join("")}
        </ol>
        ${extraHtml}
        <p class="lede stub__score-hint">${escapeHtml(scoreHint)}</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>`;
}