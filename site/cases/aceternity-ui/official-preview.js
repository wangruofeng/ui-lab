import { renderSelectControl } from "../../app/select-control.js";
import { t } from "../../app/locale.js";

// Keep the order of the examples on each official component or block page.
const variants = {
  compare: [
    ["compare-demo", "悬停", "Hover"],
    ["compare-autoplay-demo", "自动播放", "Autoplay"],
    ["compare-drag-demo", "拖动", "Drag"],
  ],
  lens: [
    ["lens-demo", "动态镜片", "Basic with animation"],
    ["lens-demo-2", "固定镜片", "Static"],
    ["lens-demo-3", "React 组件", "Lens on a React component"],
  ],
  "logo-clouds": [
    ["logo-cloud-multiple-rows", "多行排列", "Multiple rows"],
    ["single-row-logo-cloud", "单行排列", "Single row"],
    ["logo-cloud-with-swap-animation", "标识替换", "Swap animation"],
    ["logo-cloud-with-blur-animation", "模糊切换", "Blur animation"],
    ["spotlight-logo-cloud", "聚光灯", "Spotlight"],
    ["logo-cloud-marquee", "循环滚动", "Marquee"],
    ["logos-with-blur-flip", "模糊翻转", "Blur flip"],
  ],
  "cta-sections": [
    ["cta-with-right-gradient-and-animation", "右侧渐变动效", "Animated right gradient"],
    ["cta-with-centered-text", "居中文案", "Centered text"],
    ["cta-centered-masonry-gallery", "居中瀑布流图库", "Centered masonry gallery"],
    ["cta-with-masonry-images", "瀑布流配图", "Masonry images"],
    ["cta-with-dashed-grid-lines", "虚线网格", "Dashed grid lines"],
    ["cta-with-background-noise", "噪点背景", "Background noise"],
    ["simple-cta-with-images", "简洁图文", "Simple CTA with images"],
  ],
  "team-sections": [
    ["about-us-section-with-cards", "可拖动相册", "Draggable photo cards"],
    ["team-section-with-timeline-cards", "时间线成员卡", "Timeline cards"],
    ["team-section-with-small-avatars", "小头像名册", "Small avatars"],
    ["team-section-with-light-background", "浅色背景", "Light background"],
    ["team-section-with-scales", "鳞片背景", "Scales"],
  ],
};

const blockGroups = ["logo-clouds", "cta-sections", "team-sections"];
const blockSlugs = new Set(blockGroups.flatMap(group => variants[group].map(([slug]) => slug)));

function previewUrl(slug) {
  if (blockSlugs.has(slug)) return `https://ui.aceternity.com/page-preview/${slug}?embed`;
  const url = new URL(slug, "https://ui.aceternity.com/live-preview/");
  // The upstream CDN serves an empty cached document at the bare carousel URL.
  if (slug === "liquid-carousel") url.searchParams.set("preview", "1");
  return url.href;
}

function previewFrame(slug, title) {
  const layout = blockSlugs.has(slug) ? "block" : "component";
  return `<div class="aceternity-fit"><div class="aceternity-stage"><div class="aceternity-viewport" data-layout="${layout}" data-preview="${slug}">
    <iframe class="sc-official-frame" title="${title}" src="${previewUrl(slug)}"
      sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox"></iframe>
  </div></div></div>`;
}

// Cross-origin block previews cannot report their content height. Keep a known
// document width and reserve the measured content extent before fitting it.
const blockHeights = {
  "logo-cloud-multiple-rows": 812,
  "spotlight-logo-cloud": 828,
  "cta-with-right-gradient-and-animation": 1021,
  "cta-centered-masonry-gallery": 1008,
  "cta-with-masonry-images": 792,
  "cta-with-centered-text": 760,
  "cta-with-dashed-grid-lines": 840,
  "cta-with-background-noise": 840,
  "about-us-section-with-cards": 994,
  "team-section-with-timeline-cards": 972,
  "team-section-with-small-avatars": 784,
  "team-section-with-light-background": 2844,
  "team-section-with-scales": 1863,
};

function fitPreview(section, id) {
  const fit = section.querySelector(".aceternity-fit");
  const stage = fit.firstElementChild;
  const viewport = stage.firstElementChild;
  const toolbar = section.closest(".case-workspace").querySelector(".case-view-bar");
  const imageDemo = ["compare", "compare-slider", "lens", "liquid-carousel", "direction-aware-hover"].includes(id);
  function resize() {
    if (!fit.isConnected) { observer.disconnect(); window.removeEventListener("resize", resize); return; }
    if (!fit.clientWidth) return;
    const block = viewport.dataset.layout === "block";
    stage.style.width = block ? "938px" : "100%";
    if (block) stage.style.setProperty("--aceternity-height", (blockHeights[viewport.dataset.preview] ?? 680) + "px");
    // On entry, include the space already occupied by the page heading.
    const expanded = section.closest("[data-expanded]");
    const headingSpace = expanded ? toolbar.offsetHeight + (section.previousElementSibling?.offsetHeight ?? 0) : fit.getBoundingClientRect().top + window.scrollY;
    const desktopImage = imageDemo && !expanded && fit.clientWidth >= 600;
    const navigation = desktopImage ? section.closest("main").querySelector(".case-nav") : null;
    const footerSpace = navigation ? navigation.offsetHeight + parseFloat(getComputedStyle(navigation).marginTop) : 0;
    const available = Math.max(180, window.innerHeight - headingSpace - footerSpace - 20);
    const scale = Math.min(desktopImage ? 0.88 : 1, fit.clientWidth / stage.offsetWidth, available / stage.offsetHeight);
    stage.style.transform = `translateX(-50%) scale(${scale})`;
    fit.style.height = Math.ceil(stage.offsetHeight * scale) + "px";
  }
  const observer = new ResizeObserver(resize);
  for (const element of [document.documentElement, fit, stage, toolbar]) observer.observe(element);
  window.addEventListener("resize", resize);
  resize();
  return resize;
}

export const aceternityDemo = {
  render(id, item) {
    const choices = variants[id];
    const initial = choices?.[0][0] ?? (id === "direction-aware-hover" ? "direction-aware-hover-demo" : id);
    const selector = choices ? renderSelectControl(`<select aria-label="${t("官方示例变体", "Official example variant")}">
        ${choices.map(([slug, zh, en]) => `<option value="${slug}">${t(zh, en)}</option>`).join("")}
      </select>`, { toolbar: true }) : "";
    return `${selector}
      ${previewFrame(initial, `Aceternity UI · ${item.title}`)}`;
  },
  connect(section, id) {
    const resize = fitPreview(section, id);
    let frame = section.querySelector("iframe");
    const title = frame.title;
    const select = section.querySelector("select");
    select?.addEventListener("change", () => {
      const url = previewUrl(select.value);
      // Replace the frame so stepping back returns to the previous case.
      const next = frame.cloneNode(false);
      next.src = url;
      next.title = `${title} · ${select.selectedOptions[0].text}`;
      frame.parentElement.dataset.preview = select.value;
      frame.closest(".aceternity-stage").scrollTop = 0;
      frame.replaceWith(next);
      frame = next;
      resize();
    });
  },
};
