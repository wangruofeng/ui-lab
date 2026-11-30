import { t } from "../../app/locale.js";

const clamp = (value, min, max) => Math.max(min, Math.min(value, max));

const reorder = {
  markup: `<ol class="td-reorder" aria-label="${t("待办排序", "To-do order")}">
    ${[104, 72, 126].map((size, index) => `<li><button type="button" class="td-reorder-row"
      aria-label="${t("待办", "Task")} ${index + 1}" aria-describedby="td-reorder-keys">
      <span class="td-task-box"></span><span class="td-task-line" style="width:${size}px"></span>
      <span class="td-grip" aria-hidden="true"></span></button></li>`).join("")}
    </ol><span id="td-reorder-keys" class="td-feedback">${t("使用上下方向键调整顺序。", "Use the up and down arrow keys to reorder.")}</span>
    <span role="status" class="td-feedback"></span>`,
  connect(stage) {
    const list = stage.querySelector("ol");
    const status = stage.querySelector("[role=status]");
    let drag;

    function place(row, index) {
      const others = [...list.children].filter(other => other !== row);
      list.insertBefore(row, others[index] ?? null);
      row.firstElementChild.focus({ preventScroll: true });
      status.textContent = `${row.firstElementChild.getAttribute("aria-label")} · ${index + 1} / ${list.children.length}`;
    }

    list.addEventListener("pointerdown", event => {
      const row = event.target.closest("li");
      if (!row || drag || event.button !== 0) return;
      const rows = [...list.children];
      const from = rows.indexOf(row);
      const step = rows[1].offsetTop - rows[0].offsetTop;
      drag = { row, rows, from, to: from, step, y: event.clientY, pointer: event.pointerId };
      row.classList.add("is-held");
      list.setPointerCapture(event.pointerId);
    });
    list.addEventListener("pointermove", event => {
      if (!drag || drag.pointer !== event.pointerId) return;
      const { rows, row, step, from } = drag;
      const delta = clamp(event.clientY - drag.y, -from * step, (rows.length - 1 - from) * step);
      drag.to = from + Math.round(delta / step);
      row.style.translate = `0 ${delta}px`;
      rows.forEach((other, index) => {
        if (other === row) return;
        let shift = 0;
        if (index > from && index <= drag.to) shift = -step;
        if (index < from && index >= drag.to) shift = step;
        other.style.translate = `0 ${shift}px`;
      });
    });
    function release(event) {
      if (!drag || drag.pointer !== event.pointerId) return;
      const { row, rows, from, to } = drag;
      drag = null;
      const before = row.getBoundingClientRect().top;
      row.classList.remove("is-held");
      list.classList.add("is-settling");
      for (const other of rows) other.style.removeProperty("translate");
      place(row, event.type === "pointerup" ? to : from);
      const offset = before - row.getBoundingClientRect().top;
      list.classList.remove("is-settling");
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        row.animate([{ translate: `0 ${offset}px` }, { translate: "0 0" }], { duration: 220, easing: "ease-out" });
      }
    }
    for (const type of ["pointerup", "pointercancel", "lostpointercapture"]) list.addEventListener(type, release);
    list.addEventListener("keydown", event => {
      const row = event.target.closest("li");
      if (!row || drag || !["ArrowDown", "ArrowUp"].includes(event.key)) return;
      event.preventDefault();
      const from = [...list.children].indexOf(row);
      place(row, clamp(from + (event.key === "ArrowDown" ? 1 : -1), 0, list.children.length - 1));
    });
  },
};

const levels = [t("关闭", "Off"), t("低", "Low"), t("中", "Medium"), t("高", "High"), t("最高", "Max")];
const magneticSlider = {
  markup: `<div class="td-level">
    <div aria-hidden="true"><b>3</b> <span>${levels[2]}</span></div>
    <div class="td-level-slider" role="slider" tabindex="0" aria-label="${t("等级", "Level")}"
      aria-valuemin="1" aria-valuemax="5" aria-valuenow="3" aria-valuetext="${levels[2]}">
      <div class="td-level-track"><i class="td-level-fill"></i><span class="td-level-stops" aria-hidden="true">${"<i></i>".repeat(5)}</span><i class="td-level-thumb"></i></div>
    </div></div>`,
  connect(stage) {
    const slider = stage.querySelector('[role="slider"]');
    const track = slider.firstElementChild;
    let level = 3;
    let pointer;
    function display(position) {
      level = Math.round(position);
      slider.style.setProperty("--level", `${(position - 1) * 25}%`);
      stage.querySelector("b").textContent = level;
      stage.querySelector(".td-level > div:first-child span").textContent = levels[level - 1];
      slider.setAttribute("aria-valuenow", level);
      slider.setAttribute("aria-valuetext", levels[level - 1]);
    }
    function follow(event) {
      const rect = track.getBoundingClientRect();
      display(clamp(1 + 4 * (event.clientX - rect.left) / rect.width, 1, 5));
    }
    slider.addEventListener("pointerdown", event => {
      if (event.button !== 0 || pointer !== undefined) return;
      pointer = event.pointerId;
      slider.setPointerCapture(pointer);
      slider.classList.add("is-dragging");
      follow(event);
    });
    slider.addEventListener("pointermove", event => {
      if (pointer === event.pointerId) follow(event);
    });
    slider.addEventListener("lostpointercapture", () => {
      pointer = undefined;
      slider.classList.remove("is-dragging");
      display(level);
    });
    slider.addEventListener("keydown", event => {
      const keyValues = { ArrowRight: level + 1, ArrowUp: level + 1, ArrowLeft: level - 1, ArrowDown: level - 1, Home: 1, End: 5 };
      if (!(event.key in keyValues)) return;
      event.preventDefault();
      display(clamp(keyValues[event.key], 1, 5));
    });
  },
};

const icons = [
  ["play", t("播放", "Play"), '<span class="td-play-left"></span><span class="td-play-right"></span>'],
  ["menu", t("菜单", "Menu"), '<span class="td-menu-line"></span><span class="td-menu-line"></span>'],
  ["mic", t("静音", "Mute"), '<svg viewBox="0 0 20 20"><rect x="8" y="2" width="4" height="10" rx="2"/><path d="M5 9a5 5 0 0 0 10 0m-5 5v3m-3 0h6"/><path class="td-mic-slash" pathLength="1" d="M3 3l14 14"/></svg>'],
  ["arrow", t("展开箭头", "Extend arrow"), '<svg viewBox="0 0 20 20"><path class="td-arrow-stem" pathLength="1" d="M14 10H3"/><path class="td-arrow-head" d="m8 5 5 5-5 5"/></svg>'],
];

const iconMorph = {
  markup: `<div class="td-morphs">${icons.map(([icon, label, drawing]) =>
    `<button type="button" class="td-morph" data-shape="${icon}" aria-label="${label}" aria-pressed="false">
      <span class="td-morph-art" aria-hidden="true">${drawing}</span></button>`).join("")}</div>`,
  connect(stage) {
    stage.addEventListener("click", event => {
      const button = event.target.closest(".td-morph");
      if (button) button.setAttribute("aria-pressed", button.getAttribute("aria-pressed") === "false");
    });
  },
};

export const directManipulationDemos = {
  "to-do-reorder": reorder,
  "magnetic-slider": magneticSlider,
  "icon-morph": iconMorph,
};
