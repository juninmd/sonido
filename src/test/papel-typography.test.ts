import { describe, expect, it } from "vitest";
import { parseThemes } from "../../scripts/build-tokens.mjs";
import raw from "../tokens/tokens.css?raw";

const themes = parseThemes(raw) as Record<string, Record<string, string>>;

describe("tipografia editorial dos temas papel", () => {
  for (const theme of ["papel", "papel-escuro"]) {
    it(`${theme}: troca a tríade de fontes mantendo fallbacks do sistema`, () => {
      expect(themes[theme].font).toContain('"Source Sans 3 Variable"');
      expect(themes[theme].font).toContain("sans-serif");
      expect(themes[theme]["font-display"]).toContain('"Source Serif 4 Variable"');
      expect(themes[theme]["font-display"]).toContain("var(--sn-font)");
      expect(themes[theme]["font-mono"]).toContain('"Source Code Pro Variable"');
      expect(themes[theme]["font-mono"]).toContain("monospace");
    });
  }

  it("não altera a tipografia dos demais temas", () => {
    expect(themes.dark.font).toBe('"Inter Variable", Inter, ui-sans-serif, system-ui, "Segoe UI", sans-serif');
    expect(themes.dark["font-display"]).toContain('"Bricolage Grotesque Variable"');
    expect(themes.light.font).toBe(themes.dark.font);
  });
});
