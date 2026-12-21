import { panel, status, button, t } from "./common.js";

const names = [t("个人空间", "Personal"), t("设计小组", "Studio")];
const counts = [0, 0];
let active = 0;
panel.className = "paper";
panel.innerHTML = '<div class="picks-spaces"></div><div class="picks-identities"></div>';
const spaces = panel.firstElementChild;
const identities = panel.lastElementChild;
const caption = t("新增笔记", "Add note");
const tabs = names.map((name, index) => {
  const tab = button(name, () => {
    active = index;
    render();
  });
  spaces.append(tab);
  return tab;
});
const add = button("", () => {
  counts[active]++;
  render();
  status.textContent = t("已添加到 ", "Added to ") + names[active];
});
button(t("重置", "Reset"), () => {
  counts.fill(0);
  active = 0;
  render();
});
function render() {
  tabs.forEach((tab, i) => {
    tab.setAttribute("aria-pressed", String(active === i));
    tab.textContent = names[i] + " · " + counts[i];
  });
  const name = names[active];
  identities.innerHTML = `
 <div><small>${t("仅头像", "Avatar only")}</small><span aria-hidden="true" class="picks-avatar a${active}">${name[0]}</span><b>${caption}</b></div>
 <div><small>${t("明确目的地", "Named destination")}</small><span aria-hidden="true" class="picks-avatar a${active}">${name[0]}</span><b>${name}</b></div>`;
  add.textContent = t("新增笔记到", "Add to ") + name;
  status.textContent = t("当前空间 · ", "Active · ") + name + " · " + counts[active] + t(" 条笔记", " notes");
}
render();
