// Independent exercises based on Utopia's Space, Grid and Clamp calculators.
const root = document.querySelector("#calculator");
const en = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, english) => en ? english : zh;
document.documentElement.lang = en ? "en" : "zh-CN";
const tool = root.dataset.tool;
const space = tool === "space", grid = tool === "grid";
const number = (key, label, value, min = 1, max = 5000) =>
  `<label>${label}<input name="${key}" type="number" value="${value}" required min="${min}" max="${max}"></label>`;
const options = grid
  ? number("columns", t("列数", "Columns"), 12, 1, 24) + number("column", t("最宽单列", "Column limit"), 60, 8, 320)
  : space ? number("multiplier", t("大间距倍数", "Large multiplier"), 2, 1, 8)
    : `<label><input type="checkbox" name="container">${t("相对容器", "Container units")}</label>
       <label><input type="checkbox" name="rem" checked>${t("使用 rem", "Use rem")}</label>`;
function endpoint(key, label, width, value) {
  const title = space ? t("基础间距", "Base space") : grid ? t("栏间距", "Gutter") : t("长度", "Length");
  return `<fieldset><legend>${label}</legend><div class="fields">
    ${number(key + "Width", t("宽度", "Width"), width, 1, 20000)}
    ${number(key, title, value, space ? 1 : 0)}
  </div></fieldset>`;
}

root.innerHTML = `<div class="endpoints">
  ${endpoint("start", t("最小视口 · px", "Min viewport · px"), 360, 18)}
  ${endpoint("end", t("最大视口 · px", "Max viewport · px"), 1240, space ? 20 : 40)}
  </div>
  <div class="options">${options}</div>
  <div class="preview-width"><label for="width">${t("预览宽度", "Preview width")}</label>
    <input type="range" min="360" max="1240" id="width" value="800"><output for="width"></output>
  </div>
  <p role="status" class="error" hidden></p>
  <div class="panel"><div class="preview"></div><pre></pre></div>`;
const input = name => root.querySelector(`[name="${name}"]`);
const value = name => input(name).valueAsNumber;
const slider = root.querySelector("#width");
const error = root.querySelector(".error");
const preview = root.querySelector(".preview");
const format = x => Number(x.toFixed(4));
function update() {
  const min = value("startWidth"), max = value("endWidth");
  const valid = min < max && !root.querySelector(":invalid");
  error.hidden = valid;
  root.querySelector(".panel").hidden = !valid;
  if (!valid) {
    error.textContent = t("请检查参数范围，右端宽度须大于左端。", "Check the values. The right width must be larger.");
    return;
  }
  const a = value("start"), b = value("end");
  slider.max = max;
  slider.min = min;
  const width = slider.valueAsNumber;
  root.querySelector("output").textContent = width + "px";
  const at = (x, y) => x + (y - x) * (width - min) / (max - min);
  const css = (x, y) => {
    const slope = (y - x) / (max - min);
    const unit = input("container")?.checked ? "cqw" : "vw";
    const length = v => input("rem")?.checked || space || grid ? format(v / 16) + "rem" : format(v) + "px";
    return `clamp(${length(Math.min(x, y))}, ${length(x - min * slope)} ${slope < 0 ? "-" : "+"} ${format(100 * Math.abs(slope))}${unit}, ${length(Math.max(x, y))})`;
  };
  const lines = [];
  if (grid) {
    const columns = value("columns"), gutter = at(a, b);
    const limit = columns * value("column") + (columns + 1) * gutter;
    const available = Math.min(width, limit);
    const column = (available - (columns + 1) * gutter) / columns;
    if (column <= 0) {
      error.textContent = t("当前间距占满了容器，请减小间距或列数。", "Reduce the gutters or column count to fit the grid.");
      error.hidden = false;
      root.querySelector(".panel").hidden = true;
      return;
    }
    const gap = gutter / available * 100;
    preview.innerHTML = `<svg viewBox="0 0 100 18" role="img" aria-label="${t("网格预览", "Grid preview")}">
      ${Array.from({ length: columns }, (_, i) =>
        `<rect x="${gap + i * (column + gutter) / available * 100}" width="${column / available * 100}" height="18"/>`).join("")}
      </svg>${t("列宽", "Column")} ${format(column)}px · ${t("间距", "Gutter")} ${format(gutter)}px`;
    lines.push(`--grid-columns: ${columns};`, `--grid-max-width: calc(${format(columns * value("column") / 16)}rem + ${columns + 1} * var(--grid-gutter));`, `--grid-gutter: ${css(a, b)};`);
  } else {
    const k = space ? value("multiplier") : 1;
    const pairs = space ? [["s", a, b], ["l", a * k, b * k], ["s-l", a, b * k]] : [["size", a, b]];
    const scale = Math.max(1, ...pairs.flatMap(([, x, y]) => [x, y]));
    preview.innerHTML = pairs.map(([name, x, y]) => {
      lines.push(`--${space ? "space-" : ""}${name}: ${css(x, y)};`);
      return `<div class="token">${name}<i style="width:${at(x, y) / scale * 100}%"></i>${format(at(x, y))}px</div>`;
    }).join("");
  }
  root.querySelector("pre").textContent = lines.join("\n");
}
root.addEventListener("input", update);
update();
