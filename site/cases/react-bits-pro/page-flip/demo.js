import { t } from "../demo-locale.js";
import { setupControls } from "./settings.js";

// Front and back photographs in the order used by the public Page Flip preview.
const photos = [
  ["atrium", "仰望雾中的玻璃塔楼", "Glass towers disappearing into fog"],
  ["tower", "暮色中的办公楼", "Office towers at dusk"],
  ["facade", "白色几何建筑外墙", "Angular white facade"],
  ["windows", "挑出的白色窗格", "Projecting white window bays"],
  ["terraces", "弯曲楼层之间的天空", "Sky between curved terraces"],
  ["arches", "树旁的白色庭院住宅", "White courtyard house beside a tree"],
  ["canopy", "玻璃幕墙下的行人", "Pedestrians beneath a glass facade"],
  ["stairwell", "层层升高的摩天楼", "Stepped skyscraper seen from below"],
  ["roofline", "夜色中的城市高架", "City highway at night"],
  ["house", "泳池旁的现代住宅", "Modern house beside a pool"],
];
const curves = {
  easeInOut: "ease-in-out",
  easeOut: "ease-out",
  circOut: "cubic-bezier(.075,.82,.165,1)",
  backOut: "cubic-bezier(.34,1.56,.64,1)",
};
const stage = document.querySelector(".book-stage");
const book = stage.querySelector(".book");
const model = stage.querySelector(".model");
const status = stage.querySelector("output");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const leaves = [];
for (let i = 0; i < photos.length; i += 2) {
  const leaf = document.createElement("button");
  leaf.type = "button";
  leaf.className = "leaf";
  for (const [face, [name, zh, en]] of photos.slice(i, i + 2).entries()) {
    const image = new Image();
    image.className = face === 0 ? "front" : "back";
    image.src = "photos/" + name + ".webp";
    image.alt = t(zh, en);
    image.draggable = false;
    leaf.append(image);
  }
  leaves.push(leaf);
  book.append(leaf);
}

let settings;
let turned = 0;
let peeked = -1;
let drag = null;
let hoverReadyAt = 0;
let closeTimers = [];
let scale = 1;

function fitBook() {
  const { width, height, shift } = settings;
  // Leave room on either side of the spine, including with a custom shift.
  const halfSpread = Math.max(1.5 * width - shift, width / 2 + shift);
  scale = Math.min(1, (stage.clientWidth - 24) / (2 * halfSpread), (stage.clientHeight - 16) / height);
  model.style.setProperty("--scale", scale);
}

function render() {
  book.style.setProperty("--offset", (turned ? settings.shift : 0) + "px");
  leaves.forEach((leaf, i) => {
    const open = i < turned;
    const active = i === turned || i === turned - 1;
    const angle = open ? settings.angle : i === peeked ? settings.peek : 0;
    leaf.style.setProperty("--angle", -angle + "deg");
    leaf.classList.toggle("turned", open);
    leaf.style.zIndex = open ? leaves.length + i + 1 : leaves.length - i;
    leaf.disabled = !active || !settings.interactive;
    leaf.setAttribute("aria-label", (open ? t("向前翻回", "Turn back") : t("向后翻开", "Turn forward")) + " · " + leaf.children[open ? 1 : 0].alt);
  });
  status.value = turned === 0 ? t("封面", "Front cover") : turned === leaves.length ? t("封底", "Back cover") :
    t("第 " + turned * 2 + "–" + (turned * 2 + 1) + " 页", "Pages " + turned * 2 + "–" + (turned * 2 + 1));
}

function stopClosing() {
  closeTimers.forEach(clearTimeout);
  closeTimers = [];
}

function moveTo(position) {
  turned = Math.max(0, Math.min(leaves.length, position));
  peeked = -1;
  render();
}

function clearDrag() {
  if (!drag) return;
  const { leaf, pointer } = drag;
  drag = null;
  book.classList.remove("dragging");
  leaf.classList.remove("dragging");
  if (leaf.hasPointerCapture(pointer)) leaf.releasePointerCapture(pointer);
}

