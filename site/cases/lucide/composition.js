import { t } from "../../app/locale.js";
import { shapes } from "./shapes.js";

function range(label, max, step, value) {
  return `<label>${label} <input type="range" min="0" max="${max}" step="${step}" value="${value}"><output></output></label>`;
}

export const composition = {
  "unread-mail": {
    render() {
      return `<div class="luc-stage"><svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        ${shapes.mail}<circle cx="21" cy="5" r="3" stroke="none" fill="#F56565"/></svg></div>
        <div class="luc-controls"><label><input type="checkbox" checked> ${t("有未读邮件", "Unread mail")}</label></div>`;
    },
    draw(root) {
      root.querySelector("circle").style.display = root.querySelector("input").checked ? "" : "none";
    },
  },
  "scan-portrait": {
    render() {
      return `<div class="luc-stage"><svg aria-hidden="true" class="luc-scan" width="96" height="96" viewBox="0 0 24 24" stroke="currentColor" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1">
        ${shapes.scan}<svg width="12" height="12" x="6" y="6" viewBox="0 0 24 24" stroke-width="2">${shapes.user}</svg></svg></div>
        <div class="luc-controls">${range(t("横坐标", "X position"), 12, 1, 6)}${range(t("纵坐标", "Y position"), 12, 1, 6)}</div>`;
    },
    connect(root) {
      const frame = root.querySelector(".luc-scan");
      const [x, y] = root.querySelectorAll("input");
      function position(event) {
        const point = new DOMPoint(event.clientX, event.clientY).matrixTransform(frame.getScreenCTM().inverse());
        x.value = String(Math.round(point.x - 6));
        y.value = String(Math.round(point.y - 6));
        x.dispatchEvent(new Event("input", { bubbles: true }));
      }
      frame.onpointerdown = event => {
        if (!event.isPrimary || event.button !== 0) return;
        frame.setPointerCapture(event.pointerId);
        position(event);
      };
      frame.onpointermove = event => {
        if (frame.hasPointerCapture(event.pointerId)) position(event);
      };
    },
    draw(root) {
      const portrait = root.querySelector("svg svg");
      root.querySelectorAll("input").forEach((input, index) => {
        portrait.setAttribute(index === 0 ? "x" : "y", input.value);
        input.nextElementSibling.value = input.value;
      });
    },
  },
  "half-star-rating": {
    render() {
      const star = `<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24"><g fill="#d7d9dc">${shapes.star}</g><g class="luc-rating-fill" fill="#ad610c"></g></svg>`;
      return `<div class="luc-stage"><div class="luc-stars">${star.repeat(5)}</div></div><div class="luc-controls luc-rating-controls">${range(t("评分", "Rating"), 5, .5, 2.5)}</div>`;
    },
    connect(root) {
      const stars = root.querySelector(".luc-stars");
      const slider = root.querySelector("input");
      stars.onclick = event => {
        const bounds = stars.getBoundingClientRect();
        slider.value = String(Math.ceil((event.clientX - bounds.left) / bounds.width * 10) / 2);
        slider.dispatchEvent(new Event("input", { bubbles: true }));
      };
    },
    draw(root) {
      const score = Number(root.querySelector("input").value);
      root.querySelector("output").value = score + " / 5";
      root.querySelectorAll(".luc-rating-fill").forEach((layer, index) => {
        const portion = score - index;
        layer.innerHTML = portion >= 1 ? shapes.star : portion === .5 ? shapes["star-half"] : "";
      });
    },
  },
};
