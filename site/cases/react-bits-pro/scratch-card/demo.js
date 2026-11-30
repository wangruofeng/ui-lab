import { t } from "../demo-locale.js";

const card = document.querySelector(".scratch");
const canvas = card.querySelector("canvas");
const reward = document.querySelector("#reward");
const paint = canvas.getContext("2d");
const sample = document.createElement("canvas");
sample.width = 120;
sample.height = 60;
const reader = sample.getContext("2d", { willReadFrequently: true });
const brush = document.querySelector("#brush");
const threshold = document.querySelector("#threshold");
const limit = document.querySelector("#limit");
const progress = document.querySelector("#progress output");
const announcement = document.querySelector("#announcement");
let pointer;
let previous;
let pending;
let revealed;

function reset() {
  cancelAnimationFrame(pending);
  pending = 0;
  pointer = previous = undefined;
  revealed = false;
  delete card.dataset.revealed;
  card.setAttribute("aria-label", t("刮开卡片，或按空格揭晓", "Scratch the card, or press Space to reveal"));
  reward.setAttribute("aria-hidden", "true");
  announcement.textContent = "";
  progress.value = "0%";

  paint.globalCompositeOperation = "source-over";
  const foil = paint.createLinearGradient(0, 0, 610, 260);
  foil.addColorStop(0, "#668477");
  foil.addColorStop(.23, "#ccddcf");
  foil.addColorStop(.38, "#8fae9e");
  foil.addColorStop(.54, "#e6eadd");
  foil.addColorStop(.72, "#a4baa7");
  foil.addColorStop(1, "#729b8b");
  paint.fillStyle = foil;
  paint.fillRect(0, 0, canvas.width, canvas.height);
  paint.strokeStyle = "#f0f4e8";
  paint.lineWidth = 2;
  paint.strokeRect(17, 17, canvas.width - 34, canvas.height - 34);
  paint.fillStyle = "#24483c";
  paint.font = "650 32px system-ui, sans-serif";
  paint.textAlign = "center";
  paint.textBaseline = "middle";
  paint.fillText(t("刮开涂层", "Scratch to reveal"), canvas.width / 2, canvas.height / 2);
}

function reveal() {
  if (revealed) return;
  revealed = true;
  card.dataset.revealed = "";
  card.setAttribute("aria-label", t("卡片已揭晓", "Card revealed"));
  reward.removeAttribute("aria-hidden");
  progress.value = "100%";
  announcement.textContent = t("已揭晓体验码 TRAIL-26", "Access code revealed: TRAIL-26");
}

function measure() {
  pending = 0;
  if (revealed) return;
  reader.clearRect(0, 0, sample.width, sample.height);
  reader.drawImage(canvas, 0, 0, sample.width, sample.height);
  const pixels = reader.getImageData(0, 0, sample.width, sample.height).data;
  let alpha = 0;
  for (let i = 3; i < pixels.length; i += 4) alpha += pixels[i];
  const percent = Math.floor(100 * (1 - alpha / (255 * sample.width * sample.height)));
  progress.value = `${percent}%`;
  if (percent >= threshold.valueAsNumber) reveal();
}

function scratch(event) {
  if (revealed) return;
  const rect = canvas.getBoundingClientRect();
  const point = [
    (event.clientX - rect.left) * canvas.width / rect.width,
    (event.clientY - rect.top) * canvas.height / rect.height,
  ];
  paint.globalCompositeOperation = "destination-out";
  paint.lineCap = "round";
  paint.lineWidth = brush.valueAsNumber;
  paint.beginPath();
  paint.moveTo(...(previous ?? [point[0] - .01, point[1]]));
  paint.lineTo(...point);
  paint.stroke();
  previous = point;
  if (!pending) pending = requestAnimationFrame(measure);
}

card.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 || revealed) return;
  pointer = event.pointerId;
  previous = undefined;
  card.setPointerCapture(pointer);
  scratch(event);
});
card.addEventListener("pointermove", event => {
  if (event.pointerId === pointer) scratch(event);
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) {
  card.addEventListener(type, event => {
    if (event.pointerId === pointer) pointer = previous = undefined;
  });
}
card.addEventListener("click", event => { if (event.detail === 0) reveal(); });
threshold.addEventListener("input", () => {
  limit.value = `${threshold.value}%`;
  if (!pending && !revealed) pending = requestAnimationFrame(measure);
});
document.querySelector("#reset").addEventListener("click", reset);
reset();
