import { t } from "../demo-locale.js";
import { setupControls } from "./settings.js";

// Image credits and exhibit labels follow the public Arc List preview.
const artworks = [
  ["stair", "Sunlit Stair", "Lena Ortiz", "日光与阴影切过浅色台阶", "Sun and shadow across a cream staircase"],
  ["pool", "Reflecting Pool", "Iona Vale", "黑衣人经过高墙前的浅水池", "A figure crossing a reflecting pool"],
  ["courtyard", "Courtyard", "Theo Marsh", "白色院墙旁的两棵松树", "Two pines beside a courtyard wall"],
  ["monolith", "Monolith", "Mira Sol", "高低错落的混凝土塔楼", "Stepped concrete towers"],
  ["ribbons", "Ribbons", "Kenji Ara", "白色外墙如缎带起伏", "Waves of white facade ribbons"],
  ["whitewash", "Whitewash", "June Atlas", "云天下的白色灰泥建筑", "White plaster against a cloudy sky"],
  ["twist", "Twist", "Ada Brenner", "沿外墙扭转的白色阳台", "Twisting white balconies"],
  ["wave", "Wave", "Sami Okoro", "条纹塔楼之间露出的蓝天", "Blue sky framed by striped towers"],
  ["drum", "Drum", "Nora Quist", "蓝天下的白色圆筒建筑", "A round concrete building against blue sky"],
  ["spires", "Spires", "Felix Ward", "向天空收拢的白色尖塔", "White spires tapering into the sky"],
];
const stage = document.querySelector(".arc-stage");
const preview = document.querySelector(".preview");
const list = document.querySelector(".titles");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const count = artworks.length;
const wrap = n => ((n % count) + count) % count;
const clamp = (n, low, high) => Math.max(low, Math.min(high, n));
const entries = artworks.map(([id, title, artist, zhAlt, enAlt], index) => {
  const img = document.createElement("img");
  img.src = `artworks/${id}.webp`;
  img.alt = t(zhAlt, enAlt);
  img.draggable = false;
  preview.append(img);

  const option = document.createElement("div");
  option.className = "work";
  option.id = `work-${id}`;
  option.setAttribute("role", "option");
  option.setAttribute("aria-label", `${title}, ${artist}`);
  option.textContent = title;
  const fill = document.createElement("span");
  fill.className = "fill";
  fill.textContent = title;
  const credit = document.createElement("span");
  credit.className = "credit";
  credit.textContent = artist;
  option.append(fill, credit);
  list.append(option);
  option.addEventListener("click", () => {
    if (performance.now() >= suppressClickUntil) go(position + offsetFrom(index, position));
  });
  return { img, option, fill, credit };
});

let horizontal, scale, stride, labelInset, centers, cycleWidth;
let position = 0, target = 0, elapsed = 0;
let drag, suppressClickUntil = 0, wheelTime = -Infinity;
let frame = 0, lastTime = 0, visible = false;
const s = setupControls(reset => {
  if (reset) position = target = 0;
  if (!s.loop) position = target = wrap(Math.round(target));
  elapsed = 0;
  layout();
});

function offsetFrom(index, origin) {
  return s.loop ? wrap(index - origin + count / 2) - count / 2 : index - origin;
}

