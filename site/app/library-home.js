import { t } from "./locale.js";
import { renderCaseUsage } from "./project-pricing.js";
import { collectionCases, collections, libraryHref, originalCollections, englishCollections } from "./library.js";
import { normalizeSearch } from "./search-terms.js";
import { updateLocaleLinks } from "./locale-shell.js";

const topics = [
  ["design", "视觉与排版", "Visual design", ["design", "layout", "hierarchy", "type", "color", "brand", "content", "responsive"]],
  ["components", "界面组件", "UI components", ["component", "input", "nav", "button", "overlay", "list", "carousel", "search", "loading"]],
  ["interaction", "交互与反馈", "Interaction", ["feedback", "drag", "gesture", "pointer", "scroll", "keyboard", "a11y", "spring"]],
  ["motion", "动效与转场", "Motion", ["motion", "timing", "transition", "path", "spring"]],
  ["icons", "图标", "Icons", ["icon"]],
  ["graphics", "图形与三维", "Graphics & 3D", ["three", "canvas", "particle", "shape", "texture", "physics", "depth"]],
  ["data", "数据与地图", "Data & maps", ["data", "chart", "map"]],
  ["media", "影音与叙事", "Media & storytelling", ["audio", "media", "story"]],
];

// Source-level subjects describe what the project is for. Individual case
// tags still determine whether a more peripheral subject matches a search.
const primaryTags = {
  "refactoring-ui": ["design", "layout"], "non-designers-design-book": ["design", "type"],
  "design-for-hackers": ["design"], "ui-skills": ["design"], "kill-ai-slop": ["design"],
  "loading-dev": ["loading", "motion"], "transitions-dev": ["motion", "transition"],
  "shadcn-ui": ["component"], "motion-primitives": ["motion", "component"], lucide: ["icon"],
  "break-ui": ["component", "content"], "make-interfaces-feel-better": ["design", "feedback"],
  stageshow: ["story"], utopia: ["responsive", "type"], "cubic-bezier": ["timing"],
  "radix-primitives": ["component", "a11y"], "aceternity-ui": ["component"],
  "libraries-dev": ["motion", "component"], "react-bits-pro": ["component", "motion"],
  "embla-carousel": ["carousel"], "magic-ui": ["component"], "dnd-kit": ["drag"],
  recharts: ["chart", "data"], gsap: ["motion"], animejs: ["motion"], motion: ["motion"],
  "60fps": ["feedback"], "kubai-icons": ["icon", "motion"], manim: ["motion", "education"],
  "mg-styles-15": ["motion", "media"], hyperframes: ["motion", "media"],
  "huashu-motion": ["motion", "media"], "phosphor-icons": ["icon"], remotion: ["motion", "media"],
  "onetake": ["media", "motion"],
  "lemo-opuscar": ["media", "motion"],
  "theatre": ["media", "motion"],
  "motion-canvas": ["media", "motion"],
  "effectcraft": ["media", "motion"],
  "three-js": ["three"], "p5-js": ["canvas"], "three-quarks": ["particle", "three"],
  mapcn: ["map"], microkit: ["component"], "3dicons": ["three", "icon"],
  "beautiful-ui": ["component"], kinetics: ["motion", "gesture"], animateicons: ["motion", "icon"],
  bencho: ["component"], "liquid-glass": ["texture", "component"],
};

function indexProject(entry, index) {
  const items = collectionCases(entry);
  const tags = new Set(items.flatMap(item => item.tags));
  // Count each case once per topic. Include topics covering at least a third
  // of the project, plus its strongest topic for broadly mixed collections.
  const coverage = topics.map(([, , , keys]) =>
    items.filter(item => item.tags.some(tag => keys.includes(tag))).length);
  const threshold = Math.max(1, Math.min(items.length / 3, Math.max(...coverage)));
  const categories = topics.filter((_, i) => coverage[i] >= threshold).map(([id]) => id);
  const keywords = [
    entry.id, entry.author, originalCollections[index].title, englishCollections[index].title,
    originalCollections[index].description, englishCollections[index].description,
  ].join(" ").toLowerCase();
  const searchTitle = normalizeSearch([entry.id, originalCollections[index].title, englishCollections[index].title].join(" "));
  return { entry, items, categories, keywords, tags, searchTitle, primaryTags: primaryTags[entry.id] ?? [] };
}

