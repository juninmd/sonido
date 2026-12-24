#!/usr/bin/env node
// Exporta os tokens de src/tokens/tokens.css para outras ferramentas:
//   dist/tokens.json → formato W3C DTCG em conjuntos por tema (Tokens Studio para Figma, Style Dictionary)
//   dist/tokens.dtcg.json → W3C DTCG estrito (Format Module 2025.10), um conjunto por tema
//   dist/tailwind.css → @theme do Tailwind v4 apontando para as variáveis --sn-*
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { oklchToHex, oklchToHexCss } from "./lib/oklch.mjs";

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
    else if (selector.split(",").some((s) => s.trim() === ":root")) Object.assign(base, vars);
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

// ---- Formato estrito do W3C DTCG (Format Module 2025.10) --------------------------------------
// tokens.json acima segue o dialeto do Tokens Studio (valores como texto CSS). Este segue a
// especificação estável: cor como objeto (oklch preservado, com hex sRGB de fallback), dimensão e
// duração como { value, unit }, curva como 4 números, fonte como lista, sombra e gradiente como
// objetos, camadas z como number. O que o formato não descreve (clamp(), ch, color-mix()) fica
// fora e é listado em $extensions.

const num = (v) => Number.parseFloat(v);
const hex2 = (n) =>
  Math.round(n * 255)
    .toString(16)
    .padStart(2, "0");

/** "#7f60ff" | "rgb(1 2 3 / 0.4)" | "oklch(65% 0.2 290 / 0.5)" → objeto de cor DTCG, ou null.
 * oklch é preservado como oklch (a spec 2025.10 lista o espaço e o campo hex como fallback
 * oficial): converter para sRGB cliparia os canais fora do gamut, como nos acentos saturados. */
export function dtcgColor(raw) {
  const v = raw.trim();
  const round = (x) => Math.round(x * 10000) / 10000;
  const ok = v.match(/^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:\s*\/\s*([\d.]+%?))?\s*\)$/);
  if (ok) {
    const L = ok[2] ? num(ok[1]) / 100 : num(ok[1]);
    const C = num(ok[3]);
    const H = num(ok[4]);
    const out = { colorSpace: "oklch", components: [round(L), round(C), round(H)], hex: oklchToHex(L, C, H) };
    if (ok[5]) {
      const a = ok[5].endsWith("%") ? num(ok[5]) / 100 : num(ok[5]);
      if (a < 1) out.alpha = round(a);
    }
    return out;
  }
  let rgb;
  let alpha = 1;
  const h = v.match(/^#([0-9a-f]{3,8})$/i)?.[1];
  if (h) {
    const full = h.length <= 4 ? [...h].map((c) => c + c).join("") : h;
    rgb = [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16) / 255);
    if (full.length === 8) alpha = Number.parseInt(full.slice(6, 8), 16) / 255;
  } else {
    const m = v.match(/^rgba?\(\s*([\d.]+)[\s,]+([\d.]+)[\s,]+([\d.]+)(?:\s*[/,]\s*([\d.]+%?))?\s*\)$/);
    if (!m) return null;
    rgb = [m[1], m[2], m[3]].map((x) => num(x) / 255);
    if (m[4]) alpha = m[4].endsWith("%") ? num(m[4]) / 100 : num(m[4]);
  }
  const out = { colorSpace: "srgb", components: rgb.map(round), hex: `#${rgb.map(hex2).join("")}` };
  if (alpha < 1) out.alpha = round(alpha);
  return out;
}

export function dtcgDimension(raw) {
  const m = raw.trim().match(/^(-?[\d.]+)(px|rem)$/);
  if (m) return { value: num(m[1]), unit: m[2] };
  return raw.trim() === "0" ? { value: 0, unit: "px" } : null;
}

