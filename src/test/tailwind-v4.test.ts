import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { buildTailwind, parseThemes } from "../../scripts/build-tokens.mjs";

const ROOT = join(import.meta.dirname, "../..");
const tokensCss = readFileSync(join(ROOT, "src/tokens/tokens.css"), "utf8");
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

  it("expõe tokens completos no @theme inline preservando var(--sn-*)", () => {
    for (const expected of [
      "--color-sn-surface: var(--sn-color-surface);",
      "--color-sn-btn-primary-bg: var(--sn-color-btn-primary-bg);",
      "--spacing-sn-4: var(--sn-space-4);",
      "--spacing-sn-gutter: var(--sn-gutter);",
      "--spacing-sn-card-pad: var(--sn-card-pad);",
      "--spacing-sn-control: var(--sn-control-h);",
      "--spacing-sn-hit: var(--sn-hit);",
      "--radius-sn-control: var(--sn-radius-control);",
      "--shadow-sn-card: var(--sn-shadow-card);",
      "--blur-sn: var(--sn-blur);",
      "--container-sn-md: var(--sn-container-md);",
      "--z-sn-modal: var(--sn-z-modal);",
    ]) {
      expect(tw).toContain(expected);
    }
  });

  it("declara @custom-variant para dark, claro, densidade e temas", () => {
    for (const variant of [
      "@custom-variant dark",
      "@custom-variant sn-light",
      "@custom-variant sn-compact",
      "@custom-variant sn-spacious",
      "@custom-variant sn-theme-aurora",
      "@custom-variant sn-theme-glass",
      "@custom-variant sn-theme-canto",
    ]) {
      expect(tw).toContain(variant);
    }
  });

  it("declara @utility helpers do Sonido", () => {
    for (const utility of [
      "@utility sn-focus-ring",
      "@utility sn-glass-surface",
      "@utility sn-measure",
      "@utility sn-tabular",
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
