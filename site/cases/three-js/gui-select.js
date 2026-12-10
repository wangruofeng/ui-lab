import { wrapSelectControl } from "../../app/select-control.js";
import { t } from "./stage.js";

export function translatedOptions(labels) {
  return Object.fromEntries(Object.entries(labels).map(([value, zh]) => [t(zh, value), value]));
}

export function styleGuiSelects(gui) {
  for (const select of gui.domElement.querySelectorAll(".controller.option select")) {
    wrapSelectControl(select);
  }
}
