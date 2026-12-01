import { scenes } from "./element-scenes.js";

const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => english ? en : zh;
const id = document.body.dataset.element;
const main = document.querySelector("main");
const art = main.querySelector(".art");
const play = main.querySelector(".playback");
const background = main.querySelector(".background");
const fullscreen = main.querySelector(".fullscreen");
const timeline = main.querySelector("input");
const output = main.querySelector("output");
const frames = Number(timeline.max) + 1;
const fps = 30;
const composition = art.querySelector(".composition");
if (composition) {
  const fit = () => composition.style.setProperty("--scene-scale", art.clientWidth / 1920);
  fit();
  new ResizeObserver(fit).observe(art);
}
const sound = main.querySelector(".sound");
const volume = main.querySelector(".volume");
let audio;
let audible = false;
if (sound) {
  play.textContent = t("加载中…", "Loading…");
  try {
    const {audioPreview} = await import("./audio-scenes.js");
    audio = await audioPreview(id, art, frames, fps);
  } catch (error) {
    main.querySelector(".player-status").textContent = t("音频加载失败，请刷新重试。", "The recording could not load. Refresh to retry.");
    play.textContent = t("无法播放", "Unavailable");
    throw error;
  }
  for (const control of [play, timeline, sound, volume]) control.disabled = false;
}
const render = audio?.render ?? scenes[id](art, frames);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let playing = !motion.matches;
let position = 0;
let lastFrame = -1;
let lastTick;
let request;

if (english) {
  document.documentElement.lang = "en";
  document.title = document.body.dataset.titleEn ?? id.split("-").map(word => word[0].toUpperCase() + word.slice(1)).join(" ");
  for (const el of [art, main.querySelector("section")]) el.setAttribute("aria-label", document.title);
}
timeline.setAttribute("aria-label", t("播放进度", "Playback position"));
background.textContent = t("棋盘格", "Checkerboard");
fullscreen.textContent = t("全屏", "Fullscreen");
// A browser may deny native fullscreen even for a user-initiated request.
const expandedView = window.frameElement || main;
fullscreen.hidden = !document.fullscreenEnabled && !expandedView.showPopover;

function draw() {
  const frame = Math.floor(position);
  if (frame === lastFrame) return;
  lastFrame = frame;
  timeline.value = frame;
  timeline.setAttribute("aria-valuetext", t(`第 ${frame + 1} 帧，共 ${frames} 帧`, `Frame ${frame + 1} of ${frames}`));
  output.value = `${(frame / fps).toFixed(2)} / ${(frames / fps).toFixed(2)} s`;
  render(frame);
}

function tick(now) {
  const audioPosition = audio?.position();
  if (audioPosition != null) position = audioPosition;
  else if (lastTick !== undefined) position = (position + (now - lastTick) * fps / 1000) % frames;
  lastTick = now;
  draw();
  request = requestAnimationFrame(tick);
}

let scrubbing = false;
function updatePlayback() {
  cancelAnimationFrame(request);
  lastTick = undefined;
  play.textContent = playing ? t("暂停", "Pause") : t("播放", "Play");
  const running = playing && !scrubbing && !document.hidden;
  audio?.sync(position, running && audible);
  if (running) request = requestAnimationFrame(tick);
}
play.addEventListener("click", () => {
  playing = !playing;
  updatePlayback();
});
timeline.addEventListener("input", () => {
  position = Number(timeline.value);
  lastTick = undefined;
  draw();
  if (audio) updatePlayback();
});
timeline.addEventListener("pointerdown", event => {
  timeline.setPointerCapture(event.pointerId);
  scrubbing = true;
  updatePlayback();
});
timeline.addEventListener("lostpointercapture", () => {
  scrubbing = false;
  updatePlayback();
});
if (audio) {
  const setSoundLabel = () => {
    sound.textContent = audible ? t("静音", "Mute") : t("开启声音", "Unmute");
    volume.setAttribute("aria-label", t("音量", "Volume"));
  };
  setSoundLabel();
  let revision = 0;
  async function setSound(enabled) {
    const request = ++revision;
    if (enabled) {
      try {
        await audio.enable();
        if (request !== revision) return;
      } catch {
        main.querySelector(".player-status").textContent = t("浏览器无法播放声音。", "Sound is unavailable in this browser.");
        return;
      }
    }
    audible = enabled;
    if (audible && volume.valueAsNumber === 0) volume.value = 1;
    audio.volume(volume.valueAsNumber);
    setSoundLabel();
    updatePlayback();
  }
  sound.addEventListener("click", () => setSound(!audible));
  volume.addEventListener("input", () => {
    if (audible && volume.valueAsNumber > 0) audio.volume(volume.valueAsNumber);
    else setSound(volume.valueAsNumber > 0);
  });
}
background.addEventListener("click", () => {
  background.setAttribute("aria-pressed", art.classList.toggle("checked"));
});
function syncExpandedView() {
  const expanded = Boolean(document.fullscreenElement || expandedView.matches(":popover-open"));
  main.classList.toggle("expanded", expanded);
  fullscreen.textContent = expanded ? t("退出全屏", "Exit fullscreen") : t("全屏", "Fullscreen");
}

expandedView.addEventListener("toggle", () => {
  if (!expandedView.matches(":popover-open")) expandedView.removeAttribute("popover");
  syncExpandedView();
});
fullscreen.addEventListener("click", async () => {
  if (expandedView.matches(":popover-open")) {
    expandedView.hidePopover();
    return;
  }
  if (document.fullscreenElement) {
    await document.exitFullscreen();
    return;
  }
  try {
    await main.requestFullscreen();
  } catch {
    if (expandedView.showPopover) {
      expandedView.setAttribute("popover", "auto");
      expandedView.showPopover();
      syncExpandedView();
      fullscreen.focus();
    } else {
      main.querySelector(".player-status").textContent = t("当前浏览器无法进入全屏。", "Fullscreen is unavailable in this browser.");
    }
  }
});
document.addEventListener("fullscreenchange", syncExpandedView);
document.addEventListener("visibilitychange", updatePlayback);
motion.addEventListener("change", () => {
  playing = !motion.matches;
  updatePlayback();
});
draw();
updatePlayback();
