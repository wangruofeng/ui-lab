import { caseCount, t } from "./locale.js";

// Pricing applies to the listed project. Each record links to its official terms or offering.
const pricing = {
  motion: {
    paid: true,
    terms: "https://motion.dev/plus",
    scope: t("Motion 核心库采用 MIT 许可。这里收录的示例可免费查看源码，Motion+ 另含付费示例和 API。", "The core library is MIT licensed. These examples have freely available source. Motion+ offers additional examples and APIs."),
  },
  "ui-skills": {
    terms: "https://www.ui-skills.com/playbook",
    scope: t("Playbook 的交互示例可免费浏览。", "The interactive Playbook examples are free to explore."),
  },
  "loading-dev": {
    terms: "https://github.com/jakubkrehel/loading",
    scope: t("加载指示器按 MIT 许可免费使用。", "The loading indicators are free to use under the MIT license."),
  },
  "transitions-dev": {
    paid: true,
    terms: "https://transitions.dev/pro.html",
    scope: t("基础动效免费，完整动效库需付费。可在产品中使用获许可的动效，上游限制将其重新打包为动效库。", "Core transitions are free. Paid plans unlock the full library. You can use licensed transitions in products. The terms restrict repackaging them as a competing library."),
  },
  "shadcn-ui": {
    terms: "https://github.com/shadcn-ui/ui/blob/main/LICENSE.md",
    scope: t("官方组件和区块按 MIT 许可免费使用。", "Official components and blocks are free to use under the MIT license."),
  },
  "motion-primitives": {
    paid: true,
    terms: "https://pro.motion-primitives.com/pricing",
    scope: t("基础动效组件免费，Pro 组件、页面区块和模板单独收费。", "The base motion components are free. Pro components, blocks and templates are sold separately."),
  },
  lucide: {
    terms: "https://lucide.dev/license",
    scope: t("图标可免费商用，分发时须保留相应的 ISC 或 MIT 许可声明。", "The icons are free for commercial use. Keep the applicable ISC or MIT notices when distributing them."),
  },
  "break-ui": {
    terms: "https://aiforui.dev/skills/break-ui",
    scope: t("可免费安装 Break UI 技能，无需购买作者的课程。", "You can install the Break UI skill for free without buying the author's course."),
  },
  "make-interfaces-feel-better": {
    terms: "https://jakub.kr/writing/details-that-make-interfaces-feel-better",
    scope: t("原文及文中的交互示例均可免费浏览。", "The article and its interactive examples are free to explore."),
  },
  stageshow: {
    terms: "https://github.com/benjitaylor/skills/blob/main/stageshow/LICENSE",
    scope: t("Stageshow 技能按 MIT 许可免费使用。", "The Stageshow skill is free to use under the MIT license."),
  },
  utopia: {
    terms: "https://utopia.fyi/",
    scope: t("字号、间距和网格计算器均可免费使用。", "The type, spacing and grid calculators are free to use."),
  },
  "cubic-bezier": {
    terms: "https://cubic-bezier.com/",
    scope: t("可免费编辑和比较缓动曲线，并复制生成的 CSS。", "Editing and comparing easing curves and copying the resulting CSS are free."),
  },
  "radix-primitives": {
    terms: "https://github.com/radix-ui/primitives/blob/main/LICENSE",
    scope: t("基础组件按 MIT 许可免费使用。", "The primitive components are free to use under the MIT license."),
  },
  "aceternity-ui": {
    paid: true,
    terms: "https://ui.aceternity.com/pricing",
    scope: t("基础组件免费，高级组件、区块和模板需付费。许可允许用于最终产品，并限制单独分发组件源文件。", "Base components are free. Premium components, blocks and templates require a purchase. The license covers use in end products and restricts redistribution of component source files."),
  },
  "embla-carousel": {
    terms: "https://github.com/davidjerleke/embla-carousel",
    scope: t("轮播库及官方插件按 MIT 许可免费使用。", "The carousel library and its official plugins are free to use under the MIT license."),
  },
  "magic-ui": {
    paid: true,
    terms: "https://pro.magicui.design/",
    scope: t("基础动画组件免费，Pro 页面区块和模板单独收费。", "The base animation components are free. Pro page blocks and templates are sold separately."),
  },
  "dnd-kit": {
    terms: "https://github.com/clauderic/dnd-kit/blob/main/LICENSE",
    scope: t("拖放工具包按 MIT 许可免费使用。", "The drag-and-drop toolkit is free to use under the MIT license."),
  },
  recharts: {
    terms: "https://github.com/recharts/recharts/blob/main/LICENSE",
    scope: t("图表库按 MIT 许可免费使用。", "The charting library is free to use under the MIT license."),
  },
  animejs: {
    terms: "https://github.com/juliangarnier/anime/blob/master/LICENSE.md",
    scope: t("Anime.js 动画引擎按 MIT 许可免费使用。", "The Anime.js animation engine is free to use under the MIT license."),
  },
  gsap: {
    terms: "https://gsap.com/community/standard-license/",
    scope: t("核心库和插件均可免费商用。用于开发与 Webflow 竞争的可视化动画编辑器，须先获书面许可。", "The core library and plugins are free for commercial use. Building a competing Webflow-style visual animation editor requires prior written permission."),
  },
};

export function renderCaseUsage(collection, count) {
  const offer = pricing[collection.id];
  let usage = caseCount(count);
  if (offer) {
    const label = offer.paid ? t("有付费版", "Free + paid") : t("完全免费", "Free");
    usage += ` · ${label}`;
  }
  return `<span class="card-usage">${usage}</span>`;
}

export function renderPricingDetails(collection) {
  const offer = pricing[collection.id];
  if (!offer) return "";

  const linkText = offer.paid ? t("官方定价", "View pricing") : t("官方说明", "Project details");
  return `<p class="project-pricing">${offer.scope} <a href="${offer.terms}">${linkText}</a></p>`;
}
