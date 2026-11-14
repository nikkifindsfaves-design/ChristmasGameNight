import { getNightData, getState, getTuneTeams, setTuneTeams } from "../state.js";
import { getRoute, setRoute } from "../router.js";
import { requestRender } from "../renderLoop.js";
import { nightConfig } from "../config/nights.js";
import { el } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";
import { manualGameRulesPanelHtml, stubPayoutsHtml } from "../ui/rules.js";
import { splitPlayersIntoTwoTeams, tuneTeamsHtml } from "../ui/teams.js";

function pictionaryShellOptions(hasSplit) {
  return {
    backLabel: "Game menu",
    layoutClass: hasSplit ? "layout--tune" : undefined,
    scoreboardOptions: hasSplit ? { tuneTeamBoard: true } : {},
  };
}

export function render() {
  const route = getRoute();
  const step = route.step ?? "split";
  const { night } = getState();
  const data = getNightData();
  const players = data?.players ?? [];
  const teams = getTuneTeams(night);
  const hasSplit = teams.team1.length + teams.team2.length > 0;
  const rules = nightConfig()?.pictionaryGameRules ?? [];
  const game = nightConfig()?.games?.find((g) => g.id === "pictionary");
  const title = game?.name ?? "Christmas Pictionary";

  if (step === "rules") {
    const payoutRows = nightConfig()?.pictionaryTeamCash ?? [];
    const body = manualGameRulesPanelHtml(rules, {
      extraHtml: stubPayoutsHtml("Christmas Cash (for everyone on the team)", payoutRows),
    });
    const root = el(`
      ${shell(title, body, pictionaryShellOptions(hasSplit))}
    `);
    root.querySelector("[data-action=menu]")?.addEventListener("click", () => setRoute({ name: "menu" }));
    bindBack(root, () => setRoute({ name: "pictionary", step: "split" }));
    return root;
  }

  const body =
    players.length < 2
      ? `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
      </section>`
      : `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${
          hasSplit
            ? ""
            : `<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="pictionary-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`
        }
        ${hasSplit ? tuneTeamsHtml(teams) : ""}
        ${
          hasSplit
            ? `<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="pictionary-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="pictionary-rules">Continue</button>
        </div>`
            : ""
        }
      </section>`;

  const root = el(`
    ${shell(title, body, pictionaryShellOptions(hasSplit))}
  `);

  root.querySelector("[data-action=pictionary-split]")?.addEventListener("click", () => {
    const next = splitPlayersIntoTwoTeams(players);
    setTuneTeams(night, next.team1, next.team2);
    requestRender();
  });

  root.querySelector("[data-action=pictionary-rules]")?.addEventListener("click", () => {
    setRoute({ name: "pictionary", step: "rules" });
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}