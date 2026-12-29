import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { applyDocumentGlobals, DEFAULT_STORYBOOK_GLOBALS, normalizeGlobals } from "../../.storybook/globals";

const ROOT = join(import.meta.dirname, "../..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

describe("Storybook: densidade e tema Automático", () => {
  const preview = read(".storybook/preview.tsx");
  const live = read(".storybook/live.tsx");
  const manager = read(".storybook/manager.ts");
  const tokens = read("src/tokens/tokens.css");

  afterEach(() => {
    const root = document.documentElement;
    root.removeAttribute("data-theme");
    root.removeAttribute("data-density");
    root.removeAttribute("dir");
    root.removeAttribute("lang");
  });

  it("expoe tema automático e os três valores de densidade na toolbar", () => {
    expect(preview).toContain("Automático (sistema)");
    expect(preview).toContain('value: "auto"');
    expect(preview).toMatch(/density:\s*\{[\s\S]*title:\s*"Densidade"/);
    for (const density of ["compact", "comfortable", "spacious"]) {
      expect(preview).toContain(`value: "${density}"`);
    }
    expect(preview).toMatch(/initialGlobals:\s*\{[^}]*density:\s*"comfortable"/);
  });

  it("aplica tema, densidade, idioma e direção no documento", () => {
    const applied = applyDocumentGlobals({ theme: "auto", density: "compact", locale: "en-US", dir: "rtl" });
    expect(applied).toEqual({ theme: "auto", density: "compact", locale: "en-US", dir: "rtl" });
    expect(document.documentElement.getAttribute("data-theme")).toBe("auto");
    expect(document.documentElement.dataset.density).toBe("compact");
    expect(document.documentElement.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("en-US");
    expect(document.body.classList.contains("sn-body")).toBe(true);

    applyDocumentGlobals({ theme: "dark", density: "comfortable", locale: "pt-BR", dir: "ltr" });
    expect(document.documentElement.hasAttribute("data-theme")).toBe(false);
    expect(document.documentElement.hasAttribute("data-density")).toBe(false);
    expect(document.documentElement.dir).toBe("ltr");
    expect(document.documentElement.lang).toBe("pt-BR");
  });

  it("cai no padrão confortável para densidade ou direção inválidas", () => {
    expect(normalizeGlobals({ density: "huge", dir: "diagonal" })).toEqual(DEFAULT_STORYBOOK_GLOBALS);
    expect(normalizeGlobals(undefined)).toEqual(DEFAULT_STORYBOOK_GLOBALS);
    expect(normalizeGlobals({ density: "spacious", dir: "rtl", theme: "papel", locale: "es-AR" })).toEqual({
      theme: "papel",
      density: "spacious",
      locale: "es-AR",
      dir: "rtl",
    });
  });

  it("páginas de docs e editor ao vivo respondem aos globals", () => {
    expect(live).toContain("useStorybookGlobals");
    expect(live).toContain("<SonidoProvider locale={locale} dir={dir} density={density}>");
    expect(read(".storybook/globals.ts")).toContain("GLOBALS_UPDATED");
    expect(read(".storybook/globals.ts")).toContain("SET_GLOBALS");
  });

  it("o chrome do Storybook acompanha temas claros e o modo auto do sistema", () => {
    expect(manager).toContain("GLOBALS_UPDATED");
    expect(manager).toContain("matchMedia");
    expect(manager).toContain("prefers-color-scheme: light");
    expect(manager).toContain('base: "light"');
    for (const id of ["light", "canto-claro", "papel"]) expect(manager).toContain(id);
  });

  it("tokens.css define os seletores que o laboratório usa", () => {
    expect(tokens).toContain(':root[data-theme="auto"]');
    expect(tokens).toMatch(/prefers-color-scheme:\s*light[\s\S]*:root\[data-theme="auto"\]/);
    expect(tokens).toContain('[data-density="compact"]');
    expect(tokens).toContain('[data-density="spacious"]');
  });
});
