import { t } from "../demo-locale.js";

const presets = {
  Arc: {},
  Dial: { curve: .95, spacing: 64, visible: 4, aspect: .72, radius: 22 },
  Editorial: { curve: 0, side: "right", transition: "fade", spacing: 64, fontSize: 34, weight: 500, aspect: 1, radius: 6 },
  Index: { side: "none", curve: .35, spacing: 86, fontSize: 46 },
  Ticker: { orientation: "horizontal", curve: .45, aspect: 1.2, fontSize: 32 },
};
const selectors = [
  ["preset", "预设", "Preset", Object.keys(presets).map(name => [name, name, name])],
  ["orientation", "方向", "Orientation", [["auto","自动","Auto"], ["vertical","纵向","Vertical"], ["horizontal","横向","Horizontal"]]],
  ["side", "图片位置", "Image side", [["left","左侧","Left"], ["right","右侧","Right"], ["none","隐藏","None"]]],
  ["transition", "图片过渡", "Transition", [["blur","模糊","Blur"], ["fade","淡化","Fade"], ["slide","滑动","Slide"]]],
];
const sliders = [
  ["curve","弯曲程度","Curve",.5,0,1,.01], ["spacing","标题间距","Spacing",76,32,160,1],
  ["visible","两侧可见数","Visible",3,1,8,1], ["fade","边缘淡化","Fade",.35,0,1,.01],
  ["shrink","边缘缩小","Shrink",.1,0,1,.01], ["blur","标题模糊","Title blur",0,0,12,.1],
  ["fontSize","字号","Font size",30,14,72,1], ["weight","字重","Font weight",600,300,800,100],
  ["interval","播放间隔（秒）","Interval (s)",3.5,1,10,.1], ["smoothing","吸附时长（秒）","Smoothing (s)",.45,.1,1.5,.05],
  ["inertia","拖动惯性","Inertia",.6,0,1,.01], ["width","图片宽度","Image width",340,160,560,1],
  ["aspect","图片宽高比","Image aspect",.78,.5,1.6,.01], ["radius","图片圆角","Image radius",14,0,48,1],
  ["gap","图文间距","Gap",64,0,160,1], ["imageBlur","图片模糊","Image blur",18,0,40,1],
];
const toggles = [
  ["indicator","选中箭头","Indicator"], ["subtitles","作者署名","Subtitles"], ["autoplay","自动播放","Autoplay"],
  ["pauseOnHover","悬停暂停","Pause on hover"], ["loop","循环","Loop"], ["wheel","滚轮切换","Wheel"], ["draggable","拖动","Draggable"],
];

export function setupControls(onChange) {
  const form = document.querySelector("form");
  const fields = {};
  const defaults = {};
  const settings = {};
  const outputs = {};
  function add(key, zh, en, input, value) {
    const label = document.createElement("label");
    input.id = `setting-${key}`;
    label.htmlFor = input.id;
    label.textContent = t(zh, en);
    if (input.type === "range") {
      outputs[key] = document.createElement("output");
      outputs[key].htmlFor.add(input.id);
      label.append(outputs[key]);
    }
    if (input.tagName === "SELECT") {
      const wrapper = document.createElement("span");
      wrapper.className = "select-control";
      wrapper.append(input);
      label.append(wrapper);
    } else label.append(input);
    form.insertBefore(label, form.lastElementChild);
    input.name = key;
    fields[key] = input;
    defaults[key] = value;
  }
  for (const [key, zh, en, options] of selectors) {
    const select = document.createElement("select");
    for (const [value, cn, english] of options) select.add(new Option(t(cn, english), value));
    add(key, zh, en, select, options[0][0]);
  }
  for (const [key, zh, en, value] of [["text","文字","Text","#737373"],["active","选中标题","Active","#b19eef"],["background","背景","Background","#0a0a0a"]]) {
    const input = document.createElement("input");
    input.type = "color";
    add(key, zh, en, input, value);
  }
  for (const [key, zh, en, initial, min, max, step] of sliders) {
    const input = document.createElement("input");
    Object.assign(input, { type: "range", min, max, step });
    add(key, zh, en, input, initial);
  }
  for (const [key, zh, en] of toggles) {
    const input = document.createElement("input");
    input.type = "checkbox";
    add(key, zh, en, input, true);
  }
  function applyPreset(preset) {
    Object.assign(settings, defaults, presets[preset], { preset });
    for (const [key, input] of Object.entries(fields)) {
      if (input.type === "checkbox") input.checked = settings[key];
      else input.value = settings[key];
      if (outputs[key]) outputs[key].value = input.value;
    }
  }
  form.oninput = ({ target }) => {
    if (target.name === "preset") applyPreset(target.value);
    else {
      settings[target.name] = target.type === "checkbox" ? target.checked : target.type === "range" ? target.valueAsNumber : target.value;
      if (outputs[target.name]) outputs[target.name].value = target.value;
    }
    onChange();
  };
  form.onreset = event => {
    event.preventDefault();
    applyPreset("Arc");
    onChange(true);
  };
  applyPreset("Arc");
  return settings;
}
