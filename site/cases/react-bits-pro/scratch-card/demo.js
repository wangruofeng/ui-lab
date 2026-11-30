import { t } from "../demo-locale.js";
import { settings, setupControls } from "./settings.js";
import { drawFoil, makeFragments, drawFragments } from "./foil.js";

const card = document.querySelector(".card");
const cover = card.querySelector(".cover");
const canvas = cover.querySelector("canvas");
const paint = canvas.getContext("2d");
const mask = document.createElement("canvas");
const marks = mask.getContext("2d");
const sample = document.createElement("canvas");
sample.width = 96;
sample.height = 64;
const reader = sample.getContext("2d", { willReadFrequently: true });
const debris = card.querySelector(".debris");
const effects = debris.getContext("2d");
const reward = card.querySelector(".reward");
const code = reward.querySelector("button");
const status = document.querySelector(".announcement");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let pointer, previous, last, autoTimer, copyTimer, sweepStart, revealStart, fade;
let revealed = false, dirty = false, touched = false, visible = false;
let frame = 0, light = 0, progress = 0, generation = 0;
let pieces = [], flakes = [];

function wake() {
  if (!frame) frame = requestAnimationFrame(render);
}

function coverage() {
  reader.clearRect(0, 0, sample.width, sample.height);
  reader.drawImage(mask, 0, 0, sample.width, sample.height);
  const data = reader.getImageData(0, 0, sample.width, sample.height).data;
  let total = 0, count = 0;
  const { width, height, radius } = settings;
  for (let y = 0; y < sample.height; y++) for (let x = 0; x < sample.width; x++) {
    const dx = Math.max(0, radius - Math.min(x+.5, sample.width-x-.5) * width / sample.width);
    const dy = Math.max(0, radius - Math.min(y+.5, sample.height-y-.5) * height / sample.height);
    if (dx*dx + dy*dy > radius*radius) continue;
    count++;
    total += data[(y*sample.width + x)*4 + 3];
  }
  return total / (count * 255);
}

function render(now) {
  frame = 0;
  const sweeping = visible && !touched && settings.shimmer && !reduced.matches && now - sweepStart < 1250;
  if (!revealed) {
    const shine = sweeping ? Math.sin(Math.PI * (now-sweepStart) / 1250) * .9 : 0;
    drawFoil(paint, settings, light + shine, mask);
    if (dirty) {
      dirty = false;
      progress = coverage();
      if (progress >= settings.threshold) reveal();
    }
  }
  const scale = card.clientWidth / settings.width;
  effects.setTransform(1,0,0,1,0,0);
  effects.clearRect(0,0,debris.width,debris.height);
  effects.setTransform(2*scale,0,0,2*scale,128,96);
  if (pieces.length) {
    drawFragments(effects,pieces,now-revealStart);
    if (now-revealStart > 620 + Math.hypot(settings.width,settings.height)) pieces = [];
  }
  flakes = flakes.filter(f => now-f.start < 580);
  for (const flake of flakes) {
    const age = Math.max(0,(now-flake.start)/580);
    effects.save();
    effects.translate(flake.x+flake.dx*age, flake.y+flake.dy*age+68*age*age);
    effects.rotate(flake.spin*age);
    effects.globalAlpha = 1-age;
    effects.fillStyle = flake.color;
    effects.fillRect(0,0,flake.size*Math.cos(age*5),flake.size*.55);
    effects.restore();
  }
  if (sweeping || pieces.length || flakes.length) wake();
}

function scheduleReset() {
  clearTimeout(autoTimer);
  if (settings.autoReset && revealed) autoTimer = setTimeout(reset, 3000);
}

function reveal() {
  if (revealed) return;
  revealed = true;
  revealStart = performance.now();
  const keyboardFocus = cover.matches(":focus-visible");
  if (!reduced.matches && settings.reveal === "crumble") {
    pieces = makeFragments(canvas, settings.width, settings.height, last ?? {x:settings.width/2,y:settings.height/2}, settings.radius);
  } else if (!reduced.matches) {
    fade = cover.animate([{opacity:1},{opacity:0}], {duration:330,fill:"forwards"});
    fade.onfinish = () => { cover.hidden = true; };
  }
  cover.hidden = !fade;
  cover.inert = true;
  reward.inert = false;
  if (keyboardFocus) code.focus({preventScroll:true});
  status.textContent = t("已揭晓", "Revealed") + " · " + settings.title + " " + settings.code;
  scheduleReset();
  wake();
}

function updateCard() {
  for (const [prop,value] of Object.entries({
    "--radius": settings.radius + "px", "--card-width": settings.width + "px",
    "--ratio": settings.width + "/" + settings.height, "--card-color": settings.card, "--card-ink": settings.ink,
  })) card.style.setProperty(prop,value);
  reward.querySelector("strong").textContent = settings.title;
  code.textContent = settings.code;
  code.setAttribute("aria-label", t("复制优惠码 ", "Copy code ") + settings.code);
}

