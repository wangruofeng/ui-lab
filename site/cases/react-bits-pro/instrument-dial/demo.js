import { t } from "../demo-locale.js";

const stage = document.querySelector(".dial-stage");
const variant = document.querySelector("#variant");
const motion = document.querySelector("#motion");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const data = [
  { title: t("冷却液温度", "Coolant temperature"), value: "74 °C", fraction: .63 },
  { title: t("电池余量", "Battery charge"), value: "86%", fraction: .86 },
  { title: t("管道压力", "Line pressure"), value: "2.8 bar", fraction: .47 },
];
const scales = { gauge: [135, 270], chrono: [-90, 360], meter: [180, 180] };
const intervals = { gauge: 100, chrono: 60, meter: 50 };
const size = 220;
const dials = data.map(({ title, value, fraction }) => {
  const button = document.createElement("button");
  button.className = "dial";
  button.type = "button";
  button.setAttribute("aria-label", t(`重播${title}：${value}`, `Replay ${title}: ${value}`));
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size * 2;
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const readout = document.createElement("span");
  readout.className = "dial-value";
  readout.textContent = value;
  const label = document.createElement("span");
  label.className = "dial-title";
  label.textContent = title;
  button.append(canvas, readout, label);
  stage.append(button);
  const dial = { ctx, fraction, readout, value, frame: 0 };
  button.addEventListener("click", () => replay(dial));
  return dial;
});

function draw(dial, fraction) {
  const { ctx, value, readout } = dial;
  const reading = parseFloat(value) * fraction / dial.fraction;
  readout.textContent = value.replace(/[\d.]+/, reading.toFixed(value.includes(".") ? 1 : 0));
  const [start, sweep] = scales[variant.value];
  const center = size / 2;
  const ticks = intervals[variant.value];
  ctx.clearRect(0, 0, size, size);
  ctx.lineCap = "round";
  for (let tick = 0; tick <= ticks; tick++) {
    if (sweep === 360 && tick === ticks) break;
    const angle = (start + tick / ticks * sweep) * Math.PI / 180;
    const x = Math.cos(angle);
    const y = Math.sin(angle);
    const major = tick % (variant.value === "gauge" ? 10 : 5) === 0;
    const inner = major ? 79 : 87;
    const position = tick / ticks;
    const intensity = .45 + .55 * position / Math.max(fraction, .001);
    ctx.strokeStyle = position <= fraction ? `rgba(82,39,255,${intensity})` : "#dcdcdf";
    ctx.lineWidth = major ? 1.6 : 1;
    ctx.beginPath();
    ctx.moveTo(center + x * inner, center + y * inner);
    ctx.lineTo(center + x * 94, center + y * 94);
    ctx.stroke();
  }
  const angle = (start + sweep * fraction) * Math.PI / 180;
  ctx.strokeStyle = "#123944";
  ctx.lineWidth = 2.4;
  ctx.beginPath();
  ctx.moveTo(center + Math.cos(angle) * 73, center + Math.sin(angle) * 73);
  ctx.lineTo(center + Math.cos(angle) * 101, center + Math.sin(angle) * 101);
  ctx.stroke();
}

function replay(dial, delay = 0) {
  cancelAnimationFrame(dial.frame);
  if (reducedMotion.matches) {
    draw(dial, dial.fraction);
    return;
  }
  const startTime = performance.now() + delay;
  function animate(now) {
    const progress = Math.max(0, Math.min(1, (now - startTime) / 1600));
    const phase = progress * 9;
    const eased = 1 - Math.exp(-phase * .7) * (Math.cos(phase) + .7 * Math.sin(phase));
    const ticks = intervals[variant.value];
    const value = progress === 1 ? dial.fraction : dial.fraction * eased;
    const position = motion.value === "tick" && progress < 1 ? Math.floor(value * ticks) / ticks : value;
    draw(dial, position);
    if (progress < 1) dial.frame = requestAnimationFrame(animate);
  }
  draw(dial, 0);
  dial.frame = requestAnimationFrame(animate);
}

function replayAll() {
  dials.forEach((dial, index) => replay(dial, index * 140));
}

for (const select of [variant, motion]) select.addEventListener("change", replayAll);
document.querySelector("#replay-dials").addEventListener("click", replayAll);
reducedMotion.addEventListener("change", replayAll);
replayAll();
