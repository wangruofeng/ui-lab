import { t } from "../../../demos/frame-controls/player.js";

const films = [
  ["deepseek-flash", "圆点与遮罩", "Dot and mask", 0.42],
  ["claude-duet", "像素与图标", "Pixels and icons", 0.7],
];
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
for (const [id, zh, en, posterTime] of films) {
  const button = document.createElement("button");
  const video = document.createElement("video");
  const label = document.createElement("span");
  video.muted = video.loop = video.playsInline = true;
  video.src = "./" + id + ".mp4";
  video.poster = "./" + id + ".jpg";
  video.preload = "metadata";
  label.textContent = t(zh, en);
  button.append(video, label);
  document.querySelector("#cards").append(button);
  function rest() {
    video.pause();
    if (Number.isFinite(video.duration)) video.currentTime = video.duration * posterTime;
    button.setAttribute("aria-pressed", "false");
  }
  function preview() {
    if (!video.paused) return;
    video.currentTime = 0;
    video.play().then(() => button.setAttribute("aria-pressed", "true")).catch(rest);
  }
  video.addEventListener("loadedmetadata", rest);
  button.addEventListener("pointerenter", e => { if (e.pointerType === "mouse" && !reduced.matches) preview(); });
  button.addEventListener("pointerleave", e => { if (e.pointerType === "mouse") rest(); });
  button.addEventListener("click", () => video.paused ? preview() : rest());
  button.addEventListener("blur", rest);
  reduced.addEventListener("change", () => { if (reduced.matches) rest(); });
}
