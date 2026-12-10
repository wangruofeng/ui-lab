import { connectRangeControl } from "./range-control.js";

if (typeof customElements !== "undefined") {
  customElements.define("playback-timeline", class extends HTMLElement {
    connectedCallback() {
      if (this.querySelector("input")) return;
      this.classList.add("playback-timeline");
      const input = document.createElement("input");
      input.type = "range";
      input.min = "0";
      input.max = this.getAttribute("max") ?? "100";
      input.step = this.getAttribute("step") ?? "1";
      input.value = "0";
      input.disabled = this.hasAttribute("disabled");
      input.id = this.getAttribute("input-id") ?? "";
      for (const [attribute, target] of [["label", "aria-label"], ["controls", "aria-controls"], ["data-zh-label", "data-zh-label"]]) {
        if (this.hasAttribute(attribute)) input.setAttribute(target, this.getAttribute(attribute));
      }
      const output = document.createElement("output");
      output.setAttribute("aria-live", "off");
      if (input.id) output.htmlFor.value = input.id;
      this.append(input, output);
    }
  });
}

export function connectPlaybackTimeline(input) {
  const output = input.parentElement.querySelector("output");
  const sync = connectRangeControl(input);
  return function update(value, text) {
    input.value = value;
    sync();
    const span = Number(input.max || 100) - Number(input.min);
    text ??= (span ? Math.round((input.valueAsNumber - Number(input.min)) / span * 100) : 0) + "%";
    output.value = text;
    input.setAttribute("aria-valuetext", text);
  };
}

export function playbackTime(seconds, duration) {
  return `${seconds.toFixed(2)} / ${duration.toFixed(2)} s`;
}
