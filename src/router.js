import { clearNightSelection, getState } from "./state.js";
import { clearAuctionSession, resetTriviaSession, setCashBoardEditing } from "./session.js";
import { requestRender } from "./renderLoop.js";

let route = { name: "home" };
let onRouteChange = () => requestRender();

export function initRouter(renderFn) {
  onRouteChange = renderFn;
}

export function getRoute() {
  return route;
}

export function setRoute(next) {
  route = next;
  if (next.name === "tune" && !next.step) {
    route = { ...next, step: "split" };
  }
  if (next.name === "trivia") {
    resetTriviaSession();
  }
  onRouteChange();
}

export function setInitialRoute(next) {
  route = next;
}

export function historyBack() {
  if (route.name === "gameSettings" || route.name === "howToPlay") {
    setRoute({ name: "home" });
  } else if (route.name === "players") {
    if (getState().night) setRoute({ name: "menu" });
    else {
      clearNightSelection();
      setRoute({ name: "home" });
    }
  } else if (route.name === "menu") {
    clearNightSelection();
    setRoute({ name: "home" });
  } else if (route.name === "tune" && route.step === "record") {
    import("./pages/tune/recordSession.js").then(({ stopTuneRecordListener }) => {
      stopTuneRecordListener();
      setRoute({ name: "tune", step: "play" });
    });
  } else if (route.name === "pictionary" && route.step === "rules") {
    setRoute({ name: "pictionary", step: "split" });
  } else if (route.name === "gameRules") {
    setRoute({ name: "hostIntro", gameId: route.gameId ?? "trivia" });
  } else if (route.name === "hostIntro") {
    import("./pages/hostIntro.js").then(({ teardownHostIntro }) => {
      teardownHostIntro();
      setRoute({ name: "menu" });
    });
  } else if (
    route.name === "trivia" ||
    route.name === "stub" ||
    route.name === "jar" ||
    route.name === "tune" ||
    route.name === "pictionary" ||
    route.name === "auction"
  ) {
    if (route.name === "auction") {
      clearAuctionSession();
      setCashBoardEditing(false);
    }
    setRoute({ name: "menu" });
  }
}