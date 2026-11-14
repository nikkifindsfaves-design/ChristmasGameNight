import { getNightData, getState } from "./state.js";
import {
  migrateLegacyTuneClips,
  migrateTuneClipsAfterLastChristmasRemoval,
  migrateTuneClipsFixOneSlotOffset,
  recoverOrphanTuneClipsFromIdb,
} from "./tuneClips.js";
import { initRouter, setInitialRoute } from "./router.js";
import { installRenderLoop, renderApp } from "./render.js";

export function init() {
  const { night } = getState();
  if (night) {
    const data = getNightData();
    setInitialRoute(data.players.length ? { name: "menu" } : { name: "players" });
  }

  installRenderLoop();
  initRouter(() => {
    void renderApp();
  });

  migrateTuneClipsAfterLastChristmasRemoval()
    .then(() => migrateTuneClipsFixOneSlotOffset())
    .then(() => migrateLegacyTuneClips())
    .then(() => recoverOrphanTuneClipsFromIdb())
    .catch(() => {});

  void renderApp();
}