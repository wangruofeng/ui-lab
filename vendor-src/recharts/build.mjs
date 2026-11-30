import { build } from "esbuild";
import { readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL(".", import.meta.url));
const result = await build({
  absWorkingDir: root,
  entryPoints: ["entry.tsx"],
  outfile: "../../site/demos/recharts/demo.js",
  bundle: true,
  format: "esm",
  jsx: "automatic",
  minify: true,
  target: "es2022",
  metafile: true,
  define: { "process.env.NODE_ENV": '"production"' },
});

const lock = JSON.parse(await readFile(join(root, "package-lock.json"), "utf8"));
const packages = new Set();
for (const input of Object.keys(result.metafile.inputs)) {
  let directory = dirname(input);
  while (directory.startsWith("node_modules/")) {
    if (lock.packages[directory]) {
      packages.add(directory);
      break;
    }
    directory = dirname(directory);
  }
}

const notices = [];
for (const directory of [...packages].sort()) {
  const path = join(root, directory);
  const { name, version, author, license } = JSON.parse(await readFile(join(path, "package.json"), "utf8"));
  const file = (await readdir(path)).find(entry => /^licen[cs]e(?:\.(txt|md))?$/i.test(entry));
  let notice;
  if (file) {
    notice = await readFile(join(path, file), "utf8");
  } else if (name === "@recharts/devtools" && license === "MIT") {
    // The published package identifies its author and SPDX license without bundling a license file.
    const mit = await readFile(join(root, "../../LICENSE"), "utf8");
    notice = `MIT License\n\nAuthor: ${author}\n\n${mit.slice(mit.indexOf("Permission is hereby granted"))}`;
  } else {
    throw new Error(`Missing license for ${name} ${version}`);
  }
  const noticeFile = (await readdir(path)).find(entry => /^notice(?:\.|$)/i.test(entry));
  if (noticeFile) notice += "\n" + await readFile(join(path, noticeFile), "utf8");
  notices.push(`${name} ${version}\n\n${notice.trim()}`);
}
await writeFile(join(root, "../../site/licenses/recharts-LICENSE.txt"), notices.join("\n\n") + "\n");
