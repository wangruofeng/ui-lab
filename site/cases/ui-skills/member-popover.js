import { t } from "../../app/locale.js";

const members = [
  { initials: "JL", name: t("江岚", "Jiang Lan"), role: t("产品设计师", "Product designer") },
  { initials: "CY", name: t("陈予", "Chen Yu"), role: t("前端工程师", "Frontend engineer") },
];

function panel(anchored) {
  const side = anchored ? "after" : "before";
  const label = anchored ? t("调整后 · 从头像展开", "After · From the avatar")
    : t("调整前 · 从中心展开", "Before · From the center");
  return `<section class="panel member-panel" data-origin="${side}" aria-labelledby="member-${side}">
    <h3 id="member-${side}">${label}</h3>
    <div class="member-stage">
      <div class="member-strip" role="group" aria-label="${t("项目成员", "Project members")}">
        ${members.map(({ name, role, initials }, i) => `<div class="member">
          <button type="button" data-member="${i}" aria-expanded="false" aria-controls="profile-${side}-${i}">
            ${name}<span class="member-avatar" aria-hidden="true">${initials}</span>
          </button>
          <div class="member-profile" id="profile-${side}-${i}" hidden>
            <strong>${name}</strong><span>${role}</span>
          </div>
        </div>`).join("")}
      </div>
    </div>
  </section>`;
}

export const memberPopoverDemo = {
  render() {
    return `<section class="comparison" aria-label="${t("成员名片展开方式对照", "Compare profile card animations")}" aria-describedby="member-guide">
      <div class="pair">${panel(false)}${panel(true)}</div>
      <p class="member-guide" id="member-guide">${t("点一个头像，两张名片会同时展开。看圆点的位置：一张从卡片中央展开，另一张从头像下方展开。", "Select an avatar to open both cards. Watch the dots: one card grows from its center, the other from just below the avatar.")}</p>
    </section>`;
  },
  connect(section) {
    const buttons = [...section.querySelectorAll("[data-member]")];
    function show(member) {
      for (const button of buttons) {
        const open = button.dataset.member === member;
        button.setAttribute("aria-expanded", String(open));
        button.nextElementSibling.hidden = !open;
      }
    }
    for (const button of buttons) {
      button.addEventListener("click", () => {
        button.focus({ preventScroll: true });
        show(button.getAttribute("aria-expanded") === "true" ? null : button.dataset.member);
      });
      button.addEventListener("blur", event => {
        if (!buttons.includes(event.relatedTarget)) show(null);
      });
      button.addEventListener("keydown", event => {
        if (event.key === "Escape" && section.querySelector('[aria-expanded="true"]')) {
          event.stopPropagation();
          show(null);
        }
      });
    }
  },
};
