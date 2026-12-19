import { hostTypeForNight } from "../config/host.js";
import { nightConfig } from "../config/nights.js";
import { getHostScript } from "../data/hostScripts/index.js";
import { getRoute, setRoute } from "../router.js";
import { getState } from "../state.js";
import { el } from "../ui/dom.js";
import { bindHostMouth } from "../ui/host/hostMouth.js";
import {
  hostPanelHtml,
  queryHostPanel,
  setHostCaption,
  setHostContinueEnabled,
} from "../ui/host/hostPanel.js";
import { createHostSpeech, stopHostSpeech } from "../ui/host/hostSpeech.js";
import { bindBack } from "../ui/navigation.js";
import { shell } from "../ui/shell.js";

/** @type {{
 *   night: number;
 *   gameId: string;
 *   root: HTMLElement | null;
 *   mouth: { setTalking: (v: boolean) => void; destroy: () => void } | null;
 *   speech: ReturnType<typeof createHostSpeech> | null;
 *   captionText: string;
 *   finished: boolean;
 *   speaking: boolean;
 * } | null} */
let visit = null;

export function teardownHostIntro() {
  stopHostSpeech();
  visit?.mouth?.destroy();
  visit = null;
}

function gameTitle(cfg, gameId) {
  return cfg?.games?.find((g) => g.id === gameId)?.name ?? "Game intro";
}

export function render() {
  const route = getRoute();
  const { night } = getState();
  const gameId = route.gameId ?? "trivia";
  const cfg = nightConfig();
  const hostType = hostTypeForNight(night) ?? "elf";
  const lines = getHostScript(night, gameId) ?? [];
  const pageTitle = gameTitle(cfg, gameId);

  const root = el(`
    ${shell(pageTitle, hostPanelHtml({ hostType, title: "Your host" }), {
      backLabel: "Game menu",
      layoutClass: "layout--host",
    })}
  `);

  const ui = queryHostPanel(root);
  const mouth = bindHostMouth(root);

  const sameVisit = visit && visit.night === night && visit.gameId === gameId;

  if (!sameVisit) {
    teardownHostIntro();
    visit = {
      night,
      gameId,
      root: null,
      mouth: null,
      speech: null,
      captionText: "",
      finished: false,
      speaking: false,
    };

    visit.speech = createHostSpeech(lines, {
      onLineStart: (line) => {
        visit.captionText = line;
        const cap = visit.root?.querySelector("[data-host-caption]");
        setHostCaption(cap, line);
      },
      onSpeakingChange: (speaking) => {
        visit.speaking = speaking;
        visit.mouth?.setTalking(speaking);
      },
      onComplete: () => {
        visit.finished = true;
        visit.speaking = false;
        visit.mouth?.setTalking(false);
        const btn = visit.root?.querySelector("[data-action=host-continue]");
        setHostContinueEnabled(btn, true);
      },
    });
    visit.speech.start();

    if (!lines.length) {
      visit.finished = true;
      setHostContinueEnabled(ui.continueBtn, true);
    }
  }

  visit.root = root;
  visit.mouth = mouth;

  if (visit.captionText) setHostCaption(ui.caption, visit.captionText);
  if (visit.finished) setHostContinueEnabled(ui.continueBtn, true);
  if (visit.speaking) mouth.setTalking(true);

  ui.skipBtn?.addEventListener("click", () => {
    visit?.speech?.skip();
    visit.finished = true;
    visit.speaking = false;
    mouth.setTalking(false);
    setHostContinueEnabled(ui.continueBtn, true);
  });

  ui.replayBtn?.addEventListener("click", () => {
    if (!visit) return;
    visit.finished = false;
    visit.captionText = "";
    setHostCaption(ui.caption, "");
    setHostContinueEnabled(ui.continueBtn, false);
    visit.speech?.replay();
  });

  ui.continueBtn?.addEventListener("click", () => {
    const id = visit?.gameId ?? gameId;
    teardownHostIntro();
    setRoute({ name: "gameRules", gameId: id });
  });

  bindBack(root, () => {
    teardownHostIntro();
    setRoute({ name: "menu" });
  });

  return root;
}