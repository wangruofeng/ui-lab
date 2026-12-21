import { panel, status, button, t } from "./common.js";

const titles = [t("海边邮局", "Seaside Post"), t("雨声档案", "Rain Archive"), t("夜班电车", "Night Tram")];
const privateInfo = t("独处型 · 夜读者", "Solo reader · Night owl");
const answers = t("地点：海边　天气：雨天　时间：夜晚", "Coast · Rain · Evening");
panel.className = "paper picks-share";
const heading = document.createElement("h3");
const list = document.createElement("div");
const detail = document.createElement("div");
detail.className = "picks-note";
panel.append(heading, list, detail);

const preview = button(t("预览分享内容", "Preview sharing"), () => render("preview"));
const generate = button(t("生成文案", "Generate text"), () => render("text"));
const back = button("", () => render("private"));
const checks = titles.map((title) => {
  const label = document.createElement("label");
  const input = document.createElement("input");
  input.type = "checkbox";
  input.onchange = update;
  label.append(input, title);
  list.append(label);
  return input;
});
function update() {
  const names = titles.filter((_, i) => checks[i].checked);
  generate.disabled = !names.length;
  // Construct the public text exclusively from selected titles.
  detail.textContent = names.length
    ? t("我的片单", "My watchlist") + " · " + names.join(" / ")
    : t("请至少选一部", "Choose at least one title");
}
function render(view) {
  const restoreFocus = document.activeElement === back;
  const editing = view === "preview",
    full = view === "private";
  heading.textContent = full
    ? t("完整结果 · 仅自己可见", "Full result · Private")
    : editing
      ? t("公开预览", "Public preview")
      : t("分享文案", "Share text");
  preview.hidden = !full;
  generate.hidden = !editing;
  back.hidden = full;
  back.textContent = editing ? t("取消", "Cancel") : t("返回结果", "Back to results");
  list.hidden = view === "text";
  for (const input of checks) {
    input.hidden = !editing;
    if (full) input.checked = true;
  }
  if (full) {
    detail.textContent = privateInfo + "\n" + answers;
  } else update();
  status.textContent = full
    ? t("整张结果包含个人标签和三项回答", "The full card includes profile labels and three answers")
    : editing
      ? t("仅包含勾选的片名", "Only selected titles are included")
      : t("已生成，未发送", "Generated locally. Nothing sent.");
  if (editing) checks[0].focus();
  else if (!full) back.focus();
  else if (restoreFocus) preview.focus();
}
render("private");
