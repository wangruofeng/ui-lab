import { iconGroups } from "./catalog.js";
import { iconAsset } from "./assets.js";

export const collection = {
  id: "phosphor-icons",
  title: "Phosphor Icons",
  type: "参考项目",
  author: "Helena Zhang、Tobias Fried",
  artwork: { kind: "logo", src: "./cases/phosphor-icons/wordmark.svg" },
  url: "https://phosphoricons.com/",
  description: "浏览 18 类精选 SVG，在同一尺寸下比较细线、粗线、实心和双色图标。",
  categories: [{
    title: "图标样式",
    items: [{
      id: "ghost-weights",
      title: "比较幽灵的六种字重",
      tip: "从 Regular 切到 Fill 和 Duotone，再调大尺寸，观察眼睛、嘴和主体填色。",
      criterion: "六种样式保持同一外框尺寸。Duotone 在实色轮廓内保留浅色底层，改变颜色后两层一起着色。",
      thumbnail: "./cases/phosphor-icons/ghost-weights/ghost-regular.svg",
      outline: [],
      reference: "https://phosphoricons.com/?q=%3Dghost",
      kind: "interactive",
      demo: "embedded-case",
      variant: "phosphor-icons/ghost-weights",
    }],
  }, ...iconGroups.map(({ title, icons }) => ({
    title,
    items: icons.map(([id, name, detail]) => ({
      id,
      title: name,
      tip: `对照六种样式，观察${detail}。拖动尺寸滑块，检查缩小后的细节。`,
      criterion: `切换 ${id} 的六份 SVG 时保留当前尺寸和颜色，可以在同一位置比较${detail}。`,
      thumbnail: iconAsset(id),
      reference: `https://phosphoricons.com/?q=%3D${id}`,
      kind: "interactive",
      demo: "phosphor-icons",
      variant: id,
      outline: [],
    })),
  }))],
};

export const sourceEn = [
  "Phosphor Icons",
  "Browse SVG icons across 18 categories and compare outlines, fills and duotone shapes at the same size.",
  ["Icon styles", ...iconGroups.map(group => group.titleEn)],
];

const properNames = { git: "Git", github: "GitHub", figma: "Figma", codepen: "CodePen", dribbble: "Dribbble" };
function englishTitle(id) {
  const words = id.split("-").map(word => properNames[word] ?? word);
  return words.join(" ").replace(/^./, first => first.toUpperCase());
}

export const copyEn = {
  ...Object.fromEntries(iconGroups.flatMap(({ icons }) => icons.map(([id, , , detail]) => [
    id,
    {
      title: englishTitle(id),
      tip: `Compare ${detail} across the six styles. Reduce the size to see how the details hold up.`,
      criterion: `Switching among the six ${id} SVGs preserves the selected size and color so you can compare ${detail} in place.`,
    },
  ]))),
  "ghost-weights": {
    title: "Compare six weights of a ghost icon",
    tip: "Switch from Regular to Fill and Duotone, then increase the size to inspect the eyes, mouth and interior.",
    criterion: "All six weights share a bounding box. Duotone adds a translucent interior behind the solid outline. Changing the color tints both layers.",
  },
};
