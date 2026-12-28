import { readFileSync } from "node:fs";
import { expect, type Page, test } from "@playwright/test";

// Matriz de overlays e cascas nas 20 resoluções reais (celular, tablet, desktop e ultrawide).
// Cada componente abre a própria história no Storybook e confere o elemento principal contra a viewport.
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
].map(([width, height]) => ({ width, height }));

interface StoryEntry {
  id: string;
  type: string;
  title?: string;
  name?: string;
}

const STORIES: StoryEntry[] = (() => {
  try {
    const raw = readFileSync(new URL("../storybook-static/index.json", import.meta.url), "utf8");
    const index = JSON.parse(raw) as { entries?: Record<string, StoryEntry> };
    return Object.values(index.entries ?? {}).filter((entry) => entry.type === "story");
  } catch (error) {
    throw new Error("index.json do Storybook indisponível: rode `npm run build:docs` antes da matriz.", {
      cause: error,
    });
  }
})();

function storyId(title: string, name = "Exemplo"): string {
  const candidates = STORIES.filter((entry) => entry.title === title);
  if (!candidates.length) throw new Error(`História não encontrada no index.json: título "${title}".`);
  const exact = candidates.find((entry) => entry.name === name);
  if (exact) return exact.id;
  const only = candidates[0];
  if (candidates.length === 1 && only) return only.id;
  throw new Error(
    `História "${name}" não encontrada em "${title}" (disponíveis: ${candidates.map((entry) => entry.name).join(", ")}).`,
  );
}

interface AuditConfig {
  roots: string[];
  surfaces?: string[];
  optionalSurfaces?: string[];
  scrollables?: string[];
}

interface ComponentCase extends AuditConfig {
  name: string;
  title: string;
  open?: (page: Page) => Promise<void>;
}

const settle = (page: Page): Promise<void> =>
  page.evaluate(
    () =>
      new Promise<void>((resolve) => {
        requestAnimationFrame(() => {
          requestAnimationFrame(() => resolve());
        });
      }),
  );

const openAndWait = async (page: Page, button: string, selector: string): Promise<void> => {
  await page.getByRole("button", { name: button, exact: true }).click();
  await page.locator(selector).waitFor({ state: "visible" });
  await settle(page);
};

const openTimePicker = async (page: Page): Promise<void> => {
  const input = page.locator('[data-slot="time-picker"] input.sn-timepicker__input').first();
  await input.focus();
  await input.press("ArrowDown");
  await page.locator(".sn-timepicker__list").waitFor({ state: "visible" });
  await settle(page);
};

const openSidebarIfHidden = async (page: Page): Promise<void> => {
  const sidebar = page.locator('[data-slot="sidebar"]');
  const hidden = await sidebar.evaluate((el) => {
    const style = getComputedStyle(el);
    return style.display === "none" || style.visibility === "hidden";
  });
  if (!hidden) return;
  await page.locator('[data-slot="sidebar-trigger"]').click();
  await page.waitForFunction(() => {
    const el = document.querySelector('[data-slot="sidebar"]');
    return (
      el !== null &&
      getComputedStyle(el).visibility !== "hidden" &&
      el.getAnimations().every((animation) => animation.playState !== "running")
    );
  });
};

