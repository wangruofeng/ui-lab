import { t } from "../demo-locale.js";

const items = [
  [t("山谷小径", "Valley trail"), t("沿低坡穿过开阔的山谷。", "Follow the low slopes through an open valley."), "source-art/carousel/valley-trail.webp"],
  [t("河畔营地", "Riverside camp"), t("在河流转弯处停留。", "Pause where the river bends."), "source-art/carousel/riverside-camp.webp"],
  [t("高地环线", "Highland loop"), t("绕过高地开阔处再折返。", "Loop around the exposed highland."), "source-art/carousel/highland-loop.webp"],
  [t("远山山脊", "Mountain ridge"), t("沿山脊看远处连绵的峰线。", "Follow the ridge and look across the distant peaks."), "mountains.jpg"],
];
const routes = document.querySelector("#routes");
const image = document.querySelector("#image");
const caption = document.querySelector("#caption");
const horizontal = matchMedia("(max-width: 620px)");
let active = 0;
let drag;
let draggedAt = -Infinity;
let wheelAt = -Infinity;

const buttons = items.map(([title], index) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = title;
  button.addEventListener("click", () => {
    if (performance.now() - draggedAt > 180) show(index);
  });
  routes.append(button);
  return button;
});

function show(index) {
  active = (index + items.length) % items.length;
  const [title, description, source] = items[active];
  image.alt = title;
  image.src = `../../../assets/${source}`;
  caption.textContent = description;
  buttons.forEach((button, position) => {
    const slot = (position - active + 6) % items.length - 2;
    button.setAttribute("aria-current", String(position === active));
    button.style.setProperty("--offset", `${slot * 60}px`);
    button.style.setProperty("--across", `${slot * Math.min(124, routes.clientWidth * .28)}px`);
    button.style.setProperty("--bend", `${slot * slot * 10}px`);
    button.style.setProperty("--angle", `${slot * (horizontal.matches ? 12 : 13)}deg`);
    button.style.setProperty("--fade", String([1, .79, .60][Math.abs(slot)]));
    button.hidden = horizontal.matches && slot === -2;
  });
}

document.querySelector("#previous").onclick = () => show(active - 1);
document.querySelector("#next").onclick = () => show(active + 1);
routes.addEventListener("keydown", event => {
  const steps = horizontal.matches ? { ArrowLeft: -1, ArrowRight: 1 } : { ArrowUp: -1, ArrowDown: 1 };
  const step = steps[event.key];
  if (!step) return;
  event.preventDefault();
  show(active + step);
  buttons[active].focus();
});
routes.addEventListener("wheel", event => {
  if (horizontal.matches && Math.abs(event.deltaX) < Math.abs(event.deltaY)) return;
  const delta = horizontal.matches ? event.deltaX : event.deltaY;
  if (!delta) return;
  event.preventDefault();
  const now = performance.now();
  if (now - wheelAt < 175) return;
  wheelAt = now;
  show(active + Math.sign(delta));
}, { passive: false });

const coordinate = event => horizontal.matches ? event.clientX : event.clientY;
routes.addEventListener("pointerdown", event => {
  if (event.isPrimary && event.button === 0) drag = { id: event.pointerId, start: coordinate(event) };
});
routes.addEventListener("pointermove", event => {
  if (drag?.id !== event.pointerId || Math.abs(coordinate(event) - drag.start) < 34) return;
  routes.setPointerCapture(event.pointerId);
  show(active + Math.sign(drag.start - coordinate(event)));
  drag.start = coordinate(event);
  draggedAt = performance.now();
});
for (const type of ["pointerup", "pointercancel", "lostpointercapture", "pointerleave"]) {
  routes.addEventListener(type, () => { drag = undefined; });
}
new ResizeObserver(() => show(active)).observe(routes);
show(0);
