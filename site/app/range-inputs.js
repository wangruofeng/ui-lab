import { rangeSelector, syncRangeControl, syncRangeControls } from "./range-control.js";

const boundDocuments = new WeakSet();

export function bindRangeInputs(doc) {
  if (boundDocuments.has(doc)) return;
  boundDocuments.add(doc);
  const refresh = () => syncRangeControls(doc);
  // Presets and coupled fields can update more than the event target.
  for (const type of ["input", "change", "reset", "click"]) {
    doc.addEventListener(type, () => queueMicrotask(refresh), true);
  }
  refresh();
  const mount = doc.querySelector("#root, #playground-root");
  if (!mount) return;
  new MutationObserver(records => {
    for (const record of records) {
      if (record.type === "attributes") {
        if (record.target.matches(rangeSelector)) syncRangeControl(record.target);
        continue;
      }
      for (const node of record.addedNodes) {
        if (node.nodeType !== 1) continue;
        if (node.matches(rangeSelector)) syncRangeControl(node);
        else if (node.childElementCount) syncRangeControls(node);
      }
    }
  }).observe(mount, { subtree: true, childList: true, attributes: true, attributeFilter: ["min", "max", "value"] });
}

bindRangeInputs(document);
