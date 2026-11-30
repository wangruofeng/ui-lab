import { t } from "../demo-locale.js";
import { setupControls } from "./settings.js";
import { trackPeaks } from "./peaks.js";
import { createTrack } from "./sample.js";

const player = document.querySelector("audio");
const card = document.querySelector(".player");
const canvas = document.querySelector("canvas");
const ctx = canvas.getContext("2d");
const toggle = document.querySelector("#play");
const speed = document.querySelector("#speed");
const seek = document.querySelector("#seek");
const current = document.querySelector("#current");
const total = document.querySelector("#duration");
const tooltip = document.querySelector("#tooltip");
const status = document.querySelector("#audio-status");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const chapters = [[0, "Intro"], [6, "Theme"], [29, "Breakdown"], [35, "Outro"]];
const rates = [1, 1.5, 2];
const sampleDuration = 42.576;
let duration = sampleDuration;
let peaks = trackPeaks;
let settings;
let bars = [];
let width = 0;
let height = 0;
let hover = null;
let visible = false;
let introStart = null;
let frame = 0;

function format(seconds) {
  const value = Math.floor(seconds);
  return Math.floor(value / 60) + ":" + String(value % 60).padStart(2, "0");
}

function layout() {
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  const scale = window.devicePixelRatio || 1;
  canvas.width = Math.round(width * scale);
  canvas.height = Math.round(height * scale);
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  const stride = settings.barWidth + settings.barGap;
  const count = Math.max(1, Math.floor(width / stride));
  const inset = (width - count * stride + settings.barGap) / 2;
  bars = Array.from({ length: count }, (_, index) => {
    const start = Math.floor(index * peaks.length / count);
    const end = Math.max(start + 1, Math.floor((index + 1) * peaks.length / count));
    let energy = 0;
    for (const value of peaks.subarray(start, end)) energy += (value / 255) ** 2;
    const level = Math.sqrt(energy / (end - start));
    const x = inset + index * stride;
    const divider = settings.chapters && chapters.slice(1).some(([time]) => Math.abs(x - time / duration * width) < stride);
    return { x, level, divider };
  });
  const maximum = Math.max(.001, ...bars.map(bar => bar.level));
  for (const bar of bars) bar.level = .92 * (bar.level / maximum) ** .75;
  render();
}

function render(now = performance.now()) {
  cancelAnimationFrame(frame);
  const time = player.currentTime;
  const progress = time / duration;
  const elapsed = format(time);
  seek.value = time;
  seek.setAttribute("aria-valuetext", elapsed + " / " + format(duration));
  current.textContent = elapsed;
  total.textContent = settings.variant === "inline" && time > 0 ? elapsed : format(duration);

  ctx.clearRect(0, 0, width, height);
  const animating = introStart !== null && !reduced.matches && now - introStart < 780;
  for (const {x, level, divider} of bars) {
    if (divider) continue;
    const position = (x + settings.barWidth / 2) / width;
    const entrance = animating ? Math.max(0, Math.min(1, (now - introStart - position * 340) / 440)) : 1;
    const distance = Math.abs(progress - position);
    const live = settings.live && !reduced.matches && !player.paused ? Math.max(0, 1 - distance * 12) * (.18 + .12 * Math.sin(time * 14)) : 0;
    const size = Math.max(2, height * Math.min(1, level * (1 + live)) * entrance);
    ctx.globalAlpha = hover !== null && position > progress && position <= hover ? .55 : 1;
    ctx.fillStyle = position <= progress || (hover !== null && position <= hover) ? settings.accent : settings.waveInk;
    ctx.beginPath();
    ctx.roundRect(x, (height - size) / 2, settings.barWidth, size, settings.barWidth / 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
  if (visible && (animating || !player.paused)) frame = requestAnimationFrame(render);
}

function showPreview(fraction) {
  hover = fraction;
  tooltip.hidden = fraction === null;
  if (fraction !== null) {
    const time = duration * fraction;
    const chapter = settings.chapters && chapters.findLast(([start]) => start <= time);
    tooltip.textContent = format(time) + (chapter ? " · " + chapter[1] : "");
    const edge = tooltip.offsetWidth / 2;
    tooltip.style.left = Math.max(edge, Math.min(width - edge, fraction * width)) + "px";
  }
  render();
}

function syncButton() {
  toggle.classList.toggle("playing", !player.paused);
  toggle.setAttribute("aria-label", [player.paused ? t("播放", "Play") : t("暂停", "Pause"), settings.title, settings.artist].filter(Boolean).join(" · "));
}

function setRate(rate) {
  player.playbackRate = rate;
  speed.textContent = rate + "×";
  speed.setAttribute("aria-label", t("切换倍速，当前 ", "Change speed, current rate ") + speed.textContent);
}

setupControls((values, changed) => {
  const waveInk = values.wave === "#46464b" ? "#4c4c4d" : values.wave;
  settings = { ...values, waveInk };
  card.classList.toggle("inline", values.variant === "inline");
  card.classList.toggle("no-cover", !values.cover);
  card.classList.toggle("no-speed", !values.rates);
  card.querySelector(".cover").hidden = !values.cover;
  card.querySelector("#title").textContent = values.title;
  card.querySelector("#artist").textContent = values.artist;
  const light = values.theme === "light";
  card.style.setProperty("--ink-player", light ? "#18181b" : "#f4f4f5");
  card.style.setProperty("--muted-player", light ? "#52525b" : "#a1a1aa");
  card.style.setProperty("--height", values.height + "px");
  card.style.setProperty("--surface-player", values.surface === "#18181b" ? "#181818" : values.surface);
  card.style.setProperty("--accent", values.accent);
  const [r, g, b] = values.accent.slice(1).match(/../g).map(value => parseInt(value, 16));
  card.style.setProperty("--button-ink", (r * .299 + g * .587 + b * .114) > 180 ? "#101012" : "#fff");
  player.loop = values.loop;
  speed.hidden = !values.rates;
  if (!values.rates || changed === "preset") setRate(1);
  if (changed === "intro" || changed === "preset") {
    introStart = values.intro && visible ? performance.now() : null;
  }
  syncButton();
  layout();
});
new ResizeObserver(layout).observe(canvas);
new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting && !visible && settings.intro && introStart === null) {
    introStart = performance.now();
    if (!reduced.matches) card.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 350 });
  }
  visible = entry.isIntersecting;
  render();
}).observe(card);

