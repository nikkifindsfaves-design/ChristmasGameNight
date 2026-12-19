/**
 * Smith Sleigh-Off reusable Rhubarb talking elf.
 * Browser-native ES module. No framework or npm dependency required.
 *
 * Example:
 *   import { createElfTalkingAnimation } from './elf-talking-animation.js';
 *   const elf = createElfTalkingAnimation(document.querySelector('#elf-host'), {
 *     audioSrc: './audio/elf_welcome.wav',
 *     timingUrl: './audio/elf_welcome.json',
 *     masterSrc: './animations/stationary_elf_master_clean.png',
 *     mouthBasePath: './animations/',
 *   });
 */

import { connectMediaElementToAppAudio, resumeAppAudio } from '../../appAudio.js';

const RHUBARB_VALUES = new Set(['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'X']);

/** @typedef {{ masterWidth: number, masterHeight: number, mouth: { x: number, y: number, width: number, height: number }, stationaryPlate: { footY: number, footCenterX: number, charHeight: number, charWidth: number } }} TalkingHostLayout */

/** Smith elf artwork plate (default). */
export const ELF_TALKING_LAYOUT = {
  masterWidth: 1086,
  masterHeight: 1448,
  mouth: { x: 500, y: 358, width: 84, height: 64 },
  stationaryPlate: {
    footY: 1388,
    footCenterX: 469,
    charHeight: 1343,
    charWidth: 539,
  },
};

function measureContentBBox(imageData, width, height) {
  const { data } = imageData;
  let minX = width;
  let minY = height;
  let maxX = 0;
  let maxY = 0;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const a = data[i + 3];
      if (a < 12) continue;
      const r = data[i];
      const g = data[i + 1];
      const b = data[i + 2];
      if (r < 12 && g < 12 && b < 12) continue;
      if (x < minX) minX = x;
      if (y < minY) minY = y;
      if (x > maxX) maxX = x;
      if (y > maxY) maxY = y;
    }
  }
  if (maxX < minX) {
    return { minX: 0, minY: 0, maxX: width - 1, maxY: height - 1, width, height };
  }
  return {
    minX,
    minY,
    maxX,
    maxY,
    width: maxX - minX + 1,
    height: maxY - minY + 1,
  };
}

/**
 * Composite one walk sprite onto the master plate.
 * @param {string} url
 * @param {TalkingHostLayout} layout
 * @returns {Promise<{ url: string }>}
 */
function plateWalkFrameOnMaster(url, layout) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const { masterWidth, masterHeight, stationaryPlate } = layout;
        const probe = document.createElement('canvas');
        probe.width = img.naturalWidth;
        probe.height = img.naturalHeight;
        const probeCtx = probe.getContext('2d', { willReadFrequently: true });
        probeCtx.drawImage(img, 0, 0);
        const bbox = measureContentBBox(
          probeCtx.getImageData(0, 0, probe.width, probe.height),
          probe.width,
          probe.height
        );

        const scaleH = stationaryPlate.charHeight / bbox.height;
        const scaleW = stationaryPlate.charWidth / bbox.width;
        const scale = Math.min(scaleH, scaleW);
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        const footCenterX = (bbox.minX + bbox.maxX) / 2;
        const dx = stationaryPlate.footCenterX - footCenterX * scale;
        const dy = stationaryPlate.footY - bbox.maxY * scale;

        const canvas = document.createElement('canvas');
        canvas.width = masterWidth;
        canvas.height = masterHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, dx, dy, dw, dh);

        resolve({ url: canvas.toDataURL('image/png') });
      } catch {
        resolve({ url });
      }
    };
    img.onerror = () => resolve({ url });
    img.src = url;
  });
}

function getMouthValueAtTime(cues, seconds) {
  let low = 0;
  let high = cues.length - 1;
  while (low <= high) {
    const mid = (low + high) >> 1;
    const cue = cues[mid];
    if (seconds < cue.start) high = mid - 1;
    else if (seconds >= cue.end) low = mid + 1;
    else return RHUBARB_VALUES.has(cue.value) ? cue.value : 'X';
  }
  return 'X';
}

