const en = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh, english) => en ? english : zh;
document.documentElement.lang = en ? "en" : "zh-CN";

const finishes = {
  gray: [t("太空灰", "Space Gray"), "#575762", "#656570"],
  pink: [t("玫瑰金", "Rose Gold"), "#dda29e", "#eabbb2"],
  lavender: [t("薰衣草紫", "Lavender"), "#9d8dc1", "#baa9df"],
  silver: [t("铂金", "Platinum"), "#d0d0d0", "#969698"],
  black: [t("黑色", "Black"), "#292929", "#1c1c1c"],
  gold: [t("金色", "Gold"), "#cda967", "#efd097"],
  gradient: [t("洋红渐变", "Magenta"), "#cc2059", "#1c2c72"],
};
const cards = [
  ["Premium", ["gray", "pink", "lavender"], t("柔和光泽与光滑表面，触感与观感同样细腻。","A soft sheen on a smooth surface, made to feel as good as it looks.")],
  ["Ultra", ["silver"], t("轮廓精细，铂金表面随转动泛出亮光。","Precision detailing catches the light across the platinum finish.")],
  ["Metal", ["black", "gold", "gray", "pink"], t("厚实的不锈钢表面，搭配你喜欢的颜色。","A solid stainless steel finish in your choice of color.")],
  ["Plus", ["gradient"], t("明亮的洋红色带着金属光泽，为日常增添色彩。","Bright magenta with a metallic sheen brings a little color to the everyday.")],
  ["Standard", ["gradient"], t("一张日常使用的非接触式卡片，表面光滑、色彩明亮。","An everyday contactless card with a smooth surface and a bright metallic finish.")],
];
const deck = document.querySelector(".deck");
const choices = document.querySelector(".choices");
const palette = document.querySelector(".palette");
const details = document.querySelector(".details");
const plan = document.querySelector(".plan");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
deck.setAttribute("aria-label", t("选择卡片，左右滑动或使用方向键", "Select a card by swiping or using the arrow keys"));
palette.setAttribute("aria-label", t("卡面颜色", "Card finish"));
const selected = cards.map(() => 0);
let position = 0;
let index = 0;
let shown = -1;
let pointer;
let frame;

function gradient(key) {
  const [, from, to] = finishes[key];
  return `linear-gradient(140deg, ${from}, ${to})`;
}

const faces = cards.map(([name, colors], i) => {
  const card = document.createElement("div");
  card.className = "card " + name.toLowerCase();
  card.setAttribute("aria-hidden", "true");
  const network = name === "Ultra" || name === "Metal";
  card.innerHTML = `<div class="surface"><span class="brand">Orbit</span><b class="chip"></b>
    <span class="holder">CARDHOLDER NAME</span>${network ? '<i class="network"></i>' : '<span class="debit">DEBIT</span>'}
    </div><div class="surface reverse"><b class="stripe"></b><span class="numerals">0000 0000 0000 0000</span></div>`;
  card.style.setProperty("--finish", gradient(colors[selected[i]]));
  deck.append(card);
  return card;
});

function showDetails(next, initial = false) {
  const [name, colors, description] = cards[next];
  const selectedColor = selected[next];
  const label = colors.length === 1 && colors[0] === "gradient" ? name : name + " · " + finishes[colors[selectedColor]][0];
  details.querySelector("strong").textContent = label;
  details.querySelector("p").textContent = description;
  plan.textContent = next === 1 || next === 2 ? "◆  " + t("需订阅 " + name + " 套餐", name + " plan required") : "";
  if (shown !== next) {
    choices.replaceChildren();
    colors.forEach((key, i) => {
      const button = document.createElement("button");
      button.type = "button";
      button.setAttribute("aria-label", finishes[key][0]);
      button.innerHTML = "<span></span>";
      button.style.setProperty("--finish", gradient(key));
      button.addEventListener("click", () => {
        selected[next] = i;
        faces[next].style.setProperty("--finish", gradient(key));
        showDetails(next);
      });
      choices.append(button);
    });
    if (!initial && !reduced.matches) details.animate([{opacity:0.25},{opacity:1}], {duration:180});
  }
  shown = next;
  for (const [i, button] of Array.from(choices.children).entries()) {
    button.setAttribute("aria-pressed", String(i === selectedColor));
  }
  choices.style.transform = `translate(calc(-5.9cqw - ${selectedColor * 14.9}cqw), -50%)`;
  deck.setAttribute("aria-valuenow", String(next + 1));
  deck.setAttribute("aria-valuetext", label);
}

function render() {
  faces.forEach((face, i) => {
    const offset = i - position;
    const turn = Math.sign(offset) * Math.sin(Math.min(1, Math.abs(offset)) * Math.PI);
    const angle = reduced.matches ? 0 : -turn * 91;
    face.style.transform = `translateX(${offset * 121.4}%) rotateY(${angle}deg)`;
    face.style.zIndex = String(10 - Math.round(Math.abs(offset) * 3));
    face.style.setProperty("--shine", reduced.matches ? 0 : Math.abs(turn) * .8);
    face.style.setProperty("--sheen-position", (50 + turn * 50) + "%");
  });
  const next = Math.max(0, Math.min(cards.length - 1, Math.round(position)));
  if (next !== shown) showDetails(next);
}

function settle(target) {
  cancelAnimationFrame(frame);
  index = Math.max(0, Math.min(cards.length - 1, target));
  const origin = position;
  const start = performance.now();
  function update(time) {
    const progress = reduced.matches ? 1 : Math.min(1, (time - start) / 390);
    position = origin + (index - origin) * (1 - (1 - progress) ** 3);
    render();
    if (progress < 1) frame = requestAnimationFrame(update);
  }
  frame = requestAnimationFrame(update);
}

deck.addEventListener("pointerdown", event => {
  if (event.button !== 0 || pointer) return;
  cancelAnimationFrame(frame);
  pointer = {id:event.pointerId, x:event.clientX, position, time:performance.now()};
  deck.setPointerCapture(event.pointerId);
});
deck.addEventListener("pointermove", event => {
  if (pointer?.id !== event.pointerId) return;
  const travel = (pointer.x - event.clientX) / (deck.clientWidth * .76);
  position = Math.min(cards.length - .88, Math.max(-.12, pointer.position + travel));
  render();
});
deck.addEventListener("pointerup", event => {
  if (pointer?.id !== event.pointerId) return;
  const movement = pointer.x - event.clientX;
  const flick = Math.abs(movement) > 18 && Math.abs(movement) / Math.max(1, performance.now() - pointer.time) > .25;
  const target = flick ? Math.round(pointer.position) + Math.sign(movement) : Math.round(position);
  pointer = null;
  settle(target);
});
deck.addEventListener("lostpointercapture", () => {
  if (pointer) { pointer = null; settle(index); }
});
deck.addEventListener("keydown", event => {
  const to = {ArrowRight:index + 1, ArrowLeft:index - 1, End:cards.length - 1, Home:0};
  if (!(event.key in to)) return;
  event.preventDefault();
  settle(to[event.key]);
});
showDetails(0, true);
render();
