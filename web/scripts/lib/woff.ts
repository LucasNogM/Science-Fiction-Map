// Reads the characters a WOFF 1.0 font maps, from its cmap table. Enough to check that the subset
// fonts of src/fonts cover the text the page shows; nothing here writes fonts.

import zlib from "node:zlib";

/** The tables of a WOFF file, decompressed, by tag. */
export function woffTables(file: Buffer): Map<string, Buffer> {
  if (file.toString("latin1", 0, 4) !== "wOFF") throw new Error("not a WOFF 1.0 file");
  const count = file.readUInt16BE(12);
  const tables = new Map<string, Buffer>();
  for (let i = 0; i < count; i++) {
    const at = 44 + i * 20;
    const tag = file.toString("latin1", at, at + 4);
    const offset = file.readUInt32BE(at + 4);
    const compLength = file.readUInt32BE(at + 8);
    const origLength = file.readUInt32BE(at + 12);
    const raw = file.subarray(offset, offset + compLength);
    tables.set(tag, compLength < origLength ? zlib.inflateSync(raw) : raw);
  }
  return tables;
}

/** The code points the font maps to a glyph other than .notdef. */
export function mappedCodePoints(file: Buffer): Set<number> {
  const cmap = woffTables(file).get("cmap");
  if (!cmap) throw new Error("no cmap table");
  const subtables: { platform: number; encoding: number; offset: number }[] = [];
  for (let i = 0; i < cmap.readUInt16BE(2); i++) {
    const at = 4 + i * 8;
    subtables.push({ platform: cmap.readUInt16BE(at), encoding: cmap.readUInt16BE(at + 2), offset: cmap.readUInt32BE(at + 4) });
  }
  const pick = (format: number) => subtables.find((s) => s.platform !== 1 && cmap.readUInt16BE(s.offset) === format);
  const points = new Set<number>();
  const full = pick(12);
  if (full) {
    const groups = cmap.readUInt32BE(full.offset + 12);
    for (let i = 0; i < groups; i++) {
      const at = full.offset + 16 + i * 12;
      const start = cmap.readUInt32BE(at);
      const end = cmap.readUInt32BE(at + 4);
      const glyph = cmap.readUInt32BE(at + 8);
      for (let c = start; c <= end; c++) if (glyph + c - start !== 0) points.add(c);
    }
    return points;
  }
  const basic = pick(4);
  if (!basic) throw new Error("no cmap subtable of format 4 or 12");
  const o = basic.offset;
  const segments = cmap.readUInt16BE(o + 6) / 2;
  const ends = o + 14;
  const starts = ends + segments * 2 + 2;
  const deltas = starts + segments * 2;
  const rangeOffsets = deltas + segments * 2;
  for (let s = 0; s < segments; s++) {
    const end = cmap.readUInt16BE(ends + s * 2);
    const start = cmap.readUInt16BE(starts + s * 2);
    const delta = cmap.readUInt16BE(deltas + s * 2);
    const rangeAt = rangeOffsets + s * 2;
    const range = cmap.readUInt16BE(rangeAt);
    for (let c = start; c <= end && c !== 0xffff; c++) {
      let glyph: number;
      if (range === 0) glyph = (c + delta) & 0xffff;
      else {
        const g = cmap.readUInt16BE(rangeAt + range + (c - start) * 2);
        glyph = g === 0 ? 0 : (g + delta) & 0xffff;
      }
      if (glyph !== 0) points.add(c);
    }
  }
  return points;
}
