import { nightConfig } from "../config/nights.js";
import { getRoute, setRoute } from "../router.js";
import { el } from "../ui/dom.js";
import { bindBack } from "../ui/navigation.js";
import { manualGameRulesPanelHtml } from "../ui/rules.js";
import { shell } from "../ui/shell.js";

const RULES_FOR_GAME = {
  trivia: (cfg) => cfg?.triviaGameRules ?? [],
};

const NEXT_ROUTE = {
  trivia: { name: "trivia" },
};

function gameTitle(cfg, gameId) {
  return cfg?.games?.find((g) => g.id === gameId)?.name ?? "Game rules";
}

export function render() {
  const route = getRoute();
  const gameId = route.gameId ?? "trivia";
  const cfg = nightConfig();
  const rules = RULES_FOR_GAME[gameId]?.(cfg) ?? [];
  const next = NEXT_ROUTE[gameId] ?? { name: "menu" };
  const title = gameTitle(cfg, gameId);

  const body = manualGameRulesPanelHtml(rules, {
    primaryButton: { label: "Continue", action: "game-rules-continue" },
  });

  const root = el(`
    ${shell(title, body, {
      backLabel: "Back to host",
      layoutClass: "layout--host",
    })}
  `);

  root.querySelector("[data-action=game-rules-continue]")?.addEventListener("click", () => {
    setRoute(next);
  });

  bindBack(root, () => {
    setRoute({ name: "hostIntro", gameId });
  });

  return root;
}