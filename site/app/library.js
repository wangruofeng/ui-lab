import { collection as picksCollection } from "../cases/x-picks/cases.js";
import { collection as sourceMgStyles15Collection } from "../cases/mg-styles-15/cases.js";
import { collection as sourceHyperframesCollection } from "../cases/hyperframes/cases.js";
import { collection as sourceHuashuMotionCollection } from "../cases/huashu-motion/cases.js";
import { collection as glassCollection } from "../cases/liquid-glass/cases.js";
import { tagCollection } from "./case-tags.js";
import { collection as mapcnCollection } from "../cases/mapcn/cases.js";
import { collection as microkitCollection } from "../cases/microkit/cases.js";
import { collection as threeDIconsCollection } from "../cases/3dicons/cases.js";
import { collection as beautifulUiCollection } from "../cases/beautiful-ui/cases.js";
import { collection as pixijsCollection } from "../cases/pixijs/cases.js";
import { collection as lottieWebCollection } from "../cases/lottie-web/cases.js";
import { collection as zdogCollection } from "../cases/zdog/cases.js";
import { collection as konvaCollection } from "../cases/konva/cases.js";
import { collection as twoJsCollection } from "../cases/two-js/cases.js";
import { collection as matterCollection } from "../cases/matter-js/cases.js";
import { collection as kineticsCollection } from "../cases/kinetics/cases.js";
import { collection as animateiconsCollection } from "../cases/animateicons/cases.js";
import { collection as benchoCollection } from "../cases/bencho/cases.js";
import { sixtyFpsCollection } from "../cases/60fps/cases.js";
import { collection as manimCollection } from "../cases/manim/cases.js";
import { collection as kubaiCollection } from "../cases/kubai-icons/cases.js";
import { collection as phosphorCollection } from "../cases/phosphor-icons/cases.js";
import { collection as onetakeCollection } from "../cases/onetake/cases.js";
import { collection as lemoopuscarCollection } from "../cases/lemo-opuscar/cases.js";
import { collection as theatreCollection } from "../cases/theatre/cases.js";
import { collection as motionCanvasCollection } from "../cases/motion-canvas/cases.js";
import { collection as effectCraftCollection } from "../cases/effectcraft/cases.js";
import { collection as remotionCollection } from "../cases/remotion/cases.js";
import { collection as threeCollection } from "../cases/three-js/cases.js";
import { collection as p5Collection } from "../cases/p5-js/cases.js";
import { collection as quarksCollection } from "../cases/three-quarks/cases.js";
import { librariesDevCollection } from "../cases/libraries-dev/cases.js";
import { motionCollection } from "../cases/motion/cases.js";
import { dndKitCollection } from "../cases/dnd-kit/cases.js";
import { magicUiCollection } from "../cases/magic-ui/cases.js";
import { rechartsCollection } from "../cases/recharts/cases.js";
import { emblaCollection } from "../cases/embla-carousel/cases.js";
import { radixCategories } from "../cases/radix-primitives/radix-cases.js";
import { reactBitsProCollection } from "../cases/react-bits-pro/cases.js";
import { aceternityCollection } from "../cases/aceternity-ui/aceternity-cases.js";
import { english, localePath } from "./locale.js";
import { localizeCollection } from "./library-en.js";
import { loadingDevCategories } from "../cases/loading-dev/loading-dev-cases.js";
import { transitionsCategories } from "../cases/transitions-dev/transitions-cases.js";
import { shadcnCategories } from "../cases/shadcn-ui/shadcn-cases.js";
import { motionPrimitivesCategories } from "../cases/motion-primitives/motion-primitives.js";
import { designHackersCategories } from "../cases/design-hackers/design-hackers-cases.js";
import { killSlopCategories } from "../cases/kill-ai-slop/kill-slop-cases.js";
import { nonDesignerCategories } from "../cases/non-designers/non-designer-cases.js";
import { playbookCategories } from "../cases/ui-skills/playbook-cases.js";
import { categories } from "../cases/refactoring-ui/cases.js";
import { lucideCollection } from "../cases/lucide/cases.js";
import { breakUiCollection } from "../cases/break-ui/break-ui-cases.js";
import { interfaceDetailsCollection } from "../cases/interface-details/interface-details-cases.js";
import { stageshowCollection } from "../cases/stageshow/stageshow-cases.js";

import { animeCollection } from "../cases/animejs/cases.js";
import { gsapCollection } from "../cases/gsap/cases.js";

export const libraryBaseUrl = "https://ui-lab.wangruofeng007.com/";