function layout() {
  const width = stage.clientWidth;
  horizontal = s.orientation === "horizontal" || (s.orientation === "auto" && width < 640);
  const right = s.side === "right";
  stage.dataset.side = s.side;
  stage.dataset.horizontal = horizontal;
  stage.dataset.indicator = s.indicator;
  for (const name of ["background", "text", "active"]) stage.style.setProperty(`--${name}`, s[name]);
  list.setAttribute("aria-orientation", horizontal ? "horizontal" : "vertical");

  scale = clamp(width / 1000, .76, 1.07);
  stride = s.spacing * scale;
  labelInset = 1.25 * s.fontSize * scale;
  list.style.fontSize = `${s.fontSize * scale}px`;
  list.style.fontWeight = s.weight;
  let run = 0, widest = 0;
  centers = entries.map(({ option }) => {
    const w = option.offsetWidth;
    const middle = run + w / 2;
    run += w + stride * .55;
    widest = Math.max(widest, w);
    return middle;
  });
  cycleWidth = run;
  const gap = s.gap * scale * (horizontal ? .30 : 1);
  const hasImage = s.side !== "none";
  const listWidth = Math.min(widest + labelInset * .7, width * (hasImage ? .45 : .9));
  const available = Math.max(24, width - listWidth - gap - 34);
  const imageWidth = Math.min(s.width * scale, horizontal ? width * .59 : available,
    (stage.clientHeight - (horizontal ? 160 : 64)) * s.aspect);
  preview.hidden = !hasImage;
  preview.style.width = `${imageWidth}px`;
  preview.style.height = `${imageWidth / s.aspect}px`;
  preview.style.borderRadius = `${s.radius * scale}px`;
  stage.style.gap = hasImage ? `${gap}px` : "0";
  list.style.width = horizontal ? "100%" : `${listWidth}px`;
  list.style.height = horizontal ? `${Math.max(66, s.fontSize * scale * 2.6)}px` : "100%";
  list.style.textAlign = horizontal ? "center" : right ? "right" : "left";
  paint();
  wake();
}

function centerAt(index) {
  return Math.floor(index / count) * cycleWidth + centers[wrap(index)];
}

function paint() {
  const base = Math.floor(position);
  const fraction = position - base;
  const active = wrap(Math.round(position));
  const trackCenter = centerAt(base) * (1 - fraction) + centerAt(base + 1) * fraction;
  const sideSign = s.side === "right" ? -1 : 1;
  const angleStep = s.curve * Math.PI / 6.9;
  list.setAttribute("aria-activedescendant", entries[active].option.id);
  entries.forEach(({ option, credit, fill, img }, index) => {
    const d = offsetFrom(index, position);
    const distance = Math.abs(d);
    const selected = index === active;
    option.setAttribute("aria-selected", selected);
    img.hidden = distance >= 1;
    img.setAttribute("aria-hidden", !selected);
    if (!img.hidden) {
      // Keep the lower layer opaque so the frame never shows through the dissolve.
      img.style.zIndex = d > 0 ? 1 : 0;
      const sliding = s.transition === "slide" && !reduced.matches;
      img.style.opacity = !sliding && d > 0 ? 1 - distance : 1;
      const blur = s.transition === "blur" && !reduced.matches ? s.imageBlur * Math.sin(fraction * Math.PI) : 0;
      img.style.filter = blur > .01 ? `blur(${blur}px)` : "none";
      img.style.transform = sliding ? `translateX(${d * 100}%)` : "none";
    }
    option.style.visibility = distance < s.visible + .001 ? "visible" : "hidden";
    if (distance > s.visible + .001) return;
    const angle = d * angleStep;
    let x, y, tilt;
    if (horizontal) {
      const linearX = centerAt(Math.round(position + d)) - trackCenter;
      x = linearX;
      y = Math.min(list.clientHeight * .7, s.curve * linearX ** 2 / (list.clientWidth * 1.6));
      tilt = Math.atan(2 * s.curve * linearX / (list.clientWidth * 1.6));
    } else {
      const radius = angleStep ? stride / angleStep : 0;
      x = sideSign * (labelInset - radius * (1 - Math.cos(angle)));
      y = angleStep ? radius * Math.sin(angle) : d * stride;
      tilt = angle * sideSign;
    }
    const edge = horizontal ? clamp((list.clientWidth / 2 + option.offsetWidth / 2 - Math.abs(x)) / (option.offsetWidth || 1), 0, 1) : 1;
    const opacity = clamp(1 - distance * s.fade * .84, .08, 1) * clamp(s.visible - distance, 0, 1) * edge;
    option.style.opacity = opacity;
    option.style.transform = `translate(${horizontal ? "calc(-50% + " + x + "px)" : x + "px"}, calc(-50% + ${y}px)) rotate(${tilt}rad) scale(${1 - s.shrink * Math.min(1, distance / s.visible)})`;
    option.style.filter = s.blur ? `blur(${s.blur * Math.min(1, distance / s.visible)}px)` : "";
    fill.hidden = !selected;
    credit.hidden = !selected || !s.subtitles;
  });
  paintTimer();
}

