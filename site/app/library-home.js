import { randomButton } from "./random-case.js";
import { t } from "./locale.js";
import { renderCaseUsage } from "./project-pricing.js";
import { collectionCases, collections, libraryHref, originalCollections, englishCollections } from "./library.js";
import { normalizeSearch } from "./search-terms.js";
import { updateLocaleLinks } from "./locale-shell.js";

const topics = [
  ["design", t("视觉与排版", "Visual design"), t("视觉", "Design"), ["design", "layout", "hierarchy", "type", "color", "brand", "content", "responsive"]],
  ["components", t("界面组件", "UI components"), t("组件", "Components"), ["component", "input", "nav", "button", "overlay", "list", "carousel", "search", "loading"]],
  ["interaction", t("交互与反馈", "Interaction"), t("交互", "Interaction"), ["feedback", "drag", "gesture", "pointer", "scroll", "keyboard", "a11y", "spring"]],
  ["motion", t("动效与转场", "Motion"), t("动效", "Motion"), ["motion", "timing", "transition", "path", "spring"]],
  ["icons", t("图标", "Icons"), t("图标", "Icons"), ["icon"]],
  ["graphics", t("图形与三维", "Graphics & 3D"), t("图形", "Graphics"), ["three", "canvas", "particle", "shape", "texture", "physics", "depth"]],
  ["data", t("数据与地图", "Data & maps"), t("数据", "Data"), ["data", "chart", "map"]],
  ["media", t("影音与叙事", "Media & storytelling"), t("影音", "Media"), ["audio", "media", "story"]],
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
  "radix-primitives": ["component", "a11y"],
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
  "beautiful-ui": ["component"], "fabric-js": ["gesture", "motion"], pixijs: ["motion", "gesture"], "lottie-web": ["motion"], zdog: ["motion", "gesture"], konva: ["gesture", "motion"], "two-js": ["motion", "gesture"], "matter-js": ["motion", "gesture"], kinetics: ["motion", "gesture"], animateicons: ["motion", "icon"],
  "x-picks": ["gesture", "feedback", "canvas"],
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
const filters = [["", t("全部", "All")], ...topics].map(([id, label, shortLabel = label]) => {
  const sources = projects.filter(project => !id || project.categories.includes(id));
  const cases = sources.reduce((count, project) => count + project.items.length, 0);
  return { id, label, shortLabel, matches: new Set(sources.map(source => source.entry.id)), cases };
}).filter(filter => filter.matches.size);

function projectSummary({ matches, cases }) {
  const sources = `<strong>${matches.size}</strong>`;
  const total = `<strong>${cases}</strong>`;
  return t(
    `${sources} 个来源，${total} 个设计案例。`,
    `${total} design ${cases === 1 ? "case" : "cases"} from ${sources} ${matches.size === 1 ? "source" : "sources"}.`,
  );
}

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
  const options = filters.map(({ id, label, shortLabel, matches }) => {
    const count = t(`${matches.size} 个来源`, `${matches.size} ${matches.size === 1 ? "source" : "sources"}`);
    return `
        <label>
          <input type="radio" name="project-topic" value="${id}" aria-label="${label}" title="${label} · ${count}" aria-controls="project-grid"${id ? "" : " checked"}>
          <span aria-hidden="true">${label}</span><span class="topic-short" aria-hidden="true">${shortLabel}</span>
        </label>`;
  }).join("");
  return `<div class="project-topics" role="radiogroup" aria-label="${t("项目分类", "Project categories")}"${loading ? ' inert aria-hidden="true"' : ""}>${options}
      </div>`;
}

// Read the build-time order before the loading grid is replaced, including on detail routes.
const homeOrder = Array.from(
  globalThis.document?.querySelectorAll("#library-loading .library-card[data-source]") ?? [],
  card => card.dataset.source,
);

export function renderLibraryHome(loading = false, order = homeOrder) {
  const rank = new Map(order.map((id, index) => [id, index]));
  const position = project => rank.get(project.entry.id) ?? -1;
  const cards = [...projects].sort((a, b) => position(a) - position(b)).map(({ entry, items }) => {
    const directDemo = items.length === 1 && items[0].kind === "interactive" ? items[0] : undefined;
    const artwork = loading && entry.artwork
      ? '<div class="library-artwork"></div>'
      : renderArtwork(entry.artwork);
    const title = loading
      ? `<span>${entry.title}</span>`
      : `<a href="${libraryHref(entry, directDemo)}">${entry.title}</a>`;
    return `
      <article class="library-card" data-source="${entry.id}"${loading ? ' aria-hidden="true"' : ""}>
        ${artwork}
        <div class="library-card-copy">
          <h2>${title}</h2>
          <p class="library-card-description">${entry.description}</p>
          <p class="card-meta"><span>${entry.type} · ${renderCaseUsage(entry, items.length)}</span><span>${entry.author}</span></p>
        </div>
      </article>`;
  }).join("");

  return `
    <header class="library-overview">
      <div class="library-heading">
        <h1 id="case-title" tabindex="-1">${t("设计案例库", "Design Case Library")}</h1>
        ${randomButton(true)}
      </div>
      <p class="intro">${t("比一比，试一试。", "Compare. Try it out. ")}<span class="project-results" role="status">${projectSummary(filters[0])}</span></p>
      ${projectFilters(loading)}
    </header>
    <div id="project-grid" class="library-grid${loading ? " library-skeleton" : ""}"${loading ? ` role="status" aria-label="${t("正在加载案例来源", "Loading case sources")}"` : ""}>${cards}
    </div>`;
}

export function connectProjectFilters(main, { syncUrl = true } = {}) {
  const group = main.querySelector(".project-topics");
  const cards = main.querySelectorAll(".library-card");
  const status = main.querySelector(".project-results");
  const url = new URL(location.href);

  function apply(filter) {
    cards.forEach(card => {
      card.hidden = !filter.matches.has(card.dataset.source);
    });
    status.innerHTML = projectSummary(filter);
  }

  const category = url.searchParams.get("category");
  const initial = filters.find(filter => filter.id === category) ?? filters[0];
  group.querySelector(`input[value="${initial.id}"]`).checked = true;
  apply(initial);
  group.addEventListener("change", event => {
    const filter = filters.find(option => option.id === event.target.value);
    if (syncUrl) {
      if (filter.id) url.searchParams.set("category", filter.id);
      else url.searchParams.delete("category");
      history.pushState(null, "", url);
      updateLocaleLinks();
    }
    apply(filter);
  });
}
