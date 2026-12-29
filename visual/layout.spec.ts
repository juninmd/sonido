import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";

// Barreira de layout: toda história (componentes e telas prontas) em 11 larguras (celular pequeno a monitor ultrawide), sem imagem de referência.
// Falha quando a página rola para o lado, quando há texto abaixo de 13px ou alvo clicável abaixo de 24px.
// Roda com o Storybook já construído (npm run build:docs), no mesmo job da regressão visual.
const index = JSON.parse(readFileSync(new URL("../storybook-static/index.json", import.meta.url), "utf8"));
const STORIES: string[] = Object.values(index.entries as Record<string, { id: string; type: string }>)
  .filter((e) => e.type === "story")
  .map((e) => e.id);
const WIDTHS = [320, 390, 640, 768, 1024, 1280, 1440, 1920, 2560, 3440, 5120];

test.describe.configure({ mode: "parallel" });

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
});

for (const id of STORIES) {
  test(`layout · ${id}`, async ({ page }) => {
    for (const width of WIDTHS) {
      await page.setViewportSize({ width, height: 800 });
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
      expect(issues, `${id} em ${width}px`).toEqual([]);
    }
  });
}
