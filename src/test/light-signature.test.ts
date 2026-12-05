import { describe, expect, it } from "vitest";
import tokens from "../tokens/tokens.css?raw";
import { contrastRatio } from "../utils/theme";

// Bloco do tema claro: `:root[data-theme="light"],\n.sn-theme-light { … }`.
function lightBlock(): string {
  const m = tokens.match(/:root\[data-theme="light"\],\s*\.sn-theme-light\s*\{([^}]*)\}/);
  if (!m) throw new Error("bloco do tema claro não encontrado em tokens.css");
  return m[1];
}

function value(block: string, name: string): string | undefined {
  return block.match(new RegExp(`--sn-${name}:\\s*(#[0-9a-fA-F]{6})\\b`))?.[1];
}

describe("assinatura no tema claro", () => {
  const block = lightBlock();

  // Sem isto, .sn-theme-light herda sig-1..3 do :root (escuro) e o gradiente de assinatura
  // (ProgressBar, Card.Media, anel do Avatar, StatTile) sai com cores pensadas para fundo escuro.
  it.each(["sig-1", "sig-2", "sig-3"])("declara --sn-%s no tema claro", (name) => {
    expect(value(block, name), `--sn-${name} ausente no .sn-theme-light`).toBeDefined();
  });

  // Elemento não textual com função (barra de progresso, anel): 3:1 sobre a superfície clara (WCAG 1.4.11).
  it.each(["sig-1", "sig-2", "sig-3"])("--sn-%s tem 3:1 sobre a superfície clara", (name) => {
    const color = value(block, name);
    const surface = value(block, "color-surface");
    expect(color).toBeDefined();
    expect(surface).toBeDefined();
    expect(contrastRatio(color as string, surface as string)).toBeGreaterThanOrEqual(3);
  });
});
