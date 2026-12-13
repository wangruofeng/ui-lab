import { PerspectiveCamera, Raycaster, Scene, Vector2 } from "./webgl-vendor.js";
import { createRenderer, focusableStage } from "./stage.js";

export function pickStage({ object, fov, distance, speed, highlight, labels }) {
  const renderer = createRenderer({ antialias: true });
  const canvas = renderer.domElement;
  document.querySelector("#container").append(canvas);
  focusableStage(canvas, ...labels);
  const scene = new Scene();
  scene.add(object);
  const camera = new PerspectiveCamera(fov, 1, 1, 10000);
  camera.position.z = distance;
  const ray = new Raycaster();
  const pointer = new Vector2();
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let active = false;
  let lastTime;
  let dirty = true;

  function resize() {
    camera.aspect = innerWidth / innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(innerWidth, innerHeight);
    dirty = true;
  }
  resize();
  window.addEventListener("resize", resize);
  function move(event) {
    pointer.set(2 * event.clientX / innerWidth - 1, 1 - 2 * event.clientY / innerHeight);
    active = dirty = true;
  }
  function clear() {
    active = false;
    dirty = true;
  }
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerdown", move);
  canvas.addEventListener("pointerleave", clear);
  canvas.addEventListener("pointercancel", clear);
  canvas.addEventListener("blur", clear);
  canvas.addEventListener("keydown", event => {
    if (event.key === "Escape") return clear();
    const step = event.shiftKey ? 10 : 1;
    const delta = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] }[event.key];
    if (!delta) return;
    event.preventDefault();
    if (!active) pointer.set(0, 0);
    pointer.x = Math.max(-1, Math.min(1, pointer.x + 2 * delta[0] / innerWidth));
    pointer.y = Math.max(-1, Math.min(1, pointer.y + 2 * delta[1] / innerHeight));
    active = dirty = true;
  });

  renderer.setAnimationLoop(time => {
    const dt = Math.min(0.05, (time - (lastTime ?? time)) / 1000);
    lastTime = time;
    if (reduced.matches && !dirty) return;
    dirty = false;
    if (!reduced.matches) {
      object.rotation.x += speed[0] * dt;
      object.rotation.y += speed[1] * dt;
    }
    camera.updateMatrixWorld();
    object.updateMatrixWorld();
    ray.setFromCamera(pointer, camera);
    highlight(active ? ray.intersectObject(object)[0] : undefined, scene, renderer.getPixelRatio());
    renderer.render(scene, camera);
  });
  return scene;
}
