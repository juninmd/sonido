import { describe, expect, it } from "vitest";
import baseCss from "../base.css?raw";
import cardCss from "../components/Card/Card.css?raw";
import codeBlockCss from "../components/CodeBlock/CodeBlock.css?raw";
import dataTableCss from "../components/DataTable/DataTable.css?raw";

// Folha de impressão (CSS Paged Media + CSS Color Adjustment §4.1): tema escuro não pode
// imprimir texto claro sobre papel branco, e rolagem de tela não pode cortar a tabela.
function printBlock(css: string): string {
  return css.match(/@media print \{[\s\S]*?\n\}/)?.[0] ?? "";
}

describe("folha de impressão", () => {
  it("base define @page com margem e bloco print com paleta clara nos escopos de tema", () => {
    expect(baseCss).toMatch(/@page \{\s*margin: 12mm;/);
    const block = printBlock(baseCss);
    expect(block).toContain("color-scheme: light");
    expect(block).toContain("--sn-color-text: oklch(19.8% 0.018 295)");
    expect(block).toContain("--sn-color-bg: oklch(96.8% 0.006 85)");
    for (const cls of [".sn-theme-dark", ".sn-theme-aurora", ":root[data-theme]", ".sn-root"]) {
      expect(block).toContain(cls);
    }
  });

  it("some com camadas efêmeras na impressão", () => {
    const block = printBlock(baseCss);
    for (const cls of [".sn-dialog", ".sn-toast", ".sn-tooltip__bubble", ".sn-dock", ".sn-scrollprog"]) {
      expect(block).toContain(cls);
    }
    expect(block).toContain("display: none");
  });

  it("link de texto corrido mostra o destino no papel", () => {
    expect(printBlock(baseCss)).toContain('.sn-link[href^="http"]::after');
    expect(printBlock(baseCss)).toContain("attr(href)");
  });

  it("tabela expande a rolagem, repete o cabeçalho e não parte linhas", () => {
    const block = printBlock(dataTableCss);
    expect(block).toContain(".sn-table-wrap");
    expect(block).toContain("overflow: visible");
    expect(block).toContain("table-header-group");
    expect(block).toContain("break-inside: avoid");
  });

  it("código e cartão não rolam nem partem no papel", () => {
    expect(printBlock(codeBlockCss)).toContain(".sn-codeblock__scroll");
    expect(printBlock(codeBlockCss)).toContain("break-inside: avoid");
    expect(printBlock(cardCss)).toContain("break-inside: avoid");
  });
});
