import { describe, expect, it } from "vitest";
import { SONIDO_THEMES } from "../components/ThemeSwitcher";
import css from "../tokens/tokens.css?raw";

function themeBlock(id: string) {
  const start = css.indexOf(id === "dark" ? ":root {" : `:root[data-theme="${id}"]`);
  return css.slice(start, css.indexOf("}", start));
}
function token(id: string, name: string): string {
  const m = themeBlock(id).match(new RegExp(`--sn-color-${name}:\\s*(#[0-9a-fA-F]+)`));
  return m ? m[1].toLowerCase() : token("dark", name);
}

describe("identidade visual", () => {
  it.each(SONIDO_THEMES.map((t) => [t.id, t] as const))("amostra do ThemeSwitcher segue os tokens: %s", (id, t) => {
    expect(t.swatch[0].toLowerCase()).toBe(token(id, "bg"));
    expect(t.swatch[2].toLowerCase()).toBe(token(id, "accent"));
  });

  it("todo tema define as sombras de elevação", () => {
    for (const t of SONIDO_THEMES) {
      if (t.id === "dark") continue;
      const block = themeBlock(t.id);
      for (const s of ["card", "pop", "lift", "glow", "thumb"])
        expect(block, `${t.id} --sn-shadow-${s}`).toContain(`--sn-shadow-${s}:`);
    }
  });
});
