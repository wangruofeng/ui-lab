import { mkdir, readFile, rename, rmdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

function valid(entry) {
  return typeof entry?.path === "string" && /^\/[\w.-]+\/[\w.-]+$/.test(entry.path)
    && (entry.savedAt === null || (Number.isSafeInteger(entry.savedAt) && Math.abs(entry.savedAt) <= 8.64e15));
}

async function load(file) {
  const data = await readFile(file, "utf8").catch(error => {
    if (error.code === "ENOENT") return "[]";
    throw error;
  });
  const rows = JSON.parse(data);
  if (!Array.isArray(rows) || !rows.every(valid)) throw new Error("Invalid favorites file");
  return rows;
}

export async function favorites(req, res, directory) {
  const host = req.headers.host;
  const port = req.socket.localPort;
  res.setHeader("Cache-Control", "no-store");
  if (!["127.0.0.1", "localhost"].some(name => host === name + ":" + port)
      || req.headers["x-ui-lab"] !== "favorites"
      || (req.headers.origin && req.headers.origin !== "http://" + host)) {
    return res.writeHead(403).end();
  }
  const file = join(directory, "favorites.json");
  const send = rows => res.writeHead(200, { "Content-Type": "application/json" }).end(JSON.stringify(rows));
  try {
    if (req.method === "GET") return send(await load(file));
    if (req.method !== "POST" || req.headers.origin !== "http://" + host
        || req.headers["content-type"] !== "application/json") return res.writeHead(403).end();
    let body = "";
    req.setEncoding("utf8");
    for await (const chunk of req) {
      body += chunk;
      if (body.length > 1048576) return res.writeHead(413).end();
    }
    let data;
    try { data = JSON.parse(body); } catch { return res.writeHead(400).end(); }
    const { action, entries } = data ?? {};
    if (!["merge", "add", "remove"].includes(action) || !Array.isArray(entries)
        || !entries.every(valid) || (action !== "merge" && entries.length !== 1)) return res.writeHead(400).end();

    await mkdir(directory, { recursive: true, mode: 0o700 });
    // Different preview ports can write to the same project.
    const lock = join(directory, "favorites.lock");
    for (let i = 0; ; i++) {
      try { await mkdir(lock); break; } catch (error) {
        if (error.code !== "EEXIST" || i >= 100) throw error;
        await new Promise(resolve => setTimeout(resolve, 10));
      }
    }
    try {
      const map = new Map((await load(file)).map(row => [row.path, row]));
      for (const { path, savedAt } of entries) {
        if (action === "remove") map.delete(path);
        else if (!map.has(path)) map.set(path, { path, savedAt });
      }
      const rows = [...map.values()].sort((a, b) => b.savedAt - a.savedAt);
      const temp = join(lock, "new.json");
      await writeFile(temp, JSON.stringify(rows, null, 2) + "\n", { mode: 0o600 });
      await rename(temp, file);
      send(rows);
    } finally {
      await rmdir(lock);
    }
  } catch (error) {
    console.error(error);
    if (!res.headersSent) res.writeHead(500).end();
  }
}
