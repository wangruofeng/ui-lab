import { spring, waapi } from "../../../demos/animejs/anime.esm.min.js";

const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, en) => english ? en : zh;
const $ = (selector) => document.querySelector(selector);
if (english) {
  document.documentElement.lang = "en";
  for (const el of document.querySelectorAll("[data-en]")) el.textContent = el.dataset.en;
  for (const el of document.querySelectorAll("[data-en-label]")) el.ariaLabel = el.dataset.enLabel;
}

// Spring records in https://animejs.com/assets/json/easings.json
const presets = {
  default: { bounce: .5, duration: 628, stiffness: 100, damping: 10, mass: 1, velocity: 0 },
  snappy: { bounce: .15, duration: 300, stiffness: 438, damping: 35, mass: 1, velocity: 0 },
  bouncy: { bounce: .4, duration: 500, stiffness: 158, damping: 15, mass: 1, velocity: 0 },
  strong: { bounce: .65, duration: 400, stiffness: 246, damping: 11, mass: 1, velocity: 0 },
};
let custom = { ...presets.default };
let params = { ...presets.bouncy };
const settings = { loopDelay: 250, fromOpacity: 1, toOpacity: 1 };
const fields = {
  bounce: [t("回弹系数", "Bounce"), -1, 1, .01],
  duration: [t("感知时长 (ms)", "Duration (ms)"), 10, 2000, 1],
  stiffness: [t("刚度", "Stiffness"), 0, 1000, .1],
  damping: [t("阻尼", "Damping"), 0, 100, .1],
  mass: [t("质量", "Mass"), 1, 10, .1],
  velocity: [t("初速度", "Velocity"), -30, 30, .1],
  loopDelay: [t("循环间隔 (ms)", "Loop delay (ms)"), 0, 1000, 10],
  fromOpacity: [t("起始不透明度", "From opacity"), 0, 1, .01],
  toOpacity: [t("结束不透明度", "To opacity"), 0, 1, .01],
};
const groups = { perceived: ["bounce", "duration"], physics: ["stiffness", "damping", "mass", "velocity"] };
const tiles = [...document.querySelectorAll("[data-prop]")];
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
const preset = $("#preset");
const mode = $("#mode");
let model = spring(params);
let selected = "y";
let format = "js";
let reversed = false;
let elapsed = 0;
let lastTick = 0;
let animationFrame = 0;
let playing = false;

function makeFields(container, names, values) {
  container.replaceChildren();
  for (const name of names) {
    const [label, min, max, step] = fields[name];
    const row = document.createElement("div");
    row.className = "field";
    row.innerHTML = `<label for="${name}">${label}</label><div class="number-field">
      <input type="range" id="${name}" min="${min}" max="${max}" step="${step}">
      <input type="number" aria-label="${label}" min="${min}" max="${max}" step="${step}"></div>`;
    const [range, number] = row.querySelectorAll("input");
    range.value = number.value = values[name];
    function update(value) {
      range.value = value;
      const normalized = Number(range.value);
      if (name in settings) {
        settings[name] = normalized;
        paint();
      } else {
        changeParameter(name, normalized);
      }
      return normalized;
    }
    range.addEventListener("input", () => { number.value = update(range.value); });
    number.addEventListener("input", () => {
      if (Number.isFinite(number.valueAsNumber) && number.validity.valid) update(number.value);
    });
    number.addEventListener("change", () => {
      number.value = Number.isFinite(number.valueAsNumber) ? update(number.value) : range.value;
    });
    container.appendChild(row);
  }
}

function drawCurve() {
  const points = [];
  // The reference graph covers 2 s between its parameter bounds and 2.6 s to its right edge.
  const end = Math.min(model.settlingDuration, 2600);
  for (let i = 0; i <= 260; i++) {
    const time = i / 260 * end;
    points.push(`${time / 20},${100 - 50 * model.ease(time / model.settlingDuration)}`);
  }
  if (end < 2600) points.push("130,50");
  $("#curve").setAttribute("d", "M" + points.join(" L"));

  const samples = Array.from({ length: 59 }, (_, i) => model.ease(i / 58));
  const min = Math.min(...samples);
  const span = Math.max(...samples) - min;
  const tick = value => `M${(value - min) * 99 / span + .5} 0v10`;
  $("#onion path").setAttribute("d", samples.map(tick).join(" "));
  $("#onion path + path").setAttribute("d", tick(0) + tick(1));

  $("#bounce-handle").style.top = (1 - params.bounce) * 50 + "%";
  $("#duration-handle").style.left = (params.duration - 10) / 1990 * 100 + "%";
  for (const name of groups.perceived) {
    const handle = $("#" + name + "-handle");
    handle.hidden = mode.value === "physics";
    handle.title = fields[name][0] + " " + params[name];
  }
}

const exportsByProp = {
  y: ["'100cqh'", "translateY(100cqh)"],
  x: ["'100cqw'", "translateX(100cqw)"],
  rotate: ["90", "rotate(90deg)"],
  scale: ["1.25", "scale(1.25)"],
};
function updateCode() {
  const [jsValue, cssValue] = exportsByProp[selected];
  let expression, example;
  if (format === "js") {
    const args = groups[mode.value].map(key => `${key}: ${model[key]}`).join(", ");
    expression = `spring({ ${args} })`;
    example = `import { animate, spring } from 'animejs';\n\nanimate('.square', {\n  ${selected}: ${jsValue},\n  ease: ${expression}\n});`;
  } else {
    expression = waapi.convertEase(model.ease);
    example = `@keyframes ${selected}-animation {\n  to { transform: ${cssValue}; }\n}\n\n.square {\n  animation: ${selected}-animation ${model.settlingDuration / 1000}s ${expression} forwards;\n}`;
  }
  $("#expression").textContent = expression;
  $("#example").textContent = example;
  $("#copy-status").textContent = "";
}

