import {
  getNightData,
  getState,
  getTuneTeams,
  resetTunePlaySession,
  setTuneTeams,
} from "../../state.js";
import { setRoute } from "../../router.js";
import { requestRender } from "../../renderLoop.js";
import { el } from "../../ui/dom.js";
import { shell } from "../../ui/shell.js";
import { bindBack } from "../../ui/navigation.js";
import { bindGameSmithElf, gameSmithElfOverlayHtml } from "../../ui/gameSmithElf.js";
import { bindGameSnowmanHost, gameSnowmanHostOverlayHtml } from "../../ui/gameSnowmanHost.js";
import { splitPlayersIntoTwoTeams, tuneTeamsHtml } from "../../ui/teams.js";
import { SHOW_TUNE_RECORDER, prepareTuneRecordForSong } from "./recordSession.js";

export function renderTuneSplit() {
  const { night } = getState();
  const data = getNightData();
  const players = data?.players ?? [];
  const teams = getTuneTeams(night);
  const hasSplit = teams.team1.length + teams.team2.length > 0;

  const body =
    players.length < 2
      ? `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Add at least two players on the game menu before splitting teams.</p>
        ${
          SHOW_TUNE_RECORDER
            ? `<p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-setup">Record piano clips</button>
        </p>`
            : ""
        }
      </section>`
      : `
      <section class="tune-split panel">
        <h2 class="panel__title">Split teams</h2>
        <p class="lede">Randomly divide everyone into two teams as evenly as possible.</p>
        ${
          hasSplit
            ? ""
            : `<div class="tune-split__actions">
          <button type="button" class="btn btn--primary btn--big" data-action="tune-split">Random split</button>
        </div>
        <p class="muted tune-split__hint">Tap <strong>Random split</strong> to deal players into teams.</p>`
        }
        ${hasSplit ? tuneTeamsHtml(teams) : ""}
        ${
          hasSplit
            ? `<div class="tune-split__footer">
          <button type="button" class="btn btn--ghost" data-action="tune-split">Split again</button>
          <button type="button" class="btn btn--primary" data-action="tune-start">Start the game</button>
        </div>`
            : ""
        }
        ${
          SHOW_TUNE_RECORDER
            ? `<p class="tune-record-link">
          <button type="button" class="link-btn" data-action="tune-record-setup">Record piano clips</button>
        </p>`
            : ""
        }
      </section>`;

  const root = el(`
    ${shell("Name That Tune", `${body}${gameSmithElfOverlayHtml()}${gameSnowmanHostOverlayHtml()}`, {
      backLabel: "Game menu",
      layoutClass: "layout--tune",
      scoreboardOptions: hasSplit ? { tuneTeamBoard: true } : {},
    })}
  `);

  root.querySelector("[data-action=tune-split]")?.addEventListener("click", () => {
    const next = splitPlayersIntoTwoTeams(players);
    setTuneTeams(night, next.team1, next.team2);
    requestRender();
  });

  root.querySelector("[data-action=tune-start]")?.addEventListener("click", () => {
    resetTunePlaySession(night);
    setRoute({ name: "tune", step: "play" });
  });

  if (SHOW_TUNE_RECORDER) {
    root.querySelector("[data-action=tune-record-setup]")?.addEventListener("click", () => {
      prepareTuneRecordForSong(0);
      setRoute({ name: "tune", step: "record" });
    });
  }

  bindBack(root, () => setRoute({ name: "menu" }));
  bindGameSmithElf(root, "tune");
  bindGameSnowmanHost(root, "tune");
  return root;
}