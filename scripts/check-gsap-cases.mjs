import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { gsapCollection } from "../site/cases/gsap/cases.js";
import { demoHub } from "../site/cases/gsap/demo-hub.js";

const items = gsapCollection.categories.flatMap((group) => group.items);
const sourcePens = new Set(demoHub.map(([, pen]) => pen));
const localPens = items.map((item) => item.reference.split("/").at(-1));
assert.deepEqual(new Set(localPens), sourcePens, "Selected GSAP Demo Hub examples");
assert.equal(items.length, sourcePens.size, "Each Pen should have one case");
assert.equal(new Set(items.map((item) => item.id)).size, items.length, "GSAP case IDs must be unique");

const demoRoot = new URL("../site/demos/gsap/", import.meta.url);
const demoFiles = (await readdir(demoRoot, { recursive: true })).filter((file) => file.endsWith(".html"));
assert.deepEqual(new Set(demoFiles.map((file) => file.replaceAll("\\", "/"))),
  new Set(items.map((item) => item.variant + ".html")), "Published GSAP demos must match the catalog");

for (const item of items) {
  const path = new URL(`../site/demos/gsap/${item.variant}.html`, import.meta.url);
  const demo = await readFile(path, "utf8");
  assert(demo.includes(`href="${item.reference}"`), `Incorrect Pen in ${path.pathname}`);
  if (demo.includes('src="./codepen.js"')) {
    const embed = item.reference.replace("/pen/", "/embed/");
    assert(demo.includes(`src="${embed}?default-tab=result"`), `Incorrect CodePen embed for ${item.id}`);
    const [slug] = demoHub.find(([, pen]) => item.reference.endsWith(`/${pen}`));
    assert(demo.includes(`<a href="https://demos.gsap.com/demo/${slug}/"`), `Missing GSAP Demo Hub link for ${item.id}`);
  }
}
