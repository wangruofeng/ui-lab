import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { resolve } from "node:path";
import { writeBundleNotices } from "../../scripts/bundle-notices.mjs";

const upstream = process.argv[2];
if (!upstream) throw new Error("Pass the path to the pinned Libraries.dev checkout.");

const dependencies = new URL("../shadcn-official-src/", import.meta.url);
const require = createRequire(new URL("package.json", dependencies));
const { build } = require("esbuild");
const output = new URL("../../site/cases/beam/", import.meta.url);

const bundle = await build({
  entryPoints: [fileURLToPath(new URL("entry.jsx", import.meta.url))],
  outfile: fileURLToPath(new URL("demo.js", output)),
  alias: { "beam-upstream": resolve(upstream, "packages/border-beam/src/BorderBeam.tsx") },
  nodePaths: [fileURLToPath(new URL("node_modules", dependencies))],
  bundle: true,
  minify: true,
  jsx: "automatic",
  legalComments: "eof",
  metafile: true,
});

await writeBundleNotices({
  metafile: bundle.metafile,
  cwd: process.cwd(),
  output: new URL("THIRD-PARTY-NOTICES.txt", output),
});
