export function renderRangeControl({ id, label, outputId, min = 0, max = 100, value = 0, unit = "", controls }) {
  return `<div class="timeline">
    <label for="${id}">${label}</label>
    <span class="timeline-track">
      <input id="${id}" type="range" min="${min}" max="${max}" value="${value}" aria-valuetext="${value}${unit}"${controls ? ` aria-controls="${controls}"` : ""}>
    </span>
    <output id="${outputId}" for="${id}" aria-hidden="true">${value}${unit}</output>
  </div>`;
}

export const rangeSelector = 'input[type="range"]:not([data-range-overlay], [data-slot="slider"] input)';

export function syncRangeControl(input) {
  const min = Number(input.min);
  const max = Number(input.max || 100);
  const fraction = max > min ? (input.valueAsNumber - min) / (max - min) : 0;
  input.style.setProperty("--range-position", `${fraction * 100}%`);
}

export function connectRangeControl(input) {
  syncRangeControl(input);
  return () => syncRangeControl(input);
}

export function syncRangeControls(root) {
  for (const input of root.querySelectorAll(rangeSelector)) syncRangeControl(input);
}