const CASES: ComponentCase[] = [
  { name: "Hero", title: "Superfícies/Hero", roots: ['[data-slot="hero"]'], surfaces: [] },
  {
    name: "Dialog",
    title: "Superfícies/Dialog",
    open: (page) => openAndWait(page, "Abrir modal", '[data-slot="dialog"][open] .sn-dialog__panel'),
    roots: ['[data-slot="dialog"][open]'],
    surfaces: ['[data-slot="dialog"][open]', '[data-slot="dialog"][open] .sn-dialog__panel'],
    optionalSurfaces: ['[data-slot="dialog"][open] .sn-dialog__footer'],
  },
  {
    name: "Drawer",
    title: "Superfícies/Drawer",
    open: (page) => openAndWait(page, "Opções da faixa", '[data-slot="drawer"][open] .sn-drawer__panel'),
    roots: ['[data-slot="drawer"][open]'],
    surfaces: ['[data-slot="drawer"][open]', '[data-slot="drawer"][open] .sn-drawer__panel'],
    optionalSurfaces: ['[data-slot="drawer"][open] .sn-drawer__footer'],
  },
  {
    name: "Sheet",
    title: "Ações/Sheet",
    open: (page) => openAndWait(page, "Abrir painel", "dialog.sn-dialog--drawer[open] .sn-dialog__panel"),
    roots: ["dialog.sn-dialog--drawer[open]"],
    surfaces: ["dialog.sn-dialog--drawer[open]", "dialog.sn-dialog--drawer[open] .sn-dialog__panel"],
    optionalSurfaces: ["dialog.sn-dialog--drawer[open] .sn-dialog__footer"],
  },
  {
    name: "CommandPalette",
    title: "Navegação/CommandPalette",
    open: (page) => openAndWait(page, "Abrir paleta", 'dialog[data-slot="command-palette"][open]'),
    roots: ['dialog[data-slot="command-palette"][open]'],
    surfaces: [
      'dialog[data-slot="command-palette"][open]',
      'dialog[data-slot="command-palette"][open] .sn-palette__in',
    ],
    optionalSurfaces: ['dialog[data-slot="command-palette"][open] .sn-palette__foot'],
  },
  {
    name: "DropdownMenu",
    title: "Navegação/DropdownMenu",
    open: (page) => openAndWait(page, "Ações", '[data-slot="dropdown-menu-content"]'),
    roots: ['[data-slot="dropdown-menu-trigger"]'],
    surfaces: ['[data-slot="dropdown-menu-content"]'],
  },
  {
    name: "Popover",
    title: "Superfícies/Popover",
    open: (page) => openAndWait(page, "Compartilhar", '[data-slot="popover"]'),
    roots: [],
    surfaces: ['[data-slot="popover"]'],
  },
  {
    name: "TimePicker",
    title: "Formulários/TimePicker",
    open: openTimePicker,
    roots: ['[data-slot="time-picker"]'],
    surfaces: [".sn-timepicker__list"],
  },
  {
    name: "Tour",
    title: "Feedback/Tour",
    open: (page) => openAndWait(page, "Fazer o tour", '[data-slot="tour"] .sn-tour__card[style*="top"]'),
    roots: ['[data-slot="tour"]'],
    surfaces: ['[data-slot="tour"]', '[data-slot="tour"] .sn-tour__card'],
    optionalSurfaces: ['[data-slot="tour"] .sn-tour__actions'],
  },
  { name: "AppHeader", title: "Navegação/AppHeader", roots: ['[data-slot="app-header"]'], surfaces: [] },
  { name: "FloatingHeader", title: "Navegação/FloatingHeader", roots: ['[data-slot="floating-header"]'], surfaces: [] },
  {
    name: "Sidebar",
    title: "Navegação/Sidebar",
    open: openSidebarIfHidden,
    roots: ['[data-slot="sidebar"]'],
    scrollables: ['[data-slot="sidebar-content"]'],
  },
  { name: "BottomNav", title: "Navegação/BottomNav", roots: ['[data-slot="bottom-nav"]'], surfaces: [] },
  { name: "Dock", title: "Navegação/Dock", roots: ['[data-slot="dock"]', ".sn-dock"], surfaces: [] },
];

test.describe.configure({ mode: "parallel", timeout: 120_000 });

test.beforeEach(async ({ page }) => {
  await page.route(/^https?:\/\/(?!localhost)/, (route) => route.abort());
});

