import { t } from "../../app/locale.js";

const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const ease = "cubic-bezier(.22,1,.36,1)";
const cross = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="m3 3 6 6m0-6L3 9"/></svg>';
const removeButton = name => `<button class="td-remove" aria-label="${t("移除", "Remove")} ${name}">${cross}</button>`;

const floatingLabel = {
  markup: `<div class="td-email">
    <input id="td-email" type="email" autocomplete="off" spellcheck="false" placeholder=" " aria-describedby="td-email-help">
    <label for="td-email">${t("邮箱", "Email")}</label>
    <div id="td-email-help" role="status">
      <span>${t("我们不会分享你的邮箱", "We never share it")}</span>
      <span aria-hidden="true">${t("格式正确", "Looks good")}</span>
    </div>
  </div>`,
  connect(stage) {
    const input = stage.querySelector("input");
    const [hint, ok] = stage.querySelectorAll("span");
    input.addEventListener("input", () => {
      const valid = /^[^@\s]+@[^@\s]+\.[a-z]{2,}$/i.test(input.value);
      hint.ariaHidden = String(valid);
      ok.ariaHidden = String(!valid);
    });
  },
};

const sheet = {
  markup: `<div class="td-sheet">
    <button class="demo-trigger" aria-haspopup="dialog" aria-expanded="false">${t("打开面板", "Open sheet")}</button>
    <div class="td-backdrop"></div>
    <div class="td-sheet-panel" role="dialog" aria-labelledby="td-sheet-title" tabindex="-1" inert>
      <span id="td-sheet-title">${t("编辑资料", "Edit profile")}</span>
      <i></i><i></i>
      <button class="demo-trigger">${t("完成", "Done")}</button>
    </div>
  </div>`,
  connect(stage) {
    const root = stage.querySelector(".td-sheet");
    const panel = root.querySelector('[role="dialog"]');
    const [open, done] = root.querySelectorAll("button");
    let drag;
    function settle(close) {
      drag = null;
      panel.classList.remove("is-dragging");
      panel.style.translate = "";
      if (close) {
        open.setAttribute("aria-expanded", "false");
        panel.inert = true;
        open.focus({ preventScroll: true });
      }
    }
    open.onclick = () => {
      open.setAttribute("aria-expanded", "true");
      panel.inert = false;
      panel.focus({ preventScroll: true });
    };
    done.onclick = root.querySelector(".td-backdrop").onclick = () => settle(true);
    root.addEventListener("keydown", event => {
      if (event.key !== "Escape" || panel.inert) return;
      event.stopPropagation();
      settle(true);
    });
    panel.onpointerdown = event => {
      if (drag || event.button !== 0 || event.target.closest("button")) return;
      drag = { id: event.pointerId, y: event.clientY, start: event.timeStamp, distance: 0 };
      panel.setPointerCapture(drag.id);
      panel.classList.add("is-dragging");
    };
    panel.onpointermove = event => {
      if (event.pointerId !== drag?.id) return;
      const dy = event.clientY - drag.y;
      drag.distance = dy < 0 ? dy * .2 : dy;
      panel.style.translate = `0 ${drag.distance}px`;
    };
    panel.onpointerup = event => {
      if (event.pointerId !== drag?.id) return;
      const speed = drag.distance / Math.max(1, event.timeStamp - drag.start);
      settle(drag.distance > panel.offsetHeight * .3 || speed > .6);
    };
    panel.onlostpointercapture = event => {
      if (event.pointerId === drag?.id) settle(false);
    };
  },
};

const chip = name => `<div class="td-chip"><div><span>${name}${removeButton(name)}</span></div></div>`;
const chips = {
  markup: `<div class="td-chips">${["Radix", "React", "CSS"].map(chip).join("")}
    <button class="demo-trigger">${t("添加", "Add")}</button></div>`,
  connect(stage) {
    const row = stage.querySelector(".td-chips");
    const add = row.querySelector(".demo-trigger");
    const pool = ["Vue", "Figma", "Motion", "Svelte"];
    let index = 0;
    function remove(item) {
      if (item.contains(document.activeElement)) add.focus({ preventScroll: true });
      item.inert = true;
      item.style.width = `${item.offsetWidth}px`;
      void item.offsetWidth;
      item.style.width = "0px";
      item.classList.add("is-folded");
      if (reduced()) item.remove();
      else setTimeout(() => item.remove(), 320);
    }
    row.onclick = event => {
      const button = event.target.closest("button");
      if (button?.matches(".td-remove")) return remove(button.closest(".td-chip"));
      if (button !== add) return;
      const active = [...row.querySelectorAll(".td-chip:not(.is-folded)")];
      add.insertAdjacentHTML("beforebegin", chip(pool[index++ % pool.length]));
      const item = add.previousElementSibling;
      item.classList.add("is-folded");
      item.style.width = "0px";
      // Use each chip's final width even if the preceding click is still animating.
      const measure = node => node.firstElementChild.offsetWidth;
      const width = measure(item);
      let used = active.reduce((sum, node) => sum + measure(node), width + add.offsetWidth);
      for (const oldest of active) {
        if (used <= row.clientWidth) break;
        used -= measure(oldest);
        remove(oldest);
      }
      item.classList.remove("is-folded");
      item.style.width = `${width}px`;
    };
  },
};

