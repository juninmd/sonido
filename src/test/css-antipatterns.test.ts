import { describe, expect, it } from "vitest";
// @ts-expect-error módulo .mjs sem tipos
import { lintCollisions, lintCss, lintCssSource } from "../../scripts/css-rules.mjs";

describe("anti-patterns de CSS", () => {
  it("o CSS da biblioteca, dos blocos e do site não tem nenhum", () => {
    const found = [...lintCss("src"), ...lintCss("blocks"), ...lintCss("site/src")].map(
      (f: { rule: string; file: string; line: number }) => `${f.rule} ${f.file}:${f.line}`,
    );
    expect(found).toEqual([]);
  });

  it("pega hover sem guarda, !important, animação de layout, :focus e transition: all", () => {
    const bad = `.a:hover { color: red; }
.b { color: red !important; transition: all 1s; }
.c { transition: width 1s; }
.d:focus { outline: 0; }
@keyframes k {
  0% {
    height: 1px;
  }
}`;
    const rules = lintCssSource(bad, "x.css").map((f: { rule: string }) => f.rule);
    expect(rules).toEqual([
      "hover-unguarded",
      "important",
      "transition-all",
      "layout-motion",
      "focus-visible",
      "layout-motion",
    ]);
  });

  it("aceita hover guardado, :not(:focus) e exceção documentada", () => {
    const ok = `@media (hover: hover) { .a:hover { color: red; } }
.b:not(:focus, :disabled) {}
/* sonido-lint-ignore: motivo */
.c { color: red !important; }`;
    expect(lintCssSource(ok, "x.css")).toEqual([]);
  });

  it("recusa valor lógico em transform-origin, que o navegador descarta", () => {
    const f = lintCssSource(".x {\n  transform-origin: inline-start;\n}", "x.css");
    expect(f.map((x: { rule: string; line: number }) => [x.rule, x.line])).toEqual([["logical-origin", 2]]);
    expect(lintCssSource(".x { transform-origin: left center; }", "x.css")).toEqual([]);
  });

  it("exige overscroll-behavior em camadas que rolam", () => {
    const f = lintCssSource(".x { overflow-y: auto; }", "src/components/Drawer/Drawer.css");
    expect(f.map((x: { rule: string }) => x.rule)).toEqual(["overscroll"]);
  });

  it("recusa cor pura antes da última camada do background", () => {
    const bad = `.track {
  background:
    var(--sn-color-accent) 0 0 / 40% 100% no-repeat,
    var(--sn-color-surface-hover);
}`;
    const found = lintCssSource(bad, "x.css").map((f: { rule: string; line: number }) => [f.rule, f.line]);
    expect(found).toEqual([["background-layer", 2]]);
    expect(lintCssSource(".a { background: oklch(50% 0.1 20) 0 0 no-repeat, red; }", "x.css")).toHaveLength(1);
  });

  it("aceita gradiente nas primeiras camadas e cor na última", () => {
    const ok = `.track {
  background:
    linear-gradient(var(--sn-color-accent), var(--sn-color-accent)) 0 0 / 40% 100% no-repeat,
    var(--sn-color-surface-hover);
}
.glass { background: var(--sn-glass-fill), var(--sn-glass); }
.plain { background: color-mix(in oklab, var(--sn-color-accent) 12%, transparent); }`;
    expect(lintCssSource(ok, "x.css")).toEqual([]);
  });

  it("recusa dois componentes donos da mesma classe ou do mesmo keyframes", () => {
    const names = (files: [string, string][]) => lintCollisions(files).map((f: { message: string }) => f.message);
    const skeleton = ".sn-shine { background: gray; }\n@keyframes sn-run { to { opacity: 0; } }";
    expect(
      names([
        ["A.css", skeleton],
        ["B.css", ".sn-shine { color: transparent; }"],
      ]),
    ).toHaveLength(1);
    expect(
      names([
        ["A.css", skeleton],
        ["B.css", "@keyframes sn-run { to { opacity: 1; } }"],
      ]),
    ).toHaveLength(1);
    // Ajuste escopado, `:is()` e keyframes idêntico não brigam.
    const scoped = ".sn-b .sn-shine { margin: 0; }\n:is(.sn-b, .sn-shine) i { margin: 0; }";
    expect(
      names([
        ["A.css", skeleton],
        ["B.css", `${scoped}\n@keyframes sn-run { to { opacity: 0; } }`],
      ]),
    ).toEqual([]);
  });
});
