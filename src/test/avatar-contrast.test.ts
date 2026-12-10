import { describe, expect, it } from "vitest";
import avatarCss from "../components/Avatar/Avatar.css?raw";
import tokens from "./helpers/tokens-hex";

// O fundo da inicial é hsl(matiz 50% 30%) com matiz derivado do nome (utils/hue: 0-359).
// WCAG 1.4.3: texto normal precisa de 4,5:1. A inicial só é "texto grande" (>= 14pt negrito,
// ~18,5px) em avatar com 49px ou mais; abaixo disso vale 4,5:1 para qualquer matiz.
function hslBytes(h: number, s: number, l: number): [number, number, number] {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const rgb =
    h < 60
      ? [c, x, 0]
      : h < 120
        ? [x, c, 0]
        : h < 180
          ? [0, c, x]
          : h < 240
            ? [0, x, c]
            : h < 300
              ? [x, 0, c]
              : [c, 0, x];
  return rgb.map((v) => Math.round((v + m) * 255)) as [number, number, number];
}

function luminance([r, g, b]: [number, number, number]): number {
  const c = [r, g, b].map((v) => v / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
}

describe("Avatar: iniciais sem foto", () => {
  it("usa o token on-media, sem cor crua no CSS", () => {
    expect(avatarCss).toContain("color: var(--sn-color-on-media)");
    expect(avatarCss).not.toMatch(/(?<![\w&-])#[0-9a-fA-F]{3,8}\b(?![\w-])/);
  });

  it("on-media é branco (o token não muda por tema: só o bloco :root o define)", () => {
    expect(tokens).toContain("--sn-color-on-media: #ffffff");
    expect(tokens.match(/--sn-color-on-media/g) ?? []).toHaveLength(1);
  });

  it("pior matiz (360 valores) mantém >= 4,5:1 com branco", () => {
    const white = luminance([255, 255, 255]);
    let worst = Infinity;
    let worstHue = -1;
    for (let h = 0; h < 360; h++) {
      const ratio = (white + 0.05) / (luminance(hslBytes(h, 0.5, 0.3)) + 0.05);
      if (ratio < worst) {
        worst = ratio;
        worstHue = h;
      }
    }
    expect(worstHue).toBe(60);
    expect(worst).toBeGreaterThanOrEqual(4.5);
  });
});
