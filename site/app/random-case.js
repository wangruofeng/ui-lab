import { t } from "./locale.js";
import { libraryHref } from "./library.js";

export function randomButton(home = false) {
  const label = home ? t("试试手气", "Feeling Lucky") : t("再来一个", "One More");
  return `<button type="button" class="random-case" aria-keyshortcuts="R" title="${t("随机浏览案例", "Random case")} (R)">
    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
      <rect x="1.75" y="1.75" width="12.5" height="12.5" rx="3"/>
      <path stroke-linecap="round" d="M5 5h0M11 5h0M8 8h0M5 11h0M11 11h0"/>
    </svg>${label}</button>`;
}

const storageKey = "ui-lab:recent-cases";
let recent = [];
try {
  const saved = JSON.parse(sessionStorage.getItem(storageKey));
  if (Array.isArray(saved)) recent = saved.slice(0, 30);
} catch { /* Storage may be unavailable. */ }

export function rememberCase(collection, item) {
  const key = libraryHref(collection, item, "zh-CN");
  recent = [key, ...recent.filter(path => path !== key)].slice(0, 30);
  try {
    sessionStorage.setItem(storageKey, JSON.stringify(recent));
  } catch { /* Keep the in-memory list. */ }
}

export function randomHref(projects, current) {
  const excluded = new Set(recent);
  const sources = projects.filter(({ entry }) => entry.id !== current?.id);
  // Shuffle sources lazily so large collections don't dominate the draw.
  let fallback;
  while (sources.length) {
    const index = Math.floor(Math.random() * sources.length);
    const [{ entry, items }] = sources.splice(index, 1);
    const available = items.filter(item => !excluded.has(libraryHref(entry, item, "zh-CN")));
    if (!available.length) continue;
    const interactive = available.filter(item => item.demo || item.playbookDemo || item.kind === "motion-primitives");
    if (!interactive.length && !fallback && Math.random() < 0.75) {
      fallback = libraryHref(entry, available[Math.floor(Math.random() * available.length)]);
      continue;
    }
    const pool = interactive.length && Math.random() < 0.75 ? interactive : available;
    return libraryHref(entry, pool[Math.floor(Math.random() * pool.length)]);
  }
  return fallback;
}