function validateRhubarb(data) {
  if (!data || !Array.isArray(data.mouthCues) || data.mouthCues.length === 0) {
    throw new Error('The Rhubarb file must contain a non-empty mouthCues array.');
  }
  let previousEnd = 0;
  data.mouthCues.forEach((cue, index) => {
    if (!Number.isFinite(cue.start) || !Number.isFinite(cue.end) || cue.end <= cue.start) {
      throw new Error(`Invalid Rhubarb cue at position ${index}.`);
    }
    if (index && cue.start < previousEnd - 0.001) {
      throw new Error(`Rhubarb cues overlap at position ${index}.`);
    }
    if (!RHUBARB_VALUES.has(cue.value)) {
      throw new Error(`Unknown Rhubarb mouth value "${cue.value}" at position ${index}.`);
    }
    previousEnd = cue.end;
  });
  return data.mouthCues;
}

function preloadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => resolve();
    img.onerror = () => resolve();
    img.src = url;
  });
}

/** Mount the talking elf into a container and return playback controls. */
export function createElfTalkingAnimation(container, options = {}) {
  if (!(container instanceof Element)) throw new Error('Provide a valid HTML container element.');
  const {
    audioSrc,
    timingUrl,
    rhubarbData,
    masterSrc = './assets/stationary_elf_master_clean.png',
    mouthBasePath = './assets/mouths/',
    mouthSrcMap = null,
    walkFrames = [],
    walkFps = 8,
    className = '',
    onMouthChange = null,
    hideUntilWalk = false,
    showMouthDuringWalk = false,
    onWelcomeComplete = null,
    layout = ELF_TALKING_LAYOUT,
    stageAriaLabel = 'Animated talking Christmas elf',
    plateWalkFrames = true,
  } = options;

  if (!audioSrc) throw new Error('audioSrc is required.');
  if (!timingUrl && !rhubarbData) throw new Error('Provide timingUrl or rhubarbData.');

  const hasWalk = Array.isArray(walkFrames) && walkFrames.length > 0;
  const frameMs = 1000 / Math.max(1, Number(walkFps) || 8);

  container.innerHTML = '';
  const root = document.createElement('div');
  root.className = `smith-elf-talking ${className}`.trim();
  root.innerHTML = `
    <div class="smith-elf-talking__stage" role="img" aria-label="${stageAriaLabel}">
      <div class="smith-elf-talking__figure">
        <img class="smith-elf-talking__master" alt="" draggable="false">
        <img class="smith-elf-talking__mouth" alt="" draggable="false">
      </div>
    </div>
    <audio class="smith-elf-talking__audio" controls preload="metadata"></audio>
  `;
  container.appendChild(root);

  const master = root.querySelector('.smith-elf-talking__master');
  const mouth = root.querySelector('.smith-elf-talking__mouth');
  const stage = root.querySelector('.smith-elf-talking__stage');
  const audio = root.querySelector('.smith-elf-talking__audio');
  master.src = masterSrc;
  audio.src = audioSrc;
  connectMediaElementToAppAudio(audio);

  const { masterWidth, masterHeight, mouth: mouthBox } = layout;
  stage.style.aspectRatio = `${masterWidth} / ${masterHeight}`;

  const mouthCoversMaster =
    mouthBox.x === 0 &&
    mouthBox.y === 0 &&
    mouthBox.width === masterWidth &&
    mouthBox.height === masterHeight;
  mouth.style.objectFit = mouthCoversMaster ? 'contain' : 'fill';

  const mouthNudgeX = Number(layout.mouthNudgeX) || 0;
  const mouthNudgeY = Number(layout.mouthNudgeY) || 0;
  const mouthScale = Number(layout.mouthScale) || 1;
  const mouthOrigin = layout.mouthTransformOrigin ?? { x: 0.5, y: 0.5 };
  mouth.style.transformOrigin = `${mouthOrigin.x * 100}% ${mouthOrigin.y * 100}%`;
  const mouthTransforms = [
    mouthNudgeX ? `translateX(${mouthNudgeX * 100}%)` : '',
    mouthNudgeY ? `translateY(${mouthNudgeY * 100}%)` : '',
    mouthScale !== 1 ? `scale(${mouthScale})` : '',
  ].filter(Boolean);
  mouth.style.transform = mouthTransforms.length ? mouthTransforms.join(' ') : '';

  mouth.style.left = `${(mouthBox.x / masterWidth) * 100}%`;
  mouth.style.top = `${(mouthBox.y / masterHeight) * 100}%`;
  mouth.style.width = `${(mouthBox.width / masterWidth) * 100}%`;
  mouth.style.height = `${(mouthBox.height / masterHeight) * 100}%`;

  const defaultMouthLayout = {
    left: mouth.style.left,
    top: mouth.style.top,
    width: mouth.style.width,
    height: mouth.style.height,
    visibility: mouth.style.visibility,
    transform: mouth.style.transform,
    transformOrigin: mouth.style.transformOrigin,
    objectFit: mouth.style.objectFit,
  };

  /** @type {'idle' | 'walking' | 'talking'} */
  let phase = hasWalk ? 'idle' : 'talking';
  root.dataset.phase = phase;
  if (hasWalk && hideUntilWalk) {
    root.classList.add('smith-elf-talking--hidden');
  }

  let cues = null;
  let narrationDuration = null;
  let currentValue = null;
  let rafId = null;
  let destroyed = false;
  let walkTimer = null;
  let walkGeneration = 0;
  /** @type {{ url: string }[]} */
  let platedWalkFrames = walkFrames.map((url) => ({ url }));

  const setPhase = (next) => {
    phase = next;
    root.dataset.phase = next;
  };

  const clearWalkLayout = () => {
    root.style.removeProperty('--walk-translate-x');
  };

  const applyWalkLayout = () => {
    root.style.setProperty('--walk-translate-x', '0%');
  };

  const restoreDefaultMouthLayout = () => {
    mouth.style.left = defaultMouthLayout.left;
    mouth.style.top = defaultMouthLayout.top;
    mouth.style.width = defaultMouthLayout.width;
    mouth.style.height = defaultMouthLayout.height;
    mouth.style.visibility = defaultMouthLayout.visibility;
    mouth.style.transform = defaultMouthLayout.transform;
    mouth.style.transformOrigin = defaultMouthLayout.transformOrigin;
    mouth.style.objectFit = defaultMouthLayout.objectFit;
  };

  const applyWalkMouthLayout = () => {
    if (showMouthDuringWalk) {
      restoreDefaultMouthLayout();
      setMouth('X');
      return;
    }
    mouth.style.visibility = 'hidden';
  };

  const finishWalkToTalkingMaster = () => {
    clearWalkLayout();
    master.src = masterSrc;
    restoreDefaultMouthLayout();
    mouth.style.visibility = 'visible';
    setPhase('talking');
    updateFrame();
  };

  const showWalkFrame = (index) => {
    const plate = platedWalkFrames[index];
    master.src = plate.url;
    applyWalkLayout();
    applyWalkMouthLayout();
  };

  const stopWalk = () => {
    walkGeneration += 1;
    if (walkTimer !== null) {
      clearTimeout(walkTimer);
      walkTimer = null;
    }
  };

  const enterStationaryIdle = () => {
    clearWalkLayout();
    restoreDefaultMouthLayout();
    master.src = masterSrc;
    setPhase(hasWalk ? 'idle' : 'talking');
    currentValue = null;
    setMouth('X');
  };

  const enterTalkingReady = () => {
    clearWalkLayout();
    restoreDefaultMouthLayout();
    master.src = masterSrc;
    delete root.dataset.walkMouth;
    setPhase('talking');
    currentValue = null;
    setMouth('X');
  };

  const setMouth = (value) => {
    const safeValue = RHUBARB_VALUES.has(value) ? value : 'X';
    if (safeValue === currentValue) return;
    currentValue = safeValue;
    const mapped = mouthSrcMap?.[safeValue];
    mouth.src =
      mapped ??
      `${mouthBasePath.replace(/\/?$/, "/")}mouth_${safeValue}.png`;
    mouth.dataset.shape = safeValue;
    if (typeof onMouthChange === 'function') onMouthChange(safeValue);
  };

  const updateFrame = () => {
    if (destroyed || !cues || phase !== 'talking') return;
    setMouth(getMouthValueAtTime(cues, audio.currentTime));
    if (!audio.paused && !audio.ended) rafId = requestAnimationFrame(updateFrame);
    else rafId = null;
  };

  const startUpdates = () => {
    if (rafId === null) rafId = requestAnimationFrame(updateFrame);
  };
  const stopUpdates = () => {
    if (rafId !== null) cancelAnimationFrame(rafId);
    rafId = null;
  };

  audio.addEventListener('play', startUpdates);
  audio.addEventListener('pause', () => { stopUpdates(); updateFrame(); });
  audio.addEventListener('seeked', updateFrame);
  audio.addEventListener('timeupdate', updateFrame);
  const notifyWelcomeComplete = () => {
    if (typeof onWelcomeComplete === 'function') onWelcomeComplete();
  };

  audio.addEventListener('ended', () => {
    stopUpdates();
    setMouth('X');
    if (typeof onWelcomeComplete === 'function') {
      notifyWelcomeComplete();
    } else if (hasWalk) {
      setPhase('idle');
    }
  });

  const runWalkSequence = () => {
    if (!hasWalk || destroyed) return Promise.resolve();

    stopWalk();
    const generation = walkGeneration;
    setPhase('walking');
    if (hideUntilWalk) {
      root.classList.remove('smith-elf-talking--hidden');
    }

    return new Promise((resolve) => {
      let index = 0;
      showWalkFrame(0);

      const showNext = () => {
        if (destroyed || generation !== walkGeneration || phase !== 'walking') {
          walkTimer = null;
          resolve();
          return;
        }
        index += 1;
        if (index >= platedWalkFrames.length) {
          walkTimer = null;
          finishWalkToTalkingMaster();
          resolve();
          return;
        }
        showWalkFrame(index);
        walkTimer = setTimeout(showNext, frameMs);
      };

      walkTimer = setTimeout(showNext, frameMs);
    });
  };

  const shouldRunWalkBeforeNarration = () => {
    if (!hasWalk) return false;
    if (phase === 'walking') return false;
    if (phase === 'idle') return true;
    if (audio.ended) return true;
    return audio.currentTime === 0;
  };

  const play = async () => {
    if (destroyed) return;
    if (phase === 'walking') return;

    await resumeAppAudio();

    if (shouldRunWalkBeforeNarration()) {
      await runWalkSequence();
      if (destroyed || phase !== 'talking') return;
      try {
        await audio.play();
      } catch {
        // Autoplay or user-gesture restrictions.
      }
      return;
    }

    try {
      await audio.play();
    } catch {
      // Autoplay or user-gesture restrictions.
    }
  };

  const skipWelcome = async () => {
    stopWalk();
    stopUpdates();
    audio.pause();
    if (typeof onWelcomeComplete === 'function') {
      notifyWelcomeComplete();
      return;
    }
    enterStationaryIdle();
    let end = narrationDuration;
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      end = audio.duration;
    }
    if (Number.isFinite(end)) {
      audio.currentTime = end;
    } else {
      await ready;
      if (Number.isFinite(narrationDuration)) audio.currentTime = narrationDuration;
    }
    setMouth('X');
  };

  const replayWelcome = async () => {
    stopWalk();
    stopUpdates();
    audio.pause();
    audio.currentTime = 0;
    currentValue = null;
    if (hasWalk) {
      clearWalkLayout();
      setPhase('idle');
      master.src = masterSrc;
    } else {
      enterTalkingReady();
    }
    setMouth('X');
    await play();
  };

  const ready = (async () => {
    const data = rhubarbData || await fetch(timingUrl).then((response) => {
      if (!response.ok) throw new Error(`Could not load Rhubarb timing file (${response.status}).`);
      return response.json();
    });
    cues = validateRhubarb(data);
    narrationDuration = data.metadata?.duration ?? cues[cues.length - 1].end;

    const preloadUrls = new Set([masterSrc, ...walkFrames]);
    if (mouthSrcMap) Object.values(mouthSrcMap).forEach((url) => preloadUrls.add(url));
    await Promise.all([...preloadUrls].map(preloadImage));

    if (hasWalk) {
      platedWalkFrames = plateWalkFrames
        ? await Promise.all(walkFrames.map((url) => plateWalkFrameOnMaster(url, layout)))
        : walkFrames.map((url) => ({ url }));
    }

    if (hasWalk && hideUntilWalk) {
      currentValue = null;
      setMouth('X');
      setPhase('idle');
    } else {
      enterStationaryIdle();
    }
    return { cueCount: cues.length, duration: narrationDuration };
  })();

  return {
    root,
    stage: root.querySelector('.smith-elf-talking__stage'),
    audio,
    ready,
    play,
    pause: () => audio.pause(),
    seek: (seconds) => {
      audio.currentTime = Math.max(0, Number(seconds) || 0);
      if (phase !== 'talking') enterTalkingReady();
      updateFrame();
    },
    skipWelcome,
    replayWelcome,
    destroy: () => {
      destroyed = true;
      stopWalk();
      stopUpdates();
      audio.pause();
      root.remove();
    }
  };
}

export { getMouthValueAtTime, validateRhubarb };