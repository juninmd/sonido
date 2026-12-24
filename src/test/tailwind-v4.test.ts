import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildTailwind, parseThemes } from "../../scripts/build-tokens.mjs";
import { oklchToHexCss } from "../../scripts/lib/oklch.mjs";

const ROOT = join(import.meta.dirname, "../..");
const tokensCss = oklchToHexCss(oklchToHexCss(readFileSync(join(ROOT, "src/tokens/tokens.css"), "utf8")));
const themes = parseThemes(tokensCss);
const mergedVars = Object.assign({}, ...Object.values(themes));
const tw = buildTailwind(mergedVars);

describe("Tailwind CSS v4 bridge (dist/tailwind.css)", () => {
  it("declara ordem explícita de @layer antes do @theme inline", () => {
    expect(tw).toContain(
      "@layer theme, base, sonido.tokens, sonido.base, sonido.components, sonido.motion, components, utilities;",
    );
    expect(tw.indexOf("@layer theme")).toBeLessThan(tw.indexOf("@theme inline"));
  });

  it("expõe tokens completos no @theme inline preservando var(--sn-*) sem gradientes em --color-*", () => {
    for (const expected of [
      "--color-sn-surface: var(--sn-color-surface);",
      "--color-sn-border-control: var(--sn-color-border-control);",
      "--spacing-sn-4: var(--sn-space-4);",
      "--spacing-sn-gutter: var(--sn-gutter);",
      "--spacing-sn-card-pad: var(--sn-card-pad);",
      "--spacing-sn-cell-py: var(--sn-cell-py);",
      "--spacing-sn-cell-px: var(--sn-cell-px);",
      "--spacing-sn-control: var(--sn-control-h);",
      "--spacing-sn-hit: var(--sn-hit);",
      "--spacing-sn-hit-min: var(--sn-hit-min);",
      "--inset-shadow-sn-card: var(--sn-card-inset);",
      "--radius-sn-control: var(--sn-radius-control);",
      "--shadow-sn-card: var(--sn-shadow-card);",
      "--blur-sn: var(--sn-blur);",
      "--container-sn-md: var(--sn-container-md);",
      "--z-sn-modal: var(--sn-z-modal);",
    ]) {
      expect(tw).toContain(expected);
    }
    // O botão primário agora é cor sólida (color-mix), válida em background-color; o @utility segue para compatibilidade.
    expect(tw).toContain("--color-sn-btn-primary-bg:");
  });

  it("declara @custom-variant para dark, claro, densidade, acessibilidade e todos os 10 temas", () => {
    for (const variant of [
      "@custom-variant dark",
      "@custom-variant sn-light",
      "@custom-variant sn-compact",
      "@custom-variant sn-spacious",
      "@custom-variant sn-rtl",
      "@custom-variant sn-coarse",
      "@custom-variant sn-reduced-motion",
      "@custom-variant sn-high-contrast",
      "@custom-variant sn-forced-colors",
      "@custom-variant sn-reduced-transparency",
      "@custom-variant sn-theme-dark",
      "@custom-variant sn-theme-light",
      "@custom-variant sn-theme-aurora",
      "@custom-variant sn-theme-glass",
      "@custom-variant sn-theme-canto",
      "@custom-variant sn-theme-canto-claro",
      "@custom-variant sn-theme-dracula",
      "@custom-variant sn-theme-hueco-mundo",
      "@custom-variant sn-theme-papel",
      "@custom-variant sn-theme-papel-escuro",
    ]) {
      expect(tw).toContain(variant);
    }
  });

  it("declara @utility helpers de superfícies, gradientes, foco e duração", () => {
    for (const utility of [
      "@utility sn-focus-ring",
      "@utility sn-ring-inset",
      "@utility sn-card-surface",
      "@utility sn-popover-surface",
      "@utility sn-glass-surface",
      "@utility sn-bg-btn-primary",
      "@utility sn-bg-gradient",
      "@utility sn-bg-gradient-signature",
      "@utility sn-bg-gradient-soft",
      "@utility sn-text-gradient",
      "@utility sn-scroll-contain",
      "@utility sn-measure",
      "@utility sn-tabular",
      "@utility duration-sn-fast",
      "@utility duration-sn",
      "@utility duration-sn-slow",
      "@utility duration-sn-data",
    ]) {
      expect(tw).toContain(utility);
    }
  });

  it("toda variável var(--sn-*) referenciada em buildTailwind existe em tokens.css", () => {
    const refs = [...tw.matchAll(/var\((--sn-[\w-]+)\)/g)].map((m) => m[1]);
    expect(refs.length).toBeGreaterThan(60);
    for (const ref of new Set(refs)) {
      expect(tokensCss, `${ref} em tokens.css`).toContain(`${ref}:`);
    }
  });
});
