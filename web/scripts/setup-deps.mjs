// Checks that web/node_modules is safe to keep inside the OneDrive-synced project.
//
// node_modules is a plain folder, synced with the rest of the project. It must not be or contain a
// junction or symlink: OneDrive follows them, cannot place what is behind them, and stops uploading
// anything from this PC. That happened from 2026-10-11 to 2026-10-20, while node_modules was a
// junction to %LOCALAPPDATA%\fc-dev. pnpm-workspace.yaml sets nodeLinker: hoisted (no junctions)
// and packageImportMethod: copy (no hard links into the pnpm store).
//
//   node scripts/setup-deps.mjs   exit 1, with the fix, if node_modules is missing or has links

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const webDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const modules = path.join(webDir, "node_modules");

function fail(message) {
  console.error(`setup-deps: ${message}`);
  process.exit(1);
}

const stat = fs.lstatSync(modules, { throwIfNoEntry: false });
if (!stat) fail(`${modules} does not exist; run "pnpm install"`);
if (stat.isSymbolicLink()) {
  fail(
    `${modules} is a link to ${fs.readlinkSync(modules)}. Remove only the link with ` +
      `"cmd /c rmdir ${modules}" (a recursive delete would follow it), then run "pnpm install".`,
  );
}

const links = [];
let entries = 0;
const pending = [modules];
while (pending.length > 0) {
  const dir = pending.pop();
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    entries++;
    const full = path.join(dir, entry.name);
    if (entry.isSymbolicLink()) links.push(full);
    else if (entry.isDirectory()) pending.push(full);
  }
}
if (links.length > 0) {
  fail(
    `${links.length} link(s) inside node_modules, e.g. ${links.slice(0, 3).join(", ")}. ` +
      `Check nodeLinker: hoisted in pnpm-workspace.yaml, delete node_modules and run "pnpm install".`,
  );
}
console.log(`setup-deps: ok, node_modules is a plain folder (${entries} entries, no links)`);