/** Divide no nível de cima: vírgulas dentro de parênteses não contam. */
function splitTop(v, sep = ",") {
  const parts = [];
  let depth = 0;
  let cur = "";
  for (const ch of v) {
    if (ch === "(") depth++;
    if (ch === ")") depth--;
    if (depth === 0 && (sep === " " ? /\s/.test(ch) : ch === sep)) {
      if (cur.trim()) parts.push(cur.trim());
      cur = "";
    } else cur += ch;
  }
  if (cur.trim()) parts.push(cur.trim());
  return parts;
}

export function dtcgShadow(raw, resolve) {
  const layers = splitTop(raw).map((layer) => {
    const bits = splitTop(layer, " ");
    const inset = bits[0] === "inset";
    if (inset) bits.shift();
    const colorRaw = bits.find((b) => !/^-?[\d.]+(px)?$/.test(b));
    const lens = bits.filter((b) => b !== colorRaw).map((b) => dtcgDimension(b === "0" ? "0px" : b));
    const color = colorRaw ? dtcgColor(resolve(colorRaw)) : null;
    if (!color || lens.length < 2 || lens.some((l) => !l)) return null;
    const [offsetX, offsetY, blur = { value: 0, unit: "px" }, spread = { value: 0, unit: "px" }] = lens;
    return { color, offsetX, offsetY, blur, spread, ...(inset ? { inset: true } : {}) };
  });
  if (layers.some((l) => !l)) return null;
  return layers.length === 1 ? layers[0] : layers;
}

export function dtcgGradient(raw, resolve) {
  const m = raw.match(/^linear-gradient\((.*)\)$/);
  if (!m) return null;
  const parts = splitTop(m[1]);
  const angle = /deg$/.test(parts[0]) ? num(parts.shift()) : 180;
  const stops = parts.map((p, i) => {
    const bits = splitTop(p, " ");
    const color = dtcgColor(resolve(bits[0]));
    const pos = bits[1]?.endsWith("%") ? num(bits[1]) / 100 : i / Math.max(1, parts.length - 1);
    return color ? { color, position: pos } : null;
  });
  return stops.some((s) => !s) ? null : { stops, angle };
}

export function buildDtcgStrict(themes) {
  const out = {};
  for (const [t, vars] of Object.entries(themes)) {
    const resolve = (v) => {
      let cur = v.trim();
      for (let i = 0; i < 6; i++) {
        const r = cur.match(/^var\(--sn-([\w-]+)\)$/);
        if (!r) break;
        cur = vars[r[1]] ?? cur;
      }
      return cur;
    };
    const set = {};
    const skipped = [];
    for (const [name, raw] of Object.entries(vars)) {
      const [g, key] = path(name);
      const ref = raw.match(/^var\(--sn-([\w-]+)\)$/);
      const value = resolve(raw);
      const kind = type(path(ref?.[1] ?? name)[0], value);
      let token = null;
      if (kind === "color") token = { $type: "color", $value: dtcgColor(value) };
      else if (kind === "dimension") token = { $type: "dimension", $value: dtcgDimension(value) };
      else if (kind === "duration") token = { $type: "duration", $value: { value: num(value), unit: "ms" } };
      else if (kind === "cubicBezier")
        token = {
          $type: "cubicBezier",
          $value: value
            .slice(value.indexOf("(") + 1, -1)
            .split(",")
            .map(num),
        };
      else if (kind === "fontFamily")
        token = {
          $type: "fontFamily",
          $value: splitTop(value)
            .flatMap((f) => splitTop(resolve(f)))
            .map((f) => f.replace(/^"|"$/g, "")),
        };
      else if (kind === "shadow") token = { $type: "shadow", $value: dtcgShadow(value, resolve) };
      else if (kind === "gradient") {
        const gr = dtcgGradient(value, resolve);
        if (gr)
          token = {
            $type: "gradient",
            $value: gr.stops,
            $extensions: { "io.github.juninmd.sonido": { angle: gr.angle } },
          };
      } else if (name.startsWith("z-") && /^-?\d+(\.\d+)?$/.test(value)) {
        // Camadas z são números puros: a spec tem o tipo `number` para isso (eram pulados).
        token = { $type: "number", $value: num(value) };
      }
      if (!token || token.$value === null || token.$value === undefined || token.$value === "") {
        skipped.push(name);
        continue;
      }
      if (ref) token.$value = `{${path(ref[1]).join(".")}}`;
      set[g] = { ...set[g], [key]: token };
    }
    set.$extensions = { "io.github.juninmd.sonido": { cssOnly: skipped } };
    out[t] = set;
  }
  return out;
}

