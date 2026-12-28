import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, type Page, test } from "@playwright/test";

// Barreira de layout do site Astro (base /sonido): páginas principais, todos os blocos e componentes representativos
// de 360px a 2560px, sem rolagem lateral, texto abaixo de 13px, alvo abaixo de 24px ou container solto no ultrawide.
// Pré-requisito: `npm run build:site` (site/dist gerado).
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIST = join(ROOT, "site/dist");
const REGISTRY = JSON.parse(readFileSync(join(ROOT, "dist/registry.json"), "utf8")) as {
  blocks: { name: string }[];
};

const VIEWPORTS = [
  { width: 360, height: 800 },
  { width: 390, height: 844 },
  { width: 768, height: 1024 },
  { width: 1440, height: 900 },
  { width: 2560, height: 1080 },
];

const CORE = ["/", "/comecar/", "/ia/", "/componentes/", "/blocos/", "/playground/", "/temas/", "/utilitarios/"];
const BLOCKS = REGISTRY.blocks.map((b) => `/blocos/${b.name}/`);
const COMPONENTS = [
  "/componentes/button/",
  "/componentes/badge/",
  "/componentes/card/",
  "/componentes/data-table/",
  "/componentes/text-field/",
  "/componentes/dialog/",
  "/componentes/theme-switcher/",
  "/componentes/tabs/",
];
const PAGES = [
  ...CORE.map((p) => ({ path: p, kind: "core" as const })),
  ...BLOCKS.map((p) => ({ path: p, kind: "block" as const })),
  ...COMPONENTS.map((p) => ({ path: p, kind: "component" as const })),
];

const MIME: Record<string, string> = {
  ".html": "text/html",
  ".js": "text/javascript",
  ".css": "text/css",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".ico": "image/x-icon",
  ".woff2": "font/woff2",
  ".txt": "text/plain; charset=utf-8",
  ".xml": "application/xml",
};

let server: Server;
let site = "";

test.describe.configure({ mode: "parallel", timeout: 180_000 });

test.use({ reducedMotion: "reduce" });

test.beforeAll(async () => {
  expect(existsSync(join(DIST, "index.html")), "rode `npm run build:site` antes").toBe(true);
  server = createServer((req, res) => {
    let path: string;
    try {
      path = decodeURIComponent(new URL(req.url ?? "/", "http://x").pathname);
    } catch {
      res.writeHead(400).end("bad request");
      return;
    }
    if (path.startsWith("/sonido")) path = path.slice("/sonido".length);
    if (path === "" || path === "/") path = "/index.html";
    const clean = normalize(path).replace(/^(\.\.[/\\])+/, "");
    let file = join(DIST, clean);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, "index.html");
    if (!existsSync(file)) {
      res.writeHead(404).end("not found");
      return;
    }
    res.writeHead(200, { "content-type": MIME[extname(file)] ?? "application/octet-stream" });
    createReadStream(file).pipe(res);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const address = server.address();
  if (!address || typeof address === "string") throw new Error("servidor sem porta");
  site = `http://127.0.0.1:${address.port}/sonido`;
});

test.afterAll(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
});

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!127\.0\.0\.1)/, (r) => r.abort());
});

async function open(page: Page, path: string, width: number, height: number) {
  await page.setViewportSize({ width, height });
  await page.goto(`${site}${path}`, { waitUntil: "networkidle" });
  if (path === "/playground/") await page.locator(".site-live").waitFor({ timeout: 20_000 });
}

