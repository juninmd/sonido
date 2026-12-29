import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// Barreira de layout: toda história (componentes e telas prontas) nas 21 resoluções reais
// (celular, tablet, desktop e ultrawide), sem imagem de referência.
// Falha quando a página rola para o lado, quando há texto abaixo de 13px ou alvo clicável abaixo de 24px.
// Roda com o Storybook já construído (npm run build:docs), no mesmo job da regressão visual.
const index = JSON.parse(readFileSync(new URL("../storybook-static/index.json", import.meta.url), "utf8"));
const STORIES: string[] = Object.values(index.entries as Record<string, { id: string; type: string }>)
  .filter((e) => e.type === "story")
  .map((e) => e.id);
const RESOLUTIONS = [
  [320, 568],
  [360, 640],
  [390, 844],
  [667, 375],
  [844, 390],
  [640, 720],
  [720, 900],
  [960, 540],
  [800, 600],
  [768, 1024],
  [1024, 768],
  [1024, 600],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1920, 1080],
  [2560, 1440],
  [2560, 1080],
  [3440, 1440],
  [3840, 2160],
  [5120, 1440],
].map(([width, height]) => ({ width, height }));

test.describe.configure({ mode: "parallel" });

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
});

for (const id of STORIES) {
  test(`layout · ${id}`, async ({ page }) => {
    for (const { width, height } of RESOLUTIONS) {
      await page.setViewportSize({ width, height });
      await page.goto(`/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`);
      await page.locator("#storybook-root > *").first().waitFor();
      const issues = await page.evaluate(() => {
        const out: string[] = [];
        const W = window.innerWidth;
        const doc = document.scrollingElement ?? document.documentElement;
        if (doc.scrollWidth > W + 1) out.push(`rolagem lateral: ${doc.scrollWidth}px de conteúdo em ${W}px`);
        const name = (el: Element) =>
          `${el.tagName.toLowerCase()}${typeof el.className === "string" && el.className ? `.${el.className.trim().split(/\s+/)[0]}` : ""}`;
        for (const el of document.querySelectorAll("#storybook-root *")) {
          if (el.closest(".sn-visually-hidden, .sn-visually-hidden-focusable:not(:focus), [aria-hidden='true'], svg"))
            continue;
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || cs.opacity === "0") continue;
          const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
          if (text && Number.parseFloat(cs.fontSize) < 12.9) out.push(`texto de ${cs.fontSize} em ${name(el)}`);
          const clickable = el.matches(
            "button, a[href], select, [role=button], [role=tab], [role=menuitem], [role=option], [role=switch]",
          );
          if (clickable && (r.width < 23.5 || r.height < 23.5))
            out.push(`alvo de ${Math.round(r.width)}×${Math.round(r.height)}px em ${name(el)}`);
        }
        return [...new Set(out)];
      });
      expect(issues, `${id} em ${width}x${height}`).toEqual([]);
    }
  });
}
