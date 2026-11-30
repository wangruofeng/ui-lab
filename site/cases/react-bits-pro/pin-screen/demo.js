import "../demo-locale.js";

const stage = document.querySelector(".pin-stage");
const canvas = stage.querySelector("canvas");
const ctx = canvas.getContext("2d");
const word = document.querySelector("#word");
const pressure = document.querySelector("#pressure");
const recovery = document.querySelector("#recovery");
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const width = canvas.width;
const height = canvas.height;
const pitch = 10;
const reach = 67;
const mask = document.createElement("canvas");
mask.width = width;
mask.height = height;
const ink = mask.getContext("2d", { willReadFrequently: true });
const pins = [];
for (let y = 24; y < height - 22; y += pitch) {
  for (let x = 24; x < width - 22; x += pitch) {
    pins.push({ x, y, relief: 0, target: 0, dent: 0 });
  }
}

function makePin(core, edge) {
  const sprite = document.createElement("canvas");
  sprite.width = sprite.height = 20;
  const paint = sprite.getContext("2d");
  const sheen = paint.createRadialGradient(7, 6, 0, 10, 10, 9);
  sheen.addColorStop(0, core);
  sheen.addColorStop(.65, edge);
  sheen.addColorStop(1, "#203537");
  paint.fillStyle = sheen;
  paint.beginPath();
  paint.arc(10, 10, 9, 0, Math.PI * 2);
  paint.fill();
  return sprite;
}

const basePin = makePin("#b7cfbe", "#59766d");
const raisedPin = makePin("#fbebc8", "#a4a287");
let contact;
let tapUntil = 0;
let frame = 0;
let lastFrame = 0;

function setWord() {
  ink.clearRect(0, 0, width, height);
  ink.font = "900 164px system-ui, sans-serif";
  ink.textAlign = "center";
  ink.textBaseline = "middle";
  ink.fillText(word.value, width / 2, height / 2 + 8, width - 120);
  const pixels = ink.getImageData(0, 0, width, height).data;
  for (const pin of pins) pin.target = pixels[(pin.y * width + pin.x) * 4 + 3] / 255;
  wake();
}

function paint(now) {
  const dt = lastFrame ? Math.min(40, now - lastFrame) : 16;
  lastFrame = now;
  const still = reducedMotion.matches;
  const pressing = contact && (contact.held || now < tapUntil);
  const relax = 1 - Math.exp(-dt * 5 / recovery.valueAsNumber);
  const force = pressure.valueAsNumber / 100;

  ctx.fillStyle = "#1a3032";
  ctx.fillRect(0, 0, width, height);
  ctx.strokeStyle = "#76918a";
  ctx.lineWidth = 2;
  ctx.strokeRect(10, 10, width - 20, height - 20);

  let moving = false;
  for (const pin of pins) {
    const distance = pressing ? Math.hypot(pin.x - contact.x, pin.y - contact.y) : reach;
    const dent = Math.max(0, 1 - distance / reach) ** 1.7 * force;
    pin.dent += (dent - pin.dent) * (still ? 1 : dent > pin.dent ? .48 : relax);
    pin.relief += (pin.target - pin.relief) * (still ? 1 : .14);

    const rise = 12 * pin.relief * (1 - pin.dent) - pin.dent * 5;
    const topX = pin.x - rise * .32;
    const topY = pin.y - rise * .72;
    const radius = 3.4 + 1.05 * Math.max(0, rise / 12);
    if (rise > 1) {
      ctx.strokeStyle = "#768071";
      ctx.lineWidth = radius * 1.7;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(pin.x, pin.y);
      ctx.lineTo(topX, topY);
      ctx.stroke();
    }
    ctx.drawImage(rise > 3 ? raisedPin : basePin, topX - radius, topY - radius, radius * 2, radius * 2);
    moving ||= Math.abs(pin.dent - dent) > .002 || Math.abs(pin.relief - pin.target) > .002;
  }
  if (moving || (pressing && !contact.held)) {
    frame = requestAnimationFrame(paint);
  } else {
    frame = lastFrame = 0;
  }
}

function wake() {
  if (!frame) frame = requestAnimationFrame(paint);
}

function pressAt(event) {
  const bounds = canvas.getBoundingClientRect();
  contact = {
    x: (event.clientX - bounds.left) * width / bounds.width,
    y: (event.clientY - bounds.top) * height / bounds.height,
    held: true,
  };
  wake();
}

stage.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  stage.setPointerCapture(event.pointerId);
  pressAt(event);
});
stage.addEventListener("pointermove", event => {
  if (event.isPrimary && (event.pointerType === "mouse" || stage.hasPointerCapture(event.pointerId))) pressAt(event);
});
for (const type of ["pointerleave", "pointercancel", "lostpointercapture", "pointerup"]) {
  stage.addEventListener(type, () => {
    contact = undefined;
    wake();
  });
}
stage.addEventListener("click", event => {
  if (event.detail) return;
  contact = { x: width / 2, y: height / 2, held: false };
  tapUntil = performance.now() + 300;
  wake();
});
for (const input of [pressure, recovery]) input.addEventListener("input", wake);
word.addEventListener("change", setWord);
reducedMotion.addEventListener("change", wake);
setWord();
