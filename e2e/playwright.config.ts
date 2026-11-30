import { defineConfig } from "@playwright/test";

// App de ponta a ponta: o app criado por `sonido create` (scripts/e2e-app.mjs), servido do build.
export default defineConfig({
  testDir: ".",
  outputDir: "results",
  reporter: [["list"], ["html", { outputFolder: "report", open: "never" }]],
  fullyParallel: true,
  use: {
    baseURL: "http://localhost:6120",
    reducedMotion: "reduce",
    deviceScaleFactor: 1,
  },
  webServer: {
    command: "node ../scripts/serve-static.mjs .app/dist 6120 --spa",
    url: "http://localhost:6120/",
    reuseExistingServer: true,
  },
});
