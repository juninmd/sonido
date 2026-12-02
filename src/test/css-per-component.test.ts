import { mkdtempSync, readdirSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { basename, join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import pkg from "../../package.json";
import { buildCss } from "../../scripts/build-css.mjs";

// CSS por componente (@juninmd/sonido/css/<Nome>.css): cada arquivo precisa trazer tudo o que o
// componente pinta, inclusive classes de outro componente usadas direto no JSX (ex.: sn-button no Dialog).
const ROOT = join(import.meta.dirname, "../..");
const COMP = join(ROOT, "src/components");
const cssDir = mkdtempSync(join(tmpdir(), "sonido-css-"));
const out = buildCss(cssDir);
const rel = (f: string) => relative(ROOT, f).replace(/\\/g, "/");

/** bloco BEM (sn-<bloco>) → arquivos CSS que o definem. */
const defines = new Map<string, Set<string>>();
for (const dir of readdirSync(COMP)) {
  for (const f of readdirSync(join(COMP, dir)).filter((x) => x.endsWith(".css"))) {
    const css = readFileSync(join(COMP, dir, f), "utf8");
    for (const m of css.matchAll(/\.sn-([a-z0-9]+(?:-[a-z0-9]+)*)(?=[\s.:{,[>_]|--)/g)) {
      const block = m[1] as string;
      if (!defines.has(block)) defines.set(block, new Set());
      defines.get(block)?.add(`src/components/${dir}/${f}`);
    }
  }
}

describe("CSS por componente", () => {
  it("o export ./css/* aponta para dist/css", () => {
    expect((pkg.exports as Record<string, unknown>)["./css/*"]).toBe("./dist/css/*");
  });

  it("todo CSS de componente entra em algum arquivo", () => {
    const covered = new Set(Object.values(out).flat().map(rel));
    const all = readdirSync(COMP).flatMap((d) =>
      readdirSync(join(COMP, d))
        .filter((f) => f.endsWith(".css"))
        .map((f) => `src/components/${d}/${f}`),
    );
    expect(all.filter((f) => !covered.has(f))).toEqual([]);
  });

  it("nenhum componente usa classe de outro sem levar o CSS dele", () => {
    const missing: string[] = [];
    for (const [name, files] of Object.entries(out)) {
      if (name === "base") continue;
      const have = new Set(files.map(rel));
      const dir = join(COMP, name);
      for (const f of readdirSync(dir).filter((x) => /\.tsx?$/.test(x) && !/\.(test|stories)\./.test(x))) {
        const code = readFileSync(join(dir, f), "utf8");
        for (const m of code.matchAll(/["` ]sn-([a-z0-9]+(?:-[a-z0-9]+)*)(?=["` _]|--)/g)) {
          const owners = defines.get(m[1] as string);
          if (owners && ![...owners].some((o) => have.has(o)))
            missing.push(`${name}: sn-${m[1]} (${[...owners].map((o) => basename(o)).join(", ")})`);
        }
      }
    }
    expect([...new Set(missing)]).toEqual([]);
  });

  it("o componente vem depois das dependências, para vencer na cascata", () => {
    const poster = (out.PosterCard ?? []).map((f) => basename(f));
    expect(poster.indexOf("Artwork.css")).toBeLessThan(poster.indexOf("PosterCard.css"));
  });

  it("declara e envolve o CSS nas camadas @layer do Sonido", () => {
    const base = readFileSync(join(cssDir, "base.css"), "utf8");
    const button = readFileSync(join(cssDir, "Button.css"), "utf8");
    expect(base.startsWith("@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;")).toBe(true);
    expect(base).toContain("@layer sonido.tokens{");
    expect(base).toContain("@layer sonido.base{");
    expect(base).toContain("@layer sonido.motion{");
    expect(button.startsWith("@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;")).toBe(true);
    expect(button).toContain("@layer sonido.components{");
  });
});
