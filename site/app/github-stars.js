import { t } from "./locale.js";

// Counts from GitHub on 2026-11-30, used on first paint and offline.
const repositories = {
  motion: { repo: "motiondivision/motion", stars: 35847 },
  gsap: { repo: "greensock/GSAP", stars: 31528 },
  "ui-skills": { repo: "ibelick/ui-skills", stars: 11547 },
  "kill-ai-slop": { repo: "yetone/kill-ai-slop", stars: 1486 },
  "loading-dev": { repo: "jakubkrehel/loading", stars: 388 },
  "libraries-dev": { repo: "Jakubantalik/Libraries.dev", stars: 5248 },
  "transitions-dev": { repo: "Jakubantalik/transitions.dev", stars: 6576 },
  "shadcn-ui": { repo: "shadcn-ui/ui", stars: 129481 },
  "motion-primitives": { repo: "ibelick/motion-primitives", stars: 7072 },
  lucide: { repo: "lucide-icons/lucide", stars: 26109 },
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

export async function showGitHubStars(container, collection) {
  const snapshot = repositories[collection.id];
  const repo = snapshot?.repo ?? collection.url?.match(/^https:\/\/github\.com\/([\w.-]+\/[\w.-]+)(?:\/|$)/i)?.[1];
  if (!repo) return;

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
    link.textContent = `GitHub ★ ${number}`;
    link.title = t(`${repo} · ${number} 个 GitHub Star`, `${repo} · ${number} GitHub stars`);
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
