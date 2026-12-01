const en = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = en ? "en" : "zh-CN";
document.title = en ? "Swipe to expand an icon tab" : "横滑展开标签名称";
const tabs = document.querySelector(".tabs");
tabs.setAttribute("aria-label", en ? "Profile navigation" : "个人主页导航");
const buttons = [...tabs.querySelectorAll("button")];
const line = tabs.querySelector(".indicator");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let progress = 0;
let selected = 0;
let frame;
let pointer;

const captions = buttons.map(button => {
  const name = button.dataset[en ? "en" : "zh"];
  button.setAttribute("aria-label", name);
  button.querySelector("svg").setAttribute("aria-hidden", "true");
  const caption = document.createElement("span");
  caption.className = "caption";
  caption.setAttribute("aria-hidden", "true");
  const inner = document.createElement("span");
  inner.className = "caption-inner";
  inner.textContent = name;
  if (button.hasAttribute("data-menu")) {
    const chevron = document.createElement("span");
    chevron.className = "chevron";
    inner.append(chevron);
  }
  caption.append(inner);
  button.append(caption);
  return caption;
});

function paint(value) {
  progress = Math.max(0, Math.min(buttons.length - 1, value));
  const position = reduced.matches ? Math.round(progress) : progress;
  buttons.forEach((button, index) => {
    const amount = Math.max(0, 1 - Math.abs(index - position));
    const gray = Math.round(90 + 165 * amount);
    button.style.color = `rgb(${gray},${gray},${gray})`;
    const caption = captions[index];
    caption.style.width = (caption.firstChild.offsetWidth * amount) + "px";
    caption.style.opacity = amount;
  });
  const leftTab = buttons[Math.floor(position)];
  const rightTab = buttons[Math.ceil(position)];
  const t = position % 1;
  const inset = 5;
  const left = leftTab.offsetLeft + inset + (rightTab.offsetLeft - leftTab.offsetLeft) * t * t;
  const startRight = leftTab.offsetLeft + leftTab.offsetWidth - inset;
  const endRight = rightTab.offsetLeft + rightTab.offsetWidth - inset;
  const right = startRight + (endRight - startRight) * (1 - (1 - t) ** 2);
  line.style.transform = `translateX(${left}px)`;
  line.style.width = (right - left) + "px";
}

function select(index) {
  cancelAnimationFrame(frame);
  selected = Math.min(buttons.length - 1, Math.max(0, index));
  buttons.forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === selected));
    button.tabIndex = i === selected ? 0 : -1;
  });
  const start = progress;
  if (reduced.matches || Math.abs(start - selected) < .001) return paint(selected);
  const began = performance.now();
  function animate(now) {
    const t = Math.min(1, (now - began) / 260);
    paint(start + (selected - start) * (1 - (1 - t) ** 3));
    if (t < 1) frame = requestAnimationFrame(animate);
  }
  frame = requestAnimationFrame(animate);
}

tabs.addEventListener("click", event => {
  const button = event.target.closest("button");
  if (button) select(buttons.indexOf(button));
});
tabs.addEventListener("keydown", event => {
  const next = { ArrowLeft: selected - 1, ArrowRight: selected + 1, Home: 0, End: buttons.length - 1 }[event.key];
  if (next === undefined) return;
  event.preventDefault();
  select(next);
  buttons[selected].focus();
});
tabs.addEventListener("pointerdown", event => {
  if (!event.isPrimary || event.button !== 0) return;
  cancelAnimationFrame(frame);
  pointer = { id: event.pointerId, x: event.clientX, start: progress, dragging: false };
});
tabs.addEventListener("pointermove", event => {
  if (!pointer || pointer.id !== event.pointerId) return;
  const delta = pointer.x - event.clientX;
  if (!pointer.dragging && Math.abs(delta) < 5) return;
  pointer.dragging = true;
  tabs.setPointerCapture(event.pointerId);
  paint(pointer.start + delta / (tabs.clientWidth * .46));
});
function finish(event) {
  if (!pointer || pointer.id !== event.pointerId) return;
  const dragging = pointer.dragging;
  pointer = undefined;
  if (dragging) select(Math.round(progress));
}
tabs.addEventListener("pointerup", finish);
tabs.addEventListener("pointercancel", finish);
tabs.addEventListener("pointerleave", event => {
  if (pointer && !pointer.dragging) finish(event);
});
new ResizeObserver(() => paint(progress)).observe(tabs);
select(0);
