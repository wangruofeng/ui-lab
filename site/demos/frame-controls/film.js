import { t } from "./player.js";

const film = document.querySelector("video");
const previous = document.querySelector("#previous");
const next = document.querySelector("#next");
const output = document.querySelector("output");
const fps = Number(film.dataset.fps);

function lastFrame() {
  return Math.max(0, Math.ceil(film.duration * fps) - 1);
}

function currentFrame() {
  return Math.min(Math.floor(film.currentTime * fps + 0.0001), lastFrame());
}

function showFrame() {
  if (!Number.isFinite(film.duration)) return;
  const frame = currentFrame();
  previous.disabled = frame === 0;
  next.disabled = frame === lastFrame();
  output.value = t(`第 ${frame + 1} 帧`, `Frame ${frame + 1}`);
}

function step(direction) {
  film.pause();
  const frame = Math.max(0, Math.min(lastFrame(), currentFrame() + direction));
  film.currentTime = frame / fps;
  showFrame();
}

previous.addEventListener("click", () => step(-1));
next.addEventListener("click", () => step(1));
film.addEventListener("timeupdate", showFrame);
film.addEventListener("seeking", showFrame);
film.addEventListener("seeked", showFrame);
film.addEventListener("loadedmetadata", () => {
  showFrame();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches) film.play().catch(() => {});
});
film.addEventListener("error", () => {
  previous.disabled = next.disabled = true;
  output.value = t("短片加载失败。", "The film could not be loaded.");
});
film.src = film.dataset.src || "./film.mp4";
