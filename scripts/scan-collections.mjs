import { originalCollections, collectionCases } from "../site/app/library.js";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { mkdir, readFile, writeFile } from "node:fs/promises";
const dir = process.argv[2];
if (!dir) throw Error("请指定输出目录");
await mkdir(dir, { recursive: true });
const catalogs = {
  onetake: "https://raw.githubusercontent.com/feitangyuan/onetake/HEAD/references/motion-library.md",
  "three-js": "https://threejs.org/examples/files.json",
  motion: "https://motion.dev/examples",
  gsap: "https://gsap.com/demos/",
  "radix-primitives": "https://www.radix-ui.com/primitives/docs/components/accordion",
  "motion-primitives": "https://motion-primitives.com/docs/accordion",
  mapcn: "https://www.mapcn.dev/docs/clusters",
  lucide: "https://lucide.dev/icons/",
  remotion: "https://www.remotion.dev/elements",
  effectcraft: "https://raw.githubusercontent.com/storytold/effectcraft/HEAD/crates/engine/presets/transitions.json",
  animejs: "https://animejs.com/",
};
const repositories = {
  "lemo-opuscar": ["lemomo-ai/lemo-opuscar", /^styles\/[^/]+\/STYLE\.md$/],
  theatre: ["theatre-js/theatre", /^packages\/playground\/src\/shared\/[^/]+\/App\.tsx$/],
  "motion-canvas": ["motion-canvas/motion-canvas", /^packages\/examples\/src\/scenes\/[^/]+\.tsx$/],
  microkit: ["henriquegpb/microkit", /^components\/interactions\/[^/]+\/component\.tsx$/],
  stageshow: ["benjitaylor/skills", /^stageshow\/examples\/[^/]+\/index\.tsx$/],
  "dnd-kit": ["clauderic/dnd-kit", /^apps\/stories-vanilla\/stories\/.*stories\.ts$/],
  hyperframes: ["heygen-com/hyperframes", /^registry\/.*\/(demo\.html|TEMPLATE\.md)$/],
  "mg-styles-15": ["Vincentwei1021/mg-styles-15", /^demos\/[^/]+$/],
  "huashu-motion": ["alchaincyf/huashu-motion", /^(examples|templates)\/[^/]+$/],
  "phosphor-icons": ["phosphor-icons/core", /^assets\/regular\/.*\.svg$/],
  lucide: ["lucide-icons/lucide", /^icons\/.*\.svg$/],
  "kubai-icons": ["kubai087/kubai-icons", /^icons\/[^_].*\.js$/],
};
const queue = [...originalCollections];
const offline = process.argv.includes("--offline");

// Keep the upstream links in the report, but compare the identity of the demo.
function exampleKey(id, link) {
  if (!link || id !== "transitions-dev") return link;
  const url = new URL(link);
  if (url.pathname === "/studio.html" && url.searchParams.has("lib")) {
    url.pathname = "/detail.html";
    url.searchParams.set("t", url.searchParams.get("lib"));
    url.searchParams.delete("lib");
  }
  url.searchParams.delete("theme");
  url.searchParams.delete("lang");
  return url.href;
}

function extractLinks(id, url, html) {
  if (id === "three-js") {
    return Object.values(JSON.parse(html)).flat().map(name => new URL(name + ".html", url).href);
  }
  const links = new Set();
  const { origin } = new URL(url);
  for (const match of html.matchAll(/<a\s[^>]*?\bhref\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s>]+))/gi)) {
    try {
      const target = new URL((match[1] ?? match[2] ?? match[3]).replaceAll("&amp;", "&"), url);
      if (target.origin !== origin) continue;
      if (id === "remotion") {
        if (/^\/elements\/[\w-]+\/[\w-]+\/?$/.test(target.pathname)) {
          links.add(origin + target.pathname.replace(/\/$/, ""));
        }
      } else links.add(target.href);
    } catch { /* Ignore malformed anchors. */ }
  }
  return [...links];
}

const run = promisify(execFile);
async function snapshot(url, file) {
  const path = dir + "/" + file;
  if (offline) return readFile(path, "utf8");
  const { stdout } = await run("curl", [
    "-fsSL", "--proto", "=https", "--max-time", "35", "--retry", "1", url,
  ], { maxBuffer: 16000000 });
  await writeFile(path, stdout);
  return stdout;
}

