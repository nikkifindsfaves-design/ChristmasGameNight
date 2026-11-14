import { REWARDS, addCash, getNightData, getState, getTriviaIndex, setTriviaIndex } from "../state.js";
import { setRoute } from "../router.js";
import { requestRender } from "../renderLoop.js";
import {
  addTriviaAwarded,
  deleteTriviaAwarded,
  getTriviaAwarded,
  hasTriviaAwarded,
  isTriviaRevealed,
  setTriviaRevealed,
} from "../session.js";
import { nightConfig } from "../config/nights.js";
import { el, escapeHtml } from "../ui/dom.js";
import { formatCash } from "../ui/format.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";

export function render() {
  const cfg = nightConfig();
  const { night } = getState();
  const data = getNightData();
  const index = getTriviaIndex(night);
  const questions = cfg.trivia;
  const q = questions[index];
  const isLast = index >= questions.length - 1;
  const triviaRevealed = isTriviaRevealed();
  const triviaAwarded = getTriviaAwarded();

  const root = el(`
    ${shell(
      "Christmas Trivia",
      `
      <div class="trivia-meta">
        <span class="pill">Question ${index + 1} of ${questions.length}</span>
        <span class="pill pill--cash">+${formatCash(REWARDS.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus">
        <h2 class="trivia-q">${escapeHtml(q.question)}</h2>
        ${
          triviaRevealed
            ? `<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${escapeHtml(q.answer)}</p></div>`
            : `<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>`
        }
      </section>
      `,
      {
        backLabel: "Game menu",
        layoutClass: "layout--trivia",
        scoreboardOptions: triviaRevealed ? { triviaScoring: true, triviaAwardedNames: triviaAwarded } : {},
      }
    )}
  `);

  root.querySelector("[data-action=reveal]")?.addEventListener("click", () => {
    setTriviaRevealed(true);
    requestRender();
  });

  root.querySelectorAll(".score-row__check").forEach((input) => {
    input.addEventListener("change", () => {
      const name = input.dataset.player;
      if (input.checked) {
        if (!hasTriviaAwarded(name)) {
          addCash(night, name, REWARDS.triviaCorrect);
          addTriviaAwarded(name);
        }
      } else if (hasTriviaAwarded(name)) {
        addCash(night, name, -REWARDS.triviaCorrect);
        deleteTriviaAwarded(name);
      }
      requestRender();
    });
  });

  root.querySelector("[data-action=trivia-next]")?.addEventListener("click", () => {
    if (isLast) {
      setRoute({ name: "menu" });
      return;
    }
    setTriviaIndex(night, index + 1);
    setTriviaRevealed(false);
    getTriviaAwarded().clear();
    requestRender();
  });

  bindBack(root, () => setRoute({ name: "menu" }));
  return root;
}