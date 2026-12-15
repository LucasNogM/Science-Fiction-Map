import os from "node:os";
import path from "node:path";
import { defineConfig } from "@playwright/test";

const localAppData = process.env.LOCALAPPDATA ?? path.join(os.homedir(), "AppData", "Local");

export default defineConfig({
  testDir: "tests/e2e",
  // Outside the OneDrive-synced project, so traces and screenshots are not uploaded.
  outputDir: path.join(localAppData, "fc-dev", "playwright"),
  reporter: "list",
  use: {
    // The installed Microsoft Edge, so no browser download is needed.
    channel: "msedge",
    headless: true,
  },
});