function paintTimer() {
  const progress = s.autoplay && !reduced.matches ? elapsed / (s.interval * 1000) : 1;
  entries[wrap(Math.round(position))].fill.style.setProperty("--fill", `${progress * 124 - 12}%`);
}

function go(value) {
  target = s.loop ? Math.round(value) : clamp(Math.round(value), 0, count - 1);
  elapsed = 0;
  if (reduced.matches) position = target;
  paint();
  wake();
}

function canPlay() {
  return s.autoplay && !reduced.matches && !drag && !list.matches(":focus-visible") &&
    !(s.pauseOnHover && stage.matches(":hover")) && (s.loop || target < count - 1);
}
function wake() {
  if (!frame && visible && !document.hidden) {
    lastTime = performance.now();
    frame = requestAnimationFrame(tick);
  }
}
function tick(now) {
  frame = 0;
  if (!visible || document.hidden) return;
  const dt = Math.min(now - lastTime, 80);
  lastTime = now;
  if (!drag && position !== target) {
    position += (target - position) * (1 - Math.exp(-dt / (s.smoothing * 160)));
    if (Math.abs(position - target) < .001 || reduced.matches) position = target;
    paint();
  } else if (canPlay()) {
    elapsed += dt;
    if (elapsed >= s.interval * 1000) go(target + 1);
    else paintTimer();
  }
  if (!frame && ((!drag && position !== target) || canPlay())) frame = requestAnimationFrame(tick);
}

list.addEventListener("keydown", event => {
  const back = horizontal ? "ArrowLeft" : "ArrowUp";
  const next = horizontal ? "ArrowRight" : "ArrowDown";
  if (![back, next, "Home", "End"].includes(event.key)) return;
  event.preventDefault();
  if (event.key === "Home" || event.key === "End") go(target + offsetFrom(event.key === "Home" ? 0 : count - 1, target));
  else go(target + (event.key === next ? 1 : -1));
});
list.addEventListener("wheel", event => {
  if (!s.wheel || event.ctrlKey || (horizontal && Math.abs(event.deltaX) <= Math.abs(event.deltaY))) return;
  const step = Math.sign(horizontal ? event.deltaX : event.deltaY);
  if (!step || (!s.loop && (target + step < 0 || target + step >= count))) return;
  event.preventDefault();
  const now = performance.now();
  if (now - wheelTime > 160) {
    wheelTime = now;
    go(target + step);
  }
}, { passive: false });

const coordinate = event => horizontal ? event.clientX : event.clientY;
list.addEventListener("pointerdown", event => {
  if (!s.draggable || !event.isPrimary || event.button !== 0) return;
  drag = { id: event.pointerId, start: coordinate(event), origin: position, time: performance.now(), velocity: 0, moved: false };
});
list.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId) return;
  const delta = drag.start - coordinate(event);
  if (!drag.moved && Math.abs(delta) < 5) return;
  drag.moved = true;
  list.setPointerCapture(event.pointerId);
  const now = performance.now();
  const next = drag.origin + delta / (horizontal ? cycleWidth / count : stride);
  const bounded = s.loop ? next : clamp(next, 0, count - 1);
  drag.velocity = (bounded - position) / Math.max(12, now - drag.time);
  drag.time = now;
  position = target = bounded;
  elapsed = 0;
  paint();
});
function release(event) {
  if (drag?.id !== event.pointerId) return;
  const gesture = drag;
  drag = undefined;
  if (gesture.moved) {
    suppressClickUntil = performance.now() + 200;
    const flick = event.type === "pointerup" && performance.now() - gesture.time < 90 ? gesture.velocity * 130 * s.inertia : 0;
    go(position + clamp(flick, -2, 2));
  }
  wake();
}
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) list.addEventListener(type, release);
list.addEventListener("pointerleave", event => { if (drag && !drag.moved) release(event); });
for (const type of ["pointerleave", "focusout"]) stage.addEventListener(type, wake);
document.addEventListener("visibilitychange", wake);
reduced.addEventListener("change", () => { elapsed = 0; go(target); });
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; wake(); }).observe(stage);
new ResizeObserver(layout).observe(stage);
document.fonts.ready.then(layout);
layout();
