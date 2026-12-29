// Anti-patterns de CSS que quebram o CI (checklist "UI/UX Audit & Polish").
// Exceção legítima: `/* sonido-lint-ignore: motivo */` na mesma linha ou na linha de cima.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const LAYOUT = "width|height|top|left|right|bottom|margin(?:-[a-z]+)?|padding(?:-[a-z]+)?|max-height|inset(?:-[a-z]+)?";
// Camadas que rolam dentro de modal, gaveta ou popover precisam conter a rolagem.
const NEEDS_OVERSCROLL = /(Dialog|Drawer|Popover|Menu|Combobox|CommandPalette|Lightbox)\.css$/;

const CONTROL = /button|btn|\.sn-tab\b|chip|menu-item|\[role="?(?:button|tab|menuitem)/;

export function cssFiles(dir) {
  const out = [];
  for (const f of readdirSync(dir)) {
    const p = join(dir, f);
    if (statSync(p).isDirectory()) out.push(...cssFiles(p));
    else if (p.endsWith(".css")) out.push(p);
  }
  return out;
}

const PLAIN_COLOR = /^(?:#[0-9a-f]{3,8}\b|(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color|color-mix)a?\(|var\(--sn-color-)/i;

/** Corta em cada separador que está fora de parênteses. */
function splitTop(value, separator) {
  const parts = [""];
  let depth = 0;
  for (const char of value) {
    if (char === "(") depth++;
    if (char === ")") depth--;
    if (depth === 0 && separator.test(char)) parts.push("");
    else parts[parts.length - 1] += char;
  }
  return parts.map((part) => part.trim()).filter(Boolean);
}

/** Cor pura só é aceita na última camada de `background`; antes dela, o navegador descarta a declaração inteira. */
function hasColorBeforeLastLayer(value) {
  return splitTop(value, /,/)
    .slice(0, -1)
    .some((layer) => splitTop(layer, /\s/).some((part) => PLAIN_COLOR.test(part)));
}

export function lintCssSource(src, file) {
  const findings = [];
  const lines = src.split("\n");
  const add = (rule, i, message) => {
    if (/sonido-lint-ignore/.test(lines[i]) || /sonido-lint-ignore/.test(lines[i - 1] ?? "")) return;
    findings.push({ rule, file, line: i + 1, message });
  };
  let depth = 0;
  let hoverDepth = -1;
  let keyframes = -1;
  let selector = "";
  lines.forEach((ln, i) => {
    if (/@media[^{]*\(hover:\s*hover\)/.test(ln)) hoverDepth = depth;
    if (/@keyframes/.test(ln)) keyframes = depth;
    const code = ln.replace(/\/\*.*?\*\//g, "");
    if (code.includes("{")) selector = code.slice(0, code.indexOf("{"));
    // Botão e controle não são link: sublinhado é só do `.sn-link` e de `<a>` em texto corrido.
    if (/text-decoration(?:-line)?:\s*underline/.test(code) && CONTROL.test(selector) && !/sn-link\b/.test(selector))
      add("control-underline", i, "botão e controle não sublinham: use .sn-link só em link de verdade");
    if (/!important/.test(code)) add("important", i, "sem !important: resolva pela ordem ou pela especificidade");
    if (/transition(?:-property)?:\s*all\b/.test(code))
      add("transition-all", i, "transition: all anima layout; liste as propriedades");
    if (/transform-origin:[^;]*\b(?:inline|block|start|end)\b/.test(code))
      add("logical-origin", i, 'transform-origin não aceita valor lógico; use left e [dir="rtl"] com right');
    if (new RegExp(`transition[^;]*\\b(?:${LAYOUT})\\b`).test(code))
      add("layout-motion", i, "anime só transform e opacity");
    if (keyframes >= 0 && new RegExp(`^\\s*(?:${LAYOUT})\\s*:`).test(code))
      add("layout-motion", i, "keyframes só com transform e opacity");
    if (/:hover/.test(code) && !code.includes("@media") && hoverDepth < 0)
      add("hover-unguarded", i, "envolva em @media (hover: hover)");
    const noNot = code.replace(/:not\([^)]*\)/g, "");
    if (/:focus(?![-\w])/.test(noNot)) add("focus-visible", i, "use :focus-visible em vez de :focus");
    depth += (code.match(/{/g) || []).length - (code.match(/}/g) || []).length;
    if (hoverDepth >= 0 && depth <= hoverDepth) hoverDepth = -1;
    if (keyframes >= 0 && depth <= keyframes) keyframes = -1;
  });
  const noComments = src.replace(/\/\*[\s\S]*?\*\//g, (comment) => comment.replace(/[^\n]/g, " "));
  for (const match of noComments.matchAll(/(?<![-\w])background:([^;{}]+)/g)) {
    if (hasColorBeforeLastLayer(match[1]))
      add(
        "background-layer",
        noComments.slice(0, match.index).split("\n").length - 1,
        "cor pura fora da última camada invalida o background inteiro; use linear-gradient(cor, cor)",
      );
  }
  if (NEEDS_OVERSCROLL.test(file) && /overflow(?:-y)?:\s*(?:auto|scroll)/.test(src) && !/overscroll-behavior/.test(src))
    findings.push({ rule: "overscroll", file, line: 1, message: "falta overscroll-behavior: contain" });
  return findings;
}

/**
 * Dois componentes não podem estilizar a mesma classe nem dar corpos diferentes ao mesmo @keyframes: no pacote
 * inteiro um apaga o outro (o ShimmerText deixava o Skeleton invisível). `files` é uma lista de [arquivo, css].
 */
export function lintCollisions(files) {
  const owners = new Map();
  const findings = [];
  for (const [file, source] of files) {
    // Comentários e o miolo de `:is(...)` viram espaço, para a linha continuar certa.
    const css = source.replace(/\/\*[\s\S]*?\*\/|\([^()]*\)/g, (part) => part.replace(/[^\n]/g, " "));
    const seen = new Map();
    for (const m of css.matchAll(/(?<=^|[{},;]\s*)(\.sn-[\w-]+)(?=\s*[,{])/gm)) {
      // Só a raiz ou um elemento sozinho no seletor; ajuste escopado (`.sn-a .sn-b`) é legítimo.
      if (!seen.has(m[1])) seen.set(m[1], { index: m.index, body: file });
    }
    for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{((?:[^{}]*\{[^{}]*\})*)/g))
      seen.set(`@keyframes ${m[1]}`, { index: m.index, body: m[2].replace(/\s+/g, "") });
    for (const [name, { index, body }] of seen) {
      const owner = owners.get(name);
      if (!owner) owners.set(name, { file, body });
      else if (owner.body !== body)
        findings.push({
          rule: "class-collision",
          file,
          line: css.slice(0, index).split("\n").length,
          message: `${name} já é de ${owner.file}: use um nome próprio do componente`,
        });
    }
  }
  return findings;
}

export function lintCss(dir) {
  const files = cssFiles(dir).map((f) => [f, readFileSync(f, "utf8")]);
  const components = files.filter(([f]) => /[\\/]components[\\/]/.test(f));
  return [...files.flatMap(([f, css]) => lintCssSource(css, f)), ...lintCollisions(components)];
}
