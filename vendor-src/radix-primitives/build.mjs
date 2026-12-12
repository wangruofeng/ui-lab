import { writeBundleNotices } from "../../scripts/bundle-notices.mjs";
import { build } from "esbuild";
import { copyFile, readdir, unlink, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const outdir = fileURLToPath(new URL("../../site/demos/radix-primitives/", import.meta.url));
const examples = ["context-menu", "dropdown-menu", "hover-card", "toolbar", "toast", "popover", "menubar", "checkbox", "form", "tabs", "alert-dialog", "scroll-area", "radio-group", "accordion", "collapsible", "select", "password-toggle-field", "navigation-menu", "dialog", "tooltip", "switch", "toggle-group", "progress", "one-time-password-field"];
const entryPoints = Object.fromEntries(examples.map(name => [name, "example:" + name]));
const exampleEntry = {
  name: "example-entry",
  setup(plugin) {
    plugin.onResolve({filter: /^example:/}, args => ({path: args.path.slice(8), namespace: "example"}));
    plugin.onLoad({filter: /.*/, namespace: "example"}, ({path}) => ({
      contents: `import React from "react"; import {createRoot} from "react-dom/client";
        import Demo from "./${path}/index.jsx";
        createRoot(document.getElementById("root")).render(React.createElement(Demo));`,
      resolveDir: process.cwd(),
    }));
  },
};
const bundle = await build({
  metafile: true,
  entryPoints, plugins: [exampleEntry], outdir, bundle: true, minify: true, splitting: true, format: "esm",
  define: { "process.env.NODE_ENV": '"production"' },
  chunkNames: "shared/[name]-[hash]", legalComments: "eof",
});
await copyFile("LICENSE", outdir + "/LICENSE");
await copyFile("host.css", outdir + "/host.css");
for (const name of examples) {
  await writeFile(outdir + "/" + name + ".html", `<!doctype html>
<html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
${name === "navigation-menu" ? '<base target="_blank">' : ""}<title>Radix Primitives · ${name}</title><link rel="stylesheet" href="${name}.css"><link rel="stylesheet" href="host.css">
<body class="${name}"><main id="root"></main><script type="module" src="${name}.js"></script></body></html>`);
}

await writeBundleNotices({
  metafile: bundle.metafile, cwd: process.cwd(),
  fallbackFiles: {
    "react-remove-scroll-bar": new URL("../shadcn-official-src/upstream/licenses/react-remove-scroll-bar.txt", import.meta.url),
  },
  output: outdir + "/THIRD-PARTY-NOTICES.txt",
});

// Only ship chunks covered by this build's dependency inventory.
const currentOutputs = new Set(Object.keys(bundle.metafile.outputs).map(file => resolve(file)));
const shared = join(outdir, "shared");
for (const file of await readdir(shared)) {
  const chunk = join(shared, file);
  if (/^chunk-[A-Z0-9]{8}\.js$/.test(file) && !currentOutputs.has(chunk)) await unlink(chunk);
}
