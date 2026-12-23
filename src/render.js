import { getRoute } from "./router.js";
import { setRenderLoop } from "./renderLoop.js";
import { fillHomeSparkles, decorateFestiveShell } from "./ui/shell.js";
import { bindScoreboardActions } from "./ui/scoreboard.js";
import { el } from "./ui/dom.js";
import { shell } from "./ui/shell.js";
import * as homePage from "./pages/home.js";
import * as playersPage from "./pages/players.js";
import * as menuPage from "./pages/menu.js";
import * as gameSettingsPage from "./pages/gameSettings.js";
import * as howToPlayPage from "./pages/howToPlay.js";

const eagerRoutes = {
  home: homePage,
  players: playersPage,
  menu: menuPage,
  gameSettings: gameSettingsPage,
  howToPlay: howToPlayPage,
};

const lazyRoutes = {
  hostIntro: () => import("./pages/hostIntro.js"),
  gameRules: () => import("./pages/gameRules.js"),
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
let lastRouteName = null;

const GAME_SMITH_ELF_ROUTES = new Set(["trivia", "jar", "tune", "stub", "auction"]);
const GAME_SNOWMAN_HOST_ROUTES = new Set(["trivia", "jar", "tune", "stub", "auction"]);

function routeUsesGameSmithElf(name) {
  return GAME_SMITH_ELF_ROUTES.has(name);
}

function routeUsesGameSnowmanHost(name) {
  return GAME_SNOWMAN_HOST_ROUTES.has(name);
}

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

  if (lastRouteName === "hostIntro" && route.name !== "hostIntro") {
    try {
      const mod = await import("./pages/hostIntro.js");
      mod.teardownHostIntro();
    } catch {
      /* host intro module may not have loaded yet */
    }
  }
  if (lastRouteName === "menu" && route.name !== "menu") {
    try {
      const mod = await import("./ui/menuSmithElf.js");
      mod.teardownMenuSmithElf();
    } catch {
      /* menu elf module may not have loaded yet */
    }
    try {
      const mod = await import("./ui/menuSnowmanHost.js");
      mod.teardownMenuSnowmanHost();
    } catch {
      /* menu snowman module may not have loaded yet */
    }
  }
  if (routeUsesGameSmithElf(lastRouteName) && !routeUsesGameSmithElf(route.name)) {
    try {
      const mod = await import("./ui/gameSmithElf.js");
      mod.teardownGameSmithElf();
    } catch {
      /* game elf module may not have loaded yet */
    }
  }
  if (routeUsesGameSnowmanHost(lastRouteName) && !routeUsesGameSnowmanHost(route.name)) {
    try {
      const mod = await import("./ui/gameSnowmanHost.js");
      mod.teardownGameSnowmanHost();
    } catch {
      /* game snowman module may not have loaded yet */
    }
  }
  if (lastRouteName === "trivia" && route.name !== "trivia") {
    try {
      const mod = await import("./ui/triviaTimer.js");
      mod.teardownTriviaTimer();
    } catch {
      /* trivia timer module may not have loaded yet */
    }
  }
  if (lastRouteName === "jar" && route.name !== "jar") {
    try {
      const mod = await import("./pages/jar/jarRevealAudio.js");
      mod.teardownJarRevealAudio();
    } catch {
      /* jar reveal audio module may not have loaded yet */
    }
  }
  if (lastRouteName === "auction" && route.name !== "auction") {
    try {
      const mod = await import("./pages/auctionBedAudio.js");
      mod.teardownAuctionBed();
    } catch {
      /* auction bed audio module may not have loaded yet */
    }
  }
  lastRouteName = route.name;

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