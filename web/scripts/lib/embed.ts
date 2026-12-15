// How the page embeds a generated JSON (vite.config.ts): its data URLs, the covers, which are images
// already compressed, kept apart as they are; the rest as gzip in base64, which the page inflates as
// it opens. Each data URL's place in the rest holds "\u0000" and its index. scripts/publish.mjs
// measures the parts with the same function.

import zlib from "node:zlib";

export function pack(text: string): { urls: string[]; packed: string } {
  const urls: string[] = [];
  const rest = JSON.stringify(JSON.parse(text), (_key, value: unknown) => (typeof value === "string" && value.startsWith("data:") ? `\u0000${urls.push(value) - 1}` : value));
  return { urls, packed: zlib.gzipSync(Buffer.from(rest), { level: 9 }).toString("base64") };
}
