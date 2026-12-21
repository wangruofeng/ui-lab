import { panel, status, button, slider, t, id } from "./common.js";

const history = id === "history";
const compare = id === "compare";
const clues = [
  t("待测包裹", "Mystery parcel"),
  t("比 30 cm 的书宽", "Wider than a 30 cm book"),
  ...(history ? [t("标签模糊，范围不变", "Unreadable label, no change")] : []),
  t("能装进 65 cm 的箱子", "Fits inside a 65 cm box"),
  t("至少需要 44 cm 的开口", "Needs at least 44 cm of clearance"),
  t("实测宽度", "Measured width"),
];
const bounds = [[0, 100], [31, 100], ...(history ? [[31, 100]] : []), [31, 65], [44, 65], [48, 48]];
const last = bounds.length - 1;
let step = history ? last : 0;
panel.className = "paper";
panel.innerHTML = "<h3></h3>";
function ruler(label) {
  const row = document.createElement("div");
  panel.append(row);
  row.innerHTML =
    '<div class="row"><small>' +
    label +
    '</small><b></b></div><div class="track"><div></div></div><div class="row"><small>0</small><small>50</small><small>100 cm</small></div>';
  return ([lo, hi]) => {
    row.querySelector("b").textContent = (lo === hi ? lo : lo + "–" + hi) + " cm";
    Object.assign(row.querySelector(".track div").style, { left: lo + "%", width: hi - lo + "%" });
  };
}
const delayed = compare && ruler(t("末尾揭晓", "Delayed"));
const live = ruler(t("当前范围 · 整厘米", "Live · whole cm"));
const back = button(t("上一步", "Back"), () => show(step - 1));
const scrub = history && slider(t("步骤", "Step"), last, step, show);
const next = button("", () => show((step + 1) % (last + 1)));
function show(i) {
  step = i;
  if (history) scrub.value = step;
  back.disabled = step === 0;
  next.textContent =
    step === last ? t("重置", "Reset") : step === last - 1 ? t("揭晓", "Reveal") : t("下一步", "Next");
  panel.querySelector("h3").textContent = clues[i];
  if (compare) delayed(bounds[i === last ? last : 0]);
  live(bounds[i]);
  status.textContent = i + " / " + last + " · " + panel.lastElementChild.querySelector("b").textContent;
}
show(step);