setupControls((values, reset) => {
  stopClosing();
  clearDrag();
  settings = values;
  if (reset) turned = 0;
  peeked = -1;
  for (const name of ["width", "height", "radius", "perspective"]) model.style.setProperty("--" + name, values[name] + "px");
  model.style.setProperty("--duration", values.duration + "s");
  model.style.setProperty("--ease", curves[values.ease]);
  model.style.setProperty("--shadow", values.shadow);
  model.style.setProperty("--paper", values.paper);
  fitBook();
  render();
});
new ResizeObserver(fitBook).observe(stage);

function leafIndex(target) {
  return leaves.indexOf(target.closest(".leaf:enabled"));
}

book.addEventListener("pointerdown", event => {
  const i = leafIndex(event.target);
  if (!event.isPrimary || event.button !== 0 || i < 0 || drag) return;
  if (settings.trigger === "hover" && event.pointerType === "mouse") return;
  stopClosing();
  const leaf = leaves[i];
  drag = { pointer: event.pointerId, leaf, start: event.clientX, direction: i < turned ? -1 : 1, moved: false, progress: 0 };
  leaf.setPointerCapture(event.pointerId);
});

stage.addEventListener("pointermove", event => {
  if (!settings.interactive || !event.isPrimary) return;
  if (drag) {
    if (drag.pointer !== event.pointerId) return;
    const travel = (drag.start - event.clientX) * drag.direction;
    if (!drag.moved && Math.abs(travel) < 5) return;
    drag.moved = true;
    drag.progress = Math.max(0, Math.min(1, travel / (scale * settings.width)));
    const fraction = drag.direction === 1 ? drag.progress : 1 - drag.progress;
    book.classList.add("dragging");
    drag.leaf.classList.add("dragging");
    drag.leaf.style.zIndex = leaves.length * 2 + 1;
    if (!reduced.matches) {
      drag.leaf.style.setProperty("--angle", -settings.angle * fraction + "deg");
      if (turned === 0 || (turned === 1 && drag.direction === -1)) {
        book.style.setProperty("--offset", settings.shift * fraction + "px");
      }
    }
    return;
  }
  if (event.pointerType !== "mouse") return;
  const i = leafIndex(event.target);
  if (settings.trigger === "hover" && i >= 0 && performance.now() >= hoverReadyAt) {
    stopClosing();
    moveTo(i < turned ? i : i + 1);
    hoverReadyAt = performance.now() + settings.duration * 1000;
  } else if (settings.trigger === "click") {
    const nextPeek = i === turned ? i : -1;
    if (nextPeek !== peeked) {
      peeked = nextPeek;
      render();
    }
  }
});

function endDrag(event) {
  if (event.pointerId !== drag?.pointer) return;
  const advance = event.type === "pointerup" && (!drag.moved || drag.progress >= .28);
  const direction = drag.direction;
  clearDrag();
  moveTo(turned + (advance ? direction : 0));
}
for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) book.addEventListener(type, endDrag);

book.addEventListener("click", event => {
  // Pointer gestures finish on release. Native key and assistive clicks arrive here.
  const i = leafIndex(event.target);
  if (event.detail === 0 && i >= 0 && !drag) {
    stopClosing();
    moveTo(i < turned ? i : i + 1);
  }
});
book.addEventListener("keydown", event => {
  if (drag || !settings.interactive) return;
  const destination = { ArrowLeft: turned - 1, ArrowRight: turned + 1, Home: 0, End: leaves.length }[event.key];
  if (destination === undefined) return;
  event.preventDefault();
  stopClosing();
  moveTo(destination);
  leaves[Math.min(turned, leaves.length - 1)].focus({ preventScroll: true });
});
stage.addEventListener("pointerleave", event => {
  if (drag || event.pointerType !== "mouse") return;
  peeked = -1;
  render();
  if (!settings.closeOnLeave || !settings.interactive || !turned) return;
  stopClosing();
  if (reduced.matches || settings.stagger === 0) return moveTo(0);
  for (let i = turned - 1; i >= 0; i--) {
    closeTimers.push(setTimeout(() => moveTo(i), (turned - 1 - i) * settings.stagger * 1000));
  }
});
