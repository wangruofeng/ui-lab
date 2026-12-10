import { t } from "../../app/locale.js";
import { shapes } from "./shapes.js";

const tags = {
  camera: "photo lens 摄影 相机 镜头",
  mail: "letter inbox 信封 邮件 收件箱",
  user: "person profile 用户 个人",
  folder: "directory 文件夹 目录",
  calculator: "math 计算器 数学",
  star: "favorite 星星 收藏",
};

function icon(name, size) {
  return `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${shapes[name]}</svg>`;
}

export const discovery = {
  "find-by-tag": {
    render() {
      const buttons = Object.keys(tags).map(name =>
        `<button type="button" class="demo-trigger" data-icon="${name}">${icon(name, 20)} ${name}</button>`
      ).join("");
      return `<div class="luc-search"><div class="luc-controls"><label>${t("搜索图标", "Find icons")} <input type="search" placeholder="${t("名称或用途，例如：镜头", "Name or use, e.g. lens")}"></label><output></output></div>
        <div class="luc-results">${buttons}</div>
        <div class="luc-stage"><figure><div data-preview></div><figcaption></figcaption></figure></div></div>`;
    },
    connect(root) {
      const input = root.querySelector("input");
      const results = root.querySelector(".luc-results");
      function select(button) {
        root.querySelector("[data-preview]").innerHTML = icon(button.dataset.icon, 48);
        root.querySelector("figcaption").textContent = button.dataset.icon;
      }
      results.onclick = event => {
        const button = event.target.closest("button");
        if (button) select(button);
      };
      root.querySelector("form").onsubmit = event => {
        event.preventDefault();
        const first = results.querySelector("button:not([hidden])");
        if (first) select(first);
      };
      root.querySelector("form").onkeydown = event => {
        if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
        const visible = [...results.querySelectorAll("button:not([hidden])")];
        if (!visible.length) return;
        event.preventDefault();
        const index = visible.indexOf(event.target);
        const next = event.key === "ArrowDown" ? index + 1 : (index < 0 ? visible.length : index) - 1;
        visible[(next + visible.length) % visible.length].focus();
      };
    },
    draw(root) {
      const query = root.querySelector("input").value.trim().toLowerCase();
      let count = 0;
      for (const button of root.querySelectorAll("[data-icon]")) {
        const name = button.dataset.icon;
        button.hidden = !(name + " " + tags[name]).includes(query);
        if (!button.hidden) count++;
      }
      root.querySelector("output").value = count ? t(`${count} 个结果`, `${count} result${count === 1 ? "" : "s"}`) : t("没有匹配图标", "No matching icons");
      root.querySelector("[data-preview]").innerHTML = "";
      root.querySelector("figcaption").textContent = count ? t("选择图标查看预览", "Select an icon to preview") : "";
      root.querySelector(".luc-stage").hidden = !count;
    },
  },
  "file-type-label": {
    render() {
      return `<div class="luc-stage luc-pair">${[48, 24].map(size => `<figure><svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${shapes.file}<text x="12" y="19" text-anchor="middle" fill="currentColor" stroke="none" font-family="Verdana,sans-serif" font-weight="bold"></text></svg><figcaption>${size}px</figcaption></figure>`).join("")}</div>
        <div class="luc-controls luc-centered-controls"><label>${t("文件类型", "File type")} <input type="text" maxlength="4" value="JS" size="5" autocomplete="off"></label></div>`;
    },
    connect(root) {
      root.querySelector("form").onsubmit = event => event.preventDefault();
    },
    draw(root) {
      const label = root.querySelector("input").value.trim().toUpperCase();
      for (const text of root.querySelectorAll("svg text")) {
        text.textContent = label;
        text.setAttribute("font-size", 8);
        const width = text.getComputedTextLength();
        if (width > 15) text.setAttribute("font-size", 8 * 15 / width);
      }
    },
  },
};
