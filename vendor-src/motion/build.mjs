import { build } from "esbuild";
import { fileURLToPath } from "node:url";
import { writeBundleNotices } from "../../scripts/bundle-notices.mjs";

const cwd = fileURLToPath(new URL(".", import.meta.url));
const { metafile } = await build({
  absWorkingDir: cwd,
  entryPoints: ["entry.tsx"],
  outfile: "../../site/demos/motion/demo.js",
  bundle: true,
  minify: true,
  metafile: true,
  jsx: "automatic",
  format: "esm",
  target: "es2022",
  define: { "process.env.NODE_ENV": '"production"' },
});
await writeBundleNotices({
  cwd,
  metafile,
  output: new URL("../../site/licenses/motion-LICENSE.txt", import.meta.url),
});
