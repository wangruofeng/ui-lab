import { t } from "./locale.js";

// GitHub snapshots for first paint and offline use.
const repositories = {
  mapcn: { repo: "AnmolSaini16/mapcn", stars: 12415 },
  microkit: { repo: "henriquegpb/microkit", stars: 121 },
  "3dicons": { repo: "realvjy/3dicons", stars: 66 },
  "beautiful-ui": { repo: "slev12397/beautiful-ui", stars: 394 },
  "fabric-js": { repo: "fabricjs/fabric.js", stars: 31606 },
  pixijs: { repo: "pixijs/pixijs", stars: 49376 },
  "lottie-web": { repo: "airbnb/lottie-web", stars: 33502 },
  zdog: { repo: "metafizzy/zdog", stars: 10792 },
  konva: { repo: "konvajs/konva", stars: 15562 },
  "two-js": { repo: "jonobr1/two.js", stars: 9222 },
  "matter-js": { repo: "liabru/matter-js", stars: 18853 },
  kinetics: { repo: "ckissi/kinetics", stars: 649 },
  animateicons: { repo: "Avijit07x/animateicons", stars: 1570 },
  "liquid-glass": { repo: "bilalgursen/liquid-glass", stars: 3611 },
  bencho: { repo: "cabralorenzo/bencho", stars: 177 },
  "onetake": { repo: "feitangyuan/onetake", stars: 5168 },
  "lemo-opuscar": { repo: "lemomo-ai/lemo-opuscar", stars: 29005 },
  "theatre": { repo: "theatre-js/theatre", stars: 13307 },
  "motion-canvas": { repo: "motion-canvas/motion-canvas", stars: 20920 },
  "effectcraft": { repo: "storytold/effectcraft", stars: 9808 },
  remotion: { repo: "remotion-dev/remotion", stars: 76881 },
  "three-js": { repo: "mrdoob/three.js", stars: 119923 },
  "p5-js": { repo: "processing/p5.js", stars: 24462 },
  "three-quarks": { repo: "Alchemist0823/three.quarks", stars: 1380 },
  "phosphor-icons": { repo: "phosphor-icons/core", stars: 413 },
  "kubai-icons": { repo: "kubai087/kubai-icons", stars: 1571 },
  animejs: { repo: "juliangarnier/anime", stars: 75294 },
  motion: { repo: "motiondivision/motion", stars: 35847 },
  gsap: { repo: "greensock/GSAP", stars: 31528 },
  "ui-skills": { repo: "ibelick/ui-skills", stars: 11547 },
  "kill-ai-slop": { repo: "yetone/kill-ai-slop", stars: 1486 },
  "loading-dev": { repo: "jakubkrehel/loading", stars: 388 },
  "libraries-dev": { repo: "Jakubantalik/Libraries.dev", stars: 5248 },
  "transitions-dev": { repo: "Jakubantalik/transitions.dev", stars: 6576 },
  "shadcn-ui": { repo: "shadcn-ui/ui", stars: 129481 },
  "motion-primitives": { repo: "ibelick/motion-primitives", stars: 7072 },
  lucide: { repo: "lucide-icons/lucide", stars: 26155 },
  "break-ui": { repo: "emilkowalski/skills", stars: 61322 },
  "make-interfaces-feel-better": { repo: "jakubkrehel/make-interfaces-feel-better", stars: 4395 },
  stageshow: { repo: "benjitaylor/skills", stars: 4299 },
  utopia: { repo: "trys/utopia-core", stars: 142 },
  "cubic-bezier": { repo: "LeaVerou/cubic-bezier", stars: 185 },
  "radix-primitives": { repo: "radix-ui/primitives", stars: 19667 },
  "embla-carousel": { repo: "davidjerleke/embla-carousel", stars: 8516 },
  "magic-ui": { repo: "magicuidesign/magicui", stars: 23686 },
  "dnd-kit": { repo: "clauderic/dnd-kit", stars: 17853 },
  recharts: { repo: "recharts/recharts", stars: 27797 },
};

export function githubRepository(collection) {
  return repositories[collection.id]?.repo ?? collection.url?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)(?:\/|$)/i)?.[1];
}

export async function showGitHubStars(container, collection) {
  const repo = githubRepository(collection);
  if (!repo) return;
  const snapshot = repositories[collection.id];

  const link = document.createElement("a");
  link.className = "github-stars";
  link.href = `https://github.com/${repo}`;
  const cacheKey = `ui-lab:github-stars:${repo}`;
  let cached;
  try {
    cached = JSON.parse(localStorage.getItem(cacheKey));
  } catch { /* Storage can be unavailable in private browsing. */ }

  function display(count) {
    const number = count < 1000 ? "<1k" : `${Math.round(count / 100) / 10}k`;
    link.textContent = `GitHub · ${repo} ★ ${number}`;
    const exact = count.toLocaleString(t("zh-CN", "en-US"));
    link.title = t(`${repo} · ${exact} 个 GitHub Star`, `${repo} · ${exact} GitHub stars`);
    link.setAttribute("aria-label", link.title);
    if (!link.parentNode) container.append(link);
  }

  if (Number.isSafeInteger(cached?.count) && cached.count >= 0) {
    display(cached.count);
    if (Date.now() - cached.updatedAt < 3600000) return;
  } else if (snapshot) {
    display(snapshot.stars);
  }

  try {
    const response = await fetch(`https://api.github.com/repos/${repo}`, { credentials: "omit" });
    if (!response.ok) return;
    const { stargazers_count: count } = await response.json();
    if (!Number.isSafeInteger(count) || count < 0) return;
    display(count);
    localStorage.setItem(cacheKey, JSON.stringify({ count, updatedAt: Date.now() }));
  } catch { /* Keep the last known count when GitHub or storage is unavailable. */ }
}
