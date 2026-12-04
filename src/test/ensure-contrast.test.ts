import { describe, expect, it } from "vitest";
import { contrastRatio, ensureContrast } from "../utils/theme";

describe("ensureContrast escolhe a direção certa", () => {
  it("escurece um cinza médio sobre outro cinza claro em vez de ir para o branco", () => {
    const bg = "#a0a0a0";
    const out = ensureContrast("#888888", bg);
    expect(out).not.toBe("#ffffff");
    expect(contrastRatio(out, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("clareia texto escuro sobre fundo escuro", () => {
    const bg = "#101010";
    const out = ensureContrast("#444444", bg);
    expect(contrastRatio(out, bg)).toBeGreaterThanOrEqual(4.5);
  });

  it("atinge 4,5:1 sempre que o preto ou o branco conseguem", () => {
    const fgs = ["#888888", "#777777", "#5a7fb0", "#c0392b", "#f5a623"];
    const bgs = ["#a0a0a0", "#808080", "#202020", "#ffffff", "#e0d4f0", "#4a6fa5"];
    for (const fg of fgs) {
      for (const bg of bgs) {
        const best = Math.max(contrastRatio(bg, "#000000"), contrastRatio(bg, "#ffffff"));
        if (best < 4.5) continue;
        expect(contrastRatio(ensureContrast(fg, bg), bg), `${fg} sobre ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    }
  });

  it("não mexe em uma cor que já tem contraste suficiente", () => {
    expect(ensureContrast("#000000", "#ffffff")).toBe("#000000");
  });
});
