import { track } from "./pointer-session.js";

const stage = document.querySelector("main");
const en = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = en ? "en" : "zh-CN";
const t = (zh, english) => en ? english : zh;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

function swipe() {
  stage.innerHTML = `<div class="swipe">
    <span>${t("归档", "Archive")}</span><span>${t("删除", "Delete")}</span>
    <button aria-expanded="false">${t("向左滑动", "Swipe me left")}<br>
      <em>${t("左滑 96px 显示操作", "Drag 96px to reveal actions")}</em></button></div>`;
  const card = stage.querySelector("button");
  const reveal = open => card.setAttribute("aria-expanded", String(open));
  let start, delta;
  track(card, e => {
    start = e.clientX;
    delta = 0;
    reveal(false);
    return true;
  }, e => {
    delta = Math.min(e.clientX - start, 0);
    card.style.translate = delta + "px";
  }, () => {
    card.style.removeProperty("translate");
    reveal(delta <= -96);
  });
  card.addEventListener("keydown", e => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    reveal(e.key === "ArrowLeft");
  });
  card.onclick = e => {
    if (e.detail === 0) reveal(card.getAttribute("aria-expanded") !== "true");
  };
}

function rotary() {
  stage.innerHTML = `<div class="dial">
    <div role="slider" aria-label="${t("旋钮", "Dial")}" aria-valuemin="0" aria-valuemax="100" tabindex="0">
      <svg viewBox="0 0 92 92" aria-hidden="true"><circle cx="46" cy="46" r="45" pathLength="360"/></svg>
      <i></i>
    </div><output></output></div>`;
  const knob = stage.querySelector('[role="slider"]');
  let angle = 0, previous;
  function update(next) {
    angle = Math.max(0, Math.min(270, next));
    const value = Math.round(angle / 2.7);
    knob.setAttribute("aria-valuenow", value);
    knob.style.setProperty("--turn", angle + "deg");
    knob.querySelector("circle").style.strokeDasharray = angle + " 360";
    stage.querySelector("output").value = value;
  }
  function rotation(e) {
    const r = knob.getBoundingClientRect();
    return Math.atan2(e.clientY - r.top - r.height / 2, e.clientX - r.left - r.width / 2) * 180 / Math.PI;
  }
  track(knob, e => {
    previous = rotation(e);
    return true;
  }, e => {
    const next = rotation(e);
    update(angle + (next - previous + 540) % 360 - 180);
    previous = next;
  }, () => update(Math.round(angle / 27) * 27));
  knob.onkeydown = e => {
    const target = { ArrowLeft: angle - 27, ArrowRight: angle + 27, ArrowDown: angle - 27, ArrowUp: angle + 27, Home: 0, End: 270 }[e.key];
    if (target === undefined) return;
    e.preventDefault();
    update(target);
  };
  update(0);
}

function pin() {
  stage.innerHTML = '<div class="digits">' + Array.from({length: 4}, (_, i) =>
    `<input inputmode="numeric" maxlength="1" autocomplete="off" aria-label="${t("第 " + (i + 1) + " 位", "Digit " + (i + 1))}">`).join("") + "</div>";
  for (const field of stage.querySelectorAll("input")) {
    field.oninput = () => {
      field.value = field.value.replace(/\D/g, "");
      if (!field.value) return;
      if (!reduced.matches) field.animate([{scale: 1}, {scale: 1.12}, {scale: .97}, {scale: 1}], 350);
      field.nextElementSibling?.focus();
    };
    field.onkeydown = e => {
      if (!field.value && e.key === "Backspace") {
        e.preventDefault();
        field.previousElementSibling?.focus();
      }
    };
  }
}

function tooltip() {
  stage.innerHTML = `<div class="readout">${t("在这里移动指针", "Move the cursor here")}<output></output></div>`;
  const zone = stage.firstElementChild, tip = zone.firstElementChild;
  let x = 0, y = 0, tx = 0, ty = 0, frame;
  function move() {
    const rate = reduced.matches ? 1 : .18;
    x += (tx - x) * rate;
    y += (ty - y) * rate;
    tip.style.translate = `${Math.max(0, Math.min(zone.clientWidth - tip.offsetWidth, x - tip.offsetWidth / 2))}px ${Math.max(0, y - 33)}px`;
    frame = Math.hypot(tx - x, ty - y) > .3 ? requestAnimationFrame(move) : 0;
  }
  zone.onpointermove = e => {
    const rect = zone.getBoundingClientRect();
    tx = e.clientX - rect.left;
    ty = e.clientY - rect.top;
    tip.value = `x: ${Math.round(tx)}, y: ${Math.round(ty)}`;
    tip.hidden = false;
    if (!frame) move();
  };
  zone.onpointerleave = () => { tip.hidden = true; };
  tip.hidden = true;
}

const demos = {
  "pin-input": pin, "swipe-to-reveal": swipe, "rotary-knob": rotary, "pointer-tooltip": tooltip,
  "snap-rail"() {
    stage.innerHTML = `<div class="rail"><button>${t("日", "Day")}</button><button>${t("周", "Week")}</button><button>${t("月", "Month")}</button></div>`;
  },
  "expanding-search"() {
    const name = t("搜索", "Search");
    stage.innerHTML = `<label class="search-box"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg><input placeholder="${name}…" aria-label="${name}"></label>`;
  },
};
demos[stage.dataset.demo]();
