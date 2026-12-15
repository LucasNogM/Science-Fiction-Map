import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import react from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

import { pack } from "./scripts/lib/embed.ts";

const localAppData = process.env.LOCALAPPDATA ?? path.join(os.homedir(), "AppData", "Local");

// The data the page embeds (src/generated/*.json) go in compressed, as gzip in base64, about a third
// of their size as JSON; the covers, images already compressed, stay apart as they are
// (scripts/lib/embed.ts). The page inflates each with the browser's own DecompressionStream as it
// opens and puts the covers back; the modules that import it wait for it (a top-level await) and get
// the same object as from the JSON (docs/visual-system.md, "Budget"). The dev server and the tests
// import the JSON as it is. The module's id ends in ".js", not ".json", so that Vite's JSON plugin
// leaves it alone. The code stays at the module's top level: inside a function, the browser would
// read the long strings twice.
const GENERATED = /[\\/]src[\\/]generated[\\/][\w-]+\.json$/;
const PACKED = "\0packed:";
function packedData(): Plugin {
  return {
    name: "fc-packed-data",
    apply: "build",
    enforce: "pre",
    async resolveId(source, importer) {
      if (!source.endsWith(".json") || !importer) return null;
      const resolved = await this.resolve(source, importer, { skipSelf: true });
      return resolved && GENERATED.test(resolved.id) ? `${PACKED}${resolved.id}.js` : null;
    },
    load(id) {
      if (!id.startsWith(PACKED)) return null;
      const { urls, packed } = pack(fs.readFileSync(id.slice(PACKED.length, -".js".length), "utf8"));
      return [
        `const s = ${JSON.stringify(packed)};`,
        `const b = Uint8Array.fromBase64 ? Uint8Array.fromBase64(s) : Uint8Array.from(atob(s), (c) => c.charCodeAt(0));`,
        `const d = await new Response(new Blob([b]).stream().pipeThrough(new DecompressionStream("gzip"))).json();`,
        ...(urls.length
          ? [
              `const u = ${JSON.stringify(urls)};`,
              `const put = (o) => { for (const k in o) { const v = o[k]; if (typeof v === "string") { if (v.charCodeAt(0) === 0) o[k] = u[+v.slice(1)]; } else if (v && typeof v === "object") put(v); } };`,
              `put(d);`,
            ]
          : []),
        `export default d;`,
      ].join("\n");
    },
  };
}

// The product is one self-contained index.html: JS, CSS, fonts and data are inlined so the page
// runs from file:// with no server and no network. app.html is the source template; the build
// writes dist/app.html, which scripts/publish.mjs copies to the project root as index.html.
export default defineConfig({
  plugins: [packedData(), react(), viteSingleFile()],
  // The dependency cache is rewritten on every dev run; keep it out of the OneDrive-synced project.
  cacheDir: path.join(localAppData, "fc-dev", "vite"),
  server: { open: "/app.html" },
  build: {
    outDir: "dist",
    emptyOutDir: true,
    rolldownOptions: { input: "app.html" },
  },
});
