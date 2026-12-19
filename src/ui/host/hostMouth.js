const TALK_CLASS = "host-mouth--talk";
const FLAP_MS = 120;

/**
 * @param {ParentNode} root Panel or stage element containing [data-host-mouth].
 */
export function bindHostMouth(root) {
  const mouths = root.querySelectorAll("[data-host-mouth]");
  if (!mouths.length) {
    return { setTalking: () => {}, destroy: () => {} };
  }

  let flapTimer = null;

  const stopFlapFallback = () => {
    if (flapTimer) {
      window.clearInterval(flapTimer);
      flapTimer = null;
    }
    mouths.forEach((el) => el.classList.remove("host-mouth--flap-open"));
  };

  const startFlapFallback = () => {
    if (flapTimer) return;
    let open = true;
    flapTimer = window.setInterval(() => {
      open = !open;
      mouths.forEach((el) => el.classList.toggle("host-mouth--flap-open", open));
    }, FLAP_MS);
  };

  const setTalking = (talking) => {
    mouths.forEach((el) => el.classList.toggle(TALK_CLASS, talking));
    if (talking) {
      startFlapFallback();
    } else {
      stopFlapFallback();
    }
  };

  const destroy = () => {
    stopFlapFallback();
    mouths.forEach((el) => el.classList.remove(TALK_CLASS));
  };

  return { setTalking, destroy };
}