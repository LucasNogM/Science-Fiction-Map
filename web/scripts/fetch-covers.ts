// Downloads first-edition cover thumbnails named in the research files and converts them to small
// WebP images in data/covers, recording source, license and credit for each.
//
//   node scripts/fetch-covers.ts <facts-dir> <manifest.json> [--force]
//
// Each facts file may carry coverCandidate.filePage: a Wikimedia Commons or Wikipedia "File:" page.
// The image is fetched through that wiki's API, so the license metadata comes with it. A file of
// the cover search (review/records/cover-search) may instead give coverCandidate.imageUrl, an image
// on another site, with the page that shows it; its license is the one the search recorded.

import fs from "node:fs";
import os from "node:os";
import path from "node:path";

import sharp from "sharp";

const [factsDir, manifestFile] = process.argv.slice(2).filter((arg) => !arg.startsWith("--"));
const force = process.argv.includes("--force");
if (!factsDir || !manifestFile) {
  console.error("usage: node scripts/fetch-covers.ts <facts-dir> <manifest.json> [--force]");
  process.exit(1);
}

const root = path.join(import.meta.dirname, "..", "..");
const coversDir = path.join(root, "data", "covers");
const downloads = fs.mkdtempSync(path.join(os.tmpdir(), "fc-covers-"));
fs.mkdirSync(coversDir, { recursive: true });

const USER_AGENT = "SFMapResearch/0.1 (personal research project; non-commercial)";
const MAX_WIDTH = 160;
const MAX_HEIGHT = 240;

export type CoverManifestEntry = {
  id: string;
  filePage: string;
  imageUrl: string;
  licenseRaw: string;
  license: "public-domain" | "cc0" | "cc-by" | "cc-by-sa" | "citation";
  artist: string | null;
  /** Set for an image that is not a wiki file: the label of the page in filePage. */
  sourceLabel?: string;
  width: number;
  height: number;
  bytes: number;
};

const stripHtml = (value: string | undefined) =>
  value ? value.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim() || null : null;

function licenseCode(raw: string): CoverManifestEntry["license"] {
  if (/cc0/i.test(raw)) return "cc0";
  if (/cc[- ]?by[- ]?sa/i.test(raw)) return "cc-by-sa";
  if (/cc[- ]?by\b/i.test(raw)) return "cc-by";
  if (/public domain|^pd\b|pd-/i.test(raw)) return "public-domain";
  return "citation";
}

/** GET with the polite User-Agent Wikimedia asks for, backing off when rate-limited (HTTP 429). */
async function politeFetch(url: string, referer?: string): Promise<Response> {
  for (let attempt = 0; ; attempt++) {
    const response = await fetch(url, { headers: { "User-Agent": USER_AGENT, ...(referer ? { Referer: referer } : {}) } });
    if (response.status !== 429 || attempt === 4) {
      if (!response.ok) throw new Error(`HTTP ${response.status} for ${url}`);
      return response;
    }
    const retryAfter = Number(response.headers.get("retry-after")) || 5 * 2 ** attempt;
    await new Promise((resolve) => setTimeout(resolve, retryAfter * 1000));
  }
}

async function fetchJson(url: string): Promise<any> {
  return (await politeFetch(url)).json();
}

