import { t } from "../demo-locale.js";

const presets = {
  stream: {},
  ring: { count: 11, size: .17, spacing: 1.3, turn: 0, spin: 1, twist: .18, rock: 0, ripple: .18, drift: 0, depth: 0, tilt: 0 },
  helix: { count: 20, size: .16, turn: 0, rock: 0, tilt: 0, glass: "#0b5fff", light: "#7df9ff" },
  wave: { count: 7, size: .26, spacing: 1.12, turn: 0, spin: 1, twist: .12, rock: 0, ripple: .14, tilt: 0, light: "#b19eef" },
  grid: { count: 15, size: .24, spacing: 1.2, turn: 0, spin: 1, twist: .12, rock: 0, ripple: .12, tilt: 0, glass: "#6b7280", light: "#ffffff" },
  vortex: { count: 18, size: .20, spacing: 1.2, rock: 40, ripple: .2, glass: "#ff3d00", light: "#ffd08a" },
  float: { count: 8, size: .24, turn: 0, spin: 1, twist: .62, rock: 0, tilt: 0, glass: "#ff2e7e", light: "#ffc2e0" },
};
const patterns = ["队列", "圆环", "螺旋", "波浪", "网格", "漩涡", "浮动"];
const ranges = [
  ["count","数量","Count",10,1,40,1], ["size","直径","Size",.36,.06,.6,.01],
  ["thickness","厚度","Thickness",.22,.06,.5,.01], ["bevel","倒角","Bevel",.16,.02,.6,.01],
  ["spacing","间距","Spacing",1,.5,3,.01], ["speed","速度","Speed",1,-3,3,.05],
  ["turn","初始转角","Turn",90,0,180,1], ["spin","半转圈数","Spin",0,-3,3,1],
  ["twist","逐枚扭转","Twist",0,0,1,.01], ["rock","摆幅","Rock",42,0,90,1],
  ["ripple","翻转相位差","Ripple",.22,0,1,.01], ["drift","行进步数","Drift",1,-3,3,1],
  ["sway","轨迹摆幅","Sway",1,0,3,.01], ["depth","纵深","Depth",1,0,3,.01],
  ["tilt","侧倾","Tilt",12,-60,60,1], ["angle","平面旋转","Angle",0,-180,180,1],
  ["pitch","俯仰","Pitch",0,-70,70,1], ["yaw","偏航","Yaw",0,-70,70,1],
  ["centerX","水平中心","Center X",0,-1,1,.01], ["centerY","垂直中心","Center Y",0,-1,1,.01],
  ["ior","折射率","IOR",1.45,1.1,2.2,.01], ["dispersion","色散","Dispersion",.5,0,4,.01],
  ["density","着色浓度","Density",.4,0,3,.01], ["frost","磨砂","Frost",.2,0,1,.01],
  ["glow","光晕","Glow",1,0,3,.01], ["intensity","光照强度","Intensity",1,.2,3,.01],
  ["lightAngle","灯光角度","Light angle",0,-180,180,1], ["flick","扫过翻转","Flick",1,0,3,.05],
  ["pulse","点击波纹","Pulse",1,0,3,.05], ["parallax","视差","Parallax",.5,0,2,.01],
  ["quality","渲染精度","Quality",1,.25,1,.05],
];

export function createSettings(form, update) {
  const defaults = { preset: "stream", pattern: "stream" };
  const values = {};
  const outputs = {};
  function add(key, caption, element) {
    const label = document.createElement("label");
    element.id = element.name = key;
    label.htmlFor = key;
    label.append(caption);
    if (element.tagName === "SELECT") {
      const wrapper = document.createElement("span");
      wrapper.className = "select-control";
      wrapper.append(element);
      label.append(wrapper);
    } else label.append(element);
    form.insertBefore(label, form.lastElementChild);
    return label;
  }
  for (const key of ["preset","pattern"]) {
    const select = document.createElement("select");
    Object.keys(presets).forEach((name, i) => select.add(new Option(t(patterns[i], name[0].toUpperCase() + name.slice(1)), name)));
    add(key, key === "preset" ? t("预设","Preset") : t("排列","Pattern"), select);
  }
  for (const [key, zh, en, value] of [["glass","玻璃色","Glass color","#5227ff"],["light","高光色","Light color","#ff9ffc"],["background","背景色","Background","#0a0a0a"]]) {
    const input = document.createElement("input");
    input.type = "color";
    defaults[key] = value;
    add(key, t(zh,en), input);
  }
  for (const [key, zh, en, value, min, max, step] of ranges) {
    const input = document.createElement("input");
    Object.assign(input, { type: "range", min, max, step });
    defaults[key] = value;
    const label = add(key, t(zh,en), input);
    outputs[key] = label.appendChild(document.createElement("output"));
    outputs[key].htmlFor.add(key);
  }
  const interactive = document.createElement("input");
  interactive.type = "checkbox";
  defaults.interactive = true;
  add("interactive", t("指针交互","Interactive"), interactive);

  function preset(name) {
    Object.assign(values, defaults, presets[name], { preset: name, pattern: name });
    for (const [key, value] of Object.entries(values)) {
      const input = form.elements.namedItem(key);
      if (input.type === "checkbox") input.checked = value;
      else input.value = value;
      if (outputs[key]) outputs[key].value = input.value;
    }
  }
  form.onreset = event => { event.preventDefault(); preset("stream"); update("reset"); };
  form.oninput = ({ target }) => {
    if (target.name === "preset") preset(target.value);
    else if (target.type === "range") {
      values[target.name] = target.valueAsNumber;
      outputs[target.name].value = target.value;
    } else values[target.name] = target.type === "checkbox" ? target.checked : target.value;
    update(target.name);
  };
  preset("stream");
  return values;
}
