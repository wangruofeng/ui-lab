export function createConfigSwitch(label) {
  const control = document.createElement("label");
  control.className = "demo-config-switch";
  const toggle = document.createElement("input");
  toggle.type = "checkbox";
  toggle.setAttribute("role", "switch");
  control.append(toggle, label);
  return { control, toggle };
}
