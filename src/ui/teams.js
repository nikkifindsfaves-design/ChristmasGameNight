import { escapeHtml } from "./dom.js";

export function shufflePlayers(names) {
  const list = [...names];
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}

export function splitPlayersIntoTwoTeams(players) {
  const shuffled = shufflePlayers(players);
  const cut = Math.ceil(shuffled.length / 2);
  return {
    team1: shuffled.slice(0, cut),
    team2: shuffled.slice(cut),
  };
}

export function tuneTeamsHtml(teams) {
  const block = (title, names, mod) => `
    <article class="tune-team tune-team--${mod}">
      <h3 class="tune-team__title">${title}</h3>
      <p class="tune-team__count">${names.length} player${names.length === 1 ? "" : "s"}</p>
      <ul class="tune-team__list">
        ${names.map((n) => `<li>${escapeHtml(n)}</li>`).join("")}
      </ul>
    </article>`;
  return `
    <div class="tune-teams">
      ${block("Team 1", teams.team1, "one")}
      ${block("Team 2", teams.team2, "two")}
    </div>`;
}