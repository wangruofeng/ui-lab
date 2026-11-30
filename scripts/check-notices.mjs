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

for (const collection of originalCollections) {
  for (const item of collectionCases(collection)) {
    if (item.kind !== "official-reference") continue;
    assert.equal(new URL(item.reference).protocol, "https:", `Missing official URL: ${item.id}`);
    assert(!item.demo && !item.playbookDemo, `Reference-only entry includes a local demo: ${item.id}`);
  }
}