export const originalCollections = [
  {
    id: "refactoring-ui",
    artwork: { kind: "cover", src: "./assets/source-art/refactoring-ui.webp", width: 404, height: 520 },
    type: "书籍",
    title: "重构 UI",
    author: "Adam Wathan、Steve Schoger",
    description: "按原书章节练习视觉层级、排版、色彩和界面细节。",
    url: "https://www.refactoringui.com/",
    categories,
  },
  {
    id: "non-designers-design-book",
    artwork: {
      kind: "cover",
      src: "./assets/source-art/non-designers-design-book.webp",
      width: 364,
      height: 520,
    },
    type: "书籍",
    title: "写给大家看的设计书",
    author: "Robin Williams",
    edition: "第 4 版 · 人民邮电出版社 · ISBN 978-7-115-40440-4",
    description:
      "在可编辑的版面上练习亲密性、对齐、重复与对比，以及配色、印刷品和字体。",
    categories: nonDesignerCategories,
  },
  {
    id: "design-for-hackers",
    artwork: { kind: "cover", src: "./assets/source-art/design-for-hackers.webp", width: 414, height: 520 },
    type: "书籍",
    title: "写给程序员的设计书",
    author: "David Kadavy",
    edition: "逆向拆解美感 · Design for Hackers",
    description: "从产品目标出发，练习排版、构图、视觉层级与配色。",
    categories: designHackersCategories,
  },
  {
    id: "ui-skills",
    artwork: { kind: "logo", src: "./assets/source-art/ui-skills.svg" },
    type: "参考项目",
    title: "UI Skills Playbook",
    author: "Julien Thibeaut",
    description: "布局、排版、色彩、可访问性和动效的交互示例。",
    url: "https://www.ui-skills.com/playbook",
    categories: playbookCategories,
  },
  {
    id: "kill-ai-slop",
    artwork: { kind: "logo", src: "./assets/source-art/kill-ai-slop.svg" },
    type: "参考网站",
    title: "Kill AI Slop",
    author: "yetone",
    description:
      "用前后对照识别模板化的配色、排版、文案、布局和动效。",
    url: "https://killaislop.com/#catalogue",
    categories: killSlopCategories,
  },
  {
    id: "loading-dev",
    artwork: { kind: "logo", src: "./assets/source-art/loading-dev.svg" },
    type: "参考项目",
    title: "loading.dev",
    author: "Jakub Krehel、Paul Faivret",
    description: "可调速度和尺寸的加载指示器，涵盖旋转、错峰、扩散、网格光迹与像素动效。",
    url: "https://loading.dev/",
    categories: loadingDevCategories,
  },
  {
    id: "transitions-dev",
    artwork: { kind: "logo", src: "./assets/source-art/transitions-dev.svg" },
    type: "参考项目",
    title: "Transitions.dev",
    author: "Jakub Antalik",
    description: "通过表单、卡片和通知，观察动效如何提示状态变化。",
    url: "https://transitions.dev/library.html",
    categories: transitionsCategories,
  },
  {
    id: "shadcn-ui",
    artwork: { kind: "logo", src: "./assets/source-art/shadcn-ui.svg" },
    type: "参考项目",
    title: "shadcn/ui",
    author: "shadcn/ui",
    description: "官网示例包括表格、日期范围、命令菜单、聊天滚动和可调整面板。",
    url: "https://ui.shadcn.com/docs/components",
    categories: shadcnCategories,
  },
  {
    id: "motion-primitives",
    artwork: { kind: "logo", src: "./assets/source-art/motion-primitives.svg" },
    type: "参考项目",
    title: "Motion Primitives",
    author: "Julien Thibeaut",
    description:
      "对照浮层、切换、文字、滚动和指针反馈的不同动效。",
    url: "https://motion-primitives.com/",
    categories: motionPrimitivesCategories,
  },
  lucideCollection,
  breakUiCollection,
  interfaceDetailsCollection,
  stageshowCollection,
  {
    id: "utopia",
    artwork: { kind: "logo", src: "./assets/source-art/utopia.svg" },
    type: "参考项目",
    title: "Utopia",
    author: "James Gilyead、Trys Mudford",
    description: "调节预览宽度，比较流式字号、间距、网格与 CSS 长度。",
    url: "https://utopia.fyi/type/calculator/",
    categories: [{ title: "响应式排版", items: [{
      id: "fluid-type-scale",
      title: "让标题和正文随屏宽连续缩放",
      tip: "设置两端的字号与比例，调整预览宽度，观察各级字号如何变化。",
      criterion: "比较最窄、最宽与中间宽度的字号。端点应与设定的字号比例一致，中间值应随宽度连续变化。",
      reference: "https://utopia.fyi/type/calculator/",
      outline: [],
      kind: "interactive",
      demo: "embedded-case",
      variant: "utopia",
    }, {
      id: "fluid-space",
      title: "把两档间距配成一对",
      tip: "将预览宽度从 360 拖到 1240，比较 s、l 与 s-l。",
      criterion: "默认的 s-l 从 18px 变到 40px，在 800px 处为 29px。",
      reference: "https://utopia.fyi/space/calculator/",
      outline: [],
      kind: "interactive",
      demo: "embedded-case",
      variant: "utopia/space",
    }, {
      id: "fluid-grid",
      title: "用列数和间距推算容器上限",
      tip: "拖至右端，再将列数从 12 改为 8。",
      criterion: "默认上限为 1240px，改为八列后为 840px，预览中每列最宽 60px。",
      reference: "https://utopia.fyi/grid/calculator/",
      outline: [],
      kind: "interactive",
      demo: "embedded-case",
      variant: "utopia/grid",
    }, {
      id: "fluid-clamp",
      title: "让长度随视口或容器反向缩放",
      tip: "把左端长度改为 40，右端改为 18，再切换相对容器。",
      criterion: "宽度增加时长度从 40px 降至 18px，切换单位后斜率保持为负，vw 改为 cqw。",
      reference: "https://utopia.fyi/clamp/calculator/",
      outline: [],
      kind: "interactive",
      demo: "embedded-case",
      variant: "utopia/clamp",
    }] }],
  },
  {
    id: "cubic-bezier",
    artwork: { kind: "logo", src: "./assets/source-art/cubic-bezier.svg" },
    type: "参考项目",
    title: "cubic-bezier.com",
    author: "Lea Verou",
    description: "移动控制点并选择参考曲线，同时播放两条轨道，比较起步和收尾的速度。",
    url: "https://cubic-bezier.com/#.17,.67,.83,.67",
    categories: [{ title: "动效节奏", items: [{
      id: "easing-curves",
      title: "在相同时长下比较缓动曲线",
      tip: "移动控制点并选择参考曲线，同时播放两条轨道，比较起步和收尾的速度。",
      criterion: "两条轨道使用相同距离和时长。调整控制点后重播，检查预览与曲线形状对应。",
      reference: "https://cubic-bezier.com/#.17,.67,.83,.67",
      outline: [],
      kind: "interactive",
      demo: "embedded-case",
      variant: "cubic-bezier",
    }] }],
  },
  {
    id: "radix-primitives",
    artwork: { kind: "logo", src: "./assets/source-art/radix-primitives.svg" },
    type: "参考项目",
    title: "Radix Primitives",
    author: "WorkOS",
    description: "在官方示例中操作键盘菜单、滑动通知、避碰浮层和表单状态。",
    url: "https://github.com/radix-ui/primitives",
    categories: radixCategories,
  },
  aceternityCollection,
  librariesDevCollection,
  reactBitsProCollection,
  emblaCollection,
  magicUiCollection,
  dndKitCollection,
  rechartsCollection,
  gsapCollection,
  animeCollection,
  motionCollection,
  sixtyFpsCollection,
  kubaiCollection,
  manimCollection,
  sourceMgStyles15Collection,
  sourceHyperframesCollection,
  sourceHuashuMotionCollection,
  phosphorCollection,
  onetakeCollection,
  lemoopuscarCollection,
  theatreCollection,
  motionCanvasCollection,
  effectCraftCollection,
  remotionCollection,
  threeCollection,
  p5Collection,
  quarksCollection,
  mapcnCollection,
  microkitCollection,
  threeDIconsCollection,
  beautifulUiCollection,
  pixijsCollection,
  lottieWebCollection,
  zdogCollection,
  konvaCollection,
  twoJsCollection,
  matterCollection,
  kineticsCollection,
  animateiconsCollection,
  picksCollection,
  benchoCollection,
  glassCollection,
].map(tagCollection);

