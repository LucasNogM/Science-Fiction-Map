import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import zlib from "node:zlib";

import { expect, test } from "vitest";

import { writeXlsx } from "../../scripts/lib/xlsx.ts";

/** Reads the entries of a zip written by writeXlsx (deflated, no data descriptors). */
function unzip(buffer: Buffer): Map<string, string> {
  const entries = new Map<string, string>();
  for (let at = 0; buffer.readUInt32LE(at) === 0x04034b50; ) {
    const size = buffer.readUInt32LE(at + 18);
    const nameLength = buffer.readUInt16LE(at + 26);
    const name = buffer.toString("utf8", at + 30, at + 30 + nameLength);
    const start = at + 30 + nameLength;
    const data = zlib.inflateRawSync(buffer.subarray(start, start + size));
    expect(zlib.crc32(data)).toBe(buffer.readUInt32LE(at + 14));
    entries.set(name, data.toString("utf8"));
    at = start + size;
  }
  return entries;
}

test("writes a workbook whose cells, header and drop-down survive the round trip", () => {
  const file = path.join(fs.mkdtempSync(path.join(os.tmpdir(), "xlsx-")), "test.xlsx");
  writeXlsx(file, [
    {
      name: "Corpus",
      columns: [{ header: "Título", width: 30 }, { header: "Ano", width: 8 }, { header: "Decisão", width: 12 }],
      rows: [["Nós & <eles>", 1924, null]],
      lists: [{ column: 2, values: ["manter", "remover"] }],
    },
  ]);
  const parts = unzip(fs.readFileSync(file));
  expect([...parts.keys()]).toContain("xl/worksheets/sheet1.xml");
  const sheet = parts.get("xl/worksheets/sheet1.xml")!;
  expect(sheet).toContain("Nós &amp; &lt;eles&gt;");
  expect(sheet).toContain("<v>1924</v>");
  expect(sheet).toContain('<formula1>"manter,remover"</formula1>');
  expect(sheet).toContain('<autoFilter ref="A1:C2"/>');
  expect(parts.get("xl/workbook.xml")).toContain('name="Corpus"');
});
