import { OrbitControls, PerspectiveCamera, Scene } from "./webgl-vendor.js";
import { createRenderer, t } from "./stage.js";
import { renderRangeControl, syncRangeControl } from "../../app/range-control.js";

export function sceneView(fov, near, far, position, orbit = false) {
  const renderer = createRenderer({ antialias: true });
  const canvas = renderer.domElement;
  document.querySelector("#container").append(canvas);
  const scene = new Scene();
  const camera = new PerspectiveCamera(fov, 1, near, far);
  camera.position.set(...position);
  camera.lookAt(0, 0, 0);
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let dirty = true;
  const refresh = () => { dirty = true; };
  const controls = orbit && new OrbitControls(camera, canvas);
  if (controls) {
    controls.enableZoom = controls.enablePan = false;
    controls.addEventListener("change", refresh);
  }
  function resize() {
    const { clientWidth: width, clientHeight: height } = canvas.parentElement;
    if (!width || !height) return;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.setSize(width, height);
    refresh();
  }
  new ResizeObserver(resize).observe(canvas.parentElement);
  resize();
  const panel = document.querySelector(".scene-tools");
  function range(id, zh, en, max, value, update) {
    panel.insertAdjacentHTML("beforeend", renderRangeControl({
      id, label: t(zh, en), outputId: id + "-value", max, value,
    }));
    const input = document.getElementById(id);
    const sync = () => {
      syncRangeControl(input);
      document.getElementById(id + "-value").value = input.value;
      input.setAttribute("aria-valuetext", input.value);
      update(input.valueAsNumber);
      refresh();
    };
    input.addEventListener("input", sync);
    sync();
  }
  function run(step) {
    let previous;
    renderer.setAnimationLoop(time => {
      const dt = Math.min(0.05, (time - (previous ?? time)) / 1000);
      previous = time;
      if (step?.(dt) || dirty) renderer.render(scene, camera);
      dirty = false;
    });
  }
  return { scene, camera, controls, canvas, reduced, range, refresh, run };
}
