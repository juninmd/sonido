import { devices, expect, type Page, test } from "@playwright/test";

// App criado do zero por `sonido create` (scripts/e2e-app.mjs). Garante que ele funciona e se ajusta
// do celular pequeno à tela larga, inclusive quando a janela é redimensionada com o app aberto.

const ROUTES = [
  { path: "/", h1: "Vendas da semana" },
  { path: "/clientes", h1: "Clientes" },
  { path: "/checkout", h1: null },
  { path: "/precos", h1: null },
  { path: "/configuracoes", h1: "Configurações" },
  { path: "/entrar", h1: "Entrar" },
  { path: "/nao-existe", h1: "Esta página não existe" },
];

// Celulares (320 a 430), tablets em pé e deitados (600 a 1180) e desktops.
const WIDTHS = [320, 360, 390, 430, 600, 768, 820, 1024, 1180, 1280, 1440, 1920, 2560, 3440, 3840];

/** Problemas de layout na tela: rolagem lateral, elemento fora da tela, texto < 13px e alvo < 24px. */
async function layoutIssues(page: Page) {
  return page.evaluate(() => {
    const out: string[] = [];
    const W = window.innerWidth;
    const doc = document.scrollingElement ?? document.documentElement;
    if (doc.scrollWidth > W + 1) out.push(`rolagem lateral: ${doc.scrollWidth}px de conteúdo em ${W}px`);
    const name = (el: Element) =>
      `${el.tagName.toLowerCase()}${typeof el.className === "string" && el.className ? `.${el.className.trim().split(/\s+/)[0]}` : ""}`;
    /** Dentro de algo que rola ou corta (tabela larga, abas): pode passar da tela de propósito. */
    const clipped = (el: Element) => {
      for (let a = el.parentElement; a; a = a.parentElement) {
        if (a === document.body) return false;
        if (/(auto|scroll|hidden|clip)/.test(getComputedStyle(a).overflowX)) return true;
      }
      return false;
    };
    for (const el of document.querySelectorAll("#root *")) {
      if (el.closest(".sn-visually-hidden, [aria-hidden='true'], svg, .sn-blk-skip")) continue;
      const cs = getComputedStyle(el);
      const r = el.getBoundingClientRect();
      if (cs.display === "none" || cs.visibility === "hidden" || r.width === 0 || cs.opacity === "0") continue;
      if (cs.position !== "fixed" && (r.right > W + 1 || r.left < -1) && !clipped(el))
        out.push(`${name(el)} sai da tela (${Math.round(r.left)} a ${Math.round(r.right)}px)`);
      const text = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent?.trim());
      if (text && Number.parseFloat(cs.fontSize) < 12.9) out.push(`texto de ${cs.fontSize} em ${name(el)}`);
      const clickable = el.matches("button, a[href], select, input, [role=button], [role=tab], [role=switch]");
      if (clickable && (r.width < 23.5 || r.height < 23.5))
        out.push(`alvo de ${Math.round(r.width)}×${Math.round(r.height)}px em ${name(el)}`);
    }
    return [...new Set(out)];
  });
}

const sidebar = (page: Page) => page.getByRole("complementary", { name: "Navegação principal" });
const trigger = (page: Page) => page.locator(".sn-sidebar__trigger");

const consoleErrors = new WeakMap<Page, string[]>();

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  consoleErrors.set(page, errors);
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  // Fontes e afins de fora não entram: o teste não depende de rede.
  await page.route(/^https?:\/\/(?!localhost)/, (r) => r.abort());
});

test.afterEach(async ({ page }) => {
  expect(consoleErrors.get(page), "erros no console").toEqual([]);
});

test.describe("toda rota em toda largura", () => {
  for (const r of ROUTES) {
    test(`layout ${r.path}`, async ({ page }) => {
      for (const width of WIDTHS) {
        await page.setViewportSize({ width, height: 800 });
        await page.goto(r.path);
        await expect(page.locator("h1").first()).toBeVisible();
        if (r.h1) await expect(page.locator("h1").first()).toHaveText(r.h1);
        expect(await layoutIssues(page), `${r.path} em ${width}px`).toEqual([]);
      }
    });
  }
});

