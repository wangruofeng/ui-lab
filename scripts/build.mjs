import { fileURLToPath } from "node:url";
import { copyFile, cp, rm } from "node:fs/promises";
import "./check-english-copy.mjs";
import "./check-notices.mjs";
import "./check-gsap-cases.mjs";
import "./check-transitions-cases.mjs";
import "./build-sitemap.mjs";
import "./build-home.mjs";

const source = new URL("../site/", import.meta.url);
const output = new URL("../dist/", import.meta.url);

await rm(output, { recursive: true, force: true });
const localOnly = fileURLToPath(new URL("ui", source));
await cp(source, output, { recursive: true, filter: path => path !== localOnly });
await copyFile(new URL("../LICENSE", import.meta.url), new URL("LICENSE", output));
