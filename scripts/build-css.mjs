#!/usr/bin/env node
// CSS por componente: dist/css/<Componente>.css com o CSS do componente e de tudo o que ele usa
// (ex.: PosterCard leva Artwork), e dist/css/base.css com tokens, base e motion.
// Quem não quer o styles.css inteiro importa só a base e os componentes que usa:
//   import "@juninmd/sonido/css/base.css";
//   import "@juninmd/sonido/css/Button.css";
import { existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { transform } from "lightningcss";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SRC = join(ROOT, "src");
const COMPONENTS = join(SRC, "components");

const SKIP = /\.(test|stories)\.tsx?$/;
const IMPORT = /^\s*(?:import|export)\s[^;]*?["'](\.{1,2}\/[^"']+)["']|^\s*import\s+["'](\.{1,2}\/[^"']+)["']/gm;

function resolveTs(from, spec) {
  const base = resolve(dirname(from), spec);
  for (const c of [base, `${base}.ts`, `${base}.tsx`, join(base, "index.ts"), join(base, "index.tsx")]) {
    if (existsSync(c) && statSync(c).isFile()) return c;
  }
  return null;
}

/** CSS que um arquivo traz, com as dependências antes (ordem de cascata do bundle). */
export function cssOf(entry, seen = new Set(), out = []) {
  if (seen.has(entry)) return out;
  seen.add(entry);
  const code = readFileSync(entry, "utf8");
  for (const m of code.matchAll(IMPORT)) {
    const spec = m[1] ?? m[2];
    if (spec.endsWith(".css")) {
      const css = resolve(dirname(entry), spec);
      if (!out.includes(css)) out.push(css);
      continue;
    }
    const next = resolveTs(entry, spec);
    if (next && !SKIP.test(next)) cssOf(next, seen, out);
  }
  return out;
}

/** Ordena para que o CSS de cada dependência venha antes do arquivo que a importa. */
function ordered(entry) {
  const own = cssOf(entry);
  // cssOf põe o CSS do próprio arquivo antes do das dependências que ele importa depois;
  // move o CSS da pasta do componente para o fim, para ele vencer as dependências.
  const dir = dirname(entry);
  return [...own.filter((f) => dirname(f) !== dir), ...own.filter((f) => dirname(f) === dir)];
}

const LAYER_HEADER = "@layer sonido.tokens,sonido.base,sonido.components,sonido.motion;";

function layerOf(file) {
  const rel = relative(SRC, file).replace(/\\/g, "/");
  if (rel === "tokens/tokens.css") return "sonido.tokens";
  if (rel === "base.css") return "sonido.base";
  if (rel === "motion.css") return "sonido.motion";
  return "sonido.components";
}

function minify(files) {
  const code = files
    .map((f) => `@layer ${layerOf(f)} {\n/* ${relative(SRC, f)} */\n${readFileSync(f, "utf8")}\n}`)
    .join("\n");
  return `${LAYER_HEADER}${transform({ filename: "sonido.css", code: Buffer.from(code), minify: true }).code.toString()}`;
}

export function buildCss(outDir = join(ROOT, "dist/css")) {
  mkdirSync(outDir, { recursive: true });
  const written = {};
  const base = ["tokens/tokens.css", "base.css", "motion.css"].map((f) => join(SRC, f));
  writeFileSync(join(outDir, "base.css"), minify(base));
  written.base = base;
  for (const name of readdirSync(COMPONENTS).sort()) {
    const entry = join(COMPONENTS, name, "index.ts");
    if (!existsSync(entry)) continue;
    const files = ordered(entry);
    if (!files.length) continue;
    writeFileSync(join(outDir, `${name}.css`), minify(files));
    written[name] = files;
  }
  return written;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const w = buildCss();
  console.log(`css: base + ${Object.keys(w).length - 1} componentes → dist/css/`);
}
