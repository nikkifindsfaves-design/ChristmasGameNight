import { REWARDS, addCash, getNightData, getState, getTriviaIndex, setTriviaIndex } from "../state.js";
import { setRoute } from "../router.js";
import { requestRender } from "../renderLoop.js";
import {
  addTriviaAwarded,
  deleteTriviaAwarded,
  getTriviaAwarded,
  hasTriviaAwarded,
  isSmithGameIntroQueued,
  isSnowmanGameIntroQueued,
  isTriviaRevealed,
  setTriviaRevealed,
} from "../session.js";
import { assetsForGameIntro, assetsForSnowmanGameIntro } from "../config/gameIntros.js";
import { nightConfig } from "../config/nights.js";
import { el, escapeHtml } from "../ui/dom.js";
import { formatCash } from "../ui/format.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";
import { bindGameSmithElf, gameSmithElfOverlayHtml } from "../ui/gameSmithElf.js";
import { bindGameSnowmanHost, gameSnowmanHostOverlayHtml } from "../ui/gameSnowmanHost.js";
import { TRIVIA_TIMER_SECONDS, bindTriviaTimer, stopTriviaTimer } from "../ui/triviaTimer.js";

const UNSCRAMBLE_PREFIX = "Unscramble..\n";

function isUnscrambleQuestion(question) {
  return question.startsWith(UNSCRAMBLE_PREFIX);
}

function letterTilesHtml(text, extraClass = "") {
  const chars = [...String(text)];
  const tiles = chars
    .map((ch) => {
      if (/\s/.test(ch)) {
        return `<span class="trivia-tiles__break" aria-hidden="true"></span>`;
      }
      return `<span class="trivia-tile">${escapeHtml(ch.toUpperCase())}</span>`;
    })
    .join("");
  const classes = ["trivia-tiles", extraClass].filter(Boolean).join(" ");
  return `<div class="${classes}" role="text">${tiles}</div>`;
}

function formatUnscrambleHtml(clue, revealed, answer) {
  const answerTiles = revealed ? letterTilesHtml(answer, "trivia-tiles--answer") : "";
  return `
    <div class="trivia-unscramble">
      <span class="trivia-unscramble__label">Unscramble</span>
      ${letterTilesHtml(clue, "trivia-tiles--scramble")}
      ${answerTiles}
    </div>`;
}

function formatQuestionHtml(question, revealed, answer) {
  if (isUnscrambleQuestion(question)) {
    const clue = question.slice(UNSCRAMBLE_PREFIX.length);
    return formatUnscrambleHtml(clue, revealed, answer);
  }
  return `<p class="trivia-q__text">${escapeHtml(question)}</p>`;
}

const TRIVIA_GAME_ID = "trivia";

function triviaGameIntroWillPlay(night) {
  if (night === 1 && assetsForGameIntro(TRIVIA_GAME_ID) && isSmithGameIntroQueued(TRIVIA_GAME_ID)) {
    return true;
  }
  if (night === 2 && assetsForSnowmanGameIntro(TRIVIA_GAME_ID) && isSnowmanGameIntroQueued(TRIVIA_GAME_ID)) {
    return true;
  }
  return false;
}

function triviaTimerHtml(hidden = true) {
  const hiddenAttr = hidden ? " hidden" : "";
  return `
        <div class="trivia-timer"${hiddenAttr} data-trivia-timer aria-live="polite">
          <span class="trivia-timer__ring" aria-hidden="true"></span>
          <span class="trivia-timer__value" data-trivia-timer-value>${TRIVIA_TIMER_SECONDS}</span>
          <span class="trivia-timer__label">sec</span>
        </div>`;
}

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
  const unscramble = isUnscrambleQuestion(q.question);
  const showAnswerPanel = triviaRevealed && !unscramble;
  const gameIntroWillPlay = !triviaRevealed && triviaGameIntroWillPlay(night);
  const triviaScoringHint = triviaRevealed
    ? `<p class="trivia-scoring-hint">On Christmas Cash, check whoever got it right, then tap ✓ for the next question.</p>`
    : "";

  const root = el(`
    ${shell(
      "Christmas Trivia",
      `
      <div class="trivia-meta">
        <span class="pill">Question ${index + 1} of ${questions.length}</span>
        <span class="pill pill--cash">+${formatCash(REWARDS.triviaCorrect)} each correct</span>
      </div>
      <section class="trivia-card trivia-card--focus${unscramble ? " trivia-card--unscramble" : ""}${triviaRevealed ? " trivia-card--revealed" : ""}">
        ${triviaRevealed ? "" : triviaTimerHtml(gameIntroWillPlay)}
        <div class="trivia-card__body">
          <h2 class="trivia-q">${formatQuestionHtml(q.question, triviaRevealed, q.answer)}</h2>
        </div>
        ${
          showAnswerPanel
            ? `<div class="trivia-answer"><span class="trivia-answer__label">Answer</span><p>${escapeHtml(q.answer)}</p></div>`
            : triviaRevealed
              ? ""
              : `<button type="button" class="btn btn--primary btn--reveal" data-action="reveal">Reveal answer</button>`
        }
        ${triviaScoringHint}
      </section>
      ${gameSmithElfOverlayHtml()}
      ${gameSnowmanHostOverlayHtml()}
      `,
      {
        backLabel: "Game menu",
        layoutClass: "layout--trivia",
        scoreboardOptions: triviaRevealed ? { triviaScoring: true, triviaAwardedNames: triviaAwarded } : {},
      }
    )}
  `);

  root.querySelector("[data-action=reveal]")?.addEventListener("click", () => {
    stopTriviaTimer();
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

  const runQuestionTimer = () => {
    const smithIntro = root.querySelector("[data-game-smith-elf]");
    const snowIntro = root.querySelector("[data-game-snowman-host]");
    const introOverlayOpen =
      Boolean(smithIntro && !smithIntro.hidden) || Boolean(snowIntro && !snowIntro.hidden);
    if (introOverlayOpen) return;
    bindTriviaTimer(root, night, index, { revealed: isTriviaRevealed() });
  };

  if (gameIntroWillPlay) {
    if (night === 1) {
      bindGameSmithElf(root, TRIVIA_GAME_ID, { onIntroDismissed: runQuestionTimer });
      bindGameSnowmanHost(root, TRIVIA_GAME_ID);
    } else {
      bindGameSmithElf(root, TRIVIA_GAME_ID);
      bindGameSnowmanHost(root, TRIVIA_GAME_ID, { onIntroDismissed: runQuestionTimer });
    }
  } else {
    bindGameSmithElf(root, TRIVIA_GAME_ID);
    bindGameSnowmanHost(root, TRIVIA_GAME_ID);
    if (!triviaRevealed) runQuestionTimer();
  }

  return root;
}