test.describe("navegação", () => {
  test("celular: gaveta abre pelo botão, leva o foco, navega e fecha", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await expect(sidebar(page)).toBeHidden();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "false");

    await trigger(page).click();
    await expect(sidebar(page)).toBeVisible();
    await expect(trigger(page)).toHaveAttribute("aria-expanded", "true");
    await expect(sidebar(page).locator(":focus")).toHaveCount(1);
    expect(await layoutIssues(page)).toEqual([]);

    await sidebar(page).getByRole("link", { name: "Clientes" }).click();
    await expect(page).toHaveURL(/\/clientes$/);
    await expect(page.locator("h1")).toHaveText("Clientes");
    await expect(sidebar(page)).toBeHidden();
    await expect(page.locator(".sn-blk-shell-title")).toHaveText("Clientes");

    // Esc fecha e devolve o foco para o botão do menu.
    await trigger(page).click();
    await expect(sidebar(page)).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(sidebar(page)).toBeHidden();
    await expect(trigger(page)).toBeFocused();

    // Voltar do navegador.
    await page.goBack();
    await expect(page).toHaveURL(/\/$/);
    await expect(page.locator("h1")).toHaveText("Vendas da semana");
  });

  test("gaveta fechada não entra na ordem do Tab", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    for (let i = 0; i < 6; i++) {
      await page.keyboard.press("Tab");
      const inDrawer = await page.evaluate(() => !!document.activeElement?.closest(".sn-sidebar"));
      expect(inDrawer, `Tab ${i + 1} caiu na gaveta fechada`).toBe(false);
    }
  });

  test("tablet deitado: barra só com ícones; desktop: barra aberta", async ({ page }) => {
    await page.setViewportSize({ width: 1024, height: 768 });
    await page.goto("/configuracoes");
    await expect(sidebar(page)).toBeVisible();
    expect((await sidebar(page).boundingBox())?.width).toBeLessThan(80);
    await expect(page.locator(".sn-sidebar__item[aria-current='page']")).toHaveAttribute("href", "/configuracoes");

    await page.setViewportSize({ width: 1440, height: 900 });
    await expect.poll(async () => (await sidebar(page).boundingBox())?.width).toBeGreaterThan(200);
    await sidebar(page).getByRole("link", { name: "Preços" }).click();
    await expect(page).toHaveURL(/\/precos$/);
  });

  test("link direto e recarga funcionam em qualquer rota", async ({ page }) => {
    await page.setViewportSize({ width: 820, height: 1180 });
    await page.goto("/configuracoes");
    await page.reload();
    await expect(page.locator("h1")).toHaveText("Configurações");
    await expect(page).toHaveTitle(/Configurações · Loja Sonido/);
  });

  test("404 dentro da casca volta para o início", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/rota/que/nao/existe");
    await expect(page.locator("h1")).toHaveText("Esta página não existe");
    await page.getByRole("link", { name: "Ir para o início" }).click();
    await expect(page).toHaveURL(/\/$/);
  });

  test("entrar leva ao painel; sair volta para o login", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/entrar");
    await page.getByLabel("E-mail").fill("ana@exemplo.com");
    await page.getByLabel("Senha", { exact: true }).fill("segredo123");
    await page.getByRole("button", { name: "Entrar" }).click();
    await expect(page).toHaveURL(/\/$/);
    await trigger(page).click();
    await sidebar(page).getByRole("link", { name: "Sair" }).click();
    await expect(page).toHaveURL(/\/entrar$/);
  });
});

test.describe("redimensionar a janela com o app aberto", () => {
  test("de 1920 a 320 e de volta, sem rolagem lateral e com a navegação certa", async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 900 });
    await page.goto("/clientes");
    for (const width of [...WIDTHS].reverse().concat(WIDTHS)) {
      await page.setViewportSize({ width, height: 900 });
      const drawer = width <= 860;
      // Gaveta fechada (celular, tablet em pé), só ícones (tablet deitado) ou aberta (desktop).
      await expect(trigger(page)).toHaveAttribute("aria-expanded", width >= 1200 ? "true" : "false");
      if (!drawer)
        await expect.poll(async () => (await sidebar(page).boundingBox())?.width).toBe(width >= 1200 ? 260 : 68);
      if (drawer) await expect(sidebar(page)).toBeHidden();
      else await expect(sidebar(page)).toBeVisible();
      expect(await layoutIssues(page), `/clientes redimensionado para ${width}px`).toEqual([]);
    }
  });

  test("gaveta aberta some ao alargar a janela, sem véu preso na tela", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto("/");
    await trigger(page).click();
    await expect(sidebar(page)).toBeVisible();
    await page.setViewportSize({ width: 1280, height: 844 });
    await expect(page.locator(".sn-sidebar__scrim")).toHaveCount(0);
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(sidebar(page)).toBeHidden();
    await page.getByRole("button", { name: "Novo pedido" }).click({ trial: true });
  });
});

// Aparelhos de verdade: toque, zoom de tela (deviceScaleFactor) e orientação.
const DEVICES = ["iPhone SE", "iPhone 13", "Pixel 7", "Galaxy S9+", "iPad Mini", "iPad Mini landscape", "iPad Pro 11"];
for (const name of DEVICES) {
  test.describe(`aparelho ${name}`, () => {
    const { defaultBrowserType: _, ...device } = devices[name];
    test.use(device);
    test("todas as rotas sem rolagem lateral e com alvos de toque de 44px", async ({ page }) => {
      for (const r of ROUTES) {
        await page.goto(r.path);
        await expect(page.locator("h1").first()).toBeVisible();
        expect(await layoutIssues(page), `${r.path} em ${name}`).toEqual([]);
      }
      if ((page.viewportSize()?.width ?? 0) <= 860) {
        const box = await trigger(page).boundingBox();
        expect(box?.height, "botão do menu no toque").toBeGreaterThanOrEqual(44);
      }
    });
  });
}
