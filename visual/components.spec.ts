import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { expect, test } from "@playwright/test";

// Fontes vêm do node_modules (@fontsource-variable), não do Google Fonts nem do sistema:
// a mesma imagem sai igual na nuvem, no CI e na máquina de quem roda.
const require = createRequire(import.meta.url);
const font = (pkg: string, file: string) => readFileSync(require.resolve(`${pkg}/files/${file}`));
const FONTS: Record<string, Buffer> = {
  "inter.woff2": font("@fontsource-variable/inter", "inter-latin-wght-normal.woff2"),
  "bricolage.woff2": font("@fontsource-variable/bricolage-grotesque", "bricolage-grotesque-latin-wght-normal.woff2"),
};
const FONT_CSS = `
@font-face { font-family: "Inter Variable"; src: url(/__fonts/inter.woff2) format("woff2"); font-weight: 100 900; }
@font-face { font-family: "Bricolage Grotesque Variable"; src: url(/__fonts/bricolage.woff2) format("woff2"); font-weight: 200 800; }
`;

const STORIES = [
  "superfícies-popover",
  "formulários-combobox",
  "formulários-calendar",
  "formulários-datepicker",
  "formulários-numberinput",
  "formulários-fileupload",
  "formulários-maskedfield",
  "navegação-treeview",
  "dados-virtuallist",
  "widgets-pixcard",
  "temas-themegenerator",
  "temas-sonidoprovider",
  "ações-button",
  "superfícies-card",
  "navegação-sidebar",
  "formulários-form",
  "exibição-codeblock",
  "formulários-textarea",
  "formulários-taginput",
  "formulários-colorpicker",
  "assistente-toolcallcard",
  "assistente-messageactions",
  "dados-changesummary",
  "assistente-commentthread",
  "assistente-decisioninbox",
  "assistente-emaildraft",
  "formulários-filtermenu",
  "superfícies-gridbackground",
  "widgets-logomarquee",
  "navegação-profilemenu",
  "feedback-progresstracker",
  "assistente-reactionbar",
  "assistente-smartrecommendation",
  "widgets-testimonialwall",
  "assistente-thinkingloader",
  "formulários-timepicker",
  "feedback-tipspanel",
];
const THEMES = ["dark", "light"];

// Data fixa: o calendário e o "hoje" não mudam a imagem de um dia para o outro.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 10, 28, 12));
  // O Playwright testa a rota registrada por último primeiro: o bloqueio geral vem antes das exceções.
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
  await page.route("https://fonts.googleapis.com/**", (r) => r.fulfill({ contentType: "text/css", body: FONT_CSS }));
  await page.route("**/__fonts/*", (r) =>
    r.fulfill({ contentType: "font/woff2", body: FONTS[r.request().url().split("/").pop() ?? ""] }),
  );
});

for (const id of STORIES) {
  for (const theme of THEMES) {
    test(`${id} · ${theme}`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${encodeURIComponent(id)}--exemplo&globals=theme:${theme}&viewMode=story`);
      const root = page.locator("#storybook-root");
      await root.locator("> *").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      expect(await page.evaluate(() => document.fonts.check('700 16px "Inter Variable"'))).toBe(true);
      await expect(root).toHaveScreenshot(`${id}-${theme}.png`, { maxDiffPixelRatio: 0.05 });
    });
  }
}

// RTL + inglês: texto latino (fonte fixa) para a imagem ser estável; confere espelhamento dos componentes antigos.
const RTL = [
  "superfícies-carousel",
  "navegação-breadcrumb",
  "navegação-pagination",
  "formulários-switch",
  "formulários-textfield",
  "formulários-combobox",
  "formulários-numberinput",
  "widgets-pixcard",
];
for (const id of RTL) {
  test(`${id} · rtl`, async ({ page }) => {
    await page.goto(`/iframe.html?id=${encodeURIComponent(id)}--exemplo&globals=dir:rtl;locale:en-US&viewMode=story`);
    const root = page.locator("#storybook-root");
    await root.locator("> *").first().waitFor();
    await expect(page.locator("html")).toHaveAttribute("dir", "rtl");
    await page.evaluate(() => document.fonts.ready);
    await expect(root).toHaveScreenshot(`${id}-rtl.png`);
  });
}

test("ColorPicker aberto · dark", async ({ page }) => {
  await page.goto(`/iframe.html?id=${encodeURIComponent("formulários-colorpicker")}--exemplo&viewMode=story`);
  await page.getByRole("button", { name: /Cor do agente/ }).click();
  await expect(page.getByRole("dialog", { name: "Cor do agente" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect(page).toHaveScreenshot("colorpicker-open-dark.png");
});

test("TimePicker aberto · dark", async ({ page }) => {
  await page.goto(`/iframe.html?id=${encodeURIComponent("formulários-timepicker")}--exemplo&viewMode=story`);
  const field = page.getByRole("combobox", { name: "Executa às" });
  await field.click();
  await field.press("ArrowDown");
  await expect(page.getByRole("listbox", { name: "Executa às" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  await expect(page).toHaveScreenshot("timepicker-open-dark.png");
});

test("DatePicker aberto · dark", async ({ page }) => {
  await page.goto(`/iframe.html?id=${encodeURIComponent("formulários-datepicker")}--exemplo&viewMode=story`);
  await page.getByRole("button", { name: /Data da entrega/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await expect(page).toHaveScreenshot("datepicker-open-dark.png");
});

test("Combobox filtrando · light", async ({ page }) => {
  await page.goto(
    `/iframe.html?id=${encodeURIComponent("formulários-combobox")}--exemplo&globals=theme:light&viewMode=story`,
  );
  const input = page.getByRole("combobox", { name: "Estado" });
  await input.fill("para");
  await input.press("ArrowDown");
  await expect(page).toHaveScreenshot("combobox-filter-light.png");
});

// Texto árabe depende das fontes do sistema, então o RTL é conferido pela geometria, não por imagem.
test("SonidoProvider em RTL espelha o calendário e o NumberInput", async ({ page }) => {
  await page.goto(`/iframe.html?id=${encodeURIComponent("temas-sonidoprovider")}--exemplo&viewMode=story`);
  await page.getByRole("button", { name: "ar-EG" }).click();
  const x = async (sel: string) => (await page.locator(sel).first().boundingBox())?.x ?? 0;
  expect(await x(".sn-calendar__nav >> nth=0")).toBeGreaterThan(await x(".sn-calendar__nav >> nth=1"));
  expect(await x(".sn-number__btn >> nth=0")).toBeGreaterThan(await x(".sn-number__btn >> nth=1"));
  await expect(page.locator("[dir=rtl] .sn-calendar")).toBeVisible();
});

// Blocos: telas inteiras, no desktop (2 temas) e no celular.
const BLOCKS = ["painel", "entrar", "checkout-com-pix", "configuracoes", "clientes", "precos", "pagina-404"];
for (const id of BLOCKS) {
  for (const [name, viewport, theme] of [
    ["dark", { width: 1280, height: 820 }, "dark"],
    ["light", { width: 1280, height: 820 }, "light"],
    ["mobile", { width: 390, height: 844 }, "dark"],
  ] as const) {
    test(`bloco ${id} · ${name}`, async ({ page }) => {
      await page.setViewportSize(viewport);
      await page.goto(`/iframe.html?id=blocos-telas-prontas--${id}&globals=theme:${theme}&viewMode=story`);
      const root = page.locator("#storybook-root");
      await root.locator("> *").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(page).toHaveScreenshot(`bloco-${id}-${name}.png`, { fullPage: true });
    });
  }
}