toggle.addEventListener("click", async () => {
  if (!player.paused) return player.pause();
  try {
    await player.play();
  } catch {
    status.textContent = t("请再按一次播放。", "Press Play to retry.");
  }
});
speed.addEventListener("click", () => setRate(rates[(rates.indexOf(player.playbackRate) + 1) % rates.length]));
seek.addEventListener("input", () => {
  player.currentTime = seek.valueAsNumber;
  showPreview(seek.valueAsNumber / duration);
});
seek.addEventListener("pointermove", event => {
  const bounds = seek.getBoundingClientRect();
  showPreview(Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width)));
});
for (const type of ["pointerleave", "pointercancel", "blur"]) seek.addEventListener(type, () => showPreview(null));
seek.addEventListener("pointerup", event => {
  if (event.pointerType !== "mouse") showPreview(null);
});
seek.addEventListener("keydown", event => {
  const delta = { ArrowLeft: -5, ArrowDown: -5, ArrowRight: 5, ArrowUp: 5 }[event.key];
  if (delta === undefined) return;
  event.preventDefault();
  player.currentTime = Math.max(0, Math.min(duration, player.currentTime + delta));
  showPreview(player.currentTime / duration);
});
for (const type of ["play", "pause", "ended"]) player.addEventListener(type, () => {
  syncButton();
  render();
});
player.addEventListener("timeupdate", () => { if (player.paused || !visible) render(); });
player.addEventListener("loadedmetadata", () => {
  duration = player.duration;
  seek.max = duration;
  seek.disabled = toggle.disabled = false;
  layout();
});

// Keep the original recording hosted by React Bits. Use a local sample if it cannot load.
let fallback = false;
function useLocalSample() {
  if (fallback) return;
  fallback = true;
  const localPeaks = new Float32Array(trackPeaks.length);
  player.src = createTrack(sampleDuration, localPeaks);
  const maximum = Math.max(...localPeaks);
  peaks = Uint8Array.from(localPeaks, value => 255 * value / maximum);
  status.textContent = t("原曲未能载入，当前播放本地合成示例。", "The original track is unavailable. Using a locally generated sample.");
  layout();
}
player.addEventListener("error", useLocalSample);
const loadTimeout = setTimeout(useLocalSample, 8000);
player.addEventListener("canplay", () => clearTimeout(loadTimeout), { once: true });
player.src = "https://pro.reactbits.dev/demo-media/audio-golden-hour.mp3";
