import { describe, expect, it } from "vitest";
import { parseThemes } from "../../scripts/build-tokens.mjs";
import { oklchToHexCss } from "../../scripts/lib/oklch.mjs";
import progressCss from "../components/ProgressBar/ProgressBar.css?raw";
import raw from "../tokens/tokens.css?raw";

// WCAG 1.4.11 (AA): a borda que identifica um controle precisa de 3:1 contra as cores
// adjacentes. O fundo do campo é --sn-color-surface-2 (TextField.css) e o lado de fora é
// o fundo/superfície da página. 3:1 é o piso normativo; o teste cobra folga (3,6/3,5/3,3)
// porque linha fina perde contraste no antialiasing (Understanding 1.4.11).
const themes = parseThemes(oklchToHexCss(raw)) as Record<string, Record<string, string>>;

function luminance(hex: string): number {
  const c = [1, 3, 5]
    .map((i) => Number.parseInt(hex.slice(i, i + 2), 16) / 255)
    .map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

function ratio(a: string, b: string): number {
  const x = luminance(a);
  const y = luminance(b);
  return (Math.max(x, y) + 0.05) / (Math.min(x, y) + 0.05);
}

describe("borda de controle (WCAG 1.4.11)", () => {
  it("tem 10 temas para conferir", () => {
    expect(Object.keys(themes).sort()).toEqual(
      [
        "aurora",
        "canto",
        "canto-claro",
        "dark",
        "dracula",
        "glass",
        "hueco-mundo",
        "light",
        "papel",
        "papel-escuro",
      ].sort(),
    );
  });

  for (const [theme, vars] of Object.entries(themes)) {
    it(`${theme}: border-control >= 3,6:1 sobre surface-2 (fundo do campo)`, () => {
      expect(ratio(vars["color-border-control"], vars["color-surface-2"])).toBeGreaterThanOrEqual(3.6);
    });
    it(`${theme}: border-control >= 3,5:1 sobre surface e >= 3,3:1 sobre bg`, () => {
      expect(ratio(vars["color-border-control"], vars["color-surface"])).toBeGreaterThanOrEqual(3.5);
      expect(ratio(vars["color-border-control"], vars["color-bg"])).toBeGreaterThanOrEqual(3.3);
    });
  }

  it("trilho vazio do ProgressBar usa border-control, com 3:1 em todos os temas", () => {
    const track = progressCss.match(/\.sn-progress__track\s*\{([^}]*)\}/)?.[1] ?? "";
    expect(track).toContain("background: var(--sn-color-border-control)");
    for (const [theme, vars] of Object.entries(themes)) {
      expect(ratio(vars["color-border-control"], vars["color-surface"]), theme).toBeGreaterThanOrEqual(3);
    }
  });
});
