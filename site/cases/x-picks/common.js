export const stage = document.querySelector("#stage");
export const id = location.pathname.split("/").at(-2);
const en = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = en ? "en" : "zh-CN";
export const t = (zh, english) => (en ? english : zh);
export const reduced = matchMedia("(prefers-reduced-motion: reduce)");
export const clamp = (x, max = 1) => Math.min(max, Math.max(0, x));
export const panel = document.createElement("section");
export const status = document.createElement("output");
export const controls = document.createElement("footer");
stage.append(panel, status, controls);
export function button(label, run) {
  const el = document.createElement("button");
  el.className = "demo-trigger";
  el.textContent = label;
  el.onclick = run;
  controls.append(el);
  return el;
}
export function slider(label, max, value, change) {
  const el = document.createElement("input");
  el.type = "range";
  el.max = max;
  el.value = value;
  el.setAttribute("aria-label", label);
  el.oninput = () => change(el.valueAsNumber);
  controls.append(el);
  return el;
}
export function drag(el, start, move, end) {
  let pointer;
  const point = (e) => {
    const r = el.getBoundingClientRect();
    return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
  };
  el.onpointerdown = (e) => {
    if (e.button || pointer != null || start(...point(e)) === false) return;
    pointer = e.pointerId;
    el.setPointerCapture(pointer);
  };
  el.onpointermove = (e) => {
    if (e.pointerId === pointer) move(...point(e));
  };
  el.onpointerup =
    el.onlostpointercapture =
    el.onpointercancel =
      (e) => {
        if (pointer !== e.pointerId) return;
        pointer = null;
        end?.(e.type === "pointerup", ...point(e));
      };
}
export function canvas(label) {
  const el = document.createElement("canvas");
  el.width = 960;
  el.height = 480;
  el.setAttribute("aria-label", label);
  panel.append(el);
  const ctx = el.getContext("2d");
  ctx.scale(2, 2);
  return ctx;
}
