import test from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { mkdtemp, rm, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { favorites } from "./favorites.mjs";

test("原收藏合并、跨端口并发、重启、取消和异常保护", async t => {
  const dir = await mkdtemp(join(tmpdir(), "ui-lab-test-"));
  t.after(() => rm(dir, { recursive: true }));
  async function start() {
    const server = createServer((req, res) => favorites(req, res, dir));
    await new Promise(resolve => server.listen(0, "127.0.0.1", resolve));
    t.after(() => server.close());
    const url = "http://127.0.0.1:" + server.address().port;
    return (action, entries, origin = url) => fetch(url, {
      method: action ? "POST" : "GET",
      headers: { origin, "X-UI-Lab": "favorites", "Content-Type": "application/json" },
      body: action && JSON.stringify({ action, entries }),
    });
  }
  const a = await start(), b = await start();
  const first = { path: "/zdog/shapes", savedAt: 1 };
  const second = { path: "/zdog/solids", savedAt: 2 };
  await Promise.all([a("add", [first]), b("merge", [second, second])]);
  const restarted = await start();
  assert.deepEqual(await (await restarted()).json(), [second, first]);
  assert.equal((await a("remove", [first], "https://example.com")).status, 403);
  assert.equal((await a("add", [{}])).status, 400);
  assert.deepEqual(await (await b("remove", [second])).json(), [first]);
  const file = join(dir, "favorites.json");
  await writeFile(file, "null");
  t.mock.method(console, "error", () => {});
  assert.equal((await a("add", [second])).status, 500);
  assert.equal(await readFile(file, "utf8"), "null");
});
