import { readFileSync } from "node:fs";
import { transform } from "lightningcss";
import { describe, expect, it } from "vitest";
// @ts-expect-error módulo .mjs sem tipos
import { cssFiles } from "../../scripts/css-rules.mjs";

/** Remove os blocos `prefers-reduced-motion: no-preference`: sobra o que roda para quem pediu menos movimento. */
function withoutMotionBlocks(css: string) {
  let out = "";
  let rest = css;
  for (;;) {
    const start = rest.search(/@media[^{]*prefers-reduced-motion:\s*no-preference[^{]*\{/);
    if (start < 0) return out + rest;
    out += rest.slice(0, start);
    let i = rest.indexOf("{", start) + 1;
    for (let depth = 1; depth > 0; i++) {
      if (rest[i] === "{") depth++;
      if (rest[i] === "}") depth--;
    }
    rest = rest.slice(i);
  }
}

const files: string[] = cssFiles("src/components");
const sources = files.map((file) => ({ file, css: readFileSync(file, "utf8") }));
const shared = new Set(
  [...readFileSync("src/motion.css", "utf8").matchAll(/@keyframes ([\w-]+)/g)].map((match) => match[1]),
);

describe("microanimações", () => {
  it("todo keyframe sn-m-* usado por componente existe: nome errado falharia em silêncio", () => {
    const missing = sources.flatMap(({ file, css }) => {
      const own = new Set([...css.matchAll(/@keyframes ([\w-]+)/g)].map((match) => match[1]));
      return [...css.matchAll(/animation(?:-name)?:[^;]*?(sn-m-[\w-]+)/g)]
        .filter((match) => !shared.has(match[1]) && !own.has(match[1]))
        .map((match) => `${file}: ${match[1]}`);
    });
    expect(missing).toEqual([]);
  });

  it("quem pediu menos movimento não recebe entrada, aperto nem giro", () => {
    const leaks = sources
      .filter(({ css }) => css.includes("/* Microanimações */"))
      .flatMap(({ file, css }) => {
        const block = css.slice(css.indexOf("/* Microanimações */"));
        return withoutMotionBlocks(block)
          .replace(/\/\*.*?\*\//g, "")
          .trim()
          ? [file]
          : [];
      });
    expect(leaks).toEqual([]);
  });

  it("os keyframes compartilhados somam ao transform do componente e continuam válidos após minificar", () => {
    const css = readFileSync("src/motion.css", "utf8");
    const min = transform({ filename: "motion.css", code: Buffer.from(css), minify: true }).code.toString();
    for (const name of ["appear", "settle", "select", "mark", "sweep", "fill-x", "fill-y", "wipe"]) {
      const body = min.match(new RegExp(`@keyframes sn-m-${name}\\{(.*?\\})\\}`))?.[1];
      expect(body, name).toBeTruthy();
      expect(body, name).not.toContain("transform");
    }
  });
});
