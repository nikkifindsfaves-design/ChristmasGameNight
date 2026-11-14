import { historyBack } from "../router.js";

export function bindBack(root, handler) {
  root.querySelector("[data-action=back]")?.addEventListener("click", () => {
    if (handler) handler();
    else historyBack();
  });
}