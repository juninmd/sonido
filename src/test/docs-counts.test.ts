/// <reference types="node" />
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const ROOT = join(import.meta.dirname, "../..");
const read = (f: string) => readFileSync(join(ROOT, f), "utf8");
const folders = readdirSync(join(ROOT, "src/components"), { withFileTypes: true }).filter((d) =>
  d.isDirectory(),
).length;

// Números de marketing que ficam velhos em silêncio: cada "N+" ou "mais de N" precisa caber no que existe.
describe("contagem de componentes nos textos", () => {
  const claims: [string, RegExp][] = [
    ["package.json", /mais de (\d+) componentes/],
    ["README.md", /(\d+)\+ componentes/],
    ["README.en.md", /(\d+)\+ components/],
    ["docs/comparativo-concorrentes.md", /mais de (\d+) pastas/],
  ];
  for (const [file, re] of claims) {
    it(`${file} não promete mais do que as ${folders} pastas de src/components`, () => {
      const m = read(file).match(re);
      expect(m, `${file} não tem mais a frase "${re.source}"`).not.toBeNull();
      expect(Number((m as RegExpMatchArray)[1])).toBeLessThanOrEqual(folders);
    });
  }
});
