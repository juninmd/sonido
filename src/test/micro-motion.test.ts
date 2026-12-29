import { readdirSync, readFileSync } from "node:fs";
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

/** Pasta sem movimento próprio: a peça que se mexe vem de outro componente. */
const INHERITS: Record<string, string> = {
  AlertDialog: "Dialog",
  ErrorBoundary: "Alert",
  MaskedField: "TextField",
  Sheet: "Dialog",
  Shortcut: "Kbd",
};
/** Não desenham nada na tela. */
const INVISIBLE = ["SonidoProvider", "VisuallyHidden"];

function hasMotion(name: string) {
  const dir = `src/components/${name}`;
  return readdirSync(dir).some((file) => {
    if (!/\.(css|tsx?)$/.test(file)) return false;
    const code = readFileSync(`${dir}/${file}`, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");
    return file.endsWith(".css")
      ? /(?:^|[\s{;])(?:animation|transition)(?:-name)?:(?!\s*none)/.test(code)
      : /useCanvasLoop|requestAnimationFrame|sn-m-/.test(code);
  });
}

describe("microanimações", () => {
  it("todo componente visível tem movimento, próprio ou da peça que ele usa", () => {
    const names = readdirSync("src/components", { withFileTypes: true })
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name);
    const still = names.filter((name) => !hasMotion(name) && !INVISIBLE.includes(name) && !(name in INHERITS));
    expect(still).toEqual([]);
    for (const [name, base] of Object.entries(INHERITS)) {
      const source = readFileSync(`src/components/${name}/${name}.tsx`, "utf8");
      expect(source, name).toMatch(new RegExp(`"\\.\\./${base}[/"]`));
      expect(hasMotion(base), base).toBe(true);
    }
  });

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
    for (const name of ["appear", "soften", "settle", "select", "mark", "sweep", "fill-x", "fill-y", "wipe"]) {
      const body = min.match(new RegExp(`@keyframes sn-m-${name}\\{(.*?\\})\\}`))?.[1];
      expect(body, name).toBeTruthy();
      expect(body, name).not.toContain("transform");
    }
  });
});
