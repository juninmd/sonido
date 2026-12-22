import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

// Conteúdo que as histórias não têm (URL comprida, ações largas, arte branca) em 320px. O CSS vem direto de `src`,
// então roda sem Storybook. Cada caso veio de um app que precisou sobrescrever o Sonido para não quebrar no celular.
const css = (path: string): string => readFileSync(new URL(`../src/${path}`, import.meta.url), "utf8");
const component = (name: string): string => css(`components/${name}/${name}.css`);

const LONG = "NASA_2026_missao_artemis_lancamento_transmissao_completa_sem_cortes_1080p";

const mount = async (page: Page, names: string[], html: string): Promise<void> => {
  await page.setViewportSize({ width: 320, height: 640 });
  const styles = [css("tokens/tokens.css"), css("base.css"), ...names.map(component)].join("\n");
  await page.setContent(
    `<!doctype html><html data-theme="sala-escura"><style>${styles}</style><body class="sn-body" style="margin:0">${html}</body></html>`,
  );
};

/** Quanto o conteúdo passa da caixa do elemento. */
const overflow = (page: Page, selector: string): Promise<number> =>
  page.locator(selector).evaluate((el) => el.scrollWidth - el.clientWidth);

test("Dialog: ações largas quebram em vez de alargar o painel", async ({ page }) => {
  await mount(
    page,
    ["Dialog", "Button"],
    `<dialog class="sn-dialog" open><div class="sn-dialog__panel"><div class="sn-dialog__footer">
      <button class="sn-button">Remover da biblioteca</button><button class="sn-button">Cancelar</button><button class="sn-button">Salvar e continuar</button>
    </div></div></dialog>`,
  );
  expect(await overflow(page, ".sn-dialog")).toBe(0);
});

test("Accordion: URL sem espaço quebra em vez de ser cortada", async ({ page }) => {
  await mount(
    page,
    ["Accordion"],
    `<div style="width:260px"><div class="sn-accordion__inner"><p>https://exemplo.dev/${LONG}</p></div></div>`,
  );
  expect(await overflow(page, ".sn-accordion__inner")).toBe(0);
});

test("PosterCard: nome sem espaço quebra dentro do cartão", async ({ page }) => {
  await mount(
    page,
    ["PosterCard"],
    `<div style="width:150px"><div class="sn-poster-card"><span class="sn-poster-card__body"><span class="sn-poster-card__title">${LONG}</span></span></div></div>`,
  );
  expect(await overflow(page, ".sn-poster-card__title")).toBe(0);
});

test("DropdownMenu: rótulo comprido não espreme o ícone", async ({ page }) => {
  await mount(
    page,
    ["DropdownMenu"],
    `<div style="width:220px"><button class="sn-dropdown-menu__item"><svg width="18" height="18" viewBox="0 0 24 24"></svg>Marcar todos os episódios como vistos</button></div>`,
  );
  expect((await page.locator("svg").boundingBox())?.width).toBe(18);
});

test("PosterCard: selo é legível sobre arte branca, com texto puro ou Badge", async ({ page }) => {
  await mount(
    page,
    ["PosterCard", "Badge"],
    `<div style="width:150px">${["Novo", '<span class="sn-badge sn-badge--soft sn-badge--accent">Novo</span>']
      .map(
        (badge) =>
          `<div class="sn-poster-card"><span class="sn-poster-card__art" style="height:120px;background:#fff"><span class="sn-poster-card__badge">${badge}</span></span></div>`,
      )
      .join("")}</div>`,
  );
  // A tinta clara do tema escuro só se lê se o fundo do selo tapar a arte.
  const alphas = await page.locator(".sn-poster-card__badge").evaluateAll((els) =>
    els.map((el) => {
      const ctx = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
      if (!ctx) return 0;
      ctx.fillStyle = getComputedStyle(el).backgroundColor;
      ctx.fillRect(0, 0, 1, 1);
      return (ctx.getImageData(0, 0, 1, 1).data[3] ?? 0) / 255;
    }),
  );
  for (const alpha of alphas) expect(alpha).toBeGreaterThan(0.8);
});
