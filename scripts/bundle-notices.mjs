import { readFile, readdir, writeFile } from "node:fs/promises";
import { join, resolve, sep } from "node:path";

// Use the paths esbuild actually resolved, including nested dependency versions.
export async function writeBundleNotices({ metafile, cwd, extraPackages = [], fallbackFiles = {}, output }) {
  const directories = new Set(extraPackages);
  for (const bundle of Object.values(metafile.outputs)) {
    for (const [input, { bytesInOutput }] of Object.entries(bundle.inputs)) {
      if (!bytesInOutput) continue;
      const parts = resolve(cwd, input).split(sep);
      const index = parts.lastIndexOf("node_modules");
      if (index === -1) continue;
      const end = parts[index + 1].startsWith("@") ? index + 3 : index + 2;
      directories.add(parts.slice(0, end).join(sep));
    }
  }

  const grouped = new Map();
  for (const directory of [...directories].sort()) {
    const pkg = JSON.parse(await readFile(join(directory, "package.json"), "utf8"));
    const files = (await readdir(directory)).filter(name => /^(licen[cs]e|copying|notice|copyrightnotice)([.-]|$)/i.test(name)).sort();
    const texts = [];
    for (const file of files) texts.push((await readFile(join(directory, file), "utf8")).trim());
    if (!files.some(name => /^(licen[cs]e|copying)/i.test(name))) {
      const fallback = fallbackFiles[pkg.name];
      if (!fallback) throw new Error(`Missing license for ${pkg.name} ${pkg.version}`);
      texts.unshift((await readFile(fallback, "utf8")).trim());
    }
    if (pkg.name === "lucide-react") {
      const featherLicense = new URL("../site/licenses/feather-LICENSE.txt", import.meta.url);
      texts.push("Icons derived from Feather\n\n" + (await readFile(featherLicense, "utf8")).trim());
    }
    const text = texts.join("\n\n").replace(/\r\n/g, "\n");
    const packages = grouped.get(text) ?? [];
    packages.push(`${pkg.name} ${pkg.version}`);
    grouped.set(text, packages);
  }
  const sections = [...grouped].map(([text, packages]) => packages.sort().join("\n") + "\n\n" + text);
  await writeFile(output, sections.join("\n\n----------------------------------------\n\n") + "\n");
}
