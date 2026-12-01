import { copyFile, mkdir, readFile, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build } from "esbuild";
import { toSvg } from "kubai-icons";
import { iconGroups } from "../../site/cases/kubai-icons/catalog.js";
import { previewColor } from "../../site/cases/kubai-icons/colors.js";

const target = new URL("../../site/cases/kubai-icons/", import.meta.url);
const dist = new URL("./node_modules/kubai-icons/dist/", import.meta.url);
const officialIcons = JSON.parse(await readFile(new URL("icons.json", dist), "utf8"));
const officialByName = new Map(officialIcons.map(icon => [icon.name, icon]));
const entries = { runtime: fileURLToPath(new URL("api.js", dist)) };
const thumbnails = new Map([["folder", "#202020"], ["bookmark", "#22C55E"]]);

for (const { id, icons } of iconGroups) {
  for (const [name] of icons) {
    const icon = officialByName.get(name);
    if (!icon || icon.category !== id || icon.base || thumbnails.has(name)) {
      throw new Error(`Invalid or duplicate base icon in ${id}: ${name}`);
    }
    entries[`icons/${name}`] = fileURLToPath(new URL(`icons/${name}.js`, dist));
    thumbnails.set(name, previewColor(name));
  }
}

await build({
  entryPoints: entries,
  outdir: fileURLToPath(new URL("upstream/", target)),
  bundle: true,
  format: "esm",
  splitting: true,
  chunkNames: "shared/[hash]",
  minify: true,
  banner: { js: "/* kubai-icons 0.19.0 | MIT | see site/licenses/kubai-icons-LICENSE.txt */" },
});

await mkdir(new URL("thumbnails/", target), { recursive: true });
for (const [name, color] of thumbnails) {
  const { default: icon } = await import(`kubai-icons/icons/${name}`);
  const svg = toSvg(icon, { size: 48, color, id: "preview" });
  await writeFile(new URL(`thumbnails/${name}.svg`, target), svg + "\n");
}
await copyFile(new URL("../LICENSE", dist), new URL("../../licenses/kubai-icons-LICENSE.txt", target));
