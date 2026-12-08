import { describe, expect, it } from "vitest";
import tokens from "../tokens/tokens.css?raw";

const decls = (body: string) =>
  [...body.matchAll(/(--sn-[\w-]+|color-scheme):\s*([^;]+);/g)]
    .map((m) => `${m[1]}:${m[2].replace(/\s+/g, " ").trim()}`)
    .sort();

// `data-theme="auto"` segue o sistema só com CSS; o bloco claro repete o tema claro e não pode divergir dele.
describe('data-theme="auto"', () => {
  const light = tokens.match(/:root\[data-theme="light"\],\s*\.sn-theme-light\s*\{([^}]*)\}/)?.[1] ?? "";
  const auto =
    tokens.match(/@media \(prefers-color-scheme: light\) \{\s*:root\[data-theme="auto"\] \{([^}]*)\}/)?.[1] ?? "";

  it("usa o tema escuro como base", () => {
    expect(tokens).toMatch(/:root,\s*:root\[data-theme="auto"\],\s*\.sn-theme-dark\s*\{/);
  });

  it("no sistema claro, declara exatamente os tokens do tema claro", () => {
    expect(light.length).toBeGreaterThan(0);
    expect(decls(auto)).toEqual(decls(light));
  });
});