const audit = () => {
  const out: string[] = [];
  const W = window.innerWidth;
  const doc = document.scrollingElement ?? document.documentElement;
  if (doc.scrollWidth > W + 1) out.push(`rolagem lateral: ${doc.scrollWidth}px de conteúdo em ${W}px`);
  const name = (el: Element) =>
    `${el.tagName.toLowerCase()}${typeof el.className === "string" && el.className ? `.${el.className.trim().split(/\s+/)[0]}` : ""}`;
  for (const el of document.querySelectorAll("body *")) {
    if (
      el.closest(
        ".site-sr, .sn-visually-hidden, .sn-visually-hidden-focusable:not(:focus), [aria-hidden='true'], svg, script, style, noscript, template",
      )
    )
      continue;
    const cs = getComputedStyle(el);
    const r = el.getBoundingClientRect();
    if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || r.height === 0 || cs.opacity === "0")
      continue;
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
    if (hasText && Number.parseFloat(cs.fontSize) < 12.9) out.push(`texto de ${cs.fontSize} em ${name(el)}`);
    const clickable = el.matches(
      "button, a[href], select, summary, [role=button], [role=tab], [role=menuitem], [role=option], [role=switch]",
    );
    if (clickable && (r.width < 23.5 || r.height < 23.5))
      out.push(`alvo de ${Math.round(r.width)}×${Math.round(r.height)}px em ${name(el)}`);
  }
  return [...new Set(out)];
};

for (const { path, kind } of PAGES) {
  test(`site · ${path}`, async ({ page }) => {
    for (const { width, height } of VIEWPORTS) {
      await open(page, path, width, height);
      const issues = await page.evaluate(audit);
      expect(issues, `${path} em ${width}px`).toEqual([]);

      if (width === 2560) {
        const bounds = await page.evaluate((pageKind) => {
          const W = window.innerWidth;
          const out: string[] = [];
          const box = (selector: string) => {
            const el = document.querySelector(selector);
            if (!el) return null;
            const r = el.getBoundingClientRect();
            return { left: r.left, right: r.right, width: r.width };
          };
          const centered = (label: string, r: { left: number; right: number; width: number } | null, max: number) => {
            if (!r) return;
            if (r.width > max + 1) out.push(`${label} com ${Math.round(r.width)}px (máx ${max})`);
            if (Math.abs(r.left - (W - r.right)) > 2)
              out.push(`${label} descentralizado (${Math.round(r.left)} / ${Math.round(W - r.right)})`);
          };
          const main = box(".site-main:not(.site-main--wide)");
          if (main) {
            if (main.width > 1153) out.push(`.site-main com ${Math.round(main.width)}px`);
            if (Math.abs(main.left - (W - main.right)) > 2) out.push(".site-main descentralizado");
          }
          for (const band of document.querySelectorAll(".site-band")) {
            const r = band.getBoundingClientRect();
            centered(".site-band", { left: r.left, right: r.right, width: r.width }, 1152);
          }
          centered(".site-header__inner", box(".site-header__inner"), 1152);
          if (pageKind === "block") {
            centered(".site-blockbar__inner", box(".site-blockbar__inner"), 1440);
          }
          if (pageKind === "core") centered(".site-blocklist", box(".site-blocklist"), 1152);
          return out;
        }, kind);
        expect(bounds, `${path} em ${width}px`).toEqual([]);
      }

      if (path === "/comecar/" || path === "/ia/") {
        const centered = await page.evaluate(() => {
          const main = document.querySelector(".site-main")?.getBoundingClientRect();
          if (!main) return false;
          const cols = [...document.querySelectorAll(".site-main > .site-prose")].map((el) =>
            el.getBoundingClientRect(),
          );
          if (!cols.length) return false;
          const mc = main.left + main.width / 2;
          return cols.every((c) => Math.abs(c.left + c.width / 2 - mc) <= 2);
        });
        expect(centered, `${path} coluna de documentação em ${width}px`).toBe(true);
      }

      if ((path === "/comecar/" || path === "/ia/") && width <= 768) {
        const clipped = await page.evaluate(() =>
          [...document.querySelectorAll(".site-prose .sn-codeblock__scroll")]
            .filter((el) => el.scrollWidth > el.clientWidth + 1)
            .map((el) => `${el.scrollWidth}px em ${el.clientWidth}px`),
        );
        expect(clipped, `${path} codeblock em ${width}px`).toEqual([]);
      }
    }
  });
}