function reset() {
  generation++;
  clearTimeout(copyTimer);
  clearTimeout(autoTimer);
  if (pointer !== undefined && cover.hasPointerCapture(pointer)) cover.releasePointerCapture(pointer);
  pointer = previous = last = undefined;
  fade?.cancel();
  fade = undefined;
  pieces = []; flakes = [];
  revealed = touched = dirty = false;
  light = progress = 0;
  sweepStart = performance.now();
  status.textContent = "";
  reward.inert = true;
  cover.inert = cover.hidden = false;
  updateCard();
  canvas.width = mask.width = settings.width * 2;
  canvas.height = mask.height = settings.height * 2;
  paint.scale(2,2);
  marks.scale(2,2);
  drawFoil(paint,settings,0,mask);
  wake();
}

function scratch(point, scale) {
  const from = previous ?? point;
  const distance = Math.hypot(point.x-from.x,point.y-from.y);
  const radius = settings.brush / scale;
  marks.fillStyle = "#000";
  marks.lineWidth = radius*1.9;
  marks.lineCap = "round";
  marks.beginPath();
  marks.moveTo(from.x,from.y);
  marks.lineTo(point.x,point.y);
  marks.stroke();
  // A slightly uneven rim leaves a tactile edge even on long, quick strokes.
  const steps = Math.max(1, Math.ceil(distance / (radius*.45)));
  for (let i=1; i<=steps; i++) {
    const x = from.x+(point.x-from.x)*i/steps, y = from.y+(point.y-from.y)*i/steps;
    marks.beginPath();
    for (let n=0; n<24; n++) {
      const angle = n*Math.PI/12, r = radius*(.94+Math.random()*.12);
      marks.lineTo(x+r*Math.cos(angle),y+r*Math.sin(angle));
    }
    marks.closePath();
    marks.fill();
  }
  if (settings.flakes && !reduced.matches && flakes.length < 120) {
    for (let i=0; i<3; i++) flakes.push({
      x:point.x+(Math.random()-.5)*radius, y:point.y, dx:(Math.random()-.5)*45,
      dy:-12-Math.random()*35, size:2+Math.random()*4, spin:Math.random()*7,
      color:i===0 ? "#fbfaf8" : settings.foil, start:performance.now(),
    });
  }
  previous = last = point;
  touched = dirty = true;
  wake();
}

function handlePoint(event, erase) {
  const rect = cover.getBoundingClientRect();
  const scale = rect.width / settings.width;
  const point = {x:(event.clientX-rect.left)/scale,y:(event.clientY-rect.top)/scale};
  light = Math.max(-1,Math.min(1,2*point.x/settings.width-1));
  if (erase) scratch(point,scale);
  else wake();
}
cover.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0 || revealed) return;
  previous = undefined;
  pointer = event.pointerId;
  cover.setPointerCapture(pointer);
  handlePoint(event,true);
});
cover.addEventListener("pointermove", event => {
  if (!event.isPrimary || revealed) return;
  handlePoint(event, event.pointerId === pointer || (settings.hover && event.pointerType === "mouse"));
});
cover.addEventListener("pointerleave", () => {
  if (pointer === undefined) previous = undefined;
  light = 0;
  wake();
});
for (const type of ["pointerup","pointercancel","lostpointercapture"]) cover.addEventListener(type,event => {
  if (pointer === event.pointerId) pointer = previous = undefined;
});
cover.addEventListener("click", event => { if (event.detail === 0) reveal(); });
code.addEventListener("click", async () => {
  const current = generation, value = settings.code;
  try {
    await navigator.clipboard.writeText(value);
    if (current !== generation || value !== settings.code) return;
    code.textContent = status.textContent = t("已复制", "Copied");
    clearTimeout(copyTimer);
    copyTimer = setTimeout(() => { code.textContent = settings.code; }, 1300);
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(code);
    status.textContent = t("请复制选中的优惠码", "Copy the selected code");
  }
});
document.querySelector("#reset").addEventListener("click", reset);
setupControls(name => {
  if (["preset","width","height"].includes(name)) { reset(); return; }
  updateCard();
  if (name === "threshold" && touched && progress >= settings.threshold) reveal();
  if (name === "autoReset") scheduleReset();
  if (name === "intro" && settings.intro && !reduced.matches) animateIntro();
  wake();
});
function animateIntro() {
  card.animate([{opacity:0,transform:"translateY(9px) scale(.98)"},{opacity:1,transform:"none"}],{duration:430,easing:"ease-out"});
}
new ResizeObserver(() => {
  debris.width = (card.clientWidth+128)*2;
  debris.height = (card.clientHeight+160)*2;
  wake();
}).observe(card);
let entered = false;
new IntersectionObserver(([entry]) => {
  visible = entry.isIntersecting;
  if (visible && !entered) {
    entered = true;
    if (settings.intro && !reduced.matches) animateIntro();
    sweepStart = performance.now();
    wake();
  }
}).observe(card);
setInterval(() => {
  if (visible && !document.hidden && !revealed && !touched && settings.shimmer && !reduced.matches) {
    sweepStart = performance.now();
    wake();
  }
}, 4200);
reset();
