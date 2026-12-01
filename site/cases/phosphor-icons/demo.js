import { t } from "../../app/locale.js";
import { iconAsset, weights } from "./assets.js";

export const phosphorDemo = {
  render(name) {
    return `<div class="phosphor-demo">
      <figure class="phosphor-preview">
        <span class="phosphor-glyph" role="img" aria-label="${name}" style="mask-image:url('${iconAsset(name)}')"></span>
        <figcaption>${name}</figcaption>
      </figure>
      <fieldset class="phosphor-weights">
        <legend>${t("图标样式", "Icon style")}</legend>
        ${weights.map(weight => `<label>
          <input type="radio" name="phosphor-weight" value="${weight}" ${weight === "regular" ? "checked" : ""}>
          <img src="${iconAsset(name, weight)}" width="28" height="28" alt="">
          <span>${weight[0].toUpperCase() + weight.slice(1)}</span>
        </label>`).join("")}
      </fieldset>
      <div class="phosphor-controls">
        <label>${t("尺寸", "Size")} <input type="range" id="phosphor-size" min="16" max="96" step="4" value="32"></label>
        <output for="phosphor-size">32px</output>
        <label>${t("颜色", "Color")} <input type="color" id="phosphor-color" value="#000000"></label>
      </div>
    </div>`;
  },
  connect(section, name) {
    const glyph = section.querySelector(".phosphor-glyph");
    section.querySelector(".phosphor-weights").addEventListener("change", event => {
      glyph.style.maskImage = `url("${iconAsset(name, event.target.value)}")`;
    });
    section.querySelector("#phosphor-size").addEventListener("input", event => {
      const size = event.target.value + "px";
      glyph.style.setProperty("--glyph-size", size);
      section.querySelector("output").value = size;
    });
    section.querySelector("#phosphor-color").addEventListener("input", event => {
      const color = event.target.value;
      glyph.style.backgroundColor = color;
      const [r, g, b] = color.slice(1).match(/../g).map(pair => parseInt(pair, 16));
      section.querySelector("figure").classList.toggle("light-ink", (299 * r + 587 * g + 114 * b) / 1000 >= 128);
    });
  },
};
