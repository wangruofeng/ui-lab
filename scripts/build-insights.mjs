// Run with node --experimental-vm-modules. Never import historical files into the server.
import { execFileSync } from "node:child_process";
import { posix } from "node:path";
import { SourceTextModule, createContext } from "node:vm";
import { writeFile, readFile } from "node:fs/promises";

const output = new URL("../site/insights/history.json", import.meta.url);
const git = (...args) => execFileSync("git", args, {
  encoding: "utf8", maxBuffer: 32 * 1024 * 1024,
  cwd: new URL("../", import.meta.url),
});
const blobs = new Map();

async function snapshot(commit) {
  const tree = new Map();
  for (const line of git("ls-tree", "-r", commit).split("\n")) {
    const [meta, path] = line.split("\t");
    if (path?.endsWith(".js")) tree.set(path, meta.split(" ")[2]);
  }
  const modules = new Map();
  const context = createContext({ URL }, { codeGeneration: { strings: false, wasm: false } });
  function load(identifier) {
    if (!modules.has(identifier)) {
      const hash = tree.get(identifier);
      if (!hash) throw new Error(commit + " missing " + identifier);
      if (!blobs.has(hash)) blobs.set(hash, git("cat-file", "blob", hash));
      modules.set(identifier, new SourceTextModule(blobs.get(hash), { identifier, context }));
    }
    return modules.get(identifier);
  }
  const entry = load(tree.has("site/app/library.js") ? "site/app/library.js" : "library.js");
  await entry.link((path, parent) => load(posix.join(posix.dirname(parent.identifier), path)));
  await entry.evaluate({ timeout: 5000 });
  const { originalCollections, collections, collectionCases } = entry.namespace;
  return (originalCollections ?? collections).flatMap(source =>
    collectionCases(source).map(item => source.id + "/" + item.id));
}

async function build() {
  const head = git("rev-parse", "HEAD").trim();
  const cached = await readFile(output, "utf8").catch(() => null);
  if (cached && JSON.parse(cached).head === head) return;
  const shallow = () => git("rev-parse", "--is-shallow-repository").trim() === "true";
  if (process.env.CF_PAGES === "1" && shallow()) {
    // Pages checks out a single revision. Fetch its ancestors without relying on saved credentials.
    git("fetch", "--unshallow", "--no-tags", "https://github.com/wangruofeng/ui-lab.git", head);
  }
  if (shallow()) {
    // A shallow checkout would give older cases a false first appearance.
    if (process.env.CF_PAGES === "1") throw new Error("Git 历史不完整，无法生成收录时间");
    await writeFile(output, "{}");
    return;
  }
  const first = Object.create(null);
  const commits = git("log", "--first-parent", "--reverse", "--format=%H %cI", head).trim().split("\n");
  for (const line of commits) {
    const [hash, time] = line.split(" ");
    const keys = await snapshot(hash);
    for (const key of keys) first[key] ??= { time, commit: hash.slice(0, 8) };
  }
  await writeFile(output, JSON.stringify({ head, first }));
}
await build().catch(error => {
  if (process.env.CF_PAGES === "1") throw error;
  console.warn("无法更新本地案例收录时间", error.message);
});
