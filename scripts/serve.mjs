import { favorites } from "./favorites.mjs";
import { createReadStream } from "node:fs";
import { realpath, stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, resolve, sep } from "node:path";
import { pipeline } from "node:stream";
import { fileURLToPath } from "node:url";

const [directory = "site", port = "4371"] = process.argv.slice(2);
const root = await realpath(resolve(fileURLToPath(new URL("../", import.meta.url)), directory));
const host = "127.0.0.1";
const assetDirectories = new Set(["app", "assets", "cases", "demos", "licenses"]);

function isPagePath(pathname) {
  const path = pathname.replace(/^\/en(?=\/|$)/, "") || "/";
  if (path === "/") return true;
  const parts = path.slice(1).replace(/\/$/, "").split("/");
  return parts.length <= 2 && !assetDirectories.has(parts[0]) &&
    parts.every((part) => /^[\w-]+$/.test(part));
}

const contentTypes = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".m4a": "audio/mp4",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".wav": "audio/wav",
  ".mjs": "text/javascript; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".md": "text/plain; charset=utf-8",
  ".json": "application/json",
  ".jpg": "image/jpeg",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm",
  ".webp": "image/webp",
  ".woff2": "font/woff2",
  ".xml": "application/xml",
};

const server = createServer(async (request, response) => {
  if (request.url === "/_local/favorites.json") {
    return favorites(request, response, fileURLToPath(new URL("../.local/", import.meta.url)));
  }
  if (request.method !== "GET" && request.method !== "HEAD") {
    response.writeHead(405, { Allow: "GET, HEAD" }).end();
    return;
  }

  let url;
  let pathname;
  try {
    url = new URL(request.url, `http://${host}`);
    pathname = decodeURIComponent(url.pathname);
  } catch {
    response.writeHead(400).end();
    return;
  }
  if (pathname.includes("\0")) {
    response.writeHead(400).end();
    return;
  }

  try {
    let file = resolve(root, `.${pathname}`);
    if (file !== root && !file.startsWith(root + sep)) {
      response.writeHead(404).end();
      return;
    }

    const requested = await stat(file).catch((error) => {
      if (error.code !== "ENOENT" || !isPagePath(url.pathname)) throw error;
      return null;
    });
    if (!requested) {
      file = resolve(root, "index.html");
    } else if (requested.isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(301, { Location: `./${url.pathname.split("/").pop()}/${url.search}` }).end();
        return;
      }
      file = resolve(file, "index.html");
    }

    file = await realpath(file);
    if (!file.startsWith(root + sep)) {
      response.writeHead(404).end();
      return;
    }
    const details = await stat(file);
    if (!details.isFile()) {
      response.writeHead(404).end();
      return;
    }

    const type = contentTypes[extname(file)] ?? "application/octet-stream";
    const headers = {
      "Cache-Control": "no-cache",
      "Content-Type": type,
      "Content-Length": details.size,
    };
    let segment;
    if (type.startsWith("audio/") || type.startsWith("video/")) {
      headers["Accept-Ranges"] = "bytes";
      const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers.range ?? "");
      if (request.method === "GET" && range && (range[1] || range[2])) {
        const size = details.size;
        const start = range[1] ? Number(range[1]) : Math.max(0, size - Number(range[2]));
        const end = range[1] && range[2] ? Math.min(Number(range[2]), size - 1) : size - 1;
        if (start > end) {
          response.writeHead(416, { "Content-Range": `bytes */${size}` }).end();
          return;
        }
        segment = { start, end };
        headers["Content-Length"] = end - start + 1;
        headers["Content-Range"] = `bytes ${start}-${end}/${size}`;
      }
    }
    response.writeHead(segment ? 206 : 200, headers);
    if (request.method === "HEAD") {
      response.end();
      return;
    }
    pipeline(createReadStream(file, segment), response, () => {});
  } catch (error) {
    const missing = ["ENOENT", "ENOTDIR"].includes(error.code);
    if (!missing) console.error(error);
    response.writeHead(missing ? 404 : 500).end();
  }
});

server.listen(Number(port), host, () => {
  console.log(`UI Lab: http://${host}:${server.address().port}/`);
});
