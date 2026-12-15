import os from "node:os";
import path from "node:path";
import { defineConfig } from "vitest/config";

const localAppData = process.env.LOCALAPPDATA ?? path.join(os.homedir(), "AppData", "Local");

export default defineConfig({
  // Vitest keeps its results cache here; like Vite's, it stays out of the OneDrive-synced project.
  cacheDir: path.join(localAppData, "fc-dev", "vite"),
  test: {
    // tests/e2e holds the Playwright suite, which vitest must not pick up.
    include: ["tests/unit/**/*.test.ts"],
  },
});
