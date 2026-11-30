import { t } from "../demo-locale.js";

const sliders = [
  ["width", "书页宽度", "Page width", 100, 400, 220, 1, "px"],
  ["height", "书页高度", "Page height", 140, 520, 320, 1, "px"],
  ["radius", "书页圆角", "Page radius", 0, 40, 4, 1, "px"],
  ["perspective", "透视距离", "Perspective", 400, 3000, 1200, 10, "px"],
  ["shift", "书脊位移", "Spine shift", 0, 260, 110, 1, "px"],
  ["angle", "翻页角度", "Turn angle", 90, 200, 180, 1, "°"],
  ["peek", "悬停预翻角度", "Peek angle", 0, 40, 10, 1, "°"],
  ["duration", "翻页时长", "Duration", .15, 2, .55, .01, "s"],
  ["stagger", "合页间隔", "Stagger", 0, .4, .08, .01, "s"],
  ["shadow", "阴影强度", "Shadow", 0, 1, .3, .01, ""],
];

export function setupControls(change) {
  const form = document.querySelector("form");
  const group = document.createDocumentFragment();
  for (const [name, zh, en, min, max, value, step, unit] of sliders) {
    const label = document.createElement("label");
    const output = document.createElement("output");
    const input = document.createElement("input");
    Object.assign(input, { type: "range", id: name, name, min, max, step, defaultValue: String(value) });
    output.htmlFor.add(name);
    output.dataset.unit = unit;
    label.append(t(zh, en), output, input);
    group.append(label);
  }
  form.prepend(group);
  function apply(reset) {
    const settings = {};
    for (const field of form.elements) {
      if (!field.name) continue;
      settings[field.name] = field.type === "range" ? field.valueAsNumber :
        field.type === "checkbox" ? field.checked : field.value;
    }
    for (const output of form.querySelectorAll("output")) {
      const name = output.htmlFor.value;
      output.value = settings[name] + output.dataset.unit;
    }
    change(settings, reset);
  }
  form.addEventListener("input", () => apply(false));
  form.addEventListener("reset", () => queueMicrotask(() => apply(true)));
  apply(true);
}
