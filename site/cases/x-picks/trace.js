import { button, canvas, clamp, drag, id, slider, status, t } from "./common.js";

const snapshot = id === "snapshot";
const ctx = canvas(t("移动轨迹", "Motion path"));
const pad = ctx.canvas;
let trail = true,
  recording = false,
  frame,
  start;
let points = Array.from({ length: 121 }, (_, i) => [
  i * 25,
  36 + i * 3.4,
  126 + Math.sin(i / 15) * 52 + Math.sin(i / 6) * 16,
]);
// Keep the latest completed path local to this tab. Storage may be disabled.
const key = "ui-lab:x-picks:trace:v1";
if (snapshot) {
  try {
    const saved = JSON.parse(sessionStorage.getItem(key));
    if (
      Array.isArray(saved) &&
      saved.length > 1 &&
      saved.every((point) => Array.isArray(point) && point.length === 3 && point.every(Number.isFinite)) &&
      saved.at(-1)[0] > 0
    )
      points = saved;
  } catch {
    // The example path remains available without storage.
  }
}
const duration = () => points.at(-1)[0];
const seek = slider(
  t("回放进度", "Replay position"),
  duration(),
  snapshot ? duration() * 0.6 : duration(),
  (ms) => {
    stop();
    paint(ms);
  },
);
seek.step = 10;
const play = button("", () => {
  if (frame) {
    stop();
    return;
  }
  const offset = seek.valueAsNumber >= duration() ? 0 : seek.valueAsNumber;
  const origin = performance.now() - offset;
  play.textContent = t("暂停", "Pause");
  function tick(now) {
    paint(Math.min(now - origin, duration()));
    if (now - origin >= duration()) stop();
    else frame = requestAnimationFrame(tick);
  }
  frame = requestAnimationFrame(tick);
});
function stop() {
  cancelAnimationFrame(frame);
  frame = 0;
  play.textContent = t("播放", "Play");
}
function paint(ms) {
  if (!recording) seek.value = ms;
  const clock = (ms / 1000).toFixed(2) + " s";
  ctx.fillStyle = "#101f3b";
  ctx.fillRect(0, 0, 480, 240);
  ctx.fillStyle = "#3b506c";
  for (let y = 48; y < 235; y += 24) for (let x = 24; x < 480; x += 24) ctx.fillRect(x, y, 2, 2);
  ctx.font = "bold 16px system-ui";
  ctx.fillStyle = "#b2cff3";
  ctx.fillText(recording ? t("录制中", "Recording") : t("轨迹回放", "Path replay"), 18, 28);
  ctx.fillText(clock, 392, 28);
  let [, x, y] = points[0];
  ctx.beginPath();
  ctx.moveTo(x, y);
  for (const [time, px, py] of points) {
    if (time > ms) break;
    x = px;
    y = py;
    ctx.lineTo(x, y);
  }
  if (trail) {
    const ink = ctx.createLinearGradient(0, 0, 480, 0);
    ink.addColorStop(0, "#70afff");
    ink.addColorStop(1, "#71ffe1");
    ctx.strokeStyle = ink;
    ctx.lineJoin = "round";
    ctx.lineWidth = 4;
    ctx.stroke();
  }
  for (const [r, color] of [
    [21, "#ffba5430"],
    [10, "#ffbd61"],
    [5, "#fff9dc"],
  ]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  status.textContent = recording
    ? t("拖动光点或按方向键", "Drag or use arrow keys")
    : t("当前画面 ", "Frame ") + clock;
}
stop();
if (snapshot) {
  pad.style.cursor = "default";
  const toggle = button(t("隐藏轨迹", "Hide trail"), () => {
    trail = !trail;
    toggle.textContent = trail ? t("隐藏轨迹", "Hide trail") : t("显示轨迹", "Show trail");
    paint(seek.valueAsNumber);
  });
  button(t("保存 PNG", "Save PNG"), () => {
    stop();
    const link = document.createElement("a");
    link.download = "frame-" + seek.value + ".png";
    link.href = pad.toDataURL("image/png");
    link.click();
  });
} else {
  pad.tabIndex = 0;
  const record = button(t("重新录制", "Record"), () => {
    if (recording) {
      finish();
      return;
    }
    stop();
    recording = true;
    start = performance.now();
    points = [[0, 240, 120]];
    seek.disabled = play.disabled = true;
    record.textContent = t("结束", "Finish");
    pad.focus();
    paint(0);
  });
  function finish() {
    const [, x, y] = points.at(-1);
    const end = Math.ceil((performance.now() - start) / 10) * 10;
    points.push([Math.max(10, end), x, y]);
    recording = false;
    try {
      sessionStorage.setItem(key, JSON.stringify(points));
    } catch {
      // Replay still works in memory if the tab has exhausted its quota.
    }
    record.textContent = t("重新录制", "Record");
    seek.disabled = play.disabled = false;
    seek.max = duration();
    paint(duration());
  }
  function add(x, y) {
    if (!recording) return;
    const ms = performance.now() - start;
    points.push([ms, 12 + clamp(x - 12, 456), 44 + clamp(y - 44, 184)]);
    paint(ms);
  }
  function input(x, y) {
    add(x * 480, y * 240);
  }
  drag(
    pad,
    (x, y) => {
      if (!recording) record.click();
      input(x, y);
    },
    input,
  );
  pad.onkeydown = (e) => {
    const delta = { ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] }[e.key];
    if (!delta) return;
    e.preventDefault();
    if (!recording) record.click();
    const [, x, y] = points.at(-1);
    add(x + delta[0], y + delta[1]);
  };
}
paint(seek.valueAsNumber);
