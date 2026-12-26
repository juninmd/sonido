import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "../..");
const read = (path: string) => readFileSync(join(ROOT, path), "utf8");

describe("site: guardrails visuais do celular", () => {
  const css = read("site/src/styles/site.css");
  const paletteCss = read("src/components/CommandPalette/CommandPalette.css");

  it("empilha o pager no celular e nunca quebra o nome do componente no meio", () => {
    const link = css.match(/\.site-pager a \{[\s\S]*?\}/)?.[0] ?? "";
    const name = css.match(/\.site-pager__name \{[\s\S]*?\}/)?.[0] ?? "";
    expect(link).toContain("overflow-wrap: normal");
    expect(link).toContain("word-break: keep-all");
    expect(name).toContain("text-overflow: ellipsis");
    expect(name).toContain("white-space: nowrap");
    expect(css).toMatch(/@media \(max-width: 40rem\) \{\s*\.site-pager \{\s*grid-template-columns: minmax\(0, 1fr\);/);
  });

  it("esconde os atalhos de teclado no toque e no celular", () => {
    expect(css).toMatch(
      /@media \(pointer: coarse\), \(max-width: 48rem\) \{[\s\S]*?\.site-search__kbd \{\s*display: none;/,
    );
    expect(paletteCss).toMatch(
      /@media \(pointer: coarse\), \(max-width: 48rem\) \{[\s\S]*?\.sn-palette__esc,\s*\.sn-palette__foot,\s*\.sn-palette__keys \{\s*display: none;/,
    );
  });

  it("dá fechar de 44px à paleta no toque e borda 3:1 ao gatilho de busca", () => {
    expect(paletteCss).toMatch(
      /@media \(pointer: coarse\), \(max-width: 48rem\) \{[\s\S]*?\.sn-palette__close \{\s*width: var\(--sn-hit\);/,
    );
    const search = css.match(/\.site-search \{[\s\S]*?\}/)?.[0] ?? "";
    expect(search).toContain("border: 1px solid var(--sn-color-border-control)");
  });

  it("página de componente carrega o CSS do Button para o CTA Editar ao vivo", () => {
    expect(read("site/src/layouts/ComponentPage.astro")).toContain('import "@sonido/Button/Button.css"');
  });
});
