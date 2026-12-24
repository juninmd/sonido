// Regras do `sonido lint` e da ferramenta MCP `review_ui`. Sem dependências: análise por texto,
// pensada para pegar os erros mais comuns de UI gerada (espaço solto, texto miúdo, enfeite, overflow).
import { readdirSync, readFileSync, statSync } from "node:fs";
import { extname, join } from "node:path";

const SPACE_PROPS = /^(padding|margin|gap|rowGap|columnGap|row-gap|column-gap)/;

/**
 * Cada regra recebe o texto e devolve achados `{ line, rule, level, message }`.
 * level: "error" quebra o lint; "warn" só avisa.
 */
const RULES = [
  {
    id: "spacing-scale",
    level: "error",
    test: (src, isCss) => {
      const out = [];
      const re = isCss
        ? /(?<![\w-])(padding|margin|gap|row-gap|column-gap)[a-z-]*:\s*([^;}]+)/g
        : /\b(padding|margin|gap|rowGap|columnGap)[A-Za-z]*:\s*("?)([^,}\n]+)\2/g;
      for (const m of src.matchAll(re)) {
        const value = isCss ? m[2] : m[3];
        if (!isCss && !SPACE_PROPS.test(m[1])) continue;
        if (/var\(--sn-space|clamp\(/.test(value)) continue;
        const nums = [...value.matchAll(/(^|[\s(])(-?)(\d+)(px)?\b/g)].filter((n) => !n[2] && (isCss ? n[4] : true));
        const bad = nums.map((n) => +n[3]).filter((n) => n > 3 && n <= 64);
        if (bad.length)
          out.push({
            index: m.index,
            message: `espaço fora da escala (${bad.join(", ")}px). Use Stack/Grid com gap="sm|md|lg|xl" ou var(--sn-space-*).`,
          });
      }
      return out;
    },
  },
  {
    id: "min-font-size",
    level: "error",
    test: (src, isCss) => {
      const re = isCss
        ? /font(?:-size)?:[^;{}]*?(?<![\w.-])(\d+(?:\.\d+)?)(px|rem)(?=[\s;/]|$)/g
        : /fontSize:\s*"?(\d+(?:\.\d+)?)(px|rem)?"?/g;
      return [...src.matchAll(re)]
        .filter((m) => (m[2] === "rem" ? +m[1] * 16 : +m[1]) < 13)
        .map((m) => ({
          index: m.index,
          message: `texto de ${m[1]}${m[2] ?? "px"}: o mínimo é 13px (Text size="xs").`,
        }));
    },
  },
  {
    id: "raw-font-size",
    level: "warn",
    test: (src, isCss) => {
      const re = isCss ? /font-size:\s*\d+(\.\d+)?px/g : /fontSize:\s*"?\d+/g;
      return [...src.matchAll(re)].map((m) => ({
        index: m.index,
        message: "tamanho de fonte solto: use <Text size> ou var(--sn-text-*), na escala de 3 tamanhos.",
      }));
    },
  },
  {
    id: "transition-all",
    level: "error",
    test: (src) =>
      [...src.matchAll(/transition(?:Property)?:\s*"?all\b|\btransition-all\b/g)].map((m) => ({
        index: m.index,
        message: "transition: all anima layout sem querer. Liste as propriedades (transform, opacity) com --sn-dur.",
      })),
  },
  {
    id: "uppercase-label",
    level: "warn",
    test: (src) =>
      [...src.matchAll(/text-transform:\s*uppercase|textTransform:\s*"uppercase"|\buppercase\b(?=[^"]*tracking)/g)].map(
        (m) => ({ index: m.index, message: "rótulo em CAIXA ALTA: use frase normal; a hierarquia vem do peso." }),
      ),
  },
  {
    id: "eyebrow",
    level: "warn",
    test: (src) =>
      [...src.matchAll(/class(?:Name)?=["'{][^"'}]*\b(eyebrow|kicker|overline)\b/g)].map((m) => ({
        index: m.index,
        message: `sobrelinha ".${m[1]}" acima do título: comece a seção direto no título (Section title).`,
      })),
  },
  {
    id: "button-type",
    level: "error",
    test: (src, isCss) =>
      isCss
        ? []
        : [...src.matchAll(/<button\b((?:=>|[^>])*)>/g)]
            .filter((m) => !/(?<![-\w])type=/.test(m[1]))
            .map((m) => ({ index: m.index, message: '<button> sem type: use type="button" (ou o Button do Sonido).' })),
  },
  {
    id: "img-alt",
    level: "error",
    test: (src, isCss) =>
      isCss
        ? []
        : [...src.matchAll(/<img\s((?:=>|[^>])*)>/g)]
            .filter((m) => !/(?<![-\w])alt=/.test(m[1]))
            .map((m) => ({ index: m.index, message: '<img> sem alt (use alt="" se for decorativa).' })),
  },
  {
    id: "click-div",
    level: "error",
    test: (src, isCss) =>
      isCss
        ? []
        : [...src.matchAll(/<(div|span|li)\b((?:=>|[^>])*)\bonClick=/g)]
            .filter((m) => !/(?<![-\w])role=/.test(m[2]))
            .map((m) => ({
              index: m.index,
              message: `<${m[1]} onClick> não é alcançável pelo teclado: use Button ou um elemento com role e tabIndex.`,
            })),
  },
  {
    id: "raw-color",
    level: "warn",
    test: (src, isCss) => {
      const text = src.replace(/var\([^)]*\)/g, (s) => " ".repeat(s.length));
      const hits = [...text.matchAll(/#[0-9a-fA-F]{3,8}\b(?![\w-])/g)];
      // CSS: todo hex válido é cor; só ignora sequências numéricas de comprimento inválido (ex.: #12345).
      // JSX/TS: só conta dentro de valor de cor (style, prop de cor, string inteira de cor); texto como "Pedido #123" não.
      const kept = isCss
        ? hits.filter((m) => !/^#\d+$/.test(m[0]) || /^#(?:\d{3}|\d{4}|\d{6}|\d{8})$/.test(m[0]))
        : hits.filter((m) => isColorContext(text, m.index, m[0]));
      return kept.map((m) => ({
        index: m.index,
        message: `cor crua ${m[0]}: use var(--sn-color-*), que segue os 10 temas.`,
      }));
    },
  },
  {
    id: "fixed-width",
    level: "warn",
    test: (src, isCss) => {
      const re = isCss
        ? /(?<![-\w(])(width|min-width):\s*(\d{3,})px(?!\s*\))/g
        : /(?<![-\w(])(width|minWidth):\s*"?(\d{3,})(px)?"?(?!\s*\))/g;
      return [...src.matchAll(re)]
        .filter((m) => +m[2] > 360)
        .map((m) => ({
          index: m.index,
          message: `largura fixa de ${m[2]}px vaza no celular (390px). Use max-width, Container ou Grid min.`,
        }));
    },
  },
  {
    id: "nested-card",
    level: "warn",
    test: (src, isCss) => {
      if (isCss) return [];
      const out = [];
      let depth = 0;
      for (const m of src.matchAll(/<Card(?![.\w])((?:=>|[^>])*?)(\/?)>|<\/Card>/g)) {
        if (m[0] === "</Card>") depth = Math.max(0, depth - 1);
        else if (!m[2]) {
          if (depth > 0)
            out.push({
              index: m.index,
              message: "Card dentro de Card: agrupe com Stack, divisória ou superfície tingida.",
            });
          depth++;
        }
      }
      return out;
    },
  },
  {
    id: "em-dash",
    level: "warn",
    test: (src, isCss) =>
      isCss
        ? []
        : [...src.matchAll(/>[^<>{}]*—[^<>{}]*</g)].map((m) => ({
            index: m.index,
            message: "travessão (—) no texto da interface: use ponto, vírgula ou dois-pontos.",
          })),
  },
];

const lineOf = (src, index) => src.slice(0, index).split("\n").length;

// Um hex em código JSX/TS é cor quando vem numa propriedade de cor (`color: "#abc"`, `background: "linear-gradient(#abc"`),
// num atributo style (`style="color:#abc"`) ou é a string inteira (`"#abc"`). Texto de JSX fica de fora.
const COLOR_VALUE =
  /\b(?:colou?r|background(?:-?color|-image)?|fill|stroke|border[\w-]*|outline[\w-]*|(?:box-|text-)?shadow|accent-?color|caret-?color|gradient)["']?\s*[:=]\s*\{?\s*["'`][^"'`\n]*$/i;
const STYLE_ATTR = /\bstyle\s*=\s*\{?\s*["'`][^"'`\n]*$/;
function isColorContext(src, index, hex) {
  const lineStart = src.lastIndexOf("\n", index - 1) + 1;
  const before = src.slice(lineStart, index);
  const after = src.slice(index + hex.length);
  // String inteira "#abc" é cor, mas "#1042" (código de pedido) não: só dígitos fica de fora.
  if (/["'`]$/.test(before) && /^["'`]/.test(after) && !/^#\d+$/.test(hex)) return true;
  return COLOR_VALUE.test(before) || STYLE_ATTR.test(before);
}

/** Analisa um arquivo (texto). `file` decide se é CSS ou JSX/TSX. */
export function lintSource(raw, file = "trecho.tsx") {
  const isCss = /\.(css|scss)$/.test(file);
  // Comentários não contam (JSDoc com <img>, exemplos), mas as linhas continuam no lugar.
  const blank = (s) => s.replace(/[^\n]/g, " ");
  const src = raw
    .replace(/\/\*[\s\S]*?\*\//g, (c) => (/sonido-lint-ignore/.test(c) ? c : blank(c)))
    .replace(/(^|\s)\/\/[^\n]*/g, (c) => (/sonido-lint-ignore/.test(c) ? c : blank(c)));
  const findings = [];
  for (const r of RULES) {
    for (const f of r.test(src, isCss)) {
      const line = lineOf(src, f.index);
      const text = src.split("\n")[line - 1] ?? "";
      if (/sonido-lint-ignore/.test(text) || /sonido-lint-ignore/.test(src.split("\n")[line - 2] ?? "")) continue;
      findings.push({ file, line, rule: r.id, level: r.level, message: f.message });
    }
  }
  return findings.sort((a, b) => a.line - b.line);
}

const EXT = new Set([".tsx", ".jsx", ".ts", ".js", ".css", ".scss"]);
const SKIP = new Set(["node_modules", "dist", "build", ".next", "storybook-static", "coverage", ".git"]);

/** Varre pastas e arquivos e devolve todos os achados. */
export function lintPaths(paths) {
  const findings = [];
  const walk = (p) => {
    const st = statSync(p);
    if (st.isDirectory()) {
      for (const f of readdirSync(p)) if (!SKIP.has(f) && !f.startsWith(".")) walk(join(p, f));
    } else if (EXT.has(extname(p)) && !/\.(test|spec|stories|d)\.[jt]sx?$/.test(p)) {
      const text = readFileSync(p, "utf8");
      // Arquivo que é a fonte dos valores crus (ex.: os tokens dos temas copiados pelo init) pula inteiro.
      if (!/^[^\n]*sonido-lint-ignore-file/.test(text)) findings.push(...lintSource(text, p));
    }
  };
  for (const p of paths) walk(p);
  return findings;
}

/** Formata os achados para o terminal ou para a resposta do MCP. */
export function formatFindings(findings) {
  if (!findings.length) return "Nenhum problema de UI encontrado.";
  const errors = findings.filter((f) => f.level === "error").length;
  const lines = findings.map(
    (f) => `${f.file}:${f.line}  ${f.level === "error" ? "erro " : "aviso"}  ${f.rule}  ${f.message}`,
  );
  return `${lines.join("\n")}\n\n${errors} erro(s), ${findings.length - errors} aviso(s).`;
}
