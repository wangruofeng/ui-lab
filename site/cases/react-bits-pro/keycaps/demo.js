import { t } from "../demo-locale.js";

const plate = document.querySelector(".plate");
const mode = document.querySelector("#mode");
const auto = document.querySelector("#auto");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const keys = [..."SHIP IT↵"].map(letter => {
  const key = document.createElement("button");
  key.className = "key";
  key.dataset.match = letter === "↵" ? "ENTER" : letter;
  if (letter === " ") key.classList.add("space");
  if (letter === "↵") key.classList.add("accent");
  key.setAttribute("aria-label", letter === " " ? t("空格","Space") : key.dataset.match);
  key.appendChild(document.createElement("span")).textContent = letter;
  plate.append(key);
  return key;
});
const timers = new Map();
function press(key, hold) {
  clearTimeout(timers.get(key));
  key.classList.add("down");
  timers.set(key, setTimeout(() => key.classList.remove("down"), hold));
}
keys.forEach(key => key.addEventListener("click", () => press(key, 140)));
document.addEventListener("keydown", event => {
  if (!plate.contains(document.activeElement) && !plate.matches(":hover")) return;
  if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) return;
  const matches = keys.filter(key => key.dataset.match === event.key.toUpperCase());
  if (plate.contains(document.activeElement) && ["Enter"," "].includes(event.key)) return;
  if (matches.length) event.preventDefault();
  matches.forEach(key => press(key, 160));
});
let index = 0;
let timer;
let visible = false;
function schedule() {
  clearTimeout(timer);
  if (!visible || !auto.checked || reduced.matches || plate.matches(":hover, :focus-within")) return;
  const wave = mode.value === "wave";
  const combo = mode.value === "combo";
  const beat = wave ? 75 : 155;
  press(keys[index], combo ? (keys.length-index)*beat + 180 : wave ? 180 : 110);
  index = (index+1) % keys.length;
  timer = setTimeout(schedule, index ? beat : 1400);
}
function restart() {
  index = 0;
  schedule();
}
auto.onchange = mode.onchange = reduced.onchange = restart;
plate.onpointerenter = plate.onpointerleave = plate.onfocusin = schedule;
plate.onfocusout = () => queueMicrotask(schedule);
new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; schedule(); }).observe(plate);
