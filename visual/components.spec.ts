import { expect, test } from "@playwright/test";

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
];
const THEMES = ["dark", "light"];

// Data fixa: o calendário e o "hoje" não mudam a imagem de um dia para o outro.
test.beforeEach(async ({ page }) => {
  await page.clock.setFixedTime(new Date(2026, 10, 28, 12));
});

for (const id of STORIES) {
  for (const theme of THEMES) {
    test(`${id} · ${theme}`, async ({ page }) => {
      await page.goto(`/iframe.html?id=${encodeURIComponent(id)}--exemplo&globals=theme:${theme}&viewMode=story`);
      const root = page.locator("#storybook-root");
      await root.locator("> *").first().waitFor();
      await page.evaluate(() => document.fonts.ready);
      await expect(root).toHaveScreenshot(`${id}-${theme}.png`);
    });
  }
}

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

test("SonidoProvider em RTL · dark", async ({ page }) => {
  await page.goto(`/iframe.html?id=${encodeURIComponent("temas-sonidoprovider")}--exemplo&viewMode=story`);
  await page.getByRole("button", { name: "ar-EG" }).click();
  await expect(page.locator("#storybook-root")).toHaveScreenshot("provider-rtl-dark.png");
});
