import { describe, expect, it } from "vitest";
// @ts-expect-error módulo .mjs sem tipos
import { lintCss, lintCssSource } from "../../scripts/css-rules.mjs";
import baseCss from "../base.css?raw";
import buttonCss from "../components/Button/Button.css?raw";
import tokens from "../tokens/tokens.css?raw";

describe("botão não é link", () => {
  it("variante link do Button não sublinha", () => {
    const rule = buttonCss.match(/\.sn-button--link\s*\{[^}]*\}/)?.[0] ?? "";
    expect(rule).not.toMatch(/text-decoration:\s*underline/);
  });

  it(".sn-link sublinha sempre (WCAG 1.4.1)", () => {
    expect(baseCss).toMatch(/\.sn-link\s*\{[^}]*text-decoration:\s*underline/);
  });

  it("lint pega sublinhado em botão e aceita .sn-link", () => {
    const bad = lintCssSource(".sn-button--x {\n  text-decoration: underline;\n}", "x.css");
    expect(bad.map((f: { rule: string }) => f.rule)).toEqual(["control-underline"]);
    expect(lintCssSource(".sn-link {\n  text-decoration: underline;\n}", "x.css")).toEqual([]);
  });

  it("nenhum CSS da lib sublinha controle", () => {
    expect(lintCss("src").filter((f: { rule: string }) => f.rule === "control-underline")).toEqual([]);
  });
});

// WCAG 1.4.3: texto de botão ghost/link e do .sn-link precisa de 4.5:1 sobre o fundo em todos os temas.
function themes() {
  const out = new Map<string, Record<string, string>>();
  for (const [, sel, body] of tokens.matchAll(/^(:root(?:\[data-theme="[\w-]+"\])?)[^{]*\{([^}]*)\}/gm)) {
    const v = out.get(sel) ?? {};
    for (const [, k, x] of body.matchAll(/--sn-color-([\w-]+):\s*(#[0-9a-f]{6})/gi)) v[k] = x;
    out.set(sel, v);
  }
  return out;
}
const lum = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => {
    const c = Number.parseInt(h.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const mix = (a: string, b: string, p: number) =>
  `#${[1, 3, 5]
    .map((i) =>
      Math.round(Number.parseInt(a.slice(i, i + 2), 16) * p + Number.parseInt(b.slice(i, i + 2), 16) * (1 - p))
        .toString(16)
        .padStart(2, "0"),
    )
    .join("")}`;

describe("contraste de ghost e link", () => {
  const all = themes();
  const root = all.get(":root") ?? {};
  it.each([...all.keys()])("4.5:1 em %s", (name) => {
    const v = { ...root, ...all.get(name) };
    expect(ratio(v["btn-ghost-fg"], v.bg), "ghost").toBeGreaterThanOrEqual(4.5);
    expect(ratio(mix(v["accent-2"], v.text, 0.7), v.bg), "link").toBeGreaterThanOrEqual(4.5);
  });
});
