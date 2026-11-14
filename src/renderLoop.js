let loop = () => {};

export function setRenderLoop(fn) {
  loop = fn;
}

export function requestRender() {
  return loop();
}