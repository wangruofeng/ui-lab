import { t } from "../../app/locale.js";
import { shapes } from "./shapes.js";

import { choice } from "./geometry.js";

export const usage = {
  "inherit-color": {
    render() {
      const sample = (stroke, caption) => `<figure><div class="luc-color-sample">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round">${shapes.mail}</svg>
        ${t("收件箱", "Inbox")}</div><figcaption>${caption}</figcaption></figure>`;
      return `<div class="luc-stage luc-pair">${sample("#383838", t("固定描边", "Fixed stroke"))}${sample("currentColor", "currentColor")}</div>
        <div class="luc-controls luc-centered-controls"><label>${t("父元素文字颜色", "Parent text color")} <input type="color" value="#286658"><output></output></label></div>`;
    },
    draw(root) {
      const color = root.querySelector("input").value;
      root.querySelector(".luc-stage").style.color = color;
      root.querySelector("output").value = color;
    },
  },
  "folder-family": {
    render() {
      return `<div class="luc-stage"><svg aria-hidden="true" width="96" height="96" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <g data-base>${shapes.folder}</g><g data-modifier></g></svg></div>
        <div class="luc-controls luc-folder-controls">${choice("folder", t("文件夹变体", "Folder variant"), [
          ["folder-plus", t("添加", "Add")], ["folder-minus", t("移除", "Remove")], ["folder", t("基础", "Base")],
        ])}<label><input type="checkbox"> ${t("淡化共同轮廓", "Dim shared outline")}</label></div>`;
    },
    draw(root) {
      const variant = root.querySelector('[name="folder"]:checked').value;
      root.querySelector("[data-modifier]").innerHTML = shapes[variant].replace(shapes.folder, "");
      root.querySelector("[data-base]").setAttribute("opacity", root.querySelector('[type="checkbox"]').checked ? ".18" : "1");
    },
  },
  "accessible-icon-button": {
    render() {
      return `<div class="luc-stage"><figure><button type="button" class="demo-trigger luc-favorite" aria-pressed="false">
        <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round">${shapes.star}</svg>
        <span>${t("收藏", "Favorite")}</span></button><figcaption><output></output></figcaption></figure></div>
        <div class="luc-controls"><label><input type="checkbox"> ${t("仅显示图标", "Icon only")}</label></div>`;
    },
    connect(root) {
      const button = root.querySelector(".luc-favorite");
      button.onclick = () => {
        button.setAttribute("aria-pressed", String(button.getAttribute("aria-pressed") !== "true"));
        this.draw(root);
      };
      root.querySelector("form").addEventListener("reset", () => button.setAttribute("aria-pressed", "false"));
    },
    draw(root) {
      const button = root.querySelector(".luc-favorite");
      const label = button.querySelector("span");
      label.hidden = root.querySelector("input").checked;
      if (label.hidden) button.setAttribute("aria-label", label.textContent);
      else button.removeAttribute("aria-label");
      const pressed = button.getAttribute("aria-pressed") === "true";
      button.querySelector("svg").setAttribute("fill", pressed ? "currentColor" : "none");
      root.querySelector("output").value = t(
        `按钮名称为「${label.textContent}」，当前${pressed ? "已按下" : "未按下"}。`,
        `The button is named “${label.textContent}” and is ${pressed ? "pressed" : "not pressed"}.`
      );
    },
  },
};
