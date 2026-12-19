import { getRoute, setRoute } from "../router.js";
import { nightConfig } from "../config/nights.js";
import { renderHeadbands } from "./headbands.js";
import { el } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";

export function render() {
  const route = getRoute();
  if (route.game === "placeholder") {
    return renderHeadbands();
  }

  const titles = {
    jar: "Guess the Jar",
    tune: "Name That Tune",
  };
  const title = titles[route.game] ?? "Coming soon";
  const body = `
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