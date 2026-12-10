const controlClass = "select-control";

// Keep the original select in place for form ownership and existing listeners.
export function wrapSelectControl(select) {
  if (select.parentElement?.matches("span." + controlClass)) return select.parentElement;
  const control = select.ownerDocument.createElement("span");
  control.className = controlClass;
  select.before(control);
  control.append(select);
  return control;
}

export function createSelectControl({ options, label, onChange }) {
  const select = document.createElement("select");
  select.setAttribute("aria-label", label);
  select.append(...options);
  if (onChange) select.addEventListener("change", () => onChange(select.value));
  return { control: wrapSelectControl(select), select };
}

// Case renderers return HTML before their event handlers are connected.
export function renderSelectControl(selectMarkup, { toolbar = false } = {}) {
  return `<span class="${controlClass}"${toolbar ? " data-demo-toolbar" : ""}>${selectMarkup}</span>`;
}
