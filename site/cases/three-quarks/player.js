import {
  BatchedRenderer, Color, DoubleSide, Mesh, MeshStandardMaterial, OrbitControls, PerspectiveCamera,
  PlaneGeometry, PointLight, Scene, TextureLoader, Vector3, WebGLRenderer,
} from "./vendor.js";

export function loadTexture(name) {
  return new TextureLoader().loadAsync(new URL(`./textures/${name}`, import.meta.url).href);
}

export async function startScene({ stillTime, orbit = true }, setup) {
  const canvas = document.querySelector("canvas");
  const stage = canvas.parentElement;
  const button = stage.querySelector("button");
  const status = document.querySelector("#status");
  const en = new URLSearchParams(location.search).get("lang") === "en";
  document.documentElement.lang = en ? "en" : "zh-CN";
  let label = en ? canvas.dataset.labelEn : canvas.getAttribute("aria-label");
  if (orbit) label += en ? ". Drag or use the arrow keys to orbit." : "。拖动或使用左右方向键环绕观察。";
  canvas.setAttribute("aria-label", label);

  let renderer;
  try {
    renderer = new WebGLRenderer({ canvas });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    const scene = new Scene();
    scene.background = new Color(0);
    const floor = new Mesh(new PlaneGeometry(2000, 2000, 8, 8),
      new MeshStandardMaterial({ color: 0x222222, side: DoubleSide }));
    floor.position.set(0, -10, 0);
    floor.lookAt(new Vector3(0, 1, 0));
    const light = new PointLight(0xffffff, 500, 1000);
    light.position.set(0, 5, 5);
    const batch = new BatchedRenderer();
    scene.add(floor, light, batch);

    const camera = new PerspectiveCamera(60, 1, 1, 1000);
    camera.position.set(0, 10, 10);
    camera.lookAt(0, 0, 0);
    const controls = orbit ? new OrbitControls(camera, canvas) : null;
    if (controls) {
      controls.enableDamping = true;
      controls.dampingFactor = 0.1;
      controls.rotateSpeed = 0.2;
      canvas.addEventListener("keydown", event => {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        camera.position.sub(controls.target)
          .applyAxisAngle(camera.up, event.key === "ArrowLeft" ? -0.15 : 0.15)
          .add(controls.target);
        controls.update();
      });
    }

    const update = await setup({ scene, camera, batch });
    const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
    let playing = !reducedMotion.matches;
    function advance(seconds) {
      update?.(seconds);
      batch.update(seconds);
    }
    if (!playing) {
      for (let i = 0; i < Math.round(stillTime * 60); i++) advance(1 / 60);
    }
    function resize() {
      const { clientWidth: width, clientHeight: height } = stage;
      if (!width || !height) return;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.render(scene, camera);
    }
    resize();
    new ResizeObserver(resize).observe(stage);

    function setPlaying(value) {
      playing = value;
      button.textContent = playing ? (en ? "Pause" : "暂停") : (en ? "Play" : "播放");
    }
    setPlaying(playing);
    button.hidden = false;
    button.addEventListener("click", () => setPlaying(!playing));
    reducedMotion.addEventListener("change", event => setPlaying(!event.matches));
    // OrbitControls also updates on pointer events, including while paused.
    controls?.addEventListener("change", () => { if (!playing) renderer.render(scene, camera); });
    let previous = performance.now();
    renderer.setAnimationLoop(time => {
      const delta = Math.max(0, Math.min(0.05, (time - previous) / 1000));
      previous = time;
      controls?.update();
      if (playing) {
        advance(delta);
        renderer.render(scene, camera);
      }
    });
  } catch (error) {
    status.textContent = renderer
      ? (en ? "The particle scene could not load." : "粒子场景加载失败。")
      : (en ? "The particle scene requires WebGL 2." : "此粒子场景需要支持 WebGL 2 的浏览器。");
    console.error(error);
  }
}
