const form = document.querySelector("form");
const fields = form.elements;
const presets = {
  Track: {},
  Podcast: { title: "Shipping small, often", artist: "The Build Log · Episode 12", cover: false, chapters: true, rates: true, accent: "#f97316", barWidth: 2 },
  "Voice Note": { variant: "inline", cover: false, accent: "#0a84ff", barWidth: 2, height: 30 },
  Compact: { variant: "inline", cover: false, rates: true, height: 30 },
};
const palettes = {
  dark: { accent: "#f4f4f5", wave: "#46464b", surface: "#18181b" },
  light: { accent: "#18181b", wave: "#c9c9ce", surface: "#f4f4f5" },
};

export function setupControls(update) {
  function apply(changed) {
    const values = {};
    for (const field of fields) {
      if (!field.name) continue;
      values[field.name] = field.type === "checkbox" ? field.checked :
        field.type === "range" ? field.valueAsNumber : field.value;
    }
    for (const output of form.querySelectorAll("output")) {
      output.value = values[output.htmlFor.value] + "px";
    }
    for (const name of ["title", "artist", "cover"]) {
      fields[name].closest("label").hidden = values.variant === "inline";
    }
    update(values, changed);
  }
  function reset(preset) {
    for (const field of fields) {
      if (!field.name) continue;
      if (field.type === "checkbox") field.checked = field.defaultChecked;
      else if (field.tagName === "SELECT") field.selectedIndex = 0;
      else field.value = field.defaultValue;
    }
    fields.preset.value = preset;
    for (const [name, value] of Object.entries(presets[preset])) {
      if (fields[name].type === "checkbox") fields[name].checked = value;
      else fields[name].value = value;
    }
    apply("preset");
  }
  form.addEventListener("input", ({target}) => {
    if (target.name === "preset") return reset(target.value);
    if (target.name === "theme") {
      const palette = palettes[target.value] ?? palettes.dark;
      for (const [name, value] of Object.entries(palette)) {
        fields[name].value = name === "accent" ? presets[fields.preset.value].accent ?? value : value;
      }
    }
    if (target.name === "variant") fields.height.value = target.value === "inline" ? 30 : 52;
    apply(target.name);
  });
  form.addEventListener("reset", event => {
    event.preventDefault();
    reset("Track");
  });
  reset("Track");
}
