import { getRoute, setRoute } from "../router.js";
import { HEADBANDS_ROUND_CASH, nightConfig } from "../config/nights.js";
import { el } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";
import { manualGameRulesPanelHtml, stubPayoutsHtml } from "../ui/rules.js";

export function render() {
  const route = getRoute();
  const titles = {
    jar: "Guess the Jar",
    tune: "Name That Tune",
  };
  let title = titles[route.game] ?? "Coming soon";
  if (route.game === "placeholder") {
    const headbandz = nightConfig()?.games?.find((g) => g.id === "placeholder");
    title = headbandz?.name ?? "Headbandz";
  }
  const mysteryRules = nightConfig()?.mysteryGameRules ?? [];
  const body =
    route.game === "placeholder"
      ? manualGameRulesPanelHtml(mysteryRules, {
          extraHtml: stubPayoutsHtml(
            "Christmas Cash if you guess right",
            HEADBANDS_ROUND_CASH.map((row) => ({ label: `Rounds ${row.rounds}`, amount: row.amount }))
          ),
          scoreHint: "When someone guesses right, add their Christmas Cash with the ✏️ on the scoreboard.",
        })
      : `
      <div class="stub">
        <p class="stub__icon">🚧</p>
        <p class="lede">We will build this screen next. Scores still show on the right.</p>
        <button type="button" class="btn btn--primary" data-action="menu">Back to games</button>
      </div>
      `;
  const root = el(`
    ${shell(title, body, { backLabel: "Game menu" })}
  `);
  root.querySelector("[data-action=menu]")?.addEventListener("click", () => setRoute({ name: "menu" }));
  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}