import { caseCount, t } from "./locale.js";

// Pricing applies to the listed project. Each record links to its official terms or offering.
const pricing = {
  mapcn: {
    license: "https://www.mapcn.dev/terms",
    notices: "/licenses/mapcn-assets.txt",
    scope: t("地图组件采用 MIT。使用示例中的地图数据、照片和字形时，须遵循各自的许可和署名要求。", "The map components use MIT. The map data, photos and glyphs in the examples have their own licensing and attribution requirements."),
  },
  microkit: {
    license: "/licenses/microkit-LICENSE.txt",
    scope: t("MicroKit 控件采用 MIT，可修改及商用，分发时须保留版权和许可声明。", "MicroKit components use MIT. You can modify them and use them commercially. Keep the copyright and license notices when distributing them."),
  },
  "3dicons": {
    paid: true,
    terms: "https://3dicons.co/pro",
    license: "https://github.com/realvjy/3dicons/blob/develop/LICENSE",
    scope: t("收录的 V1 图标采用 CC0 1.0，可修改及商用，无需署名。在线编辑器另有 Pro 套餐。", "The V1 icons shown here use CC0 1.0. You can modify them and use them commercially without attribution. The online editor also offers a Pro plan."),
  },
  "beautiful-ui": {
    license: "https://www.beautifului.dev/license",
    scope: t("收录的 Beautiful UI 组件采用 MIT，可修改及商用，分发时须保留版权和许可声明。", "These Beautiful UI components use MIT. You can modify them and use them commercially. Keep the copyright and license notices when distributing them."),
  },
  pixijs: { license: "/licenses/pixijs.txt", notices: "/licenses/pixijs-notices.txt", scope: t("PixiJS 与 PixiJS 3D 使用 MIT 许可。头盔模型含非商业授权素材。其他模型、字体、第三方库和社区作品遵循各自许可。", "PixiJS and PixiJS 3D use MIT. The helmet includes noncommercial assets. Other models, fonts, dependencies and showcase projects retain their own licenses.") },
  "lottie-web": { license: "/licenses/lottie-web.txt", scope: t("播放器采用 MIT 许可。社区动画与品牌素材的权利归各自作者所有。", "The player uses MIT. Community artwork and branding belong to their respective creators.") },
  zdog: { license: "/licenses/zdog.txt", scope: t("Zdog 引擎与示例代码采用 MIT 许可。角色和商标权利归各自所有者。", "Zdog and its example code use MIT. Characters and trademarks belong to their respective owners.") },
  konva: { license: "/licenses/konva.txt", scope: t("Konva 引擎采用 MIT 许可，本站独立实现示例。", "Konva is MIT licensed. UI Lab independently implements the examples.") },
  "two-js": {
    license: "/licenses/two-js.txt",
    scope: t("Two.js 与公开 Pen 代码采用 MIT。演示使用的其他库和素材遵循各自许可。", "Two.js and public Pen code use MIT. Other libraries and assets retain their own terms."),
  },
  "matter-js": {
    license: "/licenses/matter-js.txt",
    scope: t("引擎和官方示例采用 MIT 许可。画廊作品由各自作者保留权利。", "The engine and examples use MIT. Gallery rights remain with each creator."),
  },
  kinetics: {
    usageLabel: t("免费预览", "Free preview"),
    terms: "https://kinetics.colorion.co/",
    scope: t("官方仓库未注明开源许可证。本站根据公开预览独立实现了这些交互。", "The official repository does not specify an open-source license. UI Lab independently implemented these interactions from the public previews."),
  },
  animateicons: {
    license: "https://github.com/Avijit07x/animateicons/blob/main/LICENSE",
    notices: "/licenses/animateicons-shapes.txt",
    scope: t("图标动画代码采用 MIT。分发图标时，还须保留 Lucide、Feather 或 Hugeicons 图形所附的版权与许可声明。", "The icon animation code uses MIT. When distributing icons, also keep the applicable Lucide, Feather or Hugeicons notices for the shapes."),
  },
  "liquid-glass": {
    license: "https://github.com/bilalgursen/liquid-glass/blob/476bd84cf60d344ce76c76625bfde2ece43bfe4b/LICENSE",
    notices: "/licenses/liquid-glass-LICENSE.txt",
    scope: t("Liquid Glass UI 采用 MIT 许可。示例随附 UI SDK 等运行依赖的许可声明。", "Liquid Glass UI uses the MIT license. The demo notices include UI SDK and the other runtime dependencies."),
  },
  bencho: {
    paid: true,
    license: "https://bencho.dev/licence",
    notices: "/licenses/bencho-LICENSE.txt",
    scope: t("九个案例采用 MIT 版组件。音频裁剪属于 Bencho Pro，站内依据公开预览独立实现。", "Nine cases use MIT blocks. The local audio trimmer is an independent implementation based on the public Bencho Pro preview."),
  },
  "60fps": {
    paid: true,
    terms: "https://60fps.design/pro",
    license: "https://60fps.design/terms",
    scope: t("官网公开预览，完整 SwiftUI 片段需订阅 Pro。条款允许参考交互开发自己的产品，并限制镜像或重新分发案例库。", "Previews are public. The full SwiftUI snippets require Pro. The terms allow studying interactions for your own products and restrict mirroring or redistributing the library."),
  },
  "kubai-icons": {
    license: "https://icons.kubai.design/license/",
    scope: t("动效图标按 MIT 许可免费使用。", "The animated icons are free to use under the MIT license."),
  },
  "phosphor-icons": {
    license: "https://github.com/phosphor-icons/core/blob/main/LICENSE",
    scope: t("六种字重的图标均采用 MIT 许可。", "All six icon weights are available under the MIT license."),
  },
  "onetake": {
    usageLabel: t("非商业免费", "Noncommercial"),
    license: "https://github.com/feitangyuan/onetake/blob/10ca725efa17697e31fd48394df0921b18509d97/LICENSE",
    scope: t("开源版仅限非商业使用。本站独立演示镜头手法，未分发原片或代码。", "The public release is noncommercial. These independent studies use no upstream footage or code."),
  },
  "lemo-opuscar": {
    usageLabel: t("分项授权", "Mixed licenses"),
    license: "https://github.com/lemomo-ai/lemo-opuscar/blob/439b98af08b04400f8fd8a8dd19cd773c0c96532/LICENSE",
    scope: t("代码采用 MIT，文档采用 CC BY-NC 4.0，影片另有授权。本站使用原创场景。", "Code is MIT, documentation is CC BY-NC 4.0 and films have separate terms. Scenes here are original."),
  },
  "theatre": {
    usageLabel: t("分项授权", "Mixed licenses"),
    license: "https://github.com/theatre-js/theatre/blob/6ea82b938ea49609489f6377ded693ccc6ee8f5b/LICENSE",
    scope: t("核心库采用 Apache 2.0，编辑器另有许可。本站独立演示相机锁定目标，不包含编辑器。", "Core uses Apache 2.0. Studio has separate terms. The camera study does not bundle the editor."),
  },
  "motion-canvas": {
    license: "/licenses/motion-canvas-LICENSE.txt",
    notices: "/licenses/motion-canvas-notices.txt",
    scope: t("所选示例按 MIT 许可改编，本站使用独立播放器。", "Selected examples adapted under MIT and played with local controls."),
  },
  "effectcraft": {
    license: "/licenses/effectcraft-LICENSE.txt",
    scope: t("所选示例按 MIT 许可改编，本站使用独立播放器。", "Selected examples adapted under MIT and played with local controls."),
  },
  remotion: {
    paid: true,
    terms: "https://www.remotion.dev/pricing",
    license: "https://github.com/remotion-dev/remotion/blob/main/LICENSE.md",
    scope: t("Remotion 采用自定义许可。个人、非营利组织及最多三名员工的公司可免费使用，其他组织可免费评估，商用须购买公司许可。本站独立实现了这些演示。", "Remotion uses a custom license. Individuals, nonprofits and companies with up to three employees qualify for free use. Other organizations may evaluate it for free and need a company license for commercial use. UI Lab built these demos independently."),
  },
  "three-js": {
    license: "https://github.com/mrdoob/three.js/blob/r187/LICENSE",
    notices: "/licenses/three-js-LICENSE.txt",
    scope: t("三维引擎与示例代码采用 MIT，Ammo.js 采用 zlib，Rapier 采用 Apache-2.0。机器人与采石场环境采用 CC0，鞋款采用 CC BY 4.0，头部扫描采用 CC BY 3.0。", "The engine and example code use MIT, Ammo.js uses zlib, and Rapier uses Apache-2.0. The robot and quarry environment are CC0, the shoe uses CC BY 4.0, and the head scan uses CC BY 3.0."),
  },
  "p5-js": {
    license: "https://creativecommons.org/licenses/by-nc-sa/4.0/",
    notices: "/licenses/p5-js-examples-LICENSE.txt",
    scope: t("p5.js 核心库采用 LGPL-2.1。所选官方示例采用 CC BY-NC-SA 4.0，站内演示以 Canvas 独立实现。", "The p5.js library uses LGPL-2.1. The selected original examples use CC BY-NC-SA 4.0. UI Lab implements these sketches independently in Canvas."),
  },
  "three-quarks": {
    paid: true,
    terms: "https://quarks.art/",
    license: "/licenses/three-quarks-LICENSE.txt",
    scope: t("粒子引擎采用 MIT 许可。官方云端特效编辑器另有付费套餐。", "The particle engine uses the MIT license. Paid plans are available for the cloud VFX editor."),
  },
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
    license: "https://lucide.dev/license",
    scope: t("Lucide 原创图标采用 ISC，源自 Feather 的图标采用 MIT。两者均可商用，分发时须保留相应声明。", "Lucide’s original icons use ISC. Icons derived from Feather use MIT. Both allow commercial use and require the applicable notices when distributing the icons."),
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
    license: "https://github.com/juliangarnier/anime/blob/master/LICENSE.md",
    scope: t("Anime.js 引擎、仓库示例和收录的作者公开 CodePen 代码均采用 MIT。文字悬停示例的 Noto Sans JP 字体采用 SIL OFL 1.1。", "The Anime.js engine, repository examples and the author’s public CodePen code featured here use MIT. The Noto Sans JP font in the text hover example uses SIL OFL 1.1."),
  },
  gsap: {
    terms: "https://gsap.com/community/standard-license/",
    scope: t("核心库和插件均可免费商用。用于开发与 Webflow 竞争的可视化动画编辑器，须先获书面许可。", "The core library and plugins are free for commercial use. Building a competing Webflow-style visual animation editor requires prior written permission."),
  },
};

function pricingLabel(collection) {
  const offer = pricing[collection.id];
  if (!offer) return "";
  return offer.usageLabel ?? (offer.paid ? t("有付费版", "Free + paid") : t("完全免费", "Free"));
}

export function renderCaseUsage(collection, count) {
  const usage = [caseCount(count), pricingLabel(collection)].filter(Boolean).join(" · ");
  return `<span class="card-usage">${usage}</span>`;
}

export function renderPricingDetails(collection) {
  const offer = pricing[collection.id];
  if (!offer) return "";

  const linkText = offer.paid ? t("官方定价", "View pricing") : t("官方说明", "Project details");
  const links = [];
  if (offer.license) links.push(`<a href="${offer.license}">${t("使用协议", "License")}</a>`);
  if (offer.notices) links.push(`<a href="${offer.notices}">${t("第三方声明", "Third-party notices")}</a>`);
  if (offer.terms) links.push(`<a href="${offer.terms}">${linkText}</a>`);
  return `<p class="project-pricing">${offer.scope} ${links.join(" · ")}</p>`;
}
