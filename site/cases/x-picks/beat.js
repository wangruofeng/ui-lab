import { button, canvas, id, slider, status, t, reduced } from "./common.js";
const reach = id === "reach";
const ctx = canvas(t("节拍与输入位置", "Beat and tap positions"));
ctx.canvas.style.cursor = "pointer";
const period = 1200;
const tolerance = 150;
let start,
  frame,
  lastTap,
  audio,
  sound = false,
  lastBeat = 0;
const length = reach && slider(t("伸展距离", "Reach"), 100, 55, () => paint(performance.now()));
function tone(hz) {
  if (!sound || !audio) return;
  const osc = audio.createOscillator(),
    volume = audio.createGain();
  osc.frequency.value = hz;
  volume.gain.setValueAtTime(0.065, audio.currentTime);
  volume.gain.exponentialRampToValueAtTime(0.001, audio.currentTime + 0.13);
  osc.connect(volume).connect(audio.destination);
  osc.start();
  osc.stop(audio.currentTime + 0.14);
}
function rect(x, y, w, h, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, Math.min(12, w / 2));
  ctx.fill();
}
function label(text, x, y, color = "#e3e9fb") {
  ctx.fillStyle = color;
  ctx.font = "bold 17px system-ui";
  ctx.textAlign = "center";
  ctx.fillText(text, x, y);
}
function offset(now) {
  return start == null ? 0 : ((now - start) % period) - period / 2;
}
function paint(now) {
  const delta = offset(now);
  ctx.fillStyle = "#14213d";
  ctx.fillRect(0, 0, 480, 240);
  const on = Math.abs(delta) <= tolerance;
  label(
    start == null
      ? t("中央为目标拍", "Aim for the center")
      : on
        ? t("合拍区", "On beat")
        : delta < 0
          ? t("准备", "Ready")
          : t("下一拍", "Next beat"),
    240,
    35,
  );
  rect(40, 87, 400, 8, "#425274");
  rect(190, 66, 100, 50, on ? "#208573" : "#315259");
  rect(239, 60, 2, 62, "#b9f7dc");
  if (start != null) {
    const x = reduced.matches ? (on ? 240 : delta < 0 ? 100 : 380) : 240 + delta / 3;
    rect(x - 8, 83, 16, 16, "white");
  }
  if (lastTap) {
    const x = 240 + lastTap.delta / 3;
    rect(x - 5, 124, 10, 10, lastTap.color);
    label(
      (lastTap.delta > 0 ? "+" : "") + lastTap.delta + " ms",
      Math.max(50, Math.min(x, 430)),
      157,
      lastTap.color,
    );
  }
  if (reach) {
    rect(40, 185, 400, 16, "#455574");
    rect(320, 177, 120, 32, "#9e4d43");
    rect(40, 185, length.valueAsNumber * 4, 16, "#ffd183");
    rect(319, 170, 2, 45, "#fff");
    label(length.value + " / 70", 240, 227);
  } else {
    label(t("偏早", "Early"), 80, 206);
    label("±150 ms", 240, 206);
    label(t("偏晚", "Late"), 400, 206);
  }
}
function tick(now) {
  const beat = Math.floor((now - start + period / 2) / period);
  if (beat > lastBeat) {
    lastBeat = beat;
    tone(660);
  }
  paint(now);
  frame = requestAnimationFrame(tick);
}
function reset() {
  cancelAnimationFrame(frame);
  start = null;
  lastTap = null;
  lastBeat = 0;
  run.textContent = t("启动", "Start");
  tap.disabled = true;
  status.textContent = t("启动后在中央亮起时打拍", "Start, then tap when the center lights up");
  paint();
}
const run = button("", () => {
  if (start != null) {
    reset();
    return;
  }
  start = performance.now();
  run.textContent = t("重置", "Reset");
  tap.disabled = false;
  status.textContent = t("等待拍点", "Waiting for a tap");
  tap.focus();
  tick(start);
});
const tap = button(t("打拍", "Tap"), () => {
  const now = performance.now(),
    delta = Math.round(offset(now));
  const on = Math.abs(delta) <= tolerance;
  const over = reach && length.valueAsNumber > 70;
  const result = !on
    ? delta < 0
      ? t("偏早", "Early")
      : t("偏晚", "Late")
    : over
      ? t("合拍但超界", "On time, too far")
      : t("合拍", "On time");
  lastTap = { delta, color: on && !over ? "#87ffcd" : "#ffad92" };
  status.textContent = result + " · " + delta + " ms" + (reach ? " · " + length.value + " / 70" : "");
  tone(on && !over ? 880 : 220);
  paint(now);
});
ctx.canvas.onclick = () => tap.click();
const mute = button(t("开启声音", "Sound on"), () => {
  if (!sound) {
    audio ??= new AudioContext();
    audio.resume();
  }
  sound = !sound;
  mute.textContent = sound ? t("静音", "Mute") : t("开启声音", "Sound on");
  tone(440);
});
if (!window.AudioContext) mute.disabled = true;
document.addEventListener("visibilitychange", () => {
  if (document.hidden) reset();
});
reset();
