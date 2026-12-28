import { readFile, writeFile } from "node:fs/promises";
import { projects, renderLibraryHome } from "../site/app/library-home.js";

const page = new URL("../site/index.html", import.meta.url);
const html = await readFile(page, "utf8");
const generatedRegion = /(<!-- library-loading:start -->)[\s\S]*?(<!-- library-loading:end -->)/;
const history = new URL("../site/insights/history.json", import.meta.url);
const { first } = JSON.parse(await readFile(history, "utf8").catch(() => "{}"));
// A case absent from a complete history is a local addition. Ties retain catalog order.
const latest = projects.map(({ entry, items }) => ({
  id: entry.id,
  time: Math.max(0, ...items.map(item => {
    const record = first?.[entry.id + "/" + item.id];
    return record ? Date.parse(record.time) : first ? Infinity : 0;
  })),
}));
const order = latest.sort((a, b) => b.time - a.time).map(source => source.id);
const skeleton = renderLibraryHome(true, order).trimEnd().slice(1)
  .split("\n")
  .map((line) => `      ${line}`.trimEnd())
  .join("\n");
const updated = html.replace(generatedRegion, (_, start, end) => (
  `${start}\n${skeleton}\n          ${end}`
));
if (updated !== html) await writeFile(page, updated);
