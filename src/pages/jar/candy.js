import {
  JAR_REVEAL_DURATION_MS,
  jarRevealAnimationProgress,
  jarRevealElapsedMs,
  playJarRevealClip,
  stopJarRevealClip,
} from "./jarRevealAudio.js";

function randomMmVariant() {
  return Math.random() < 0.5 ? "jar-mm--red" : "jar-mm--green";
}

function createMmElement(sizePx) {
  const piece = document.createElement("span");
  const size = sizePx ?? 12 + Math.floor(Math.random() * 5);
  piece.className = `jar-mm ${randomMmVariant()}`;
  piece.style.width = `${size}px`;
  piece.style.height = `${size}px`;
  piece.style.setProperty("--mm-size", `${size}px`);
  return piece;
}

function randomKissVariant() {
  return Math.random() < 0.5 ? "jar-kiss--red" : "jar-kiss--green";
}

function createKissElement(widthPx) {
  const piece = document.createElement("span");
  const w = widthPx ?? 11 + Math.floor(Math.random() * 4);
  const h = Math.round(w * 1.32);
  piece.className = `jar-kiss ${randomKissVariant()}`;
  piece.style.width = `${w}px`;
  piece.style.height = `${h}px`;
  piece.style.setProperty("--kiss-w", `${w}px`);
  const foil = document.createElement("span");
  foil.className = "jar-kiss__foil";
  foil.setAttribute("aria-hidden", "true");
  piece.appendChild(foil);
  return piece;
}

export function createJarCandyElement(kind, sizePx) {
  return kind === "kisses" ? createKissElement(sizePx) : createMmElement(sizePx);
}

function candyHeapRotation(kind) {
  return kind === "kisses" ? `${Math.random() * 56 - 28}deg` : `${Math.random() * 360}deg`;
}

function placeCandyInHeap(heapEl, kind, leftPct, bottomPct, sizePx) {
  const piece = createJarCandyElement(kind, sizePx);
  piece.style.left = `${leftPct}%`;
  piece.style.bottom = `${bottomPct}%`;
  piece.style.transform = `rotate(${candyHeapRotation(kind)})`;
  heapEl.appendChild(piece);
  return piece;
}

export function populateJarHeap(heapEl, fullness = 1, kind = "mms") {
  if (!heapEl) return;
  heapEl.replaceChildren();
  if (fullness <= 0.02) return;

  const cols = kind === "kisses" ? 11 : 13;
  const totalRows = 26;
  const activeRows = Math.max(1, Math.ceil(totalRows * Math.min(1, fullness)));
  const baseSize = kind === "kisses" ? 10 : 11;

  for (let row = 0; row < activeRows; row++) {
    const stagger = row % 2 === 0 ? 0 : kind === "kisses" ? 4.2 : 3.4;
    for (let col = 0; col < cols; col++) {
      const left = 6 + stagger + (col / (cols - 1)) * 78 + (Math.random() - 0.5) * 2.2;
      if (left < 5 || left > 93) continue;
      const bottom = 3 + (row / (totalRows - 1)) * 84;
      placeCandyInHeap(heapEl, kind, left, bottom, baseSize + (row % 3));
    }
  }

  if (fullness >= 0.55) {
    const topCount = Math.floor(85 * fullness);
    for (let i = 0; i < topCount; i++) {
      const taper = 18 + Math.random() * 62;
      placeCandyInHeap(heapEl, kind, taper, 66 + Math.random() * 22, baseSize + Math.floor(Math.random() * 4));
    }
  }

  if (fullness >= 0.98) {
    for (let i = 0; i < 38; i++) {
      placeCandyInHeap(heapEl, kind, 22 + Math.random() * 54, 84 + Math.random() * 10, baseSize + Math.floor(Math.random() * 3));
    }
  }
}

export function runJarRevealAnimation(root, targetCount, candyKind, onComplete, setJarAnimating) {
  const counterEl = root.querySelector("[data-jar-counter]");
  const heapEl = root.querySelector("[data-jar-heap]");
  const rainEl = root.querySelector("[data-jar-rain]");
  const scene = root.querySelector(".jar-scene");
  const btn = root.querySelector("[data-action=jar-reveal]");
  if (!counterEl || !heapEl || !rainEl) {
    stopJarRevealClip();
    return;
  }

  setJarAnimating(true);
  scene?.classList.add("jar-scene--filling");
  btn?.setAttribute("disabled", "disabled");
  heapEl.replaceChildren();

  let spawnTimer = 0;
  const spawnInterval = candyKind === "kisses" ? 52 : 46;
  let fillLevel = 0;
  let lastPackedLevel = 0;
  let finished = false;
  let audioDriven = false;
  let fallbackStart = 0;

  function finishReveal() {
    if (finished) return;
    finished = true;
    counterEl.textContent = String(targetCount);
    counterEl.classList.remove("jar-counter--spin");
    populateJarHeap(heapEl, 1, candyKind);
    scene?.classList.remove("jar-scene--filling");
    scene?.classList.add("jar-scene--done");
    stopJarRevealClip();
    setJarAnimating(false);
    onComplete();
  }

  function spawnCandy() {
    const dot = createJarCandyElement(candyKind, candyKind === "kisses" ? 12 : 14);
    dot.classList.add("jar-candy");
    if (candyKind === "kisses") dot.classList.add("jar-candy--kiss");
    dot.style.left = `${12 + Math.random() * 76}%`;
    dot.style.animationDuration = `${0.5 + Math.random() * 0.4}s`;
    dot.style.animationDelay = `${Math.random() * 0.06}s`;
    rainEl.appendChild(dot);
    dot.addEventListener("animationend", () => dot.remove());
  }

  function timeline() {
    if (audioDriven) {
      const t = jarRevealAnimationProgress();
      const elapsed = jarRevealElapsedMs();
      if (t != null && elapsed != null) return { t, elapsed };
    }
    const elapsed = performance.now() - fallbackStart;
    return { t: Math.min(1, elapsed / JAR_REVEAL_DURATION_MS), elapsed };
  }

  function frame() {
    if (finished) return;

    const { t, elapsed } = timeline();

    if (!audioDriven && t >= 1) {
      finishReveal();
      return;
    }

    fillLevel = t < 0.94 ? (t / 0.94) ** 0.92 : 1;

    if (elapsed - spawnTimer >= spawnInterval) {
      spawnTimer = elapsed;
      if (t < 0.9) spawnCandy();
    }

    if (heapEl && fillLevel - lastPackedLevel >= 0.08) {
      lastPackedLevel = fillLevel;
      populateJarHeap(heapEl, fillLevel, candyKind);
    }

    if (t < 0.82) {
      counterEl.textContent = String(40 + Math.floor(Math.random() * 320));
      counterEl.classList.add("jar-counter--spin");
    } else {
      const settle = (t - 0.82) / 0.18;
      if (settle < 1) {
        counterEl.textContent = String(
          Math.floor(targetCount * settle + (1 - settle) * (targetCount * 0.4 + Math.random() * 80))
        );
      } else {
        counterEl.textContent = String(targetCount);
        counterEl.classList.remove("jar-counter--spin");
      }
    }

    requestAnimationFrame(frame);
  }

  void playJarRevealClip(finishReveal).then((playing) => {
    audioDriven = playing;
    fallbackStart = performance.now();
    spawnTimer = 0;
    requestAnimationFrame(frame);
  });
}