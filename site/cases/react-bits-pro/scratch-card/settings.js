import { t } from "../demo-locale.js";

const finishes = { silver: "#c3c6cd", gold: "#c6a15b", holographic: "#c8bde4", graphite: "#3a3d43" };
const defaults = {
  preset: "Coupon", finish: "silver", theme: "auto", reveal: "crumble",
  title: "40% off", code: "SPRING40", label: "Scratch to reveal",
  foil: finishes.silver, card: "#17171a", ink: "#f3f3f5",
  brush: 22, threshold: .6, radius: 18, width: 360, height: 224,
  flakes: true, shimmer: true, hover: false, autoReset: false, intro: true,
};
const presets = {
  Coupon: {},
  "Gift Card": { finish: "gold", title: "$50", code: "GIFT50", brush: 26, radius: 22 },
  Invite: { finish: "graphite", title: "You're in", code: "RB-7Q2K", brush: 18, radius: 14 },
  Ticket: { title: "Row F, seat 12", code: "GATE 3", brush: 14, radius: 10 },
};

export const settings = { ...defaults };

export function setupControls(change) {
  const fields = [
    ["preset", "预设", "Preset", Object.keys(presets)],
    ["finish", "金属材质", "Finish", Object.keys(finishes)],
    ["theme", "主题", "Theme", ["auto", "light", "dark"]],
    ["reveal", "揭晓方式", "Reveal", ["crumble", "fade"]],
    ["title", "标题", "Title", "text"], ["code", "优惠码", "Code", "text"], ["label", "涂层文字", "Label", "text"],
    ["foil", "箔面颜色", "Foil", "color"], ["card", "卡片颜色", "Card", "color"], ["ink", "文字颜色", "Ink", "color"],
    ["brush", "刮擦半径", "Brush", "range", 6, 60, 1], ["threshold", "揭晓阈值", "Threshold", "range", .1, 1, .01],
    ["radius", "圆角", "Radius", "range", 0, 48, 1], ["width", "宽度", "Width", "range", 220, 560, 1],
    ["height", "高度", "Height", "range", 140, 360, 1],
    ["flakes", "刮擦碎屑", "Flakes", "checkbox"], ["shimmer", "箔面扫光", "Shimmer", "checkbox"],
    ["hover", "悬停刮开", "Hover to scratch", "checkbox"], ["autoReset", "自动重置", "Auto reset", "checkbox"],
    ["intro", "入场动画", "Intro", "checkbox"],
  ];
  const names = { Coupon: "优惠券", "Gift Card": "礼品卡", Invite: "邀请函", Ticket: "入场券", silver: "银箔", gold: "金箔", holographic: "全息箔", graphite: "石墨", auto: "自动", light: "浅色", dark: "深色", crumble: "碎裂", fade: "淡出" };
  const form = document.querySelector("form");
  for (const [name, zh, en, type, min, max, step] of fields) {
    const label = document.createElement("label");
    label.textContent = t(zh, en);
    label.htmlFor = name;
    if (Array.isArray(type)) {
      const select = document.createElement("select");
      select.name = select.id = name;
      for (const key of type) select.add(new Option(t(names[key], key[0].toUpperCase() + key.slice(1)), key));
      const wrapper = document.createElement("span");
      wrapper.className = "select-control";
      wrapper.append(select);
      label.append(wrapper);
    } else {
      const input = document.createElement("input");
      input.name = input.id = name;
      input.type = type;
      if (type === "range") {
        Object.assign(input, { min, max, step });
        const output = document.createElement("output");
        output.htmlFor.add(name);
        label.append(output);
      }
      label.append(input);
    }
    form.insertBefore(label, form.lastElementChild);
  }
  function sync() {
    for (const [name] of fields) {
      const input = form.elements.namedItem(name);
      if (input.type === "checkbox") input.checked = settings[name];
      else input.value = settings[name];
      if (input.type === "range") input.previousElementSibling.value = name === "threshold" ? settings[name].toFixed(2) : settings[name] + "px";
    }
  }
  form.addEventListener("input", ({ target }) => {
    const { name, type, value } = target;
    if (name === "preset") Object.assign(settings, defaults, presets[value], { preset: value });
    else settings[name] = type === "checkbox" ? target.checked : type === "range" ? target.valueAsNumber : value;
    if (name === "preset" || name === "finish") settings.foil = finishes[settings.finish];
    if (name === "theme") {
      settings.card = value === "light" ? "#ffffff" : defaults.card;
      settings.ink = value === "light" ? "#151518" : defaults.ink;
    }
    sync();
    change(name);
  });
  form.addEventListener("reset", event => {
    event.preventDefault();
    Object.assign(settings, defaults);
    sync();
    change("preset");
  });
  sync();
}
