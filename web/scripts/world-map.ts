// Draws the world map of the traditions screen from Natural Earth's 1:110m admin-0 countries
// (public domain, web/src/geo/README.md): reads the countries' shapes and attributes straight from
// the downloaded zip, without unpacking it, projects them (Equal Earth), leaves out Antarctica,
// rounds them to whole pixels at 1,000 px wide and writes web/src/geo/world-110m.json.
//
//   node web/scripts/world-map.ts <ne_110m_admin_0_countries.zip>

import fs from "node:fs";
import path from "node:path";
import zlib from "node:zlib";

import { equalEarth } from "../src/geo/projection.ts";

const WIDTH = 1000;
const OUT = path.join(import.meta.dirname, "..", "src", "geo", "world-110m.json");

/** The members of a zip, by file name: stored or deflated, as Natural Earth packs them. */
function unzip(buf: Buffer): Map<string, Buffer> {
  let end = -1;
  for (let i = buf.length - 22; i >= Math.max(0, buf.length - 65557); i--)
    if (buf.readUInt32LE(i) === 0x06054b50) {
      end = i;
      break;
    }
  if (end < 0) throw new Error("not a zip file");
  const members = new Map<string, Buffer>();
  let p = buf.readUInt32LE(end + 16);
  for (let k = buf.readUInt16LE(end + 10); k > 0; k--) {
    if (buf.readUInt32LE(p) !== 0x02014b50) throw new Error("damaged central directory");
    const method = buf.readUInt16LE(p + 10);
    const size = buf.readUInt32LE(p + 20);
    const nameLength = buf.readUInt16LE(p + 28);
    const local = buf.readUInt32LE(p + 42);
    const name = buf.toString("utf8", p + 46, p + 46 + nameLength);
    if (buf.readUInt32LE(local) !== 0x04034b50) throw new Error(`${name}: damaged local header`);
    const start = local + 30 + buf.readUInt16LE(local + 26) + buf.readUInt16LE(local + 28);
    const data = buf.subarray(start, start + size);
    if (method !== 0 && method !== 8) throw new Error(`${name}: compression method ${method}`);
    members.set(path.basename(name), method === 8 ? zlib.inflateRawSync(data) : Buffer.from(data));
    p += 46 + nameLength + buf.readUInt16LE(p + 30) + buf.readUInt16LE(p + 32);
  }
  return members;
}

/** The rows of a dBASE table, every field as trimmed text: padded with spaces or, in some fields, NUL bytes. */
function readDbf(buf: Buffer): Record<string, string>[] {
  const fields: { name: string; length: number }[] = [];
  const headerLength = buf.readUInt16LE(8);
  for (let p = 32; p < headerLength - 1 && buf[p] !== 0x0d; p += 32) fields.push({ name: buf.toString("latin1", p, p + 11).replace(/\0[\s\S]*$/, ""), length: buf[p + 16]! });
  const rows: Record<string, string>[] = [];
  const recordLength = buf.readUInt16LE(10);
  for (let r = 0; r < buf.readUInt32LE(4); r++) {
    let p = headerLength + r * recordLength + 1;
    const row: Record<string, string> = {};
    for (const f of fields) {
      row[f.name] = buf.toString("utf8", p, p + f.length).replace(/\0/g, "").trim();
      p += f.length;
    }
    rows.push(row);
  }
  return rows;
}

/** The rings of each polygon record of a shapefile, as [longitude, latitude] points. */
function readShp(buf: Buffer): [number, number][][][] {
  const shapes: [number, number][][][] = [];
  for (let p = 100; p + 8 <= buf.length; ) {
    const content = p + 8;
    const rings: [number, number][][] = [];
    const type = buf.readInt32LE(content);
    if (type !== 5 && type !== 0) throw new Error(`shape type ${type}: only plain polygons are read`);
    if (type === 5) {
      const parts = buf.readInt32LE(content + 36);
      const points = buf.readInt32LE(content + 40);
      const starts = Array.from({ length: parts }, (_, i) => buf.readInt32LE(content + 44 + 4 * i));
      const at = content + 44 + 4 * parts;
      starts.forEach((a, i) => {
        const ring: [number, number][] = [];
        for (let j = a; j < (starts[i + 1] ?? points); j++) ring.push([buf.readDoubleLE(at + 16 * j), buf.readDoubleLE(at + 16 * j + 8)]);
        rings.push(ring);
      });
    }
    shapes.push(rings);
    p = content + buf.readInt32BE(p + 4) * 2;
  }
  return shapes;
}

