const scene = document.querySelector(".scene");
const hold = document.querySelector(".hold");
const status = document.querySelector("output");
const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";
if (english) document.title = "Hold to commit";
const label = english ? "Hold to commit" : "长按确认";
document.querySelector(".label").textContent = label;
const duration = 2000;
let progress = 0;
let frame = 0;
let state = "idle";
let activeInput = null;

function paint(value) {
  progress = value;
  scene.style.setProperty("--progress",value.toFixed(4));
}
function begin(input) {
  if (activeInput !== null) return;
  activeInput = input;
  cancelAnimationFrame(frame);
  state = "holding";
  const start = performance.now();
  paint(0);
  status.textContent = "";
  const tick = now => {
    paint(Math.min((now - start) / duration,1));
    if (progress < 1) frame = requestAnimationFrame(tick);
    else {
      state = "committed";
      status.textContent = english ? "Committed" : "已确认";
    }
  };
  frame = requestAnimationFrame(tick);
}
function release(input = activeInput) {
  if (activeInput !== input) return;
  activeInput = null;
  if (state !== "holding") return;
  cancelAnimationFrame(frame);
  state = "idle";
  const value = progress;
  const start = performance.now();
  const drain = now => {
    const remaining = Math.max(0,1 - (now - start) / 180);
    paint(value * remaining * remaining);
    if (remaining > 0) frame = requestAnimationFrame(drain);
  };
  frame = requestAnimationFrame(drain);
}
hold.addEventListener("pointerdown",e => {
  if (e.button !== 0 || !e.isPrimary || activeInput !== null) return;
  hold.setPointerCapture(e.pointerId);
  begin(e.pointerId);
});
for (const event of ["pointerup","pointercancel","lostpointercapture"]) {
  hold.addEventListener(event,e => release(e.pointerId));
}
hold.addEventListener("keydown",e => {
  if (e.key !== " " && e.key !== "Enter") return;
  e.preventDefault();
  if (!e.repeat) begin(e.key);
});
hold.addEventListener("keyup",e => release(e.key));
hold.addEventListener("blur", () => release());
window.addEventListener("blur", () => release());
document.addEventListener("visibilitychange", () => { if (document.hidden) release(); });
