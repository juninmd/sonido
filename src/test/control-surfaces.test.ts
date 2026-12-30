import { describe, expect, it } from "vitest";
import { parseThemes } from "../../scripts/build-tokens.mjs";
import cardCss from "../components/Card/Card.css?raw";
import segmentedCss from "../components/SegmentedControl/SegmentedControl.css?raw";
import subTabsCss from "../components/SubTabs/SubTabs.css?raw";
import tabsCss from "../components/Tabs/Tabs.css?raw";
import toggleGroupCss from "../components/ToggleGroup/ToggleGroup.css?raw";
import { contrastRatio } from "../utils/theme";
import tokens from "./helpers/tokens-hex";

const themes = parseThemes(tokens) as Record<string, Record<string, string>>;

// Os seletores deixaram o bloco de tinta: quem mostra a opção escolhida é a peça elevada e o texto cheio.
// O texto precisa continuar legível sobre o trilho e sobre a peça em todos os temas (WCAG 1.4.3).
describe("superfícies de controle", () => {
  it.each(Object.entries(themes))("%s: texto dos seletores e dos campos passa 4,5:1", (_theme, v) => {
    expect(contrastRatio(v["color-text-dim"], v["color-btn-secondary-bg"]), "opção no trilho").toBeGreaterThanOrEqual(
      4.5,
    );
    expect(contrastRatio(v["color-text"], v["color-btn-secondary-hover"]), "página atual").toBeGreaterThanOrEqual(4.5);
    for (const field of ["color-surface", "color-surface-2"]) {
      expect(contrastRatio(v["color-text-faint"], v[field]), `placeholder em ${field}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it("todos os seletores usam o mesmo trilho e a mesma peça", () => {
    for (const css of [segmentedCss, tabsCss, subTabsCss, toggleGroupCss]) {
      expect(css).toContain("background: var(--sn-color-track)");
      expect(css).toContain("background: var(--sn-color-thumb)");
      expect(css).toContain("box-shadow: var(--sn-shadow-thumb)");
    }
  });

  it("temas aplicados por classe recalculam as superfícies com a própria paleta", () => {
    expect(tokens).toMatch(/:root,\s*\[class\*="sn-theme-"\]\s*\{\s*--sn-color-field:/);
  });

  it("cartão se separa por um fio só, sem aro em gradiente", () => {
    expect(cardCss).not.toContain("--sn-sig-");
    expect(cardCss).not.toContain("mask-composite");
  });
});
