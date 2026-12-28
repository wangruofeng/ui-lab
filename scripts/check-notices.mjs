import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { collectionCases, originalCollections } from "../site/app/library.js";

const index = new URL("../site/licenses/index.html", import.meta.url);
const html = await readFile(index, "utf8");
for (const [, href] of html.matchAll(/href="([^"]+)"/g)) {
  const url = new URL(href, index);
  if (url.protocol !== "file:") continue;
  const text = await readFile(url, "utf8");
  assert(text.trim(), `Empty notice: ${href}`);
}

const listedSources = new Set(
  Array.from(html.matchAll(/<li data-source="([^"]+)">/g), match => match[1]),
);
const missing = originalCollections.filter(
  source => source.type === "参考项目" && !listedSources.has(source.id),
);
assert.equal(missing.length, 0,
  `Missing project notices in site/licenses/index.html: ${missing.map(source => source.id).join(", ")}`);

const comparisonKinds = new Set([
  "flow", "grid", "metric", "article", "ledger", "palette", "status", "depth",
  "picture", "print", "design-hackers", "kill-slop", "motion-primitives",
]);
for (const collection of originalCollections) {
  for (const item of collectionCases(collection)) {
    assert(item.kind !== "official-reference" &&
      (item.demo || item.playbookDemo || comparisonKinds.has(item.kind)),
      `Missing local demo: ${collection.id}/${item.id}`);
  }
}
