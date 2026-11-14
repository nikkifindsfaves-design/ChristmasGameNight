import { getNightData, getState, setPlayers } from "../state.js";
import { historyBack, setRoute } from "../router.js";
import { el, escapeHtml } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";

function parsePlayerNamesFromText(text) {
  const unique = [];
  const seen = new Set();
  for (const raw of text.split(/\r?\n/)) {
    const n = raw.trim();
    if (!n) continue;
    const key = n.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    unique.push(n);
  }
  return unique;
}

export function render() {
  const data = getNightData();
  const { night } = getState();
  const fromMenu = Boolean(night);
  const lines = data.players.length ? data.players.join("\n") : "";
  const root = el(`
    ${shell(
      "Player names",
      `
      <p class="lede">One name per line. Use the ✏️ on <strong>Christmas Cash</strong> to edit amounts.</p>
      <label class="field">
        <span class="field__label">Players</span>
        <textarea class="textarea" rows="12" data-players-input placeholder="Alex&#10;Jamie&#10;...">${escapeHtml(lines)}</textarea>
      </label>
      <div class="actions">
        <button type="button" class="btn btn--primary" data-action="save-players">${fromMenu ? "Save" : "Save & continue"}</button>
      </div>
      `,
      {
        showBack: fromMenu,
        backLabel: "Game menu",
      }
    )}
  `);

  root.querySelector("[data-action=save-players]").addEventListener("click", () => {
    const text = root.querySelector("[data-players-input]").value;
    const unique = parsePlayerNamesFromText(text);
    if (!unique.length) {
      alert("Add at least one player name.");
      return;
    }
    setPlayers(night, unique);
    setRoute({ name: "menu" });
  });

  bindBack(root, () => {
    if (fromMenu) setRoute({ name: "menu" });
    else historyBack();
  });
  return root;
}