import { t } from "../../app/locale.js";

function views(graphic) {
  return `<div class="luc-stage luc-pair">${[[120, t("放大 5 倍", "5× detail")], [24, t("原尺寸", "Actual size")]].map(([size, label]) =>
    `<figure>${graphic(size)}<figcaption>${label}</figcaption></figure>`
  ).join("")}</div>`;
}

function vector(size, content) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">${content}</svg>`;
}

function slider(label, min, max, step, value) {
  return `<div class="luc-controls"><label>${label} <input type="range" min="${min}" max="${max}" step="${step}" value="${value}"><output></output></label></div>`;
}

export function choice(name, label, options) {
  return `<fieldset class="luc-choice"><legend>${label}</legend><div class="loading-segments sliding-segments sliding-tabs luc-options">
    ${options.map(([value, title], index) => `<label><input type="radio" name="${name}" value="${value}" ${index === 0 ? "checked" : ""}><span>${title}</span></label>`).join("")}
  </div></fieldset>`;
}

export const geometry = {
  "stroke-placement": {
    render() {
      return views(size => vector(size, '<circle data-ink cx="12" cy="12" r="7"/><circle cx="12" cy="12" r="7" stroke="#eb6043" stroke-width=".25" stroke-dasharray=".7 .4"/>'))
        + `<output class="luc-measurement"></output>
          <div class="luc-controls">${choice("placement", t("相对虚线路径的位置", "Placement along the dashed path"), [
          ["center", t("居中", "Center")], ["inside", t("内侧", "Inside")], ["outside", t("外侧", "Outside")],
        ])}</div>`;
    },
    draw(root) {
      const placement = root.querySelector(":checked").value;
      const radius = { center: 7, inside: 6, outside: 8 }[placement];
      for (const circle of root.querySelectorAll("[data-ink]")) circle.setAttribute("r", radius);
      root.querySelector("output").value = t("内径 ", "Inner diameter ") + (radius - 1) * 2 + "px · " + t("外径 ", "Outer diameter ") + (radius + 1) * 2 + "px";
    },
  },
  "curve-tangent": {
    render() {
      return views(size => vector(size, `
        <path data-curve stroke-linecap="round"/>
        ${size > 24 ? '<path data-handle stroke="#aa5442" stroke-width=".3" stroke-dasharray=".6 .4"/><circle cx="12" cy="11" r=".55" fill="#aa5442" stroke="none"/>' : ""}
      `)) + slider(t("右侧控制点高度", "Right handle height"), 5, 17, 1, 7);
    },
    draw(root) {
      const height = root.querySelector("input").value;
      for (const path of root.querySelectorAll("[data-curve]")) {
        path.setAttribute("d", `M2 17C5 17 8 11 12 11C16 ${height} 18 5 22 5`);
      }
      root.querySelector("[data-handle]").setAttribute("d", `M8 11H12L16 ${height}`);
      root.querySelector("output").value = height + "px";
    },
  },
  "corner-radius": {
    render() {
      return views(size => vector(size, '<rect data-large x="2" y="5" width="11" height="14"/><rect data-small x="17" y="9" width="5" height="6"/>'))
        + `<output class="luc-measurement"></output>
          <div class="luc-controls">${choice("radius", t("圆角半径", "Corner radius"), [
          ["round", t("按尺寸", "By size")], ["uniform", t("统一 2px", "All 2px")], ["sharp", t("直角", "Sharp")],
        ])}</div>`;
    },
    draw(root) {
      const mode = root.querySelector('[name="radius"]:checked').value;
      const large = mode === "sharp" ? 0 : 2;
      const small = mode === "round" ? 1 : large;
      for (const rect of root.querySelectorAll("[data-large]")) rect.setAttribute("rx", large);
      for (const rect of root.querySelectorAll("[data-small]")) rect.setAttribute("rx", small);
      root.querySelector("output").value = t("大矩形圆角 ", "Large radius ") + large + "px · " + t("小矩形圆角 ", "Small radius ") + small + "px";
    },
  },
  "pixel-grid": {
    render() {
      return views(size => `<canvas aria-hidden="true" width="24" height="24" style="width:${size}px;height:${size}px;image-rendering:pixelated"></canvas>`)
        + slider(t("水平偏移", "Horizontal offset"), 0, 1, .25, 0);
    },
    draw(root) {
      const offset = Number(root.querySelector("input").value);
      for (const canvas of root.querySelectorAll("canvas")) {
        const ctx = canvas.getContext("2d");
        ctx.clearRect(0, 0, 24, 24);
        ctx.fillStyle = getComputedStyle(canvas).color;
        ctx.fillRect(11 + offset, 4, 2, 16);
      }
      root.querySelector("output").value = offset + "px";
    },
  },
  "stroke-endings": {
    render() {
      return views(size => vector(size, '<path d="m5 17 7-10 7 10"/>'))
        + `<div class="luc-controls luc-stroke-endings">${choice("cap", t("端点", "Cap"), [["round", t("圆形", "Round")], ["butt", t("平头", "Butt")], ["square", t("方形", "Square")]])}
          ${choice("join", t("连接处", "Join"), [["round", t("圆角", "Round")], ["miter", t("尖角", "Miter")], ["bevel", t("斜切", "Bevel")]])}</div>`;
    },
    draw(root) {
      const cap = root.querySelector('[name="cap"]:checked');
      const join = root.querySelector('[name="join"]:checked');
      for (const path of root.querySelectorAll("path")) {
        path.setAttribute("stroke-linecap", cap.value);
        path.setAttribute("stroke-linejoin", join.value);
      }
    },
  },
  "canvas-safe-zone": {
    render() {
      return views(size => vector(size, '<rect width="24" height="24" fill="#edf1f5" stroke="none"/><circle class="luc-boundary" cx="12" cy="12" r="10"/>'))
        + '<output class="luc-measurement"></output>'
        + slider(t("圆形半径", "Circle radius"), 8, 12, .5, 10);
    },
    draw(root) {
      const radius = Number(root.querySelector("input").value);
      const margin = 11 - radius;
      for (const circle of root.querySelectorAll(".luc-boundary")) circle.setAttribute("r", radius);
      root.querySelector("input + output").value = radius + "px";
      root.querySelector(".luc-measurement").value = margin < 0
        ? t(`笔画在画布四边各被裁掉 ${-margin}px。`, `The stroke is clipped by ${-margin}px on each side.`)
        : margin === 0
          ? t("笔画刚好贴住画布四边。", "The stroke just touches all four edges.")
          : t(`笔画与画布四边各留有 ${margin}px 空隙。`, `The stroke leaves a ${margin}px gap on each side.`);
    },
  },
};
