import { defineConfig } from "@playwright/test";

// Regressão visual: captura cada história nova em 2 temas e compara com as imagens de referência em
// visual/__screenshots__. Atualize de propósito com `npm run test:visual -- --update-snapshots`.
export default defineConfig({
  testDir: ".",
  outputDir: "results",
  snapshotPathTemplate: "{testDir}/__screenshots__/{arg}{ext}",
  reporter: [["list"], ["html", { outputFolder: "report", open: "never" }]],
  use: {
    baseURL: "http://localhost:6113",
    reducedMotion: "reduce",
    viewport: { width: 900, height: 700 },
    deviceScaleFactor: 1,
  },
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.005, animations: "disabled" } },
  webServer: {
    command: "node ../scripts/serve-static.mjs ../storybook-static 6113",
    url: "http://localhost:6113/index.json",
    reuseExistingServer: true,
  },
});
