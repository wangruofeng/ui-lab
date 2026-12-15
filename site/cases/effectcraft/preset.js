import { createSelectControl } from "../../app/select-control.js";
import { collection } from "./cases.js";

const english = new URLSearchParams(location.search).get("lang") === "en";
const labels = {
  fadeIn: ["淡入", "Fade in"], fadeOut: ["淡出", "Fade out"],
  wipeInFromLeft: ["从左擦入", "From left"], wipeInFromRight: ["从右擦入", "From right"],
  wipeInFromTop: ["从上擦入", "From top"], wipeInFromBottom: ["从下擦入", "From bottom"],
  wipeOutToRight: ["向右擦除", "Wipe out right"],
  clockReveal: ["时钟揭幕", "Clock reveal"], clockWipeOut: ["时钟收起", "Clock wipe out"],
  cardFlipIn: ["翻入", "Flip in"], cardFlipOut: ["翻出", "Flip out"],
  blindsOpen: ["展开百叶窗", "Open blinds"], blindsClose: ["合上百叶窗", "Close blinds"],
  pixelDissolveIn: ["像素显现", "Dissolve in"], pixelDissolveOut: ["像素消失", "Dissolve out"],
};
const { presetIds } = collection.categories[0].items.find(item => item.id === document.body.dataset.element);
const { control, select } = createSelectControl({
  label: english ? "Transition preset" : "转场预设",
  options: presetIds.map(id => new Option(labels[id][Number(english)], id)),
});
select.id = "preset";
document.querySelector(".transport").prepend(control);
