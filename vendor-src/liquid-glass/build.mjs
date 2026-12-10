import { scenarios } from "../../site/cases/liquid-glass/scenarios.js";
import { build } from "esbuild";
import { execFileSync } from "node:child_process";
import { cpSync, mkdirSync, readFileSync, readdirSync, unlinkSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const revision = "476bd84cf60d344ce76c76625bfde2ece43bfe4b";
const checkout = resolve(process.argv[2] || ".");
if (execFileSync("git", ["-C", checkout, "rev-parse", "HEAD"], { encoding: "utf8" }).trim() !== revision) {
  throw new Error(`Pass a Liquid Glass checkout at ${revision}`);
}
const here = dirname(fileURLToPath(import.meta.url));
process.chdir(here);
const site = resolve("../../site");
const target = join(site, "cases/liquid-glass");
const cache = resolve("node_modules/.cache/liquid-glass");
const components = join(cache, "components/liquid-glass");
mkdirSync(cache, { recursive: true });
cpSync(join(checkout, "src/components/liquid-glass"), components, { recursive: true });
const cases = [
  "action-button", "date-reel", "search", "slide-to-explore",
  "accordion", "card", "dialog", "input", "menu", "popover", "tabs", "toast",
];
for (const id of cases) {
  writeFileSync(join(cache, id + ".tsx"), `import { createRoot } from 'react-dom/client';
import Demo from '../../../examples/${id}';
createRoot(document.getElementById('root')).render(<Demo />);
`);
}
// Cover each registered upstream demo exactly once, including variants folded
// into a single case. The landing-page slide lives outside the docs registry.
const mapped = cases.filter(id => id !== "slide-to-explore").map(id => `glass-${id}-basic`);
const tempoSamples = new Set(["glass-button-group-basic", "glass-dropdown-menu-basic", "glass-select-basic"]);
for (const { id, category, en, samples } of scenarios) {
  const imports = [];
  const entries = samples.map(([sample, zh, enLabel], index) => {
    mapped.push(sample);
    imports.push(`import Demo${index} from '../../../examples/official/${sample}';`);
    const label = zh ? `t(${JSON.stringify(zh)}, ${JSON.stringify(enLabel)})` : '""';
    return `{ id: "${sample}", label: ${label}, Demo: Demo${index}, tempo: ${tempoSamples.has(sample)} }`;
  });
  cases.push(id);
  writeFileSync(join(cache, id + ".tsx"), `import { createRoot } from 'react-dom/client';
import { ScenarioPreview } from '../../../examples/${id === "slider" ? "radio-preview" : "scenario-preview"}';
import { t } from '../../../locale';
${imports.join("\n")}
createRoot(document.getElementById('root')).render(<ScenarioPreview samples={[${entries.join(", ")}]} />);
`);
  const bodyClass = category === "搜索与输入" ? ' class="search-input-demo"' : '';
  const controls = samples.length > 1 ? '<div id="sample-controls"></div>' : '';
  const html = `<!doctype html>
<html lang="zh-CN">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Liquid Glass UI · ${en[0]}</title>
<style>@layer station, theme, base, components, utilities; @import url("/app/styles.css") layer(station);</style>
<link rel="stylesheet" href="../assets/stage.css">${id === "slider" ? '\n<link rel="stylesheet" href="/app/segmented-radio.css">' : ""}
<body${bodyClass}>${controls}<div id="root"></div><script type="module" src="../assets/${id}.js"></script></body>
</html>
`;
  mkdirSync(join(target, id), { recursive: true });
  writeFileSync(join(target, id, "demo.html"), html);
}
const official = readdirSync(join(checkout, "src/docs/demos")).filter(name => name.endsWith(".tsx")).map(name => name.slice(0, -4));
if (JSON.stringify(official.sort()) !== JSON.stringify(mapped.sort())) throw new Error("Upstream demo coverage differs");

const result = await build({
  absWorkingDir: here,
  entryPoints: Object.fromEntries(cases.map(id => [id, join(cache, id + ".tsx")])),
  alias: { "@/components/liquid-glass": components },
  bundle: true, splitting: true, format: "esm", jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  outdir: join(target, "assets"), chunkNames: "shared-[hash]", minify: true, metafile: true,
});
const inputs = Object.keys(result.metafile.inputs);
const cssSources = inputs.filter(file => resolve(file).startsWith(components + sep))
  .map(file => `@source "${relative(here, resolve(file))}";`).join("\n");
const css = readFileSync("stage.css", "utf8").replace('@source "./examples";', `@source "./examples";\n${cssSources}`);
execFileSync("node_modules/.bin/tailwindcss", ["-i", "-", "-o", join(target, "assets/stage.css"), "--minify"], { input: css, stdio: ["pipe", "inherit", "inherit"] });

// Ship the notices for the packages actually included in the entry points.
const packages = new Set(["tailwindcss", "@fontsource/cal-sans"]);
for (const input of inputs) {
  const match = input.match(/^node_modules\/((?:@[^/]+\/)?[^/]+)/);
  if (match && match[1] !== ".cache") packages.add(match[1]);
}
const sections = [`Liquid Glass UI · ${revision}\nhttps://github.com/bilalgursen/liquid-glass\n\n` + readFileSync(join(checkout, "LICENSE"), "utf8")];
const wave = readFileSync(join(components, "glass-wave-model.ts"), "utf8");
sections.push(wave.slice(wave.indexOf("// MIT License."), wave.indexOf("/* Distortion waves")).replace(/^\/\/ ?/gm, "").trim());
sections.push("The glass sweep also adapts glimm by Noman Ijaz under the MIT license above.\nhttps://glimm.dev");
for (const name of [...packages].sort()) {
  const dir = join("node_modules", name);
  const license = readdirSync(dir).find(file => /^licen[cs]e(\.|$)/i.test(file));
  if (!license) throw new Error("Missing license for " + name);
  const { version } = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
  sections.push(`${name} ${version}\n\n${readFileSync(join(dir, license), "utf8")}`);
}
writeFileSync(join(site, "licenses/liquid-glass-LICENSE.txt"), sections.join("\n\n"));
cpSync(join(checkout, "public/favicon.svg"), join(site, "assets/source-art/liquid-glass.svg"));

cpSync("node_modules/@fontsource/cal-sans/files/cal-sans-latin-400-normal.woff2", join(target, "assets/cal-sans-latin.woff2"));

const outputs = new Set(Object.keys(result.metafile.outputs).map(file => resolve(file)));
const assets = join(target, "assets");
for (const file of readdirSync(assets)) {
  const path = join(assets, file);
  if (/^shared-[A-Z0-9]+\.js$/.test(file) && !outputs.has(path)) unlinkSync(path);
}
