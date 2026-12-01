#!/usr/bin/env node
// Exporta os tokens de src/tokens/tokens.css para outras ferramentas:
//   dist/tokens.json → formato W3C DTCG em conjuntos por tema (Tokens Studio para Figma, Style Dictionary)
//   dist/tailwind.css → @theme do Tailwind v4 apontando para as variáveis --sn-*
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** Lê os tokens de cada tema: { dark: {...todos}, light: {...todos com a troca}, ... }. */
export function parseThemes(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "").replace(/@media[^{]*\{(?:[^{}]*\{[^{}]*\})*[^{}]*\}/g, "");
  const base = {};
  const overrides = {};
  for (const [, selector, body] of clean.matchAll(/([^{}]+)\{([^{}]*)\}/g)) {
    const vars = Object.fromEntries(
      [...body.matchAll(/--sn-([\w-]+)\s*:\s*([^;]+);/g)].map(([, k, v]) => [k, v.trim().replace(/\s+/g, " ")]),
    );
    const theme = selector.match(/data-theme="([\w-]+)"/)?.[1];
    if (theme) overrides[theme] = { ...overrides[theme], ...vars };
    else if (selector.trim() === ":root") Object.assign(base, vars);
  }
  return { dark: base, ...Object.fromEntries(Object.entries(overrides).map(([t, v]) => [t, { ...base, ...v }])) };
}

const GROUPS = ["color", "space", "radius", "shadow", "text", "font", "dur", "ease", "gradient", "sig", "amb", "glass"];
/** "color-surface-2" → ["color", "surface-2"]; "radius" → ["radius", "default"]. */
function path(name) {
  const g = GROUPS.find((x) => name === x || name.startsWith(`${x}-`));
  if (!g) return ["misc", name];
  return [g, name === g ? "default" : name.slice(g.length + 1)];
}

function type(group, value) {
  if (/^(#|rgb|hsl|oklch)/.test(value) && !/\s\d+px/.test(value)) return "color";
  if (group === "shadow" || /^0 \d/.test(value)) return "shadow";
  if (/gradient\(/.test(value)) return "gradient";
  if (/^-?[\d.]+(px|rem|em)$/.test(value)) return "dimension";
  if (/^[\d.]+ms$/.test(value)) return "duration";
  if (/^cubic-bezier\(/.test(value)) return "cubicBezier";
  if (group === "font") return "fontFamily";
  return undefined;
}

function toDtcg(vars) {
  const set = {};
  for (const [name, raw] of Object.entries(vars)) {
    const [g, key] = path(name);
    const ref = raw.match(/^var\(--sn-([\w-]+)\)$/);
    const $value = ref ? `{${path(ref[1]).join(".")}}` : raw;
    const $type = ref ? type(path(ref[1])[0], vars[ref[1]] ?? "") : type(g, raw);
    set[g] = { ...set[g], [key]: $type ? { $type, $value } : { $value } };
  }
  return set;
}

export function buildDtcg(themes) {
  const out = {};
  for (const [t, vars] of Object.entries(themes)) out[t] = toDtcg(vars);
  out.$themes = Object.keys(themes).map((t) => ({ id: t, name: t, selectedTokenSets: { [t]: "enabled" } }));
  out.$metadata = { tokenSetOrder: Object.keys(themes) };
  return out;
}

const TW = [
  ["color-", "color-sn-"],
  ["radius", "radius-sn"],
  ["shadow-", "shadow-sn-"],
  ["font", "font-sn"],
  ["ease", "ease-sn"],
  ["text-", "text-sn-"],
];
export function buildTailwind(vars) {
  const lines = [];
  for (const name of Object.keys(vars)) {
    const hit = TW.find(([p]) => name.startsWith(p));
    if (!hit) continue;
    lines.push(`  --${hit[1]}${name.slice(hit[0].length)}: var(--sn-${name});`);
  }
  return `/* Sonido para Tailwind v4. Importe depois de "@juninmd/sonido/styles.css":
 *   @import "tailwindcss";
 *   @import "@juninmd/sonido/tailwind.css";
 * Use: bg-sn-surface text-sn-text-dim border-sn-border rounded-sn shadow-sn-card font-sn-display.
 * As classes seguem o data-theme ativo, porque apontam para as variáveis --sn-*. */
@theme inline {
${lines.join("\n")}
}
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const ROOT = fileURLToPath(new URL("..", import.meta.url));
  const OUT = join(ROOT, "dist");
  const themes = parseThemes(readFileSync(join(ROOT, "src/tokens/tokens.css"), "utf8"));
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "tokens.json"), `${JSON.stringify(buildDtcg(themes), null, 2)}\n`);
  writeFileSync(join(OUT, "tailwind.css"), buildTailwind(Object.assign({}, ...Object.values(themes))));
  const n = Object.keys(themes.dark).length;
  console.log(`tokens: ${n} tokens × ${Object.keys(themes).length} temas → dist/tokens.json, dist/tailwind.css`);
}
