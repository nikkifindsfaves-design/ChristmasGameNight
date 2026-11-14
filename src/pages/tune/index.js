import { getRoute, setRoute } from "../../router.js";
import { SHOW_TUNE_RECORDER } from "./recordSession.js";
import { renderTunePlay } from "./play.js";
import { renderTuneRecord } from "./record.js";
import { renderTuneSplit } from "./split.js";

export function render() {
  const route = getRoute();
  const step = route.step ?? "split";
  if (step === "record") {
    if (SHOW_TUNE_RECORDER) return renderTuneRecord();
    setRoute({ name: "tune", step: "play" });
    return renderTunePlay();
  }
  if (step === "play") {
    return renderTunePlay();
  }
  return renderTuneSplit();
}