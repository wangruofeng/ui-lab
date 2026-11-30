import { gsapCases, groups } from "./catalog.js";
import { demoHub } from "./demo-hub.js";

function example({ id, pen, zh: [title, tip, criterion], variant = `official/${id}` }) {
  return {
    id,
    title,
    tip,
    criterion,
    searchTerms: demoHub
      .filter(([, sourcePen]) => sourcePen === pen)
      .map(([, , name]) => name)
      .join(" "),
    reference: `https://codepen.io/GreenSock/pen/${pen}`,
    outline: [],
    kind: "interactive",
    demo: "gsap",
    variant,
  };
}

export const gsapCollection = {
  id: "gsap",
  title: "GSAP",
  author: "GreenSock",
  type: "参考项目",
  artwork: { kind: "logo", src: "./assets/source-art/gsap.svg" },
  url: "https://github.com/greensock/GSAP",
  description: "筛选卡片、展开相册、滑动切换章节，体验 GSAP 的布局过渡和指针反馈。",
  categories: groups.map(([group, title]) => ({
    title,
    items: gsapCases.filter((entry) => entry.group === group).map(example),
  })),
};
