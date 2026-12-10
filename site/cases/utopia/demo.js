import { renderSelectControl } from "../../app/select-control.js";
// Classroom reconstruction of Utopia's fluid type scale, using linear interpolation
// between modular scales. All implementation and specimen copy are original.
const en = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, english) => en ? english : zh;
document.documentElement.lang = en ? "en" : "zh-CN";
document.title = t("Utopia · 流式字号", "Utopia · Fluid type scale");
const root = document.getElementById("calculator");

function endpoint(id, title, width, size, ratio) {
  const options = [1.067, 1.125, 1.2, 1.25, 1.333, 1.414, 1.5, 1.618, 2]
    .map(value => `<option ${value === ratio ? "selected" : ""}>${value}</option>`).join("");
  return `<fieldset><legend>${title}</legend><div class="fields">
    <label>${t("宽度 (px)", "Width (px)")}<input id="${id}Width" type="number" min="1" max="10000" value="${width}" required></label>
    <label>${t("字号 (px)", "Size (px)")}<input id="${id}Size" type="number" min="1" max="100" step="any" value="${size}" required></label>
    <label>${t("比例", "Scale")}${renderSelectControl(`<select id="${id}Ratio">${options}</select>`)}</label>
  </div></fieldset>`;
}

root.innerHTML = `<div class="endpoints">
  ${endpoint("min", t("最小视口", "Minimum viewport"), 360, 18, 1.2)}
  ${endpoint("max", t("最大视口", "Maximum viewport"), 1240, 20, 1.25)}
  </div><p class="error" role="status" hidden></p>
  <div class="preview-width"><label for="width">${t("预览宽度 (px)", "Preview width (px)")}</label>
  <input id="slider" type="range" min="360" max="1240" value="800" aria-label="${t("调节预览宽度", "Adjust preview width")}">
  <input id="width" type="number" min="360" max="1240" value="800" required></div>
  <div class="panel"><div class="samples"><p>${t("山间手记", "Mountain notes")}</p>
  <p>${t("晨雾散去，山脊的轮廓逐渐清晰。", "As the mist lifts, the ridgeline comes into view.")}</p></div>
  <div class="view-switch"><label><input type="radio" name="view" value="table" checked>${t("数值表", "Table")}</label>
  <label><input type="radio" name="view" value="graph">${t("变化图", "Graph")}</label></div>
  <div class="scale-graph" hidden><svg viewBox="0 0 430 180" role="img" aria-label="${t("各级字号随视口宽度的变化", "Type sizes across viewport widths")}"></svg></div>
  <table aria-label="${t("各级字号，单位像素", "Type scale in pixels")}"><thead></thead><tbody></tbody></table></div>`;

const field = id => document.getElementById(id);
const slider = field("slider");
const preview = field("width");
const samples = root.querySelector(".samples").children;
const error = root.querySelector(".error");

function update(event) {
  const min = field("minWidth").valueAsNumber;
  const max = field("maxWidth").valueAsNumber;
  const endpointsValid = [...root.querySelectorAll("fieldset input")].every(input => input.validity.valid) && min < max;
  if (endpointsValid) {
    slider.min = preview.min = min;
    slider.max = preview.max = max;
    if (event?.target === slider) preview.value = slider.value;
    else if (event?.target !== preview) preview.value = Math.min(max, Math.max(min, preview.valueAsNumber || min));
  }
  const valid = endpointsValid && preview.validity.valid;
  error.hidden = valid;
  error.textContent = valid ? "" : endpointsValid
    ? t(`请输入 ${min} 至 ${max} 之间的整数宽度。`, `Enter a whole width from ${min} to ${max}.`)
    : t("请检查两端参数，最大宽度须大于最小宽度。", "Check the endpoints. Maximum width must exceed minimum width.");
  root.querySelector(".panel").hidden = !valid;
  if (!valid) return;

  slider.value = preview.value;
  const progress = (preview.valueAsNumber - min) / (max - min);
  root.querySelector("thead").innerHTML = `<tr><th>${t("层级", "Step")}</th><th>${min} px</th><th>${preview.value} px</th><th>${max} px</th></tr>`;
  const rows = [];
  const levels = [];
  for (let step = 5; step >= -2; step--) {
    const small = field("minSize").valueAsNumber * Number(field("minRatio").value) ** step;
    const large = field("maxSize").valueAsNumber * Number(field("maxRatio").value) ** step;
    const current = small + (large - small) * progress;
    levels.push({step, small, large, current});
    if (step === 3) samples[0].style.fontSize = current + "px";
    if (step === 0) samples[1].style.fontSize = current + "px";
    rows.push(`<tr><th scope="row">${step}</th><td>${small.toFixed(2)}</td><td>${current.toFixed(2)}</td><td>${large.toFixed(2)}</td></tr>`);
  }
  root.querySelector("tbody").innerHTML = rows.join("");
  const graph = root.querySelector(".scale-graph");
  const showGraph = root.querySelector('[name="view"]:checked').value === "graph";
  graph.hidden = !showGraph;
  root.querySelector("table").hidden = showGraph;
  if (showGraph) {
    const maxSize = Math.max(...levels.flatMap(level => [level.small, level.large]));
    const y = size => 145 - 130 * size / maxSize;
    const x = 18 + 390 * progress;
    graph.firstElementChild.innerHTML = `<line class="cursor" x1="${x}" x2="${x}" y1="6" y2="148"/>` +
      levels.map(({step, small, large, current}) =>
        `<g><title>${t("层级", "Step")} ${step}: ${current.toFixed(2)} px</title>
        <line x1="18" x2="408" y1="${y(small)}" y2="${y(large)}"/>
        <circle cx="${x}" cy="${y(current)}" r="2.7"/></g>`).join("") +
      `<text x="18" y="170">${min} px</text><text x="408" y="170" text-anchor="end">${max} px</text>`;
  }
}
root.addEventListener("input", update);
update();
