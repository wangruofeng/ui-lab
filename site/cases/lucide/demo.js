import { connectCompactConfig } from "../../app/demo-config.js";
import { t } from "../../app/locale.js";
import { shapes } from "./shapes.js";
import { geometry } from "./geometry.js";
import { composition } from "./composition.js";

import { usage } from "./usage.js";

import { discovery } from "./discovery.js";

const experiments = { ...geometry, ...composition, ...usage, ...discovery };

function svg(content, size = 24, extra = "") {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ${extra}>${content}</svg>`;
}

function contentFor(variant, item) {
  if (experiments[variant]) return experiments[variant].render();
  let content;
  if (variant === "stroke-scaling" || variant === "icon-preview") {
    const preview = variant === "icon-preview"
      ? `<figure>${svg(`<use href="${item.thumbnail}#glyph"></use>`)}<figcaption>${item.id}</figcaption></figure>`
      : svg(shapes.camera);
    const color = `<label>${t("颜色", "Color")} <input type="color" value="#242424"></label>`;
    const fixed = `<label><input type="checkbox"> ${t("固定线宽", "Fixed stroke")}</label>`;
    const sliders = `<label>${t("线宽", "Stroke")} <input name="stroke" type="range" min="0.5" max="4" step=".5" value="2"><output></output></label>
      <label>${t("尺寸", "Size")} <input name="size" type="range" min="16" max="96" value="24"><output></output></label>`;
    const status = '<output class="luc-status"></output>';
    content = `<div class="luc-stroke-layout"><div class="luc-stage">${preview}${status}</div>
          <div class="luc-controls">${sliders}<div class="luc-stroke-options">${color}${fixed}</div></div></div>`;
  } else if (variant === "spacing-probe") {
    const lines = '<g class="luc-lines"><path/><path/></g>';
    content = `<div class="luc-stage luc-pair"><figure>
      <svg class="luc-grid" tabindex="0" role="group" aria-label="${t("测量画布，方向键移动圆点", "Measuring grid, use arrow keys to move the dot")}" viewBox="0 0 24 24">
        <defs><pattern id="luc-grid" width="1" height="1" patternUnits="userSpaceOnUse"><path d="M1 0H0V1" fill="none" stroke="#cbd5e1" stroke-width=".08"/></pattern></defs>
        <rect width="24" height="24" fill="url(#luc-grid)"/>${lines}<circle r="1" fill="#dd451b"/>
      </svg><figcaption>${t("24 × 24 网格", "24 × 24 grid")}<output class="luc-probe-status"></output></figcaption></figure>
      <figure>${svg(lines + '<circle class="luc-probe-preview" r="1" fill="#dd451b" stroke="none"/>')}<figcaption>${t("原尺寸", "Actual size")}</figcaption></figure></div>
      <div class="luc-controls"><label>${t("笔画间距", "Gap")} <input type="range" min="1" max="5" value="2"><output></output></label></div>`;
  } else {
    const icons = [["circle", t("圆形", "Circle")], ["square", t("方形", "Square")], ["calculator", t("计算器", "Calculator")]];
    content = `<div class="luc-stage luc-pair">${icons.map(([name,label]) => `<figure>${svg(shapes[name])}<figcaption>${label}</figcaption></figure>`).join("")}</div>
      <div class="luc-controls"><label><input type="checkbox"> ${t("模糊视图", "Blur icons")}</label></div>`;
  }
  return content;
}

function connectProbe(root) {
  const grid = root.querySelector(".luc-grid");
  const probe = grid.querySelector("circle");
  const gap = root.querySelector("input");
  let x = 12, y = 6;
  function draw() {
    const halfGap = Number(gap.value) / 2;
    const offset = halfGap + 1;
    for (const group of root.querySelectorAll(".luc-lines")) {
      [12 - offset, 12 + offset].forEach((cx, i) => group.children[i].setAttribute("d", `M${cx} 5v14`));
    }
    probe.setAttribute("cx", x);
    probe.setAttribute("cy", y);
    const preview = root.querySelector(".luc-probe-preview");
    preview.setAttribute("cx", x);
    preview.setAttribute("cy", y);
    gap.nextElementSibling.value = gap.value + "px";
    const dy = Math.max(5 - y, y - 19, 0);
    const distance = Math.hypot(Math.abs(Math.abs(x - 12) - offset), dy);
    const fits = dy === 0 && Math.abs(x - 12) + 1 <= halfGap;
    root.querySelector(".luc-probe-status").value = distance < 2 - 1e-6 ? t("圆点与笔画重叠", "Dot overlaps a stroke") : fits ? t("圆点可放入间隙", "Dot fits in the gap") : t("将圆点移入两条笔画之间", "Move the dot between the strokes");
  }
  function move(nx, ny) {
    x = Math.max(1, Math.min(23, Math.round(nx * 4) / 4));
    y = Math.max(1, Math.min(23, Math.round(ny * 4) / 4));
    draw();
  }
  function point(event) {
    const p = new DOMPoint(event.clientX, event.clientY).matrixTransform(grid.getScreenCTM().inverse());
    move(p.x, p.y);
  }
  grid.onpointerdown = event => {
    if (!event.isPrimary || event.button !== 0) return;
    grid.focus();
    grid.setPointerCapture(event.pointerId);
    point(event);
  };
  grid.onpointermove = event => { if (grid.hasPointerCapture(event.pointerId)) point(event); };
  grid.onkeydown = event => {
    const delta = { ArrowLeft: [-.25, 0], ArrowRight: [.25, 0], ArrowUp: [0, -.25], ArrowDown: [0, .25] }[event.key];
    if (delta) { event.preventDefault(); move(x + delta[0], y + delta[1]); }
  };
  gap.oninput = draw;
  draw();
  return () => move(12, 6);
}

export const lucideDemo = {
  render(variant, item) {
    return `<button type="button" data-demo-toolbar>${t("重置", "Reset")}</button><form class="luc-demo">${contentFor(variant, item)}</form>`;
  },
  connect(root, variant) {
    const form = root.querySelector("form");
    connectCompactConfig(form, ".luc-controls :is(input, select)", root.closest(".case-workspace")?.querySelector(".demo-actions"));
    let resetProbe;
    root.querySelector("[data-demo-toolbar]").onclick = () => {
      form.reset();
      resetProbe?.();
      form.querySelector("input, select").dispatchEvent(new Event("input", { bubbles: true }));
    };
    if (experiments[variant]) {
      experiments[variant].connect?.(root);
      root.oninput = () => experiments[variant].draw(root);
      experiments[variant].draw(root);
      return;
    }
    if (variant === "spacing-probe") {
      resetProbe = connectProbe(root);
      return;
    }
    const checkbox = root.querySelector('[type="checkbox"]');
    if (variant === "visual-weight") {
      checkbox.oninput = () => root.querySelector(".luc-stage").classList.toggle("luc-blur", checkbox.checked);
      return;
    }
    const icon = root.querySelector("svg");
    const size = root.querySelector('[name="size"]');
    const stroke = root.querySelector('[name="stroke"]');
    function update() {
      icon.setAttribute("width", size.value);
      icon.setAttribute("height", size.value);
      icon.style.color = root.querySelector('[type="color"]').value;
      icon.setAttribute("stroke-width", checkbox.checked ? stroke.value * 24 / size.value : stroke.value);
      size.nextElementSibling.value = size.value + "px";
      stroke.nextElementSibling.value = stroke.value + "px";
      const actual = checkbox.checked ? Number(stroke.value) : stroke.value * size.value / 24;
      root.querySelector(".luc-status").value = t("实际线宽 ", "Rendered stroke ") + Number(actual.toFixed(2)) + "px";
    }
    root.oninput = update;
    update();
  },
};