async function scan() {
  while (queue.length) {
    const c = queue.shift();
    const items = collectionCases(c).map(({ id, kind, title, reference }) => ({ id, kind, title, reference }));
    const url = c.type === "书籍" ? undefined : catalogs[c.id] || c.url;
    const record = { url, items };
    if (url) {
      try {
        const html = await snapshot(url, c.id + ".raw");
        if (/^.{0,500}<title>(Just a moment|Access Denied)/is.test(html)) throw Error("目录受限");
        const known = new Set(collectionCases(c)
          .flatMap(i => [i.reference, ...(i.relatedReferences ?? [])])
          .map(link => exampleKey(c.id, link)));
        // Match named presets rather than line numbers that move between releases.
        if (c.id === "effectcraft") {
          const backgrounds = await snapshot(url.replace("transitions.json", "backgrounds.json"), "effectcraft-backgrounds.raw");
          const presetIds = [html, backgrounds].flatMap(data => JSON.parse(data).presets.map(preset => preset.id));
          const local = new Set(collectionCases(c).flatMap(item => item.presetIds ?? [item.presetId]));
          record.matched = presetIds.filter(id => local.has(id));
          record.unmatched = presetIds.filter(id => !local.has(id));
        } else if (c.id === "onetake") {
          const moves = [...html.matchAll(/^\| `([a-zA-Z.]+)\(/gm)].map(match => match[1]);
          const local = new Set(collectionCases(c).flatMap(item => item.moves));
          record.matched = moves.filter(id => local.has(id));
          record.unmatched = moves.filter(id => !local.has(id));
        } else if (!["motion-canvas", "lemo-opuscar", "theatre"].includes(c.id)) {
          const links = extractLinks(c.id, url, html);
          const matches = link => known.has(exampleKey(c.id, link));
          record.matched = links.filter(matches);
          record.unmatched = links.filter(link => !matches(link));
        }
      } catch (error) {
        record.error = error.message;
        process.exitCode = 1;
      }
    }
    if (repositories[c.id]) {
      const [repo, pattern] = repositories[c.id];
      try {
        const endpoint = "https://api.github.com/repos/" + repo + "/git/trees/HEAD?recursive=1";
        const tree = JSON.parse(await snapshot(endpoint, c.id + ".tree"));
        record.repository = {
          repo, sha: tree.sha, truncated: tree.truncated,
          paths: tree.tree.map(entry => entry.path).filter(path => pattern.test(path)),
        };
        if (["lemo-opuscar", "theatre"].includes(c.id)) {
          const local = new Set(collectionCases(c).map(item => item.sceneId ?? item.id));
          const ids = record.repository.paths.map(path => path.split("/").at(-2)).filter(id => !id.startsWith("_"));
          record.matched = ids.filter(id => local.has(id));
          record.unmatched = ids.filter(id => !local.has(id));
          record.repository.unmatchedIds = record.unmatched;
        }
        if (c.id === "motion-canvas") {
          const local = new Set(items.map(item => item.id));
          // The transition project plays both scenes on a single timeline.
          if (local.has("transitions")) {
            local.add("transitions-first");
            local.add("transitions-second");
          }
          const ids = record.repository.paths.map(path => path.split("/").pop().slice(0, -4));
          record.matched = ids.filter(id => local.has(id));
          record.unmatched = ids.filter(id => !local.has(id));
          record.repository.unmatchedIds = record.unmatched;
        }
        // Both projects use one directory per example. Keep path matches separate
        // from URL matches because the site links to pinned commits or live demos.
        if (["microkit", "stageshow"].includes(c.id)) {
          const local = new Set(items.map(item => item.id));
          if (c.id === "microkit") {
            // A single button study can cover several upstream components.
            for (const item of collectionCases(c)) {
              for (const link of [item.reference, ...(item.relatedReferences ?? [])]) {
                const slug = link?.match(/^https:\/\/microkit\.co\/components\/([\w-]+)\/?$/)?.[1];
                if (slug) local.add(slug);
              }
            }
          }
          record.repository.unmatchedIds = record.repository.paths
            .map(path => path.split("/").at(-2)).filter(id => !local.has(id));
        }
        if (tree.truncated || !record.repository.paths.length) throw Error("文件树不完整或路径规则失效");
      } catch (error) {
        record.treeError = error.message;
        process.exitCode = 1;
      }
    }
    await writeFile(dir + "/" + c.id + ".json", JSON.stringify(record, null, 2));
    console.log(c.id, items.length,record.error || record.treeError || (record.unmatched?.length ?? "-"));
  }
}
await Promise.all(Array.from({ length: 5 }, scan));
