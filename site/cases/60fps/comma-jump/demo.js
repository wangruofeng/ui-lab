const english = new URLSearchParams(location.search).get("lang") === "en";
document.documentElement.lang = english ? "en" : "zh-CN";
if (english) document.title = "Comma jump number input";
const display = document.querySelector(".number");
const hint = document.querySelector(".conversion");
const keypad = document.querySelector(".keypad");
const spoken = document.querySelector("output");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const rate = 0.0003012411338;
const insufficient = english ? "Not enough ETH" : "ETH 余额不足";
let amount = "0";

function animateGlyphs(previous) {
  if (!previous.size || reduced.matches) return;
  for (const glyph of display.children) {
    const last = previous.get(glyph.dataset.key);
    const dx = last === undefined ? 0 : last - glyph.getBoundingClientRect().left;
    const inserted = last === undefined;
    if (!inserted && Math.abs(dx) < .5) continue;
    const shiftY = inserted ? ".55em" : "0";
    const frames = [
      { translate: `${dx}px ${shiftY}`, opacity: inserted ? 0 : 1 },
      { translate: "0 0", opacity: 1 },
    ];
    if (glyph.textContent === ",") frames.splice(1, 0, { translate: `${dx / 2}px .17em`, offset: .45 });
    glyph.animate(frames, { duration: 240, easing: "cubic-bezier(.2,.75,.24,1)" });
  }
}

function render() {
  const previous = new Map(Array.from(display.children, (node) => [node.dataset.key, node.getBoundingClientRect().left]));
  const [whole, decimal] = amount.split(".");
  const numeric = Number(amount);
  const formatted = Number(whole).toLocaleString("en-US") + (decimal === undefined ? "" : "." + decimal);
  const glyphs = [];
  let digit = 0;
  let group = 0;
  for (const char of "$" + formatted) {
    const glyph = document.createElement("span");
    glyph.textContent = char;
    glyph.dataset.key = char === "," ? "group" + group++ : "digit" + digit++;
    if (char === "$") glyph.className = "currency";
    glyphs.push(glyph);
  }
  display.replaceChildren(...glyphs);
  display.style.setProperty("--size", Math.min(64, 510 / (formatted.length + 1)) + "px");
  display.style.setProperty("--fit", Math.min(17, 145 / (formatted.length + 1)) + "vw");
  animateGlyphs(previous);

  const converted = numeric * rate;
  const value = converted.toFixed(8);
  const error = converted > 705.358;
  hint.dataset.error = String(error);
  if (error) {
    hint.textContent = insufficient;
  } else {
    const icon = document.createElement("span");
    icon.className = "eth";
    const arrows = document.createElement("span");
    arrows.className = "direction";
    arrows.textContent = "↕";
    hint.replaceChildren(icon, value, arrows);
  }
  spoken.textContent = "$" + formatted + ", " + (error ? insufficient : value + " ETH");
}

function enter(key) {
  const [whole, decimal] = amount.split(".");
  if (key === "delete") amount = amount.slice(0, -1) || "0";
  else if (key === "." && decimal === undefined) amount += ".";
  else if (/^\d$/.test(key)) {
    if (decimal === undefined && whole.length >= 10 || decimal?.length >= 2) return;
    amount = amount === "0" ? key : amount + key;
  } else return;
  render();
}

keypad.setAttribute("aria-label", english ? "Amount keypad" : "金额键盘");
for (const key of ["1","2","3","4","5","6","7","8","9",".","0","delete"]) {
  const button = document.createElement("button");
  button.type = "button";
  if (key === "delete") {
    button.className = "backspace";
    button.setAttribute("aria-label", english ? "Delete digit" : "删除末位");
  } else {
    button.textContent = key;
    if (key === ".") button.setAttribute("aria-label", english ? "Decimal point" : "小数点");
  }
  button.addEventListener("click", () => enter(key));
  keypad.append(button);
}
document.addEventListener("keydown", (event) => {
  if (event.metaKey || event.ctrlKey || event.altKey) return;
  if (!/^\d$/.test(event.key) && ![".", "Backspace", "Delete"].includes(event.key)) return;
  event.preventDefault();
  enter(event.key === "Backspace" || event.key === "Delete" ? "delete" : event.key);
});
render();