const TW = [
  ["color-", "color-sn-"],
  ["space-", "spacing-sn-"],
  ["radius", "radius-sn"],
  ["shadow-", "shadow-sn-"],
  ["font", "font-sn"],
  ["ease", "ease-sn"],
  ["text-", "text-sn-"],
  ["container-", "container-sn-"],
  ["blur", "blur-sn"],
  ["z-", "z-sn-"],
];

const EXTRA_THEME_LINES = [
  "  --spacing-sn-gutter: var(--sn-gutter);",
  "  --spacing-sn-card-pad: var(--sn-card-pad);",
  "  --spacing-sn-cell-py: var(--sn-cell-py);",
  "  --spacing-sn-cell-px: var(--sn-cell-px);",
  "  --spacing-sn-control: var(--sn-control-h);",
  "  --spacing-sn-hit: var(--sn-hit);",
  "  --spacing-sn-hit-min: var(--sn-hit-min);",
  "  --inset-shadow-sn-card: var(--sn-card-inset);",
];

const THEME_VARIANTS = [
  "dark",
  "light",
  "aurora",
  "glass",
  "canto",
  "canto-claro",
  "dracula",
  "hueco-mundo",
  "papel",
  "papel-escuro",
];

export function buildTailwind(vars) {
  const lines = [];
  for (const [name, value] of Object.entries(vars)) {
    const hit = TW.find(([p]) => name.startsWith(p));
    if (!hit) continue;
    // Gradientes não são aceitos em background-color/color; eles saem em @utility sn-bg-*.
    if (hit[0] === "color-" && /gradient\(/.test(value)) continue;
    lines.push(`  --${hit[1]}${name.slice(hit[0].length)}: var(--sn-${name});`);
  }
  lines.push(...EXTRA_THEME_LINES);
  const perTheme = THEME_VARIANTS.map(
    (t) => `@custom-variant sn-theme-${t} (&:where([data-theme="${t}"], [data-theme="${t}"] *));`,
  ).join("\n");
  return `/* Sonido para Tailwind v4. Importe nesta ordem no CSS principal:
 *   @import "tailwindcss";
 *   @import "@juninmd/sonido/styles.css";
 *   @import "@juninmd/sonido/tailwind.css";
 * Utilitários (ex.: bg-sn-surface, p-sn-4, rounded-sn, shadow-sn-card, sn-card-surface, sn-focus-ring)
 * preservam var(--sn-*) em runtime e reagem a data-theme e data-density. */
@layer theme, base, sonido.tokens, sonido.base, sonido.components, sonido.motion, components, utilities;

@theme inline {
${lines.join("\n")}
}

@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *, [data-theme="hueco-mundo"], [data-theme="hueco-mundo"] *, [data-theme="canto"], [data-theme="canto"] *, [data-theme="dracula"], [data-theme="dracula"] *, [data-theme="glass"], [data-theme="glass"] *, [data-theme="aurora"], [data-theme="aurora"] *, [data-theme="papel-escuro"], [data-theme="papel-escuro"] *, :root:not([data-theme="light"]):not([data-theme="canto-claro"]):not([data-theme="papel"]) *));
@custom-variant sn-light (&:where([data-theme="light"], [data-theme="light"] *, [data-theme="canto-claro"], [data-theme="canto-claro"] *, [data-theme="papel"], [data-theme="papel"] *));
@custom-variant sn-compact (&:where([data-density="compact"], [data-density="compact"] *));
@custom-variant sn-spacious (&:where([data-density="spacious"], [data-density="spacious"] *));
@custom-variant sn-rtl (&:where([dir="rtl"], [dir="rtl"] *));
@custom-variant sn-coarse (@media (pointer: coarse));
@custom-variant sn-reduced-motion (@media (prefers-reduced-motion: reduce));
@custom-variant sn-high-contrast (@media (prefers-contrast: more));
@custom-variant sn-forced-colors (@media (forced-colors: active));
@custom-variant sn-reduced-transparency (@media (prefers-reduced-transparency: reduce));
${perTheme}

@utility sn-focus-ring {
  &:focus-visible {
    outline: none;
    box-shadow: var(--sn-ring);
  }
}

@utility sn-ring-inset {
  &:focus-visible {
    outline: 2px solid var(--sn-color-accent-2);
    outline-offset: -2px;
  }
}

@utility sn-card-surface {
  background: var(--sn-card-bg);
  border: 1px solid var(--sn-card-border);
  border-radius: var(--sn-radius);
  box-shadow: var(--sn-card-inset), var(--sn-shadow-card);
  backdrop-filter: var(--sn-card-blur);
}

@utility sn-popover-surface {
  background: var(--sn-glass-strong);
  border: 1px solid var(--sn-glass-edge);
  border-radius: var(--sn-radius-lg);
  box-shadow: var(--sn-card-inset), var(--sn-shadow-pop);
  backdrop-filter: blur(var(--sn-blur));
}

@utility sn-glass-surface {
  background: var(--sn-glass);
  backdrop-filter: blur(var(--sn-blur));
  border: 1px solid var(--sn-glass-edge);
}

@utility sn-bg-btn-primary {
  background: var(--sn-color-btn-primary-bg);
  color: var(--sn-color-btn-primary-fg);
}

@utility sn-bg-gradient {
  background-image: var(--sn-gradient);
}

@utility sn-bg-gradient-signature {
  background-image: var(--sn-gradient-signature);
}

@utility sn-bg-gradient-soft {
  background-image: var(--sn-gradient-soft);
}

@utility sn-text-gradient {
  background-image: var(--sn-gradient-signature);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

@utility sn-scroll-contain {
  overscroll-behavior: contain;
  scrollbar-gutter: stable;
}

@utility sn-measure {
  max-width: var(--sn-measure);
}

@utility sn-tabular {
  font-variant-numeric: tabular-nums;
}

@utility duration-sn-fast {
  transition-duration: var(--sn-dur-fast);
}

@utility duration-sn {
  transition-duration: var(--sn-dur);
}

@utility duration-sn-slow {
  transition-duration: var(--sn-dur-slow);
}

@utility duration-sn-data {
  transition-duration: var(--sn-dur-data);
}
`;
}

if (process.argv[1] && fileURLToPath(import.meta.url) === resolve(process.argv[1])) {
  const ROOT = fileURLToPath(new URL("..", import.meta.url));
  const OUT = join(ROOT, "dist");
  const rawCss = readFileSync(join(ROOT, "src/tokens/tokens.css"), "utf8");
  const themes = parseThemes(oklchToHexCss(rawCss));
  // O estrito lê o CSS cru: dtcgColor preserva oklch em vez de clipar para sRGB.
  const rawThemes = parseThemes(rawCss);
  mkdirSync(OUT, { recursive: true });
  writeFileSync(join(OUT, "tokens.json"), `${JSON.stringify(buildDtcg(themes), null, 2)}\n`);
  writeFileSync(join(OUT, "tokens.dtcg.json"), `${JSON.stringify(buildDtcgStrict(rawThemes), null, 2)}\n`);
  writeFileSync(join(OUT, "tailwind.css"), buildTailwind(Object.assign({}, ...Object.values(themes))));
  const n = Object.keys(themes.dark).length;
  console.log(
    `tokens: ${n} tokens × ${Object.keys(themes).length} temas → dist/tokens.json, dist/tokens.dtcg.json, dist/tailwind.css`,
  );
}
