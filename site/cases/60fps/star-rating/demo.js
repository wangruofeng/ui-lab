const english = new URLSearchParams(location.search).get("lang") === "en";
const t = (zh,en) => english ? en : zh;
document.documentElement.lang = t("zh-CN","en");
document.title = t("滑动星级并填写反馈","Slide to rate an experience");
const form = document.querySelector("form");
const slider = form.querySelector('[type="range"]');
const stars = form.querySelector(".stars");
const fields = form.querySelector(".details");
const topics = form.querySelector(".topics");
const comment = form.querySelector(".comment input");
const action = form.querySelector(".action");
form.querySelector("h1").textContent = t("评价你的体验","Rate your experience");
slider.setAttribute("aria-label",t("评分","Rating"));
comment.placeholder = t("写下评论","Write a comment");
comment.setAttribute("aria-label",comment.placeholder);

for (let i = 0; i < 5; i++) {
  const star = document.createElement("span");
  star.textContent = "★";
  stars.append(star);
}
for (const [zh,en] of [["能量预测","Energy Prediction"],["智能规划","Magic Planner"],["设计","Design"],["速度","Speed"],["动效","Animations"]]) {
  const button = document.createElement("button");
  button.type = "button";
  button.textContent = t(zh,en);
  button.setAttribute("aria-pressed","false");
  button.addEventListener("click", () => button.setAttribute("aria-pressed",String(button.getAttribute("aria-pressed") !== "true")));
  topics.append(button);
}

function showRating(value,fill = value / 5) {
  slider.value = String(value);
  slider.setAttribute("aria-valuetext", english ? value + " out of five" : value + " 星");
  form.style.setProperty("--fill",(fill * 100) + "%");
  [...stars.children].forEach((star,index) => star.classList.toggle("on",index < value));
  form.classList.toggle("expanded",value > 0);
  fields.inert = value === 0;
  form.querySelector("h2").textContent = value > 3 ? t("你最喜欢什么？","What did you like the most?") : t("哪些方面可以改进？","What can be improved?");
  action.textContent = value > 0 ? t("提交","Submit") : t("取消","Cancel");
}

function scrub(event) {
  const bounds = slider.getBoundingClientRect();
  const ratio = Math.max(0,Math.min(1,(event.clientX - bounds.left) / bounds.width));
  showRating(Math.max(1,Math.min(5,Math.ceil((ratio - .05) / .18))),ratio);
}
slider.addEventListener("pointerdown",event => {
  if (event.button !== 0 || !event.isPrimary) return;
  event.preventDefault();
  slider.focus();
  slider.setPointerCapture(event.pointerId);
  scrub(event);
});
slider.addEventListener("pointermove",event => { if (slider.hasPointerCapture(event.pointerId)) scrub(event); });
slider.addEventListener("input", () => showRating(Number(slider.value)));
// Handle the demo action locally, including implicit clicks from the comment field.
action.addEventListener("click",event => {
  event.preventDefault();
  form.reset();
  for (const button of topics.children) button.setAttribute("aria-pressed","false");
  showRating(0);
  slider.focus();
});
showRating(0);
