import { t } from "./stage.js";

export function translatedOptions(labels) {
  return Object.fromEntries(Object.entries(labels).map(([value, zh]) => [t(zh, value), value]));
}

export function styleGuiSelects(gui) {
  for (const select of gui.domElement.querySelectorAll(".controller.option select")) {
    const wrapper = document.createElement("span");
    wrapper.className = "select-control";
    select.before(wrapper);
    wrapper.append(select);
  }
}
