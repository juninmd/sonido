import { createReadStream, existsSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import { extname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";
import { expect, type Page, test } from "@playwright/test";

// Tema personalizado do site: o ThemeEditor em /temas/ aplica os tokens no <html>, persiste em
// localStorage e é limpo ao resetar ou escolher um tema do cabeçalho. Pré-requisito: `npm run build:site`.
const ROOT = fileURLToPath(new URL("..", import.meta.url));
const DIST = join(ROOT, "site/dist");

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

test.describe.configure({ mode: "parallel", timeout: 120_000 });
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

const ACCENT = "--sn-color-accent";

async function openEditor(page: Page) {
  const editor = page.locator('[data-slot="theme-editor"]');
  await editor.scrollIntoViewIfNeeded();
  const aurora = editor.locator(".sn-themeed__base", { hasText: "Aurora" });
  // client:visible hidrata ao entrar na tela: repete o clique até o estado do React responder.
  await expect(async () => {
    await aurora.click();
    await expect(aurora).toHaveAttribute("aria-pressed", "true");
  }).toPass({ timeout: 10_000 });
  const accent = editor.locator('input[type="color"]').first();
  await accent.fill("#ff3366");
  await expect(accent).toHaveValue("#ff3366");
  await page.getByRole("button", { name: "Aplicar na página" }).click();
  await expect(page.locator(".site-custombar")).toBeVisible();
  return editor;
}

const state = (page: Page) =>
  page.evaluate(() => ({
    theme: document.documentElement.dataset.theme,
    accent: getComputedStyle(document.documentElement).getPropertyValue("--sn-color-accent").trim(),
    inline: [...document.documentElement.style].filter((key) => key.startsWith("--sn-")),
    stored: localStorage.getItem("sonido-custom-theme"),
  }));

test("aplica no tema do site, persiste nas páginas e é limpo por um tema do cabeçalho", async ({ page }) => {
  await page.goto(`${site}/temas/`, { waitUntil: "networkidle" });
  await openEditor(page);

  const applied = await state(page);
  expect(applied.theme).toBe("custom");
  expect(applied.accent).toBe("#ff3366");
  expect(JSON.parse(applied.stored ?? "{}")[ACCENT]).toBe("#ff3366");

  await page.reload({ waitUntil: "networkidle" });
  expect(await state(page)).toMatchObject({ theme: "custom", accent: "#ff3366" });

  await page.goto(`${site}/`, { waitUntil: "networkidle" });
  expect(await state(page)).toMatchObject({ theme: "custom", accent: "#ff3366" });

  await page.getByRole("button", { name: "Tema", exact: true }).click();
  await page.locator("#site-themes").getByRole("button", { name: "Aurora", exact: true }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe("aurora");
  expect(await state(page)).toMatchObject({ inline: [], stored: null });
  const pressed = await page
    .locator("#site-themes [data-theme-id][aria-pressed='true']")
    .evaluateAll((els) => els.map((e) => (e as HTMLElement).dataset.themeId));
  expect(pressed).toEqual(["aurora"]);

  for (const path of ["/", "/blocos/data-table-recipe/"]) {
    await page.goto(`${site}${path}`, { waitUntil: "networkidle" });
    expect(await state(page), path).toMatchObject({ theme: "aurora", inline: [], stored: null });
  }
});

test("Voltar aos temas do site limpa variáveis, storage e tema", async ({ page }) => {
  await page.goto(`${site}/temas/`, { waitUntil: "networkidle" });
  await openEditor(page);
  await page.getByRole("button", { name: "Voltar aos temas do site" }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe("auto");
  expect(await state(page)).toMatchObject({ inline: [], stored: null });
  await expect(page.locator(".site-custombar")).toHaveCount(0);

  await page.goto(`${site}/`, { waitUntil: "networkidle" });
  expect(await state(page)).toMatchObject({ theme: "auto", inline: [], stored: null });
});

test("blocos e preview incorporado seguem o tema personalizado", async ({ page }) => {
  const custom = { [ACCENT]: "#ff3366", "--sn-color-bg": "#101010" };
  await page.addInitScript((vars) => localStorage.setItem("sonido-custom-theme", JSON.stringify(vars)), custom);
  await page.goto(`${site}/blocos/data-table-recipe/?embed`, { waitUntil: "networkidle" });
  const block = await state(page);
  expect(block.theme).toBe("custom");
  expect(block.accent).toBe("#ff3366");
  expect(await page.evaluate(() => document.documentElement.dataset.embed)).toBe("");
});

test("localStorage inválido ou com valores arbitrários não aplica tema", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "sonido-custom-theme",
      JSON.stringify({ "--sn-color-bg": "#000; background: red", "--sn-color-accent": "url(https://x)" }),
    );
  });
  await page.goto(`${site}/`, { waitUntil: "networkidle" });
  expect(await state(page)).toMatchObject({ theme: "auto", inline: [], stored: expect.any(String) });

  await page.addInitScript(() => localStorage.setItem("sonido-custom-theme", "{quebrado"));
  await page.reload({ waitUntil: "networkidle" });
  expect(await state(page)).toMatchObject({ theme: "auto", inline: [] });
});

