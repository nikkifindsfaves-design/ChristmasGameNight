import { getRoute } from "./router.js";
import { setRenderLoop } from "./renderLoop.js";
import { fillHomeSparkles, decorateFestiveShell } from "./ui/shell.js";
import { bindScoreboardActions } from "./ui/scoreboard.js";
import { el } from "./ui/dom.js";
import { shell } from "./ui/shell.js";
import * as homePage from "./pages/home.js";
import * as playersPage from "./pages/players.js";
import * as menuPage from "./pages/menu.js";

const eagerRoutes = {
  home: homePage,
  players: playersPage,
  menu: menuPage,
};

const lazyRoutes = {
  trivia: () => import("./pages/trivia.js"),
  jar: () => import("./pages/jar.js"),
  tune: () => import("./pages/tune/index.js"),
  pictionary: () => import("./pages/pictionary.js"),
  stub: () => import("./pages/stub.js"),
  auction: () => import("./pages/auction.js"),
};

/** @type {Map<string, { render: () => HTMLElement }>} */
const lazyCache = new Map();

let renderSerial = 0;

async function resolvePage(name) {
  if (eagerRoutes[name]) return eagerRoutes[name];
  const loader = lazyRoutes[name];
  if (!loader) return eagerRoutes.home;
  if (lazyCache.has(name)) return lazyCache.get(name);
  const mod = await loader();
  lazyCache.set(name, mod);
  return mod;
}

function loadingView() {
  return el(`
    ${shell("Loading…", `<p class="lede muted">Loading game…</p>`, { backLabel: "Game menu" })}
  `);
}

export async function renderApp() {
  const app = document.getElementById("app");
  if (!app) return;

  const mySerial = ++renderSerial;
  const route = getRoute();
  const isLazy = Boolean(lazyRoutes[route.name]) && !lazyCache.has(route.name);

  if (isLazy) {
    app.innerHTML = "";
    app.append(loadingView());
  }

  const page = await resolvePage(route.name);
  if (mySerial !== renderSerial) return;

  const view = page.render();
  app.innerHTML = "";
  app.append(view);

  if (route.name === "home") {
    fillHomeSparkles(view);
  } else {
    decorateFestiveShell(view);
    bindScoreboardActions(view);
  }
}

export function installRenderLoop() {
  setRenderLoop(() => {
    void renderApp();
  });
}