test("detalhes responsivos específicos do site", async ({ page }) => {
  // Header dos blocos compacto, com alvos >= 28px e comando que não estoura.
  for (const width of [360, 390]) {
    await open(page, "/blocos/data-table-recipe/", width, 844);
    const bar = await page.evaluate(() => {
      const el = document.querySelector(".site-blockbar");
      const links = [...document.querySelectorAll(".site-blockbar a")].map((a) => a.getBoundingClientRect().height);
      const cmd = document.querySelector(".site-blockbar__cmd");
      return {
        height: el?.getBoundingClientRect().height ?? 999,
        minLink: Math.min(...links),
        cmdOverflow: cmd ? getComputedStyle(cmd).overflowX : "",
      };
    });
    expect(bar.height, `barra de bloco em ${width}px`).toBeLessThanOrEqual(90);
    expect(bar.minLink, `links da barra em ${width}px`).toBeGreaterThanOrEqual(28);
    expect(bar.cmdOverflow).toBe("auto");
  }

  // Login centralizado no espaço que sobra abaixo da barra.
  await open(page, "/blocos/login/", 390, 844);
  const login = await page.evaluate(() => {
    const auth = document.querySelector(".sn-blk-auth")?.getBoundingClientRect();
    const card = document.querySelector(".sn-blk-auth-card")?.getBoundingClientRect();
    if (!auth || !card) return null;
    return { top: card.top - auth.top, bottom: auth.bottom - card.bottom, authBottom: auth.bottom, vh: innerHeight };
  });
  expect(login).not.toBeNull();
  expect(Math.abs((login?.top ?? 0) - (login?.bottom ?? 0)), "cartão de login").toBeLessThanOrEqual(2);
  expect(login?.authBottom ?? 0).toBeLessThanOrEqual((login?.vh ?? 0) + 1);

  // Receita de tabela limitada a 90rem e centralizada no ultrawide.
  await open(page, "/blocos/data-table-recipe/", 2560, 1080);
  const table = await page.evaluate(() => {
    const r = document.querySelector(".sn-blk-table")?.getBoundingClientRect();
    if (!r) return null;
    return { width: r.width, left: r.left, right: innerWidth - r.right };
  });
  expect(table).not.toBeNull();
  expect(table?.width ?? 0).toBeLessThanOrEqual(1441);
  expect(Math.abs((table?.left ?? 0) - (table?.right ?? 0))).toBeLessThanOrEqual(2);

  // Home no desktop: CTAs e npm install acima da dobra de 900px.
  await open(page, "/", 1440, 900);
  const hero = await page.evaluate(() => ({
    actions: document.querySelector(".site-hero__actions")?.getBoundingClientRect().bottom ?? 9999,
    install: document.querySelector(".site-install")?.getBoundingClientRect().bottom ?? 9999,
  }));
  expect(hero.actions).toBeLessThanOrEqual(900);
  expect(hero.install).toBeLessThanOrEqual(900);

  // Catálogo, índice de blocos e rodapé em duas colunas no tablet.
  await open(page, "/componentes/", 768, 1024);
  const catalogCols = await page.evaluate(
    () =>
      getComputedStyle(document.querySelector(".site-complist") ?? document.body).gridTemplateColumns.split(" ").length,
  );
  expect(catalogCols).toBe(2);
  await open(page, "/blocos/", 768, 1024);
  const blocksCols = await page.evaluate(
    () =>
      getComputedStyle(document.querySelector(".site-blocklist") ?? document.body).gridTemplateColumns.split(" ")
        .length,
  );
  expect(blocksCols).toBe(2);
  const footerCols = await page.evaluate(
    () =>
      getComputedStyle(document.querySelector(".site-footer__inner") ?? document.body).gridTemplateColumns.split(" ")
        .length,
  );
  expect(footerCols).toBe(2);

  // Playground no celular: a barra do editor ao vivo fica alcançável no viewport.
  await open(page, "/playground/", 390, 844);
  const liveBar = await page.evaluate(
    () => document.querySelector(".site-live .site-preview__bar")?.getBoundingClientRect().top ?? 9999,
  );
  expect(liveBar).toBeLessThan(844);
});
