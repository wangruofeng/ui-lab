const en = new URLSearchParams(location.search).get("lang") === "en";
const input = document.querySelector("input");
const field = document.querySelector(".field");
const list = document.querySelector(".suggestions");
const clear = document.querySelector(".clear");
const output = document.querySelector("output");
const [oldText, newText] = document.querySelectorAll(".ticker span");
const suffixes = en
  ? ["weather", "metro map", "news", "temperature", "palace", "auto driver news", "university", "weather today", "to delhi flight"]
  : ["天气", "地铁图", "新闻", "气温", "宫殿", "出租车司机新闻", "大学", "今日天气", "至德里航班"];
document.documentElement.lang = en ? "en" : "zh-CN";
document.title = en ? "Scroll a suggestion into the search field" : "搜索建议滚入输入框";
input.placeholder = en ? "Search or enter URL" : "搜索或输入网址";
input.setAttribute("aria-label", en ? "Search query" : "搜索内容");
list.setAttribute("aria-label", en ? "Search suggestions" : "搜索建议");
clear.setAttribute("aria-label", en ? "Clear search" : "清空搜索");

const rowHeight = parseFloat(getComputedStyle(document.querySelector(".sheet")).getPropertyValue("--row"));
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
let seed;
let suggestions = [];
let drag;
let suppressClick = false;

function phraseAt(step) {
  return suggestions[step - 1] ?? seed;
}

function renderScroll() {
  const progress = Math.max(0, Math.min(suggestions.length, list.scrollTop / rowHeight));
  const step = Math.floor(progress);
  const fraction = progress - step;
  const moving = fraction > .01 && fraction < .99 && !reduced.matches;
  field.classList.toggle("moving", moving);
  if (moving) {
    oldText.textContent = phraseAt(step);
    newText.textContent = phraseAt(step + 1);
    oldText.style.transform = `translateY(${-fraction * 100}%)`;
    newText.style.transform = `translateY(${(1 - fraction) * 100}%)`;
  }
  const value = phraseAt(Math.round(progress));
  if (input.value !== value) input.value = value;
  list.querySelectorAll(".row").forEach((row, index) => {
    row.style.opacity = String(Math.max(0, Math.min(1, 1 + index - progress)));
  });
}

function build(seedText) {
  seed = seedText;
  suggestions = seed.trim() ? [seed, ...suffixes.map(suffix =>
    en ? seed.trim().toLowerCase() + " " + suffix : seed.trim() + suffix
  )] : [];
  list.replaceChildren();
  for (const phrase of suggestions) {
    const row = document.createElement("button");
    row.className = "row";
    row.type = "button";
    row.tabIndex = -1;
    row.innerHTML = '<span aria-hidden="true" class="sparkle">✦</span><span class="phrase"></span><span aria-hidden="true" class="glass"><svg viewBox="0 0 24 24" fill="none" stroke="#bbb4bf"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 6 6"/></svg></span>';
    row.querySelector(".phrase").textContent = phrase;
    list.append(row);
  }
  list.scrollTop = 0;
  renderScroll();
}

function choose(step) {
  const next = Math.max(0, Math.min(suggestions.length, step));
  list.scrollTo({ top: next * rowHeight, behavior: reduced.matches ? "instant" : "smooth" });
  output.value = phraseAt(next);
}

list.addEventListener("scroll", renderScroll);
input.addEventListener("input", () => build(input.value));
input.addEventListener("keydown", event => {
  if (!["ArrowDown", "ArrowUp"].includes(event.key)) return;
  event.preventDefault();
  choose(Math.round(list.scrollTop / rowHeight) + (event.key === "ArrowDown" ? 1 : -1));
});
clear.addEventListener("click", () => { build(""); input.focus(); });

list.addEventListener("click", event => {
  const row = event.target.closest(".row");
  if (row && !suppressClick) choose([...list.children].indexOf(row) + 1);
});
list.addEventListener("pointerdown", event => {
  if (event.pointerType === "mouse" && event.button === 0) {
    drag = { id: event.pointerId, startY: event.clientY, top: list.scrollTop };
    suppressClick = false;
  }
});
list.addEventListener("pointermove", event => {
  if (!drag || drag.id !== event.pointerId || !(event.buttons & 1)) return;
  const dy = event.clientY - drag.startY;
  if (!suppressClick && Math.abs(dy) < 4) return;
  suppressClick = true;
  list.setPointerCapture(event.pointerId);
  list.classList.add("dragging");
  list.scrollTop = drag.top - dy;
});
function endDrag() {
  if (!drag) return;
  drag = null;
  const step = Math.round(list.scrollTop / rowHeight);
  list.classList.remove("dragging");
  if (suppressClick) {
    choose(step);
    setTimeout(() => { suppressClick = false; }, 0);
  }
}
list.addEventListener("pointerup", endDrag);
list.addEventListener("pointercancel", endDrag);
build(en ? "Bangalore" : "班加罗尔");
