import { t } from "./locale.js";
import { createSelectControl } from "./select-control.js";
import { createConfigSwitch } from "./config-switch.js";

// Only opt in configuration panels. Switches inside a specimen belong to the demo.
const frameConfigs = {
  remotion: ".background[aria-pressed], .direction-control select",
  "mg-styles-15": "#sound[aria-pressed]",
  "huashu-motion": "#sound[aria-pressed], #comment[aria-pressed]",
  "react-bits-pro": ".pro-demo > .pro-controls :is(input, select)",
};

// These groups replace the whole preview or select a named demonstration.
const exampleGroups = {
  waves: '[role=radiogroup]:has([name="wave-type"])',
  "voice-ring": '[role=radiogroup]:has([name="ring-type"])',
  image: '[role=radiogroup][aria-label="Shader preset"]',
  metal: '[role=radiogroup][aria-label="Type"]',
  gooey: ".controls .switch",
  "beam/playground": "fieldset:first-of-type",
  "orbs/playground": "fieldset:first-of-type",
};

function connectExampleGroup(frame, selector, toolbar) {
  const doc = frame.contentDocument;
  function mount() {
    const group = doc.querySelector(selector);
    const choices = group?.querySelectorAll('input[type=radio], button[role=radio], button[aria-pressed]');
    if (!choices?.length) return false;
    const options = Array.from(choices, (choice, i) => {
      const label = choice.labels?.[0] ?? choice.querySelector(".pg-tab-label") ?? choice;
      const option = new Option(label.textContent.trim(), String(i));
      option.disabled = choice.disabled || choice.getAttribute("aria-disabled") === "true";
      return option;
    });
    const { control, select } = createSelectControl({
      label: t("示例", "Example"), options, onChange: index => choices[index].click(),
    });
    const reflect = () => {
      const index = [...choices].findIndex(choice => choice.checked || choice.matches('[aria-checked=true], [aria-pressed=true]'));
      if (index >= 0) select.selectedIndex = index;
    };
    reflect();
    const state = new MutationObserver(reflect);
    state.observe(group, { attributes: true, subtree: true, attributeFilter: ["checked", "aria-checked", "aria-pressed"] });
    group.addEventListener("change", reflect);
    group.style.display = "none";
    toolbar.append(control);
    frame.contentWindow.addEventListener("pagehide", () => {
      state.disconnect();
      control.remove();
    }, { once: true });
    return true;
  }
  if (mount()) return;
  const ready = new MutationObserver(() => { if (mount()) ready.disconnect(); });
  ready.observe(doc.body, { childList: true, subtree: true });
  frame.contentWindow.addEventListener("pagehide", () => ready.disconnect(), { once: true });
}

// Standalone motion controls in Libraries.dev previews. Forward activation to
// the original React button so the scene still owns its playback state.
const motionButtons = {
  beam: ".beam-toolbar > button",
  orbs: ".orb-toolbar > button",
  "voice-ring": ".ring-toolbar > button",
  waves: ".wave-toolbar > button",
  metal: ".pg-stage .pg-play",
  image: ".pg-toolbar button[aria-pressed]",
};

function connectMotionButton(frame, selector, toolbar) {
  const doc = frame.contentDocument;
  const button = document.createElement("button");
  button.type = "button";
  button.className = "demo-trigger";
  let state;
  function mount() {
    const source = doc.querySelector(selector);
    if (!source) return false;
    const reflect = () => {
      const active = source.getAttribute("aria-pressed") === "true";
      button.disabled = source.disabled;
      button.textContent = source.disabled ? source.textContent.trim() :
        active ? t("暂停", "Pause") : t("播放", "Play");
      button.setAttribute("aria-pressed", String(active));
    };
    reflect();
    button.onclick = () => source.click();
    const home = source.parentElement.children.length === 1 ? source.parentElement : source;
    home.style.display = "none";
    state = new MutationObserver(reflect);
    state.observe(source, { attributes: true, attributeFilter: ["aria-pressed", "disabled"], childList: true, characterData: true, subtree: true });
    toolbar.append(button);
    return true;
  }
  const ready = new MutationObserver(() => { if (mount()) ready.disconnect(); });
  if (!mount()) ready.observe(doc.body, { childList: true, subtree: true });
  frame.contentWindow.addEventListener("pagehide", () => {
    ready.disconnect();
    state?.disconnect();
    button.remove();
  }, { once: true });
}

function connectActionButton(frame, toolbar, selector) {
  const original = frame.contentDocument.querySelector(selector);
  if (!original) return;
  const button = toolbar.ownerDocument.createElement("button");
  button.type = "button";
  button.className = "demo-trigger";
  button.textContent = original.textContent;
  button.onclick = () => original.click();
  const reflect = () => {
    button.hidden = original.hidden;
    button.disabled = original.disabled;
  };
  reflect();
  original.classList.add("external-demo-config");
  toolbar.append(button);
  const observer = new MutationObserver(reflect);
  observer.observe(original, { attributes: true, attributeFilter: ["hidden", "disabled"] });
  frame.contentWindow.addEventListener("pagehide", () => {
    observer.disconnect();
    button.remove();
  }, { once: true });
}