const people = [["Ada Park", "1,240"], ["Linus Moe", "980"], ["Grace Ito", "3,410"], ["Alan Ruiz", "615"], ["Margo Lee", "2,050"]];
function person([name, amount]) {
  const initials = name.split(" ").map(part => part[0]).join("");
  return `<div class="td-person"><div><div><b aria-hidden="true">${initials}</b>${name}<span>$${amount}</span>${removeButton(name)}</div></div></div>`;
}
const rows = {
  markup: `<div class="td-people">
    <button class="demo-trigger">${t("添加行", "Add row")}</button>
    <div aria-live="polite">${people.slice(0, 3).map(person).join("")}</div>
  </div>`,
  connect(stage) {
    const add = stage.querySelector(".demo-trigger");
    const list = add.nextElementSibling;
    let next = 3;
    function remove(item) {
      if (item.contains(document.activeElement)) add.focus({ preventScroll: true });
      item.inert = true;
      item.classList.add("is-folded");
      if (reduced()) item.remove();
      else setTimeout(() => item.remove(), 390);
    }
    list.onclick = event => {
      const button = event.target.closest(".td-remove");
      if (button) remove(button.closest(".td-person"));
    };
    // Serialize additions so a burst of clicks never opens a fifth row.
    let queue = Promise.resolve();
    add.onclick = () => {
      queue = queue.then(async () => {
        const active = list.querySelectorAll(".td-person:not(.is-folded)");
        if (active.length >= 4) {
          remove(active[active.length - 1]);
          if (!reduced()) await new Promise(resolve => setTimeout(resolve, 390));
        }
        if (!list.isConnected) return;
        list.insertAdjacentHTML("afterbegin", person(people[next++ % people.length]));
        const item = list.firstElementChild;
        item.classList.add("is-folded");
        void item.offsetHeight;
        item.classList.remove("is-folded");
        if (!reduced()) item.firstElementChild.firstElementChild.animate(
          [{ backgroundColor: "#17181c0f" }, { backgroundColor: "transparent" }],
          { duration: 1200, easing: "ease-out" },
        );
      });
    };
  },
};

const pager = {
  markup: `<div class="td-pager">
    <div role="status"></div>
    <div>${[0, 1, 2, 3, 4, 5, 6].map(n => n === 0 || n === 6
      ? `<button aria-label="${n ? t("下一页", "Next page") : t("上一页", "Previous page")}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="m6 4 4 4-4 4"/></svg></button>`
      : `<button>${n}</button>`).join("")}</div>
  </div>`,
  connect(stage) {
    const root = stage.querySelector(".td-pager");
    const buttons = [...root.querySelectorAll("button")];
    let current;
    function go(page) {
      current = page;
      root.style.setProperty("--page", page - 1);
      buttons.forEach((button, index) => {
        if (index === page) button.setAttribute("aria-current", "page");
        else button.removeAttribute("aria-current");
      });
      buttons[0].disabled = page === 1;
      buttons[6].disabled = page === 5;
      const end = page * 10;
      root.firstElementChild.textContent = t(`第 ${end - 9} 至 ${end} 条，共 50 条`, `Showing ${end - 9} to ${end} of 50`);
    }
    buttons.forEach((button, i) => button.onclick = () => go(i === 0 ? current - 1 : i === 6 ? current + 1 : i));
    go(1);
  },
};

const arrow = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 10V2m-3 3 3-3 3 3"/></svg>';
const table = {
  markup: `<table class="td-sort">
    <thead><tr><th><button>${t("姓名", "Name")}${arrow}</button></th><th><button>${arrow}${t("金额", "Amount")}</button></th></tr></thead>
    <tbody>${[["Ada", 1240], ["Linus", 980], ["Grace", 3410], ["Alan", 615], ["Margaret", 2050]].map(([name, amount]) =>
      `<tr data-name="${name}" data-amount="${amount}"><td>${name}</td><td>$${amount.toLocaleString("en-US")}</td></tr>`).join("")}</tbody>
  </table>`,
  connect(stage) {
    const body = stage.querySelector("tbody");
    const headers = stage.querySelectorAll("th");
    headers.forEach((header, index) => {
      header.querySelector("button").onclick = () => {
        const last = header.getAttribute("aria-sort");
        const ascending = last ? last === "descending" : !index;
        headers.forEach(h => h.removeAttribute("aria-sort"));
        header.setAttribute("aria-sort", ascending ? "ascending" : "descending");
        const positions = [...body.rows].map(row => ({ row, top: row.getBoundingClientRect().top }));
        positions.sort(({ row: a }, { row: b }) => {
          const delta = index ? a.dataset.amount - b.dataset.amount : a.dataset.name.localeCompare(b.dataset.name);
          return ascending ? delta : -delta;
        });
        for (const { row } of positions) {
          row.getAnimations().forEach(animation => animation.cancel());
          body.append(row);
        }
        if (reduced()) return;
        for (const { row, top } of positions) {
          const distance = top - row.getBoundingClientRect().top;
          if (distance) row.animate([{ translate: `0 ${distance}px` }, { translate: "0 0" }], { duration: 300, easing: ease });
        }
      };
    });
  },
};

export const stateChangeDemos = {
  "floating-label": floatingLabel,
  "drawer-sheet": sheet,
  "chip-add-and-remove": chips,
  "list-row-enter-and-exit": rows,
  pagination: pager,
  "table-sort-reorder": table,
};
