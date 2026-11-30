import { writeBundleNotices } from "../../scripts/bundle-notices.mjs";
import { createRequire } from "node:module";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { join } from "node:path";

const require = createRequire(new URL("../shadcn-official-src/package.json", import.meta.url));
const { build } = require("esbuild");
const { compile, optimize } = require("@tailwindcss/node");
const { Scanner } = require("@tailwindcss/oxide");
const source = fileURLToPath(new URL(".", import.meta.url));
const dependencies = fileURLToPath(new URL("../shadcn-official-src/", import.meta.url));
const output = fileURLToPath(new URL("../../site/demos/magic-ui/", import.meta.url));

const bundle = await build({
  metafile: true,
  entryPoints: [join(source, "entry.tsx")],
  outfile: join(output, "demo.js"),
  nodePaths: [join(dependencies, "node_modules")],
  bundle: true, minify: true, jsx: "automatic", legalComments: "eof",
  define: { "process.env.NODE_ENV": '"production"' },
});
const stylesheet = await compile(await readFile(join(source, "theme.css"), "utf8"), {
  base: dependencies, onDependency() {},
});
const files = (await readdir(source)).filter(name => name.endsWith(".tsx"));
const candidates = await Promise.all(files.map(async name => ({
  content: await readFile(join(source, name), "utf8"), extension: "tsx",
})));
const css = stylesheet.build(new Scanner({ sources: [] }).scanFiles(candidates));
await writeFile(join(output, "demo.css"), optimize(css, { minify: true }).code);

await writeBundleNotices({
  metafile: bundle.metafile, cwd: process.cwd(),
  extraPackages: [join(dependencies, "node_modules/tailwindcss")],
  output: join(output, "THIRD-PARTY-NOTICES.txt"),
});
