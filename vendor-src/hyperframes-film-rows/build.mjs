// Reuse the existing motion build dependencies when updating the local film shelf.
import { fileURLToPath } from "node:url";
import esbuild from "../motion/node_modules/esbuild/lib/main.js";

const path = relative => fileURLToPath(new URL(relative, import.meta.url));
await esbuild.build({
  entryPoints: [path("./film-rows.jsx")],
  nodePaths: [path("../motion/node_modules")],
  outfile: path("../../site/cases/hyperframes/film-rows/film-rows.js"),
  bundle: true,
  minify: true,
  format: "esm",
  define: { "process.env.NODE_ENV": '"production"' },
});
