import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { writeBundleNotices } from "../../scripts/bundle-notices.mjs";

const dependencies = new URL("../shadcn-official-src/", import.meta.url);
const require = createRequire(new URL("package.json", dependencies));
const { build } = require("esbuild");
const output = new URL("../../site/cases/image/", import.meta.url);

const bundle = await build({
  entryPoints: [fileURLToPath(new URL("entry.tsx", import.meta.url))],
  outfile: fileURLToPath(new URL("demo.js", output)),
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
  extraPackages: [fileURLToPath(new URL("img-fx/", import.meta.url))],
  output: new URL("THIRD-PARTY-NOTICES.txt", output),
});