const zipFile = process.argv[2];
if (!zipFile) throw new Error("usage: node web/scripts/world-map.ts <ne_110m_admin_0_countries.zip>");
const members = unzip(fs.readFileSync(zipFile));
// The members by their own name, so that a stray copy (macOS's "._" files) is not taken for them.
const take = (ext: string) => members.get(`ne_110m_admin_0_countries${ext}`) ?? (() => { throw new Error(`no ${ext} in the zip`); })();
const rows = readDbf(take(".dbf"));
const shapes = readShp(take(".shp"));
if (rows.length !== shapes.length) throw new Error(`${rows.length} rows for ${shapes.length} shapes`);
const version = members.get("ne_110m_admin_0_countries.VERSION.txt")?.toString("utf8").trim() ?? "unknown";

// Antarctica is left out: no work was published there, and it would take a fifth of the height.
const kept = rows.map((row, i) => ({ row, rings: shapes[i]!.map((ring) => ring.map(([lon, lat]) => equalEarth(lon, lat))) })).filter((c) => c.row.ADM0_A3 !== "ATA");
const xs = kept.flatMap((c) => c.rings.flat().map((q) => q[0]));
const ys = kept.flatMap((c) => c.rings.flat().map((q) => q[1]));
const left = Math.min(...xs);
const top = Math.max(...ys);
const scale = WIDTH / (Math.max(...xs) - left);
const height = Math.ceil((top - Math.min(...ys)) * scale);

/** A ring as a relative path in whole pixels; null when it shrinks below a triangle. */
function ringPath(ring: [number, number][]): string | null {
  const pts: [number, number][] = [];
  for (const [x, y] of ring) {
    const q: [number, number] = [Math.round((x - left) * scale), Math.round((top - y) * scale)];
    const last = pts.at(-1);
    if (!last || last[0] !== q[0] || last[1] !== q[1]) pts.push(q);
  }
  if (pts.length > 1 && pts[0]![0] === pts.at(-1)![0] && pts[0]![1] === pts.at(-1)![1]) pts.pop();
  if (pts.length < 3) return null;
  const num = (v: number, first: boolean) => (first || v < 0 ? `${v}` : ` ${v}`);
  let d = `M${pts[0]![0]} ${pts[0]![1]}l`;
  pts.slice(1).forEach(([x, y], i) => {
    d += num(x - pts[i]![0], i === 0) + num(y - pts[i]![1], false);
  });
  return `${d}z`;
}

const iso = (row: Record<string, string>) => [row.ISO_A2_EH, row.ISO_A2].find((v) => v && v !== "-99") ?? null;
const countries = kept
  .map(({ row, rings }) => ({ iso: iso(row), a3: row.ADM0_A3!, name: row.NAME_EN || row.NAME!, d: rings.map(ringPath).filter(Boolean).join("") }))
  .filter((c) => c.d);
const world = {
  source: `Natural Earth, 1:110m Cultural Vectors, Admin 0 – Countries, version ${version}; public domain`,
  projection: "Equal Earth",
  frame: { scale, left, top, width: WIDTH, height },
  countries,
};
fs.writeFileSync(OUT, `${JSON.stringify(world)}\n`);
console.log(`world-map: ${countries.length} countries, ${countries.filter((c) => !c.iso).length} without an ISO code, ${WIDTH}×${height} px, ${(fs.statSync(OUT).size / 1024).toFixed(1)} KB -> ${OUT}`);
