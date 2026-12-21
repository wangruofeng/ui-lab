import { canvas, button, slider, status, t } from "./common.js";
const ctx = canvas(t("同步缎带和逐段跟随的缎带", "Rigid and trailing ribbons"));
ctx.canvas.style.cursor = "default";
const frames = 120;
let frame = 14,
  request;
const play = button("", () => {
  if (request) {
    pause();
    return;
  }
  const origin = performance.now() - (frame * 1000) / 30;
  play.textContent = t("暂停", "Pause");
  function tick(now) {
    const next = Math.floor(((now - origin) * 30) / 1000) % frames;
    if (next !== frame) draw(next);
    request = requestAnimationFrame(tick);
  }
  request = requestAnimationFrame(tick);
});
const progress = slider(t("动画帧", "Frame"), frames - 1, frame, (n) => {
  pause();
  draw(n);
});
for (const step of [-1, 1])
  button(step < 0 ? t("上一帧", "Back") : t("下一帧", "Next"), () => {
    pause();
    draw((frame + step + frames) % frames);
  });
function pause() {
  cancelAnimationFrame(request);
  request = 0;
  play.textContent = t("播放", "Play");
  status.textContent = t("第 ", "Frame ") + (frame + 1) + " / " + frames;
}
const angle = (n) => (n * Math.PI * 4) / frames;
function badge(x, delay) {
  ctx.save();
  ctx.translate(x + 29 * Math.sin(angle(frame)), 92);
  let a = 0;
  ctx.save();
  for (let i = 0; i < 3; i++) {
    const b = 0.68 * Math.sin(angle(frame - delay * i) - 0.65);
    ctx.rotate(b - a);
    ctx.fillStyle = ["#c84c40", "#e36746", "#ff8d58"][i];
    ctx.beginPath();
    ctx.moveTo(-13, -6);
    ctx.lineTo(13, -6);
    ctx.lineTo(13, 35);
    if (i === 2) ctx.lineTo(0, 24);
    ctx.lineTo(-13, 35);
    ctx.closePath();
    ctx.fill();
    ctx.translate(0, 33);
    a = b;
  }
  ctx.restore();
  for (const [r, color] of [
    [36, "#d68829"],
    [33, "#ffcf63"],
    [26, "#ffedb0"],
  ]) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, 2 * Math.PI);
    ctx.fill();
  }
  ctx.beginPath();
  for (let j = 0; j < 10; j++) {
    const theta = (j * Math.PI) / 5 - Math.PI / 2,
      r = j % 2 ? 9 : 19;
    ctx.lineTo(r * Math.cos(theta), r * Math.sin(theta));
  }
  ctx.fillStyle = "#bf661d";
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}
function draw(n) {
  frame = n;
  progress.value = n;
  ctx.fillStyle = "#f6f8fc";
  ctx.fillRect(0, 0, 240, 240);
  ctx.fillStyle = "#e9f0ff";
  ctx.fillRect(240, 0, 240, 240);
  ctx.font = "600 17px system-ui";
  ctx.textAlign = "center";
  ctx.fillStyle = "#23395f";
  ctx.fillText(t("同步摆动", "Together"), 120, 32);
  ctx.fillText(t("逐段跟随", "Follow-through"), 360, 32);
  badge(120, 0);
  badge(360, 2);
  if (!request) status.textContent = t("第 ", "Frame ") + (frame + 1) + " / " + frames;
}
play.addEventListener("click", () => {
  if (request) status.textContent = t("每段延迟 2 帧 · 30 fps", "2 frames per segment · 30 fps");
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) pause();
});
pause();
draw(frame);
