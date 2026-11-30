import { t } from "../demo-locale.js";

const stage = document.querySelector(".stage");
const preview = stage.querySelector(".preview");
const form = document.querySelector("form");
const controls = form.querySelector(".controls");
const images = [...preview.querySelectorAll("img")];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");

function addControl(name, zh, en, input) {
  const label = document.createElement("label");
  label.textContent = t(zh, en);
  input.name = name;
  if (input.tagName === "SELECT") {
    const wrapper = document.createElement("span");
    wrapper.className = "select-control";
    wrapper.append(input);
    label.append(wrapper);
  } else {
    if (input.type === "range") {
      label.className = "slider";
      const output = document.createElement("output");
      input.id = name;
      output.htmlFor.add(name);
      label.htmlFor = name;
      label.append(output);
    }
    label.append(input);
  }
  controls.append(label);
}

function addMenu(name, zh, en, options, initial) {
  const select = document.createElement("select");
  for (const [value, cn, english] of options) {
    select.add(new Option(t(cn, english), value, value === initial, value === initial));
  }
  addControl(name, zh, en, select);
}

addMenu("position", "图片位置", "Image position", [
  ["above", "上方", "Above"], ["below", "下方", "Below"],
  ["left", "左侧", "Left"], ["right", "右侧", "Right"],
], "above");

function addSlider(name, zh, en, min, max, step, initial, unit) {
  const input = document.createElement("input");
  Object.assign(input, { type: "range", min, max, step, defaultValue: initial });
  input.dataset.unit = unit;
  addControl(name, zh, en, input);
}

addSlider("enter", "入场时间", "Enter speed", .05, .8, .05, .2, "s");
addSlider("exit", "退场时间", "Exit speed", .05, .8, .05, .15, "s");
addSlider("rotation", "最大倾角", "Max rotation", 0, 30, 1, 12, "°");
addSlider("offset", "最大偏移", "Max offset", 0, 40, 1, 15, "px");
addSlider("width", "图片宽度", "Image width", 100, 400, 10, 200, "px");
addSlider("height", "图片高度", "Image height", 100, 400, 10, 200, "px");
addMenu("radius", "圆角", "Border radius", [
  ["0", "无", "None"], ["4px", "小", "Small"], ["12px", "中", "Medium"],
  ["24px", "大", "Large"], ["999px", "全圆", "Full"],
], "12px");
const shadow = document.createElement("input");
shadow.type = "checkbox";
shadow.defaultChecked = true;
addControl("shadow", "显示阴影", "Show shadow", shadow);
addSlider("padding", "触发区内边距", "Target padding", 0, 20, 1, 4, "px");

const fields = form.elements;
let active = null;
let hovered = null;
let pointer = null;
let pinned = null;

function positionPreview() {
  if (!active) return;
  const stageRect = stage.getBoundingClientRect();
  const rect = active.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height / 2;
  const point = active === hovered && !reducedMotion.matches ? pointer : null;
  const dx = point ? (point.x - centerX) / (rect.width / 2) : 0;
  const dy = point ? (point.y - centerY) / (rect.height / 2) : 0;
  const width = preview.offsetWidth;
  const height = preview.offsetHeight;
  const side = fields.position.value;
  const gap = 24;
  let x = (point?.x ?? centerX) - stageRect.left + dx * fields.offset.value - width / 2;
  let y = (point?.y ?? centerY) - stageRect.top + dy * fields.offset.value - height / 2;
  if (side === "above") y -= height / 2 + gap;
  if (side === "below") y += height / 2 + gap;
  if (side === "left") x -= width / 2 + gap;
  if (side === "right") x += width / 2 + gap;
  // Keep side previews reachable even when the embedded stage is narrow.
  x = Math.max(0, Math.min(x, stage.clientWidth - width));
  y = Math.max(0, Math.min(y, stage.clientHeight - height));
  preview.style.transform = `translate(${x}px, ${y}px) rotate(${dx * fields.rotation.value}deg)`;
}

function show(target) {
  const entering = !active && target;
  active = target;
  if (entering) preview.style.transition = "none";
  positionPreview();
  if (entering) {
    preview.getBoundingClientRect();
    preview.style.removeProperty("transition");
  }
  for (const image of images) image.classList.toggle("active", image.dataset.logo === target?.dataset.logo);
}

function refresh() {
  const focus = stage.querySelector("button:focus-visible");
  show(hovered || pinned || focus);
}

for (const button of stage.querySelectorAll("button")) {
  button.onpointerenter = event => {
    if (event.pointerType === "touch") return;
    hovered = button;
    pointer = null;
    refresh();
  };
  button.onpointermove = event => {
    if (event.pointerType === "touch" || hovered !== button) return;
    pointer = { x: event.clientX, y: event.clientY };
    positionPreview();
  };
  button.onpointerleave = () => {
    hovered = null;
    pointer = null;
    refresh();
  };
  button.onfocus = refresh;
  button.onblur = () => { pinned = null; refresh(); };
  button.onclick = event => {
    if (event.pointerType === "touch" || !hovered) {
      pinned = button;
      refresh();
    }
  };
}
document.addEventListener("pointerdown", event => {
  if (!event.target.closest(".stage button")) { pinned = null; show(null); }
});
document.addEventListener("keydown", event => {
  if (event.key === "Escape") { pinned = hovered = null; show(null); }
});

function applySettings() {
  for (const input of form.querySelectorAll("input[type=range]")) {
    const value = input.dataset.unit === "s" ? input.valueAsNumber.toFixed(2) : input.value;
    const label = input.closest("label");
    const fraction = (input.valueAsNumber - Number(input.min)) / (input.max - input.min);
    label.style.setProperty("--fill", fraction * 100 + "%");
    label.querySelector("output").value = value + input.dataset.unit;
  }
  stage.style.setProperty("--hit-area", fields.padding.value + "px");
  preview.style.setProperty("--image-width", fields.width.value + "px");
  preview.style.setProperty("--image-height", fields.height.value + "px");
  preview.style.setProperty("--radius", fields.radius.value);
  preview.style.setProperty("--enter", fields.enter.value + "s");
  preview.style.setProperty("--exit", fields.exit.value + "s");
  preview.classList.toggle("shadow", fields.shadow.checked);
  positionPreview();
}
form.addEventListener("input", applySettings);
form.addEventListener("reset", () => queueMicrotask(applySettings));
new ResizeObserver(positionPreview).observe(stage);
reducedMotion.addEventListener("change", positionPreview);
applySettings();
