// Capturas de PR (docs/pr/<slug>/*.png) a partir do CSS-fonte, sem build: abre Chromium,
// injeta tokens+base+motion+CSS pedidos e fotografa o HTML na matriz de resoluções do repo.
// Uso: import { captureSet, RESOLUTIONS } from "../../scripts/lib/print.mjs" (ver docs/pr/*/pesquisa.md).
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { chromium } from "@playwright/test";

export const RESOLUTIONS = [
  { name: "320", width: 320, height: 640 },
  { name: "390", width: 390, height: 844 },
  { name: "768", width: 768, height: 1024 },
  { name: "1024", width: 1024, height: 768 },
  { name: "1280", width: 1280, height: 800 },
];

const ROOT = fileURLToPath(new URL("../..", import.meta.url));

export function cssOf(files) {
  return files.map((f) => readFileSync(join(ROOT, f), "utf8")).join("\n");
}

/** CSS padrão de qualquer captura: tokens dos 10 temas + base + motion, nesta ordem. */
export function baseCss(extra = []) {
  return cssOf(["src/tokens/tokens.css", "src/base.css", "src/motion.css", ...extra]);
}

let browserPromise = null;
function browser() {
  browserPromise ??= chromium.launch();
  return browserPromise;
}

export async function closePrint() {
  if (browserPromise) await (await browserPromise).close();
  browserPromise = null;
}

/**
 * Fotografa `html` (corpo) com `css` já montada. Opções de emulação do Playwright:
 * theme (`data-theme` no <html>), media ("print"|"screen"), forcedColors, reducedMotion,
 * colorScheme, focus (seletor), tabs (quantidade de Tab antes), fullPage, waitMs.
 * `act(page)` roda código livre (ex.: medir caixas) e volta o retorno em `result`.
 */
export async function capture(
  {
    html,
    css,
    width = 1280,
    height = 800,
    theme,
    media,
    forcedColors,
    reducedMotion,
    colorScheme,
    focus,
    tabs = 0,
    fullPage = false,
    waitMs = 120,
    act,
  },
  browserArg,
) {
  const b = browserArg ?? (await browser());
  const page = await b.newPage({ viewport: { width, height } });
  const em = {};
  if (media) em.media = media;
  if (forcedColors) em.forcedColors = forcedColors;
  if (reducedMotion) em.reducedMotion = reducedMotion;
  if (colorScheme) em.colorScheme = colorScheme;
  if (Object.keys(em).length) await page.emulateMedia(em);
  await page.setContent(
    `<!doctype html><html lang="pt-BR"${theme ? ` data-theme="${theme}"` : ""}><head><meta charset="utf-8"><style>${css}\nhtml,body{margin:0}</style></head><body>${html}</body></html>`,
    { waitUntil: "load" },
  );
  if (tabs) for (let i = 0; i < tabs; i++) await page.keyboard.press("Tab");
  if (focus) await page.focus(focus);
  let result;
  if (act) result = await act(page);
  await page.waitForTimeout(waitMs);
  const buf = await page.screenshot({ fullPage });
  await page.close();
  return { buf, result };
}

/** Escreve `<prefix>-<resolucao>.png` para cada resolução pedida em outDir (cria a pasta). */
export async function captureSet({ outDir, prefix, html, css, resolutions = RESOLUTIONS, ...opts }) {
  mkdirSync(outDir, { recursive: true });
  const b = await browser();
  const written = [];
  for (const r of resolutions) {
    const { buf, result } = await capture({ html, css, width: r.width, height: r.height, ...opts }, b);
    if (result !== undefined) console.log(`${prefix}-${r.name}:`, JSON.stringify(result));
    const file = join(outDir, `${prefix}-${r.name}.png`);
    writeFileSync(file, buf);
    written.push(file);
  }
  return written;
}
