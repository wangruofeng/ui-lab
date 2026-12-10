import { player, t } from "./player.js";

const viewport = document.querySelector(".composition");
const scene = viewport.querySelector("iframe");

function fit() {
  scene.style.transform = `scale(${viewport.clientWidth / scene.width})`;
}
new ResizeObserver(fit).observe(viewport);
fit();

scene.addEventListener("load", async () => {
  const source = scene.contentWindow;
  await source.CLIP?.booted;
  await source.document.fonts.ready;
  const timelines = Object.values(source.__timelines || {});
  if (!timelines.length) {
    viewport.textContent = t("演示加载失败。", "The scene could not be loaded.");
    return;
  }
  const fps = 30;
  const duration = Math.max(...timelines.map(timeline => timeline.duration()));
  const range = document.querySelector("input[type=range]");
  const sound = document.querySelector("#sound");
  const narration = source.document.querySelector("#om-voice");
  let playing = false;
  function syncSound() {
    if (!narration || !sound) return;
    if (playing && sound.getAttribute("aria-pressed") === "true") {
      narration.play().catch(() => {});
    } else {
      narration.pause();
    }
  }
  sound?.addEventListener("click", () => {
    sound.setAttribute("aria-pressed", String(sound.getAttribute("aria-pressed") !== "true"));
    syncSound();
  });
  range.max = Math.ceil(duration * fps);
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
    range.value = Math.round(range.max / 2);
  }
  player({
    fps,
    autoplay: true,
    onPlay() { playing = true; syncSound(); },
    onPause() { playing = false; syncSound(); },
    render(frame) {
      const seconds = Math.min(frame / fps, duration);
      if (narration && Number.isFinite(narration.duration) && Math.abs(narration.currentTime - Math.min(seconds, narration.duration)) > 0.12) {
        narration.currentTime = Math.min(seconds, narration.duration);
      }
      for (const timeline of timelines) timeline.pause().time(seconds, false);
      return `${seconds.toFixed(1)} / ${duration.toFixed(1)} s`;
    },
  });
}, { once: true });
scene.title = document.title;
scene.src = scene.dataset.src || "./scene.html";