function updateModel() {
  // The physics setters also derive the perceived parameters used when switching modes.
  for (const key of groups[mode.value]) model[key] = params[key];
  for (const key of Object.keys(params)) params[key] = model[key];
  elapsed = Math.min(elapsed, model.settlingDuration);
  $("#settling").value = model.settlingDuration + " ms";
  drawCurve();
  paint();
  updateCode();
}

function changeParameter(name, value) {
  params[name] = value;
  preset.value = "custom";
  $("#reset").disabled = false;
  updateModel();
  custom = { ...params };
}

function refreshEditor() {
  updateModel();
  makeFields($("#parameters"), groups[mode.value], params);
  $("#reset").disabled = preset.value === "bouncy" && mode.value === "perceived";
}
preset.addEventListener("change", () => {
  params = { ...(preset.value === "custom" ? custom : presets[preset.value]) };
  refreshEditor();
});
mode.addEventListener("change", refreshEditor);
$("#reset").addEventListener("click", () => {
  preset.value = "bouncy";
  mode.value = "perceived";
  params = { ...presets.bouncy };
  custom = { ...presets.default };
  refreshEditor();
});

for (const name of groups.perceived) {
  const handle = $("#" + name + "-handle");
  const [, min, max, step] = fields[name];
  function setHandle(value) {
    const input = $("#" + name);
    input.value = value;
    input.dispatchEvent(new Event("input"));
  }
  handle.addEventListener("pointerdown", e => handle.setPointerCapture(e.pointerId));
  handle.addEventListener("pointermove", e => {
    if (!handle.hasPointerCapture(e.pointerId)) return;
    const rect = $(".axes").getBoundingClientRect();
    const ratio = name === "bounce" ? (rect.bottom - e.clientY) / rect.height : (e.clientX - rect.left) / rect.width;
    setHandle(min + ratio * (max - min));
  });
  handle.addEventListener("keydown", e => {
    const delta = { ArrowUp: step, ArrowRight: step, ArrowDown: -step, ArrowLeft: -step }[e.key];
    if (delta === undefined) return;
    e.preventDefault();
    setHandle(params[name] + delta);
  });
}

function paint() {
  const time = Math.min(elapsed / model.settlingDuration, 1);
  const progress = reversed ? 1 - model.ease(time) : model.ease(time);
  const transforms = {
    y: `translateY(${100 * progress}cqh)`,
    x: `translateX(${100 * progress}cqw)`,
    rotate: `rotate(${90 * progress}deg)`,
    scale: `scale(${1 + .25 * progress})`,
  };
  for (const tile of tiles) {
    const square = tile.querySelector("b");
    square.style.transform = transforms[tile.dataset.prop];
    square.style.opacity = settings.fromOpacity + (settings.toOpacity - settings.fromOpacity) * progress;
  }
}
function tick(now) {
  elapsed += now - lastTick;
  lastTick = now;
  if (elapsed >= model.settlingDuration + settings.loopDelay) {
    reversed = !reversed;
    elapsed = 0;
  }
  paint();
  animationFrame = requestAnimationFrame(tick);
}
function setPlaying(value) {
  playing = value;
  cancelAnimationFrame(animationFrame);
  lastTick = performance.now();
  if (playing) animationFrame = requestAnimationFrame(tick);
  $("#play").textContent = playing ? t("暂停", "Pause") : t("播放", "Play");
}
function restart(backward) {
  reversed = backward;
  elapsed = 0;
  paint();
  setPlaying(true);
}
$("#play").addEventListener("click", () => setPlaying(!playing));
$("#forward").addEventListener("click", () => restart(false));
$("#backward").addEventListener("click", () => restart(true));
reducedMotion.addEventListener("change", () => { if (reducedMotion.matches) setPlaying(false); });

for (const tile of tiles) tile.addEventListener("click", () => {
  if (selected === tile.dataset.prop) restart(!reversed);
  selected = tile.dataset.prop;
  for (const other of tiles) other.setAttribute("aria-pressed", String(tile === other));
  updateCode();
});
for (const button of document.querySelectorAll("[data-format]")) button.addEventListener("click", () => {
  format = button.dataset.format;
  for (const other of document.querySelectorAll("[data-format]")) other.setAttribute("aria-pressed", String(button === other));
  updateCode();
});
for (const button of document.querySelectorAll("[data-copy]")) button.addEventListener("click", async () => {
  const code = document.getElementById(button.dataset.copy);
  try {
    await navigator.clipboard.writeText(code.textContent);
    $("#copy-status").textContent = t("已复制", "Copied");
  } catch {
    const selection = getSelection();
    selection.selectAllChildren(code);
    $("#copy-status").textContent = t("已选中，请手动复制。", "Selected. Copy the text manually.");
  }
});

makeFields($("#settings"), Object.keys(settings), settings);
refreshEditor();
setPlaying(!reducedMotion.matches);
