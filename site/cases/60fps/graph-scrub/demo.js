// UI Lab's sample series follows the visible weekly chart in the Revolut recording.
const anchors = [
  [14, 71], [19, 85], [23, 71], [32, 47], [37, 52], [44, 52], [48, 45], [51, 30],
  [54, 54], [61, 72], [66, 77], [78, 79], [84, 76], [88, 77], [98, 70], [108, 70],
  [113, 75], [119, 67], [126, 67], [132, 77], [142, 70], [150, 69], [154, 81],
  [158, 119], [164, 146], [168, 170], [172, 215], [175, 194], [180, 204], [183, 173],
  [188, 147], [193, 189], [198, 177], [204, 128], [211, 114], [219, 101], [224, 115],
  [229, 109], [235, 126], [241, 114], [247, 141], [254, 134], [259, 126], [264, 121],
  [270, 111], [277, 116], [285, 121], [290, 129], [295, 89], [301, 90], [306, 78],
  [311, 60], [316, 64],
];
const startX = anchors[0][0];
const endX = anchors.at(-1)[0];
const base = 84136.35;
const closing = 84283.52;
const peak = 85694.15;
const low = 78519.57;
const en = new URLSearchParams(location.search).get("lang") === "en";
const text = (zh, english) => en ? english : zh;
const amounts = new Intl.NumberFormat("en-GB", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const money = amount => "£" + amounts.format(amount);
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const chart = document.querySelector(".chart");
const series = chart.querySelector(".series");
const shine = chart.querySelector(".shine");
const bloom = chart.querySelector(".bloom");
const cursor = chart.querySelector(".cursor");
const strip = chart.querySelector("#strip ellipse");
const price = document.querySelector(".price");
const difference = document.querySelector(".difference");
const percent = document.querySelector(".percent");
const caption = document.querySelector(".caption");
const date = document.querySelector(".date");
const periods = document.querySelector(".periods");
const styleButton = document.querySelector(".style-button");
const labels = ["1D", "1W", "1M", "6M", "1Y", "5Y", "All"];
const captions = en
  ? ["Today", "Past week", "Past month", "Past 6 months", "Past year", "Past 5 years", "All time"]
  : ["今天", "过去一周", "过去一月", "过去半年", "过去一年", "过去五年", "全部时间"];
const formatter = new Intl.DateTimeFormat(en ? "en-US" : "zh-CN", {
  month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC",
});

document.documentElement.lang = en ? "en" : "zh-CN";
chart.setAttribute("aria-label", text("BTC 价格历史，使用方向键查看，按 Esc 回到摘要", "BTC price history. Use arrow keys to inspect and Escape to return to the summary."));
periods.setAttribute("aria-label", text("显示时段", "Time period"));
styleButton.setAttribute("aria-label", text("切换图表样式", "Toggle chart style"));

let period = 1;
let ticks = false;
let activePointer = null;
let selectedX = null;
let glowX = endX;
let frame;
let previousTime;

function plotY(x) {
  let end = anchors.findIndex(([px]) => px >= x);
  if (end < 1) return end === 0 ? anchors[0][1] : anchors.at(-1)[1];
  const [x0, y0] = anchors[end - 1];
  const [x1, y1] = anchors[end];
  const before = anchors[Math.max(0, end - 2)];
  const after = anchors[Math.min(anchors.length - 1, end + 1)];
  const t = (x - x0) / (x1 - x0);
  const m0 = (y1 - before[1]) / (x1 - before[0]) * (x1 - x0);
  const m1 = (after[1] - y0) / (after[0] - x0) * (x1 - x0);
  return y0 + (y1 - y0) * t * t * (3 - 2 * t) + m0 * t * (1 - t) ** 2 - m1 * t * t * (1 - t);
}

const points = Array.from({ length: endX - startX + 1 }, (_, i) => {
  const x = startX + i;
  return [x, plotY(x)];
});

function drawSeries() {
  const data = ticks
    ? points.filter((_, i) => i % 5 === 0).map(([x, y]) => `M${x} ${y - 3}v7`).join(" ")
    : "M" + points.map(([x, y]) => `${x} ${y.toFixed(2)}`).join(" L");
  for (const path of [series, shine, bloom]) path.setAttribute("d", data);
  styleButton.setAttribute("aria-pressed", String(ticks));
}

function showQuote() {
  const inspecting = selectedX !== null;
  const fraction = inspecting ? (selectedX - startX) / (endX - startX) : 1;
  const value = inspecting && selectedX < endX
    ? peak - ((plotY(selectedX) - 30) / (215 - 30)) * (peak - low)
    : closing;
  const change = value - base;
  price.textContent = money(value);
  difference.textContent = (change < 0 ? "−" : "+") + money(Math.abs(change));
  percent.classList.toggle("loss", change < 0);
  percent.textContent = (change < 0 ? "▼" : "▲") + " " + Math.abs(change / base * 100).toFixed(2) + "%";
  caption.textContent = inspecting ? "" : " · " + captions[period];
  const minutes = Math.floor(fraction * 6 * 24 * 4) * 15;
  date.textContent = inspecting ? formatter.format(Date.UTC(2025, 0, 24, 0, minutes)) : "";
  chart.setAttribute("aria-valuenow", String(Math.round(fraction * 100)));
  chart.setAttribute("aria-valuetext", [price.textContent, date.textContent || captions[period]].join(", "));
}

function placeGlow() {
  strip.setAttribute("cx", String(glowX));
  strip.setAttribute("cy", String(plotY(glowX)));
}

function chase(time) {
  frame = null;
  if (selectedX === null) return;
  const elapsed = Math.min(64, time - previousTime);
  previousTime = time;
  // Only the glow eases. After about 160ms it has covered 95% of the distance.
  glowX += (selectedX - glowX) * (1 - Math.exp(-elapsed / 53));
  if (Math.abs(selectedX - glowX) < 0.12) glowX = selectedX;
  placeGlow();
  if (glowX !== selectedX) frame = requestAnimationFrame(chase);
}

function inspect(x) {
  const next = Math.min(endX, Math.max(startX, x));
  if (selectedX === null || motion.matches) {
    glowX = next;
    placeGlow();
  }
  selectedX = next;
  cursor.setAttribute("transform", `translate(${next} 0)`);
  chart.classList.add("scrubbing");
  if (!motion.matches && !frame && next !== glowX) {
    previousTime = performance.now();
    frame = requestAnimationFrame(chase);
  }
  showQuote();
}

function release() {
  if (frame) cancelAnimationFrame(frame);
  frame = null;
  activePointer = null;
  selectedX = null;
  chart.classList.remove("scrubbing", "pointer-scrub");
  showQuote();
}

function position(event) {
  const bounds = chart.getBoundingClientRect();
  return (event.clientX - bounds.left) * 390 / bounds.width;
}

chart.addEventListener("pointerdown", event => {
  if (activePointer !== null || event.button !== 0) return;
  activePointer = event.pointerId;
  chart.classList.add("pointer-scrub");
  chart.setPointerCapture(event.pointerId);
  inspect(position(event));
});
chart.addEventListener("pointermove", event => {
  if (event.pointerId === activePointer) inspect(position(event));
});
chart.addEventListener("lostpointercapture", release);
chart.addEventListener("blur", release);
chart.addEventListener("keydown", event => {
  const x = selectedX ?? endX;
  const positions = { ArrowLeft: x - 6, ArrowRight: x + 6, Home: startX, End: endX };
  if (event.key === "Escape") release();
  else if (event.key in positions) {
    event.preventDefault();
    inspect(positions[event.key]);
  }
});

labels.forEach((label, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = label === "All" && !en ? "全部" : label;
  button.setAttribute("aria-pressed", String(i === period));
  button.setAttribute("aria-label", captions[i]);
  button.addEventListener("click", () => {
    periods.children[period].setAttribute("aria-pressed", "false");
    period = i;
    button.setAttribute("aria-pressed", "true");
    release();
  });
  periods.append(button);
});
styleButton.addEventListener("click", () => {
  release();
  ticks = !ticks;
  drawSeries();
});

drawSeries();
showQuote();