async function cover(id: string, filePage: string): Promise<CoverManifestEntry> {
  const page = new URL(filePage);
  // "/wiki/File:X.jpg", or "/w/index.php?title=File:X.djvu&page=3" for a page of a scanned book. The
  // namespace has the wiki's own name (Fichier, קובץ, 파일...), which the API resolves.
  const title = page.searchParams.get("title") ?? decodeURIComponent(page.pathname.replace(/^\/wiki\//, ""));
  if (!/^[^:/]+:.+\.[a-z0-9]+$/i.test(title)) throw new Error(`not a file page: ${filePage}`);
  const docPage = page.searchParams.get("page");
  const api = new URL(`https://${page.host}/w/api.php`);
  api.search = new URLSearchParams({
    action: "query",
    format: "json",
    titles: title,
    prop: "imageinfo",
    iiprop: "url|extmetadata|mime",
    ...(docPage ? { iiurlparam: `page${docPage}-${MAX_WIDTH * 2}px` } : { iiurlwidth: String(MAX_WIDTH * 2) }),
  }).toString();
  const data = await fetchJson(api.toString());
  const info = Object.values<any>(data.query?.pages ?? {})[0]?.imageinfo?.[0];
  if (!info) throw new Error(`no image info for ${title} on ${page.host}`);
  const imageUrl: string = info.thumburl ?? info.url;
  const meta = info.extmetadata ?? {};
  const licenseRaw: string = stripHtml(meta.LicenseShortName?.value) ?? stripHtml(meta.UsageTerms?.value) ?? "unknown";

  const result = await thumbnail(id, imageUrl);
  return {
    id,
    filePage,
    imageUrl,
    licenseRaw,
    license: licenseCode(licenseRaw),
    artist: stripHtml(meta.Artist?.value),
    ...result,
  };
}

/** Downloads an image and writes its thumbnail to data/covers/<id>.webp. */
async function thumbnail(id: string, imageUrl: string, referer?: string): Promise<{ width: number; height: number; bytes: number }> {
  // Some image hosts (Douban's, for one) serve an image only to the page that shows it.
  const response = await politeFetch(imageUrl, referer);
  const downloaded = path.join(downloads, `${id}.img`);
  fs.writeFileSync(downloaded, Buffer.from(await response.arrayBuffer()));
  const result = await sharp(downloaded)
    .resize({ width: MAX_WIDTH, height: MAX_HEIGHT, fit: "inside", withoutEnlargement: true })
    .webp({ quality: 72 })
    .toFile(path.join(coversDir, `${id}.webp`));
  return { width: result.width, height: result.height, bytes: result.size };
}

/** An image on a site other than a wiki, with the license and credit the search recorded. */
async function directCover(
  id: string,
  candidate: { imageUrl: string; sourcePage: string; sourceLabel: string; license?: "public-domain" | "citation" | null; credit?: string | null },
): Promise<CoverManifestEntry> {
  const license = candidate.license ?? "citation";
  return {
    id,
    filePage: candidate.sourcePage,
    imageUrl: candidate.imageUrl,
    licenseRaw: `${license} (recorded by the cover search)`,
    license,
    artist: candidate.credit ?? null,
    sourceLabel: candidate.sourceLabel,
    ...(await thumbnail(id, candidate.imageUrl, candidate.sourcePage)),
  };
}

const manifest: Record<string, CoverManifestEntry> = fs.existsSync(manifestFile)
  ? JSON.parse(fs.readFileSync(manifestFile, "utf8"))
  : {};

const failures: string[] = [];
for (const name of fs.readdirSync(factsDir).filter((n) => n.endsWith(".json")).sort()) {
  const facts = JSON.parse(fs.readFileSync(path.join(factsDir, name), "utf8"));
  const id: string = facts.id;
  const candidate = facts.coverCandidate;
  if (!candidate?.filePage && !candidate?.imageUrl) {
    failures.push(`${id}: no cover candidate in the research file`);
    continue;
  }
  if (!force && manifest[id] && fs.existsSync(path.join(coversDir, `${id}.webp`))) continue;
  try {
    manifest[id] = candidate.filePage ? await cover(id, candidate.filePage) : await directCover(id, candidate);
    console.log(`fetch-covers: ${id} ${manifest[id].width}x${manifest[id].height} ${manifest[id].bytes} B ${manifest[id].license}`);
  } catch (error) {
    failures.push(`${id}: ${(error as Error).message}`);
  }
  await new Promise((resolve) => setTimeout(resolve, 2000));
}

fs.writeFileSync(manifestFile, `${JSON.stringify(manifest, null, 2)}\n`);
try {
  fs.rmSync(downloads, { recursive: true, force: true });
} catch {
  // A scanner may still hold a downloaded file; the folder is in the system's temp directory.
}
const total = Object.values(manifest).reduce((sum, entry) => sum + entry.bytes, 0);
console.log(`fetch-covers: ${Object.keys(manifest).length} covers, ${(total / 1024).toFixed(1)} kB in data/covers`);
for (const failure of failures) console.log(`fetch-covers: missing ${failure}`);