test("base clara aplica color-scheme, status e sombras claras e persiste nas páginas", async ({ page }) => {
  await page.goto(`${site}/temas/`, { waitUntil: "networkidle" });
  const editor = page.locator('[data-slot="theme-editor"]');
  await editor.scrollIntoViewIfNeeded();
  const alvorada = editor.locator(".sn-themeed__base", { hasText: "Alvorada" });
  await expect(async () => {
    await alvorada.click();
    await expect(alvorada).toHaveAttribute("aria-pressed", "true");
  }).toPass({ timeout: 10_000 });
  await page.getByRole("button", { name: "Aplicar na página" }).click();
  await expect(page.locator(".site-custombar")).toBeVisible();

  const read = () =>
    page.evaluate(() => {
      const style = getComputedStyle(document.documentElement);
      const inline = document.documentElement.style;
      const stored = JSON.parse(localStorage.getItem("sonido-custom-theme") ?? "{}");
      return {
        theme: document.documentElement.dataset.theme,
        schemeInline: inline.colorScheme,
        schemeComputed: style.colorScheme,
        success: inline.getPropertyValue("--sn-color-success").trim(),
        danger: inline.getPropertyValue("--sn-color-danger").trim(),
        shadow: inline.getPropertyValue("--sn-shadow-card").trim(),
        glass: inline.getPropertyValue("--sn-glass").trim(),
        storedScheme: stored["color-scheme"],
        storedSuccess: stored["--sn-color-success"],
      };
    });

  const applied = await read();
  expect(applied.theme).toBe("custom");
  expect(applied.schemeInline).toBe("light");
  expect(applied.schemeComputed).toBe("light");
  expect(applied.storedScheme).toBe("light");
  expect(applied.success).toMatch(/^#[0-9a-f]{6}$/i);
  expect(applied.storedSuccess).toBe(applied.success);
  expect(applied.danger).toMatch(/^#[0-9a-f]{6}$/i);
  expect(applied.shadow).toContain("1px 2px");
  expect(applied.shadow).not.toContain("rgb(0 0 0 / 0.55)");
  expect(applied.glass).toMatch(/^rgb\(255 255 255 \/ 0\.72\)$/);

  await page.reload({ waitUntil: "networkidle" });
  expect(await read()).toMatchObject({ theme: "custom", schemeInline: "light", schemeComputed: "light" });

  await page.goto(`${site}/blocos/dashboard/`, { waitUntil: "networkidle" });
  expect(await read()).toMatchObject({ theme: "custom", schemeInline: "light", schemeComputed: "light" });

  await page.goto(`${site}/`, { waitUntil: "networkidle" });
  expect(await read()).toMatchObject({ theme: "custom", schemeInline: "light", schemeComputed: "light" });
  await page.getByRole("button", { name: "Tema", exact: true }).click();
  await page.locator("#site-themes").getByRole("button", { name: "Aurora", exact: true }).click();
  await expect.poll(() => page.evaluate(() => document.documentElement.dataset.theme)).toBe("aurora");
  expect(await read()).toMatchObject({ theme: "aurora", schemeInline: "", storedScheme: undefined });
});

test("color-scheme fora do enum no storage não aplica o tema", async ({ page }) => {
  await page.addInitScript(() => {
    localStorage.setItem(
      "sonido-custom-theme",
      JSON.stringify({ "--sn-color-accent": "#ff3366", "color-scheme": "light; background: red" }),
    );
  });
  await page.goto(`${site}/`, { waitUntil: "networkidle" });
  expect(await state(page)).toMatchObject({ theme: "auto", inline: [] });
});
