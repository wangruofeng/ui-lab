import { connectPlaybackTimeline } from "../../app/playback-timeline.js";
export const english = new URLSearchParams(location.search).get("lang") === "en";
export const t = (zh, en) => english ? en : zh;
document.documentElement.lang = t("zh-CN", "en");
if (english) {
  for (const label of document.querySelectorAll("[data-en]")) label.textContent = label.dataset.en;
}

export function player({ fps, render, loop = false, reverse = false, autoplay = false, onPlay, onPause, root = document, playSelector = "#play" }) {
  const range = root.querySelector("input[type=range]");
  const button = root.querySelector(playSelector);
  const syncProgress = connectPlaybackTimeline(range);
  const end = Number(range.max);
  let frame = Number(range.value);
  let task = null;
  let direction = 1;

  function seek(value) {
    frame = Math.max(0, Math.min(end, value));
    syncProgress(frame, render(frame));
    button.textContent = task !== null ? t("暂停", "Pause")
      : frame === end && reverse ? t("拉回网格", "Zoom out")
      : frame === end ? t("重播", "Replay") : t("播放", "Play");
  }
  function pause() {
    cancelAnimationFrame(task);
    task = null;
    onPause?.();
    seek(frame);
  }
  function play() {
    if (frame === end && reverse) direction = -1;
    if (frame === 0) direction = 1;
    const start = frame === end && !reverse ? 0 : frame;
    const since = performance.now();
    function tick(now) {
      const value = start + direction * Math.floor((now - since) * fps / 1000);
      seek(loop ? value % (end + 1) : value);
      if (!loop && (direction > 0 ? value >= end : value <= 0)) pause();
      else task = requestAnimationFrame(tick);
    }
    task = requestAnimationFrame(tick);
    seek(start);
    onPlay?.();
  }
  button.addEventListener("click", () => task === null ? play() : pause());
  range.addEventListener("pointerdown", pause);
  range.addEventListener("input", () => {
    const value = range.valueAsNumber;
    pause();
    seek(value);
  });
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  reduced.addEventListener("change", () => { if (reduced.matches) pause(); });
  seek(frame);
  if (autoplay && !reduced.matches) play();
  return { pause, seek, get frame() { return frame; } };
}
