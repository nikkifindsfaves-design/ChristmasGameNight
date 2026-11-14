import { escapeHtml } from "./dom.js";
import { formatCash } from "./format.js";

export function tuneTeamScoreboardBody(teams, scores, { scoring = false, notesRevealed = 0, prize = 0 } = {}) {
  const section = (title, names, mod, teamNum) => {
    const rows =
      names.length > 0
        ? names
            .map(
              (name) => `
      <li class="score-row">
        <span class="score-row__name">${escapeHtml(name)}</span>
        <span class="score-row__cash">${formatCash(scores[name] ?? 0)}</span>
      </li>`
            )
            .join("")
        : `<li class="score-row score-row--empty"><span class="muted">No players</span></li>`;
    const award =
      scoring && names.length
        ? `<button type="button" class="btn btn--primary tune-sb-win" data-action="tune-win" data-team="${teamNum}" ${
            notesRevealed < 1 ? "disabled" : ""
          }>
            Got it${notesRevealed ? ` (+${formatCash(prize)} each)` : ""}
          </button>`
        : "";
    return `
      <div class="tune-sb-team tune-sb-team--${mod}">
        <p class="tune-sb-team__title">${title}</p>
        <ol class="score-list score-list--tune">${rows}</ol>
        ${award}
      </div>`;
  };
  const hint = scoring
    ? `<p class="tune-sb-hint muted">${
        notesRevealed > 0 ? "Tap the team that named the tune." : "Play notes first, then award the winner."
      }</p>`
    : "";
  return `${hint}${section("Team 1", teams.team1, "one", 1)}${section("Team 2", teams.team2, "two", 2)}`;
}