export const englishCollections = originalCollections.map(localizeCollection);
export const collections = english ? englishCollections : originalCollections;

export function collectionCases(collection) {
  return collection.categories.flatMap((category) =>
    category.items.map((item) => ({ ...item, category: category.title })),
  );
}

export function canonicalCasePath(path) {
  return path.replace(/^\/zdog\/(?:hello-world|no-illo)-(?:canvas|svg)\/?$/, "/zdog/hello-world");
}

export function resolveRoute(pathname) {
  pathname = canonicalCasePath(localePath(pathname, "zh-CN"));
  if (pathname === "/") return {};
  pathname = pathname.replace(/\/$/, "");
  if (pathname === "/favorites") return { favorites: true };
  if (pathname === "/sitemap") return { sitemap: true };
  if (!pathname.startsWith("/")) return { missing: true };
  const parts = pathname.slice(1).split("/");
  const [collectionId, itemId] = parts;
  if (!collectionId || parts.length > 2) return { missing: true };
  const legacyLibrary = collectionId === "beam" || collectionId === "orbs";
  const sourceId = legacyLibrary ? "libraries-dev" : collectionId;
  const collection = collections.find((entry) => entry.id === sourceId);
  if (!collection || (parts.length === 2 && !itemId)) return { missing: true };
  if (!itemId) return { collection };
  const item = collectionCases(collection).find(
    (entry) => legacyLibrary ? entry.variant === `${collectionId}/${itemId}` : entry.id === itemId,
  );
  return item ? { collection, item } : { missing: true };
}

export function libraryHref(collection, item, language) {
  return localePath("/" + [collection?.id, item?.id].filter(Boolean).join("/"), language);
}

export function libraryUrl(collection, item, language) {
  return new URL(libraryHref(collection, item, language), libraryBaseUrl).href;
}
