import { panel, status, button, t, id } from "./common.js";

const places = [
  [t("潮汐湾", "Tide Bay"), "#2871db", 1, 1, 0],
  [t("风帆岛", "Sail Isle"), "#ea8b32", 1, 0, 1],
  [t("白桦谷", "Birch Vale"), "#249777", 0, 0, 0],
  [t("松针岭", "Pine Ridge"), "#935ad6", 0, 1, 1],
];
const traits = [
  [t("临海", "Coast"), t("内陆", "Inland")],
  [t("有车站", "Rail"), t("无车站", "No rail")],
  [t("有灯塔", "Beacon"), t("无灯塔", "No beacon")],
];
const questions = [
  t("能看见海吗？", "Can you see the sea?"),
  t("附近有车站吗？", "Is there a station?"),
  t("能看到灯塔吗？", "Is there a beacon?"),
];
const answers = [];
const choices = [t("是", "Yes"), t("否", "No"), t("不知道", "Unknown")].map((label, i) =>
  button(label, () => {
    answers.push([question(), [1, 0, null][i]]);
    render();
  }),
);
const back = button(t("退回", "Back"), () => {
  answers.pop();
  render();
  choices[0].focus();
});
const reset = button(t("重置", "Reset"), () => {
  answers.length = 0;
  render();
  choices[0].focus();
});
function question() {
  return id === "branch" && answers[0]?.[1] === 1 ? 2 : answers.length;
}
panel.className = "paper";
function render() {
  const done = answers.length === (id === "filter" ? 3 : 2);
  const known = answers.filter(([, a]) => a !== null);
  const matches = places.filter((p) => known.every(([q, a]) => p[q + 2] === a));
  const reason = known.map(([q, a]) => traits[q][1 - a]).join(" · ");
  panel.innerHTML =
    "<h3>" +
    (done ? t("匹配结果", "Matches") : questions[question()]) +
    '</h3><div class="tiles">' +
    places
      .map(
        ([name, color], i) =>
          '<div style="--spot:' +
          color +
          '" class="tile ' +
          (matches.includes(places[i]) ? "" : "out") +
          '">' +
          name +
          "</div>",
      )
      .join("") +
    "</div>";
  const summary = matches.map((p) => p[0]).join(" / ") || t("线索冲突，请退回", "Conflict. Go back");
  status.textContent =
    (id === "explain" ? reason || t("暂无有效线索", "No evidence yet") : matches.length + " / 4") +
    " · " +
    summary;
  choices.forEach((el) => (el.hidden = done));
  back.disabled = !answers.length;
  reset.hidden = !done;
  if (done) back.focus();
}
render();