export function connectFrameConfig(frame, toolbar) {
  if (frame.dataset.case.startsWith("liquid-glass/")) {
    connectTempoToolbar(frame, toolbar);
    return;
  }
  if (!toolbar) return;
  const path = frame.dataset.case;
  const [source] = path.split("/");
  if (source === "react-bits-pro") connectActionButton(frame, toolbar, ".pro-controls > #replay");
  if (path === "react-bits-pro/signature") connectActionButton(frame, toolbar, ".pro-controls > #clear");
  if (exampleGroups[path]) connectExampleGroup(frame, exampleGroups[path], toolbar);
  if (motionButtons[source]) connectMotionButton(frame, motionButtons[source], toolbar);
  if (exampleGroups[path]) return;
  const body = frame.contentDocument.body;
  const preset = body.querySelector('select[name="preset"], select#preset');
  if (preset?.options.length > 1 && !preset.closest("[hidden]")) {
    connectCompactConfig(body, 'select[name="preset"], select#preset', toolbar, { maxOptions: Infinity });
    // Presets in a full editor belong in the header; its parameter panel stays together.
    return;
  }
  const selector = frameConfigs[source];
  if (selector) connectCompactConfig(frame.contentDocument.body, selector, toolbar);
}

function connectTempoToolbar(frame, toolbar) {
  const root = frame.contentDocument.getElementById("root");
  if (!root || !toolbar) return;
  const caption = document.createTextNode("");
  const { control, toggle } = createConfigSwitch(caption);
  let original = null;
  toggle.onchange = () => original?.click();
  const reflect = () => {
    toggle.checked = original.getAttribute("aria-checked") === "true";
  };
  const state = new MutationObserver(reflect);
  function update() {
    const next = root.querySelector('.tempo-bar [role="switch"]');
    if (next === original) return;
    state.disconnect();
    control.remove();
    original = next;
    if (!original) return;
    caption.data = original.labels[0].textContent.trim();
    original.closest(".tempo-bar").classList.add("external-demo-config");
    reflect();
    state.observe(original, { attributes: true, attributeFilter: ["aria-checked"] });
    toolbar.append(control);
  }
  // TempoPreview mounts its bar directly under the React root on preset changes.
  const mounts = new MutationObserver(update);
  mounts.observe(root, { childList: true });
  update();
  frame.contentWindow.addEventListener("pagehide", () => {
    mounts.disconnect();
    state.disconnect();
    control.remove();
  }, { once: true });
}

export function connectCompactConfig(root, selector, toolbar, { maxOptions = 3 } = {}) {
  if (!toolbar) return;
  const fields = [...root.querySelectorAll(selector)];
  const count = fields.reduce((n, field) => n + (field.options?.length ?? 1), 0);
  if (!count || count > maxOptions) return;

  const sync = [];
  const mounted = [];
  for (const original of fields) {
    const label = original.closest("label");
    const caption = label?.querySelector("span:not(.select-control)")?.textContent ||
      Array.from(label?.childNodes ?? []).find(node => node.nodeType === Node.TEXT_NODE && node.textContent.trim())?.textContent.trim() ||
      label?.textContent.trim() || original.labels?.[0]?.textContent.trim() || original.textContent.trim();
    let control;
    let home = label || original;
    if (!caption && !original.matches("input[type=radio]")) continue;
    if (original.matches("button[aria-pressed], input[type=checkbox]")) {
      control = document.createElement("button");
      control.type = "button";
      control.className = "demo-trigger";
      control.textContent = caption;
      control.onclick = () => original.click();
      const reflect = () => {
        control.disabled = original.disabled;
        control.setAttribute("aria-pressed", original.matches("button") ? original.getAttribute("aria-pressed") : String(original.checked));
      };
      const observer = new MutationObserver(reflect);
      observer.observe(original, { attributes: true, attributeFilter: ["aria-pressed", "disabled"] });
      sync.push(reflect);
    } else if (original.matches("select")) {
      const { control: wrapper, select } = createSelectControl({
        options: Array.from(original.children, child => child.cloneNode(true)),
        label: caption,
        onChange(value) {
          original.value = value;
          const Event = original.ownerDocument.defaultView.Event;
          for (const type of ["input", "change"]) original.dispatchEvent(new Event(type, { bubbles: true }));
        },
      });
      control = wrapper;
      sync.push(() => { select.value = original.value; select.disabled = original.disabled; });
    } else if (original.matches("input[type=radio]")) {
      const fieldset = original.closest("fieldset");
      if (!fieldset || original !== fieldset.querySelector("input[type=radio]")) continue;
      home = fieldset;
      control = fieldset.querySelector(".loading-segments").cloneNode(true);
      control.setAttribute("role", "radiogroup");
      control.setAttribute("aria-label", fieldset.querySelector("legend").textContent);
      for (const [i, radio] of [...control.querySelectorAll("input")].entries()) {
        const source = fieldset.querySelectorAll("input")[i];
        radio.name = "toolbar-" + source.name;
        radio.onchange = () => source.click();
        sync.push(() => { radio.checked = source.checked; });
      }
    } else continue;
    toolbar.append(control);
    mounted.push(control);
    home.classList.add("external-demo-config");
  }
  if (!sync.length) return;
  if (root.ownerDocument !== toolbar.ownerDocument) {
    root.ownerDocument.defaultView.addEventListener("pagehide", () => {
      for (const control of mounted) control.remove();
    }, { once: true });
  }
  const refresh = () => sync.forEach(update => update());
  root.addEventListener("change", refresh);
  root.addEventListener("input", refresh);
  root.addEventListener("reset", () => queueMicrotask(refresh));
  root.addEventListener("click", () => queueMicrotask(refresh));
  refresh();
}
