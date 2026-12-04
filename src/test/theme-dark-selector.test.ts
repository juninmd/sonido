import { describe, expect, it } from "vitest";
import tokens from "../tokens/tokens.css?raw";
import { THEME_BASES } from "../components/ThemeEditor/ThemeEditor";

// Seletores individuais de tokens.css (um bloco pode listar vários, separados por vírgula).
function selectors(): Set<string> {
  const out = new Set<string>();
  for (const [, list] of tokens.matchAll(/([^{}]+)\{/g))
    for (const sel of list.split(",")) out.add(sel.trim());
  return out;
}

// O ThemeEditor põe `sn-theme-${base}` no preview. Sem o seletor, a base "dark" herda o tema da página.
describe("ThemeEditor: seletor de cada base", () => {
  it.each(Object.keys(THEME_BASES))("tokens.css define .sn-theme-%s", (base) => {
    expect(selectors()).toContain(`.sn-theme-${base}`);
  });

  it("mantém :root como tema padrão", () => {
    expect(selectors()).toContain(":root");
  });
});