export const projects = collections.map(indexProject);
const filters = [
  ["", t("全部", "All"), projects.length],
  ...topics.map(([id, zh, en]) => [
    id, t(zh, en), projects.filter(project => project.categories.includes(id)).length,
  ]).filter(([, , count]) => count),
];

export function renderArtwork(artwork, preview = false) {
  if (!artwork) return "";
  const dimensions = artwork.width && artwork.height
    ? ` width="${artwork.width}" height="${artwork.height}"`
    : "";
  const image = `<img src="${artwork.src}"${dimensions} alt="" decoding="async" data-fade-on-load>`;
  const classes = `library-artwork library-artwork--${artwork.kind}`;
  return preview
    ? `<button type="button" class="${classes}" aria-label="${artwork.kind === "cover" ? t("放大查看封面", "Enlarge the cover") : t("放大查看 Logo", "Enlarge the logo")}" aria-haspopup="dialog" aria-controls="artwork-dialog">${image}</button>`
    : `<div class="${classes}">${image}</div>`;
}

export function projectFilters(loading = false) {
  return `<div class="project-filters"${loading ? ' inert aria-hidden="true"' : ""}>
      <div class="project-topics" role="group" aria-label="${t("项目分类", "Project categories")}">
        ${filters.map(([id, label, count]) => `<button type="button" data-topic="${id}" aria-pressed="${!id}" aria-controls="project-grid">${label} <span>${count}</span></button>`).join("")}
      </div>
    </div>
    <p class="project-results" role="status"></p>`;
}

export function renderLibraryHome(loading = false) {
  let caseTotal = 0;
  const cards = projects.map(({ entry, items }) => {
    caseTotal += items.length;
    const directDemo = items.length === 1 && items[0].kind === "interactive" ? items[0] : undefined;
    const artwork = loading && entry.artwork
      ? '<div class="library-artwork"></div>'
      : renderArtwork(entry.artwork);
    const title = loading
      ? `<span>${entry.title}</span>`
      : `<a href="${libraryHref(entry, directDemo)}">${entry.title}</a>`;
    return `
      <article class="library-card"${loading ? ' aria-hidden="true"' : ""}>
        ${artwork}
        <div class="library-card-copy">
          <h2>${title}</h2>
          <p class="library-card-description">${entry.description}</p>
          <p class="card-meta"><span>${entry.type} · ${renderCaseUsage(entry, items.length)}</span><span>${entry.author}</span></p>
        </div>
      </article>`;
  }).join("");

  const cases = `<strong>${caseTotal}</strong>`;
  const sources = `<strong>${collections.length}</strong>`;
  const intro = t(
    `比一比，试一试。${sources} 个来源，${cases} 个设计案例。`,
    `Compare. Try it out. ${cases} design ${caseTotal === 1 ? "case" : "cases"} from ${sources} ${collections.length === 1 ? "source" : "sources"}.`,
  );

  return `
    <header class="library-overview">
      <h1 id="case-title" tabindex="-1">${t("设计案例库", "Design Case Library")}</h1>
      <p class="intro">${intro}</p>
    </header>
    ${projectFilters(loading)}
    <div id="project-grid" class="library-grid${loading ? " library-skeleton" : ""}"${loading ? ` role="status" aria-label="${t("正在加载案例来源", "Loading case sources")}"` : ""}>${cards}
    </div>`;
}

export function connectProjectFilters(main, { syncUrl = true } = {}) {
  const buttons = main.querySelectorAll("[data-topic]");
  const cards = main.querySelectorAll(".library-card");
  const status = main.querySelector(".project-results");
  const url = new URL(location.href);
  let category = filters.find(([id]) => id === url.searchParams.get("category"))?.[0] ?? "";

  function apply() {
    let count = 0;
    projects.forEach(({ categories }, index) => {
      const match = !category || categories.includes(category);
      if (cards.length) cards[index].hidden = !match;
      if (match) count++;
    });
    for (const button of buttons) button.setAttribute("aria-pressed", String(button.dataset.topic === category));
    status.textContent = category
      ? t(`找到 ${count} 个项目`, `${count} ${count === 1 ? "project" : "projects"} found`)
      : "";
  }

  function save() {
    if (category) url.searchParams.set("category", category);
    else url.searchParams.delete("category");
    if (syncUrl) {
      history.pushState(null, "", url);
      updateLocaleLinks();
    }
    apply();
  }

  for (const button of buttons) button.addEventListener("click", () => {
    if (category === button.dataset.topic) return;
    category = button.dataset.topic;
    save();
  });
  apply();
}
