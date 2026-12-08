import { describe, expect, it } from "vitest";
import { oklchToHex, oklchToHexCss } from "../../scripts/lib/oklch.mjs";
import raw from "../tokens/tokens.css?raw";

describe("paleta em oklch", () => {
  it("tokens.css não tem cor hex crua (cores novas entram em oklch)", () => {
    const hex = raw.replace(/\/\*[\s\S]*?\*\//g, "").match(/(?<![\w&-])#[0-9a-fA-F]{3,8}\b(?![\w-])/g);
    expect(hex ?? []).toEqual([]);
  });

  it("converte para sRGB sem perda: branco, preto e uma cor conhecida", () => {
    expect(oklchToHex(1, 0, 0)).toBe("#ffffff");
    expect(oklchToHex(0, 0, 0)).toBe("#000000");
    expect(oklchToHexCss("a: oklch(53.89% 0.1929 6.48);")).toBe("a: #c2255c;");
  });

  it("todo oklch de tokens.css vira um hex válido dentro do gamut sRGB", () => {
    const hex = oklchToHexCss(raw).match(/#[0-9a-f]{6}\b/g) ?? [];
    expect(hex.length).toBeGreaterThan(300);
    expect(oklchToHexCss(raw)).not.toMatch(/oklch\(/);
  });
});
