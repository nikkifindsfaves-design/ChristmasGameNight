import { setRoute } from "../router.js";
import { el } from "../ui/dom.js";
import { shell } from "../ui/shell.js";
import { bindBack } from "../ui/navigation.js";

export function render() {
  const root = el(`
    ${shell(
      "How to Play",
      `
      <div class="stub stub--rules how-to-play">
        <p class="lede how-to-play__lede">What you need:</p>
        <ol class="stub-rules how-to-play__list">
          <li>Paper or whiteboard for trivia.</li>
          <li>
            A jar with candy for Guess the Jar
            <span class="muted"> (enter the count in game settings)</span>
          </li>
          <li>
            Cards for Headbandz
            <span class="muted">
              (if you don&rsquo;t have a way to keep it on their head, try taping to their backs)
            </span>
          </li>
          <li>
            Auction items
            <span class="muted">
              (if you choose to have an auction at the end). You can enter clues and values in game settings.
            </span>
          </li>
        </ol>
      </div>
      `,
      { showBack: true, backLabel: "Home" }
    )}
  `);

  bindBack(root, () => setRoute({ name: "home" }));

  return root;
}