for (const component of CASES) {
  const id = storyId(component.title);
  test(`overlays · ${component.name}`, async ({ page }) => {
    for (const { width, height } of RESOLUTIONS) {
      await page.setViewportSize({ width, height });
      await page.goto(`/iframe.html?id=${encodeURIComponent(id)}&viewMode=story`);
      await page.locator("#storybook-root > *").first().waitFor();
      await component.open?.(page);
      const issues = await page.evaluate(
        (config: AuditConfig) => {
          const out: string[] = [];
          const W = window.innerWidth;
          const H = window.innerHeight;
          const doc = document.scrollingElement ?? document.documentElement;
          if (doc.scrollWidth > W + 1) out.push(`rolagem lateral: ${doc.scrollWidth}px de conteúdo em ${W}px`);

          const name = (el: Element) => {
            const slot = el.getAttribute("data-slot");
            if (slot) return `${el.tagName.toLowerCase()}[data-slot=${slot}]`;
            const cls = typeof el.className === "string" ? el.className.trim().split(/\s+/)[0] : "";
            return `${el.tagName.toLowerCase()}${cls ? `.${cls}` : ""}`;
          };
          const visible = (el: Element): boolean => {
            const style = getComputedStyle(el);
            const rect = el.getBoundingClientRect();
            return (
              style.display !== "none" &&
              style.visibility !== "hidden" &&
              style.opacity !== "0" &&
              rect.width > 0 &&
              rect.height > 0
            );
          };
          const clipped = (el: Element): boolean => {
            for (let parent = el.parentElement; parent; parent = parent.parentElement) {
              const style = getComputedStyle(parent);
              if (style.overflowX === "visible") continue;
              const rect = parent.getBoundingClientRect();
              if (rect.left >= -1 && rect.right <= W + 1) return true;
            }
            return false;
          };

          for (const el of document.querySelectorAll("body *")) {
            if (
              el.closest(
                "script, style, noscript, template, svg, .sn-visually-hidden, .sn-visually-hidden-focusable:not(:focus), [aria-hidden='true']",
              )
            )
              continue;
            if (!visible(el)) continue;
            const rect = el.getBoundingClientRect();
            if ((rect.left < -1 || rect.right > W + 1) && !clipped(el)) {
              out.push(`${name(el)} além da lateral: ${Math.round(rect.left)}..${Math.round(rect.right)} em ${W}px`);
            }
          }

          const check = (selector: string, required: boolean, full: boolean) => {
            const matches = [...document.querySelectorAll(selector)];
            if (!matches.length) {
              if (required) out.push(`ausente: ${selector}`);
              return;
            }
            for (const el of matches) {
              if (!visible(el)) {
                if (required) out.push(`invisível: ${selector}`);
                continue;
              }
              const rect = el.getBoundingClientRect();
              if (rect.left < -1 || rect.right > W + 1) {
                out.push(`${selector} fora da lateral: ${Math.round(rect.left)}..${Math.round(rect.right)} em ${W}px`);
              }
              if (full && (rect.top < -1 || rect.bottom > H + 1)) {
                out.push(`${selector} fora da altura: ${Math.round(rect.top)}..${Math.round(rect.bottom)} em ${H}px`);
              }
            }
          };
          for (const selector of config.roots) check(selector, true, false);
          for (const selector of config.surfaces ?? []) check(selector, true, true);
          for (const selector of config.optionalSurfaces ?? []) check(selector, false, true);

          for (const selector of config.scrollables ?? []) {
            const el = document.querySelector(selector);
            if (!el || !visible(el)) {
              out.push(`ausente ou invisível: ${selector}`);
              continue;
            }
            const rect = el.getBoundingClientRect();
            const overflowY = getComputedStyle(el).overflowY;
            if (rect.height <= 0) out.push(`${selector} sem altura`);
            else if (el.scrollHeight > el.clientHeight + 1 && overflowY !== "auto" && overflowY !== "scroll") {
              out.push(`${selector} corta conteúdo sem rolagem vertical`);
            }
          }
          return [...new Set(out)];
        },
        {
          roots: component.roots,
          surfaces: component.surfaces,
          optionalSurfaces: component.optionalSurfaces,
          scrollables: component.scrollables,
        } satisfies AuditConfig,
      );
      expect(issues, `${component.name} em ${width}×${height}`).toEqual([]);
    }
  });
}
