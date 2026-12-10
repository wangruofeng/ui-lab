import { renderSelectControl } from "../../app/select-control.js";
import {english, t} from "../../app/locale.js";
import {officialStorybook, storyCases} from "./story-catalog.js";

function frameUrl(story) {
  return "./demos/dnd-kit/story.html?story=" + story + "&lang=" + (english ? "en" : "zh-CN");
}

export const dndStoryDemo = {
  render(id) {
    const {variants, zh, en} = storyCases.get(id);
    const selector = variants.length > 1 ? `<label class="detail-select" data-demo-toolbar>${t("变体", "Variant")}
      ${renderSelectControl(`<select>${variants.map(([story, name, translation]) =>
        `<option value="${story}">${t(name, translation)}</option>`).join("")}</select>`)}</label>` : "";
    return `${selector}<iframe class="sc-official-frame" height="480" title="${t(zh[0], en[0])}"
      src="${frameUrl(variants[0][0])}" sandbox="allow-scripts allow-same-origin"></iframe>`;
  },
  connect(section) {
    const frame = section.querySelector("iframe");
    const source = section.closest("#case").querySelector(".source-reference");
    section.querySelector("select")?.addEventListener("change", event => {
      const story = event.target.value;
      frame.src = frameUrl(story);
      if (source) source.href = officialStorybook + "?path=/story/" + story;
    });
  },
};
