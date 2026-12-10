import { describe, expect, it } from "vitest";
import baseCss from "../base.css?raw";

// Base WCAG 2.2: foco não obscurecido (2.4.11, técnica C43) e toque sem atraso.
// O scroll-padding precisa estar no :root porque o viewport é o scroller da página;
// na raiz da peça ele cobre roladores internos.
describe("base: foco visível e toque", () => {
  it(":root reserva o rodapé fixo no scroll-padding-bottom", () => {
    const root = baseCss.match(/:root \{[^}]*\}/)?.[0] ?? "";
    expect(root).toContain("scroll-padding-top: 72px");
    expect(root).toContain(
      "scroll-padding-bottom: calc(var(--sn-space-7) + var(--sn-space-3) + env(safe-area-inset-bottom, 0px))",
    );
  });

  it("raiz da peça repete o padding para roladores internos", () => {
    const root = baseCss.match(/\.sn-root,\s*:where\(body\.sn-body\) \{[^}]*\}/)?.[0] ?? "";
    expect(root).toContain("scroll-padding-bottom:");
  });

  it("controles têm touch-action manipulation (pan/pinch ligados, sem atraso de toque duplo)", () => {
    expect(baseCss).toContain("touch-action: manipulation");
    expect(baseCss).toContain("-webkit-tap-highlight-color: transparent");
    expect(baseCss).toContain('[role="menuitem"]');
    expect(baseCss).toContain('[role="switch"]');
  });
});
