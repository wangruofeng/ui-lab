import { build } from "esbuild";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const output = "../../site/demos/dnd-kit/demo.js";
await build({
  absWorkingDir: root,
  entryPoints: ["entry.js"],
  outfile: output,
  bundle: true,
  minify: true,
  format: "esm",
  target: "es2022",
});

await build({
  absWorkingDir: root,
  entryPoints: ["story-frame.jsx"],
  outfile: "../../site/demos/dnd-kit/story.js",
  bundle: true,
  minify: true,
  jsx: "automatic",
  format: "esm",
  target: "es2022",
  define: { "process.env.NODE_ENV": '"production"' },
  alias: { "@dnd-kit/stories-shared": "./stories/shared" },
  loader: { ".svg": "dataurl", ".woff2": "file" },
  plugins: [{
    name: "omit-storybook-docs",
    setup(build) {
      build.onResolve({ filter: /\.mdx$|\?raw$/ }, args => ({ path: args.path, namespace: "docs" }));
      build.onLoad({ filter: /.*/, namespace: "docs" }, () => ({ contents: 'export default "";' }));
    },
  }],
});

// The upstream button and drop-zone illustrations use SVG animation inside CSS URLs.
const styles = await readFile(new URL("./upstream/styles.css", import.meta.url), "utf8");
const staticIcons = [...styles.matchAll(/(\.btn::before|\.droppable::after) \{([^}]+)\}/g)]
  .map(([, selector, rules]) => {
    const image = rules.match(/(?:background-image|content): url\("[^"]+"\);/)[0];
    return ":root " + selector + " { " + image.replace(/%3Canimate.*?\/%3E/g, "") + " }";
  });
await writeFile(new URL("../../site/demos/dnd-kit/reduced-icons.css", import.meta.url), staticIcons.join("\n") + "\n");

const lock = JSON.parse(await readFile(new URL("./package-lock.json", import.meta.url)));
const notices = [await readFile(new URL("./upstream/LICENSE", import.meta.url), "utf8")];
for (const [path, pkg] of Object.entries(lock.packages)) {
  if (!path || pkg.dev) continue;
  const directory = new URL(path + "/", import.meta.url);
  const file = (await readdir(directory)).find(name => /^license(?:\.(?:txt|md))?$/i.test(name));
  let license;
  if (file) {
    license = await readFile(new URL(file, directory), "utf8");
  } else if (path === "node_modules/@measured/auto-frame-component" && pkg.license === "MIT") {
    // The package and repository declare MIT in package.json without a separate license file.
    const {author} = JSON.parse(await readFile(new URL("package.json", directory), "utf8"));
    license = `MIT License\n\nAuthor: ${author}\n\n` + notices[0].slice(notices[0].indexOf("Permission is hereby granted"));
  } else {
    throw new Error("Missing license for " + path);
  }
  notices.push(path.replace("node_modules/", "") + " " + pkg.version + "\n\n" + license.trim());
}
await writeFile(new URL("../../site/licenses/dnd-kit-LICENSE.txt", import.meta.url), notices.join("\n\n") + "\n");
