// Checks the size of the single-file build and copies it to the project root, where GitHub Pages
// serves it from.
//
// Vite writes to web/dist (its outDir is emptied on every build, so it must never be the project
// root); this script then copies web/dist/app.html to <project>/index.html. Above the ceiling of
// docs/visual-system.md ("Budget") it stops, reports the size of each part and publishes nothing.

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { pack } from "./lib/embed.ts";

const CEILING_MB = 14;
const MB = 1048576;

const webDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const built = path.join(webDir, "dist", "app.html");
const published = path.resolve(webDir, "..", "index.html");

if (!fs.existsSync(built)) {
  console.error(`publish: ${built} not found; run vite build first`);
  process.exit(1);
}

// The parts, as the page embeds them (vite.config.ts): the covers as they are, the rest of the data,
// the metrics and the methodology compressed; the fonts as base64; the code and styles as what is
// left.
const generated = path.join(webDir, "src", "generated");
const total = fs.statSync(built).size;
const embedded = (file) => pack(fs.readFileSync(path.join(generated, file), "utf8"));
const data = embedded("app-data.json");
const covers = data.urls.reduce((sum, url) => sum + url.length, 0);
const fontsDir = path.join(webDir, "src", "fonts");
const fonts = fs
  .readdirSync(fontsDir)
  .filter((f) => f.endsWith(".woff"))
  .reduce((sum, f) => sum + Math.ceil(fs.statSync(path.join(fontsDir, f)).size / 3) * 4, 0);
const parts = [
  ["covers", covers],
  ["works, texts and context, compressed", data.packed.length],
  ["metrics, compressed", embedded("metrics.json").packed.length],
  ["methodology, compressed", embedded("method.json").packed.length],
  ["fonts", fonts],
];
parts.push(["code and styles", total - parts.reduce((sum, [, size]) => sum + size, 0)]);
const mb = (n) => (n / MB).toFixed(2);
const report = `${parts.map(([name, size]) => `${name} ${mb(size)}`).join(", ")}; total ${mb(total)} MB of ${CEILING_MB}`;

if (total > CEILING_MB * MB) {
  console.error(`publish: the page is over its ceiling, so it is not published: ${report}`);
  process.exit(1);
}

fs.copyFileSync(built, published);
console.log(`publish: ${published}: ${report